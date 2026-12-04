
/* =========================================
   STOCKFLEX - CONEXION CON SUPABASE
   Proyecto: CRIATTOS
   ========================================= */

// 1. URL principal del proyecto
const SUPABASE_URL =
  'https://gnjtozjzmnpqiwidivjb.supabase.co';

// 2. Clave publica del proyecto
const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_OGIzeALApyJlxbZDx7SkHw_jZL7WZBH';

// 3. Crear cliente de Supabase
const stockflexSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);

// 4. Compartir cliente con la aplicacion
window.stockflexSupabase = stockflexSupabase;

console.info(
  'StockFlex: cliente de Supabase inicializado.'
);
