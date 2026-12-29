-- =====================================================
-- 003 · /talleres/ también se mide, y se sabe en qué sección se queda la gente.
--   · Páginas: se agrega /talleres/. /es/ se queda por las visitas históricas.
--   · Evento nuevo «atencion»: segundos visibles por sección ("casos:12").
--   · bodgardev_pagina(clave, pagina, dias, interno): detalle de una página
--     para /stats/. Igual que bodgardev_resumen: sin clave no devuelve nada.
-- =====================================================

ALTER TABLE bodgar_dev.eventos DROP CONSTRAINT IF EXISTS eventos_pagina_check;
ALTER TABLE bodgar_dev.eventos ADD CONSTRAINT eventos_pagina_check
  CHECK (pagina ~ '^/(es/|talleres/|plataformas/([a-z-]{1,40}/)?)?$');

ALTER TABLE bodgar_dev.eventos DROP CONSTRAINT IF EXISTS eventos_evento_check;
ALTER TABLE bodgar_dev.eventos ADD CONSTRAINT eventos_evento_check
  CHECK (evento IN ('vista', 'seccion', 'scroll', 'clic', 'tiempo', 'atencion'));

CREATE OR REPLACE FUNCTION public.bodgardev_registrar(
  p_anon_id text, p_sesion_id text, p_pagina text, p_evento text,
  p_detalle text DEFAULT NULL, p_ref text DEFAULT NULL, p_fuente text DEFAULT NULL,
  p_referer text DEFAULT NULL, p_movil boolean DEFAULT NULL, p_zona text DEFAULT NULL,
  p_interno boolean DEFAULT false
)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  IF length(coalesce(p_anon_id, '')) NOT BETWEEN 8 AND 64
     OR length(coalesce(p_sesion_id, '')) NOT BETWEEN 8 AND 64
     OR coalesce(p_pagina, '') !~ '^/(es/|talleres/|plataformas/([a-z-]{1,40}/)?)?$'
     OR p_evento NOT IN ('vista', 'seccion', 'scroll', 'clic', 'tiempo', 'atencion')
     OR (p_evento IN ('scroll', 'tiempo') AND coalesce(p_detalle, '') !~ '^[0-9]{1,5}$')
     OR (p_evento = 'atencion' AND coalesce(p_detalle, '') !~ '^[a-z0-9-]{1,40}:[0-9]{1,5}$') THEN
    RETURN false;
  END IF;
  IF (SELECT count(*) FROM bodgar_dev.eventos
      WHERE anon_id = p_anon_id AND created_at > now() - interval '1 hour') >= 300 THEN
    RETURN false;
  END IF;
  INSERT INTO bodgar_dev.eventos
    (anon_id, sesion_id, pagina, evento, detalle, ref, fuente, referer, movil, zona, interno)
  VALUES (
    p_anon_id, p_sesion_id, p_pagina, p_evento,
    left(nullif(p_detalle, ''), 80),
    left(nullif(regexp_replace(coalesce(p_ref, ''), '[^A-Za-z0-9_-]', '', 'g'), ''), 40),
    left(nullif(p_fuente, ''), 60),
    left(nullif(p_referer, ''), 120),
    p_movil,
    left(nullif(p_zona, ''), 60),
    coalesce(p_interno, false)
  );
  RETURN true;
END;
$$;

-- El cálculo vive en el esquema privado; la puerta pública solo revisa la clave.
CREATE OR REPLACE FUNCTION bodgar_dev.detalle_pagina(p_pagina text, p_dias int, p_interno boolean)
RETURNS jsonb LANGUAGE sql STABLE SET search_path = ''
AS $$
  WITH lim AS (
    SELECT greatest(
      now() - make_interval(days => least(greatest(coalesce(p_dias, 30), 1), 365)),
      -- La portada cambió por completo el 28-dic-2026: lo anterior no se compara.
      CASE WHEN p_pagina = '/' THEN timestamptz '2026-12-28 19:25:00+00' ELSE '-infinity' END
    ) AS desde
  ),
  ev AS (
    SELECT e.* FROM bodgar_dev.eventos e, lim
    WHERE e.pagina = p_pagina AND e.created_at >= lim.desde AND (p_interno OR NOT e.interno)
  ),
  ses AS (
    SELECT sesion_id, min(anon_id) AS anon_id, min(created_at) AS inicio, bool_or(movil) AS movil,
      coalesce(max(fuente), CASE WHEN max(ref) IS NOT NULL THEN 'correo' END, max(referer), 'directo') AS origen,
      coalesce(max(CASE WHEN evento = 'scroll' THEN detalle::int END), 0) AS baja,
      coalesce(max(CASE WHEN evento = 'tiempo' THEN detalle::int END), 0) AS seg,
      coalesce(bool_or(evento = 'clic' AND detalle LIKE 'demo:%'), false) AS demo,
      coalesce(bool_or(evento = 'clic' AND detalle LIKE 'registro:abre:%')
        OR bool_or(evento = 'seccion' AND detalle = 'registro'), false) AS registro,
      coalesce(bool_or(evento = 'clic' AND detalle LIKE '%whatsapp%'), false) AS whatsapp
    FROM ev GROUP BY sesion_id
  ),
  s AS (SELECT *, (baja >= 25 OR seg >= 10) AS leyo FROM ses),
  pasos AS (
    SELECT sesion_id, detalle AS seccion, row_number() OVER (PARTITION BY sesion_id ORDER BY min(id)) AS pos
    FROM ev WHERE evento = 'seccion' GROUP BY sesion_id, detalle
  ),
  aten AS (
    SELECT sesion_id, split_part(detalle, ':', 1) AS seccion, max(split_part(detalle, ':', 2)::int) AS seg
    FROM ev WHERE evento = 'atencion' GROUP BY 1, 2
  )
  SELECT jsonb_build_object(
    'desde', (SELECT desde FROM lim),
    'total', (SELECT jsonb_build_object(
        'sesiones', count(*), 'visitantes', count(DISTINCT anon_id),
        'leyeron', count(*) FILTER (WHERE leyo), 'demo', count(*) FILTER (WHERE demo),
        'registro', count(*) FILTER (WHERE registro), 'whatsapp', count(*) FILTER (WHERE whatsapp),
        'mediana', coalesce(percentile_cont(0.5) WITHIN GROUP (ORDER BY seg), 0)) FROM s),
    'baja', (SELECT jsonb_build_array(count(*) FILTER (WHERE baja >= 25), count(*) FILTER (WHERE baja >= 50),
        count(*) FILTER (WHERE baja >= 75), count(*) FILTER (WHERE baja >= 98)) FROM s),
    'tiempo', (SELECT jsonb_build_array(count(*) FILTER (WHERE seg < 10), count(*) FILTER (WHERE seg >= 10 AND seg < 30),
        count(*) FILTER (WHERE seg >= 30 AND seg < 60), count(*) FILTER (WHERE seg >= 60 AND seg < 180),
        count(*) FILTER (WHERE seg >= 180)) FROM s),
    'secciones', (SELECT coalesce(jsonb_agg(x ORDER BY (x->>'orden')::numeric), '[]') FROM (
        SELECT jsonb_build_object('seccion', p.seccion, 'orden', avg(p.pos), 'sesiones', count(*),
          'seg', coalesce(percentile_cont(0.5) WITHIN GROUP (ORDER BY a.seg), 0)) AS x
        FROM pasos p LEFT JOIN aten a USING (sesion_id, seccion) GROUP BY p.seccion) t),
    'clics', (SELECT coalesce(jsonb_agg(x ORDER BY (x->>'sesiones')::int DESC), '[]') FROM (
        SELECT jsonb_build_object('clic', detalle, 'sesiones', count(DISTINCT sesion_id)) AS x
        FROM ev WHERE evento = 'clic' AND detalle IS NOT NULL GROUP BY detalle) t),
    'origenes', (SELECT coalesce(jsonb_agg(x ORDER BY (x->>'sesiones')::int DESC), '[]') FROM (
        SELECT jsonb_build_object('origen', origen, 'sesiones', count(*), 'leyeron', count(*) FILTER (WHERE leyo),
          'registro', count(*) FILTER (WHERE registro), 'whatsapp', count(*) FILTER (WHERE whatsapp),
          'mediana', percentile_cont(0.5) WITHIN GROUP (ORDER BY seg)) AS x FROM s GROUP BY origen) t),
    'equipos', (SELECT coalesce(jsonb_agg(x ORDER BY (x->>'sesiones')::int DESC), '[]') FROM (
        SELECT jsonb_build_object('equipo', CASE WHEN movil THEN 'Celular' ELSE 'Computadora' END, 'sesiones', count(*),
          'leyeron', count(*) FILTER (WHERE leyo), 'registro', count(*) FILTER (WHERE registro),
          'whatsapp', count(*) FILTER (WHERE whatsapp),
          'mediana', percentile_cont(0.5) WITHIN GROUP (ORDER BY seg)) AS x FROM s GROUP BY (CASE WHEN movil THEN 'Celular' ELSE 'Computadora' END)) t)
  );
$$;
REVOKE ALL ON FUNCTION bodgar_dev.detalle_pagina(text, int, boolean) FROM PUBLIC;

CREATE OR REPLACE FUNCTION public.bodgardev_pagina(
  p_clave text, p_pagina text, p_dias int DEFAULT 30, p_interno boolean DEFAULT false
)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM bodgar_dev.config
    WHERE clave_sha256 = encode(extensions.digest(coalesce(p_clave, ''), 'sha256'), 'hex')
  ) THEN
    RETURN NULL;
  END IF;
  RETURN bodgar_dev.detalle_pagina(p_pagina, p_dias, p_interno);
END;
$$;
REVOKE ALL ON FUNCTION public.bodgardev_pagina(text, text, int, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.bodgardev_pagina(text, text, int, boolean) TO anon, authenticated;
