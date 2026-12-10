-- StockFlex: soporte para archivado lógico de productos
-- Revisar y ejecutar manualmente en Supabase SQL Editor antes de publicar app.js.
-- No elimina ni modifica registros existentes; los productos actuales quedan activos.

ALTER TABLE public.productos
ADD COLUMN IF NOT EXISTS archivado boolean NOT NULL DEFAULT false;

-- Verificación:
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'productos'
  AND column_name = 'archivado';
