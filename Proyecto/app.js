const $ = s => document.querySelector(s);
const I = {box:"M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.3 7 12 12l8.7-5M12 22V12",
dash:"M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",cart:"M8 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2M19 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5",
chart:"M3 3v18h18M18 17V9M13 17V5M8 17v-3",cog:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
calc:"M5 2h14v20H5zM8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01",dollar:"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
down:"m22 17-8.5-8.5-5 5L2 7M16 17h6v-6",out:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",search:"m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14",
x:"M18 6 6 18M6 6l12 12",plus:"M5 12h14M12 5v14",menu:"M4 6h16M4 12h16M4 18h16",up:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
edit:"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",trash:"M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
bag:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",store:"M3 9l1-5h16l1 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9",
user:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",bell:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0",
pal:"M12 22a10 10 0 1 1 10-10c0 3-2 4-4 4h-2a2 2 0 0 0-1 3.7c.6.6.4 1.3-.2 1.8-.9.4-1.8.5-2.8.5z",check:"M20 6 9 17l-5-5",list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
grid:"M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",chev:"m9 18 6-6-6-6",cal:"M3 4h18v18H3zM16 2v4M8 2v4M3 10h18",pct:"M19 5 5 19M6.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
reset:"M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${I[n]}"/></svg>`;
const money = n => '$' + Math.round(n).toLocaleString('es-CO');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dayAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(9 + n, 15, 0, 0); return d.toISOString(); };
const PORC = 0.2183; // RQ06: regla interna del 21,83 %


const seed = () => ({
  user: null,
  view: 'list',
  negocioId: null,

  cfg: {
    biz: 'CRIATTOS',
    type: 'Calzado',
    name: '',
    email: '',
    alerts: true,
    theme: 'light'
  },

  prods: [],  // Supabase: productos activos + inventario_tallas
  archivados: [], // Supabase: productos con archivado = true (fuera del inventario activo y de ventas)
  sales: [],  // Supabase: ventas + detalle_ventas (una fila por línea de venta)
  emps: [],   // Supabase: empleados
  liqs: []    // Supabase: liquidaciones
});

// Los datos del negocio viven en Supabase. En localStorage solo se guardan
// preferencias de interfaz (vista del inventario y tema) para evitar parpadeos.
const PREFS_KEY = 'stockflex.prefs';
let S = seed();
try {
  const prefs = JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
  if (['lg', 'md', 'sm', 'list'].includes(prefs.view)) S.view = prefs.view;
  if (['light', 'dark'].includes(prefs.theme)) S.cfg.theme = prefs.theme;
  localStorage.removeItem('stockflex.v1'); // copia local obsoleta de productos/ventas
} catch {}

const save = () => {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ view: S.view, theme: S.cfg.theme }));
  } catch {}
};
const total = p => p.sizes.reduce((a, s) => a + s.q, 0);
const low = p => total(p) < 15 || p.sizes.some(s => s.q <= 3);
// Busca primero en activos y luego en archivados (el historial de ventas y las estadísticas siguen resolviendo el nombre)
const prod = id => S.prods.find(p => p.id === id) || S.archivados.find(p => p.id === id);
const toast = m => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), Math.max(2600, m.length * 55)); };

const NAV = [['dashboard','Dashboard','dash'],['inventario','Inventario','box'],['ventas','Ventas','cart'],['estadisticas','Estadísticas','chart'],['liquidaciones','Liquidaciones','calc'],['configuracion','Configuración','cog']];
const head = (t, s) => `<h1>${t}</h1><p class="subt">${s} · ${esc(S.cfg.biz)}</p>`;

/* ---------- Utilidades compartidas (dashboard y estadísticas) ---------- */
const ingreso = rows => rows.reduce((a, v) => a + v.q * v.price, 0);
const ventasContadas = rows => new Set(rows.map(v => v.id)).size;
// Escala "agradable" (1, 2 ó 5 × 10ⁿ) para el eje vertical
const niceMax = v => {
  if (!(v > 0)) return 100000;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
};
const short = n => n >= 1e6 ? (n / 1e6).toLocaleString('es-CO') + ' M' : n >= 1e3 ? (n / 1e3).toLocaleString('es-CO') + ' k' : String(n);
function barChart(vals, labels, titles) {
  const max = niceMax(Math.max(0, ...vals));
  return `<div class="bars"><div class="yax">${[0, 1, 2, 3, 4].map(i => `<span>${short(max / 4 * i)}</span>`).join('')}</div>
    <div class="plot">${vals.map((v, i) => `<div class="col"><i style="height:${v / max * 100}%" title="${esc(titles[i])}"></i></div>`).join('')}</div></div>
    <div class="xl">${labels.map(l => `<span>${esc(l)}</span>`).join('')}</div>`;
}

/* ---------- Dashboard (RF02) ---------- */
function vDashboard() {
  const now = new Date(), same = (d, r = now) => new Date(d).toDateString() === r.toDateString();
  const hoy = S.sales.filter(v => same(v.date)), tHoy = ingreso(hoy);
  const bajos = S.prods.filter(low);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const vals = days.map(d => ingreso(S.sales.filter(v => same(v.date, d))));
  const lbl = d => d.toLocaleDateString('es-CO', {weekday:'short'}).replace('.', '');
  const ttl = (d, i) => `${d.toLocaleDateString('es-CO', {weekday:'long', day:'numeric', month:'short'})}: ${money(vals[i])}`;
  const lowSizes = p => p.sizes.filter(s => s.q <= 3).map(s => `${esc(s.t)} (${s.q})`).join(', ');
  const semana = vals.some(v => v > 0) ? '' : '<div class="empty" style="margin-top:8px">Aún no hay ventas en los últimos 7 días.</div>';
  return `<div style="padding-top:0">${`<h1>Dashboard</h1><p class="subt">Resumen de calzado · <b>${esc(S.cfg.biz)}</b></p>`}
  <div class="g g3">
    <div class="card kpi"><div><small>Ventas del día</small><strong>${money(tHoy)}</strong><span class="t-ok">${ventasContadas(hoy)} ventas registradas</span></div><div class="ico bl">${ic('dollar','')}</div></div>
    <div class="card kpi"><div><small>Modelos de calzado</small><strong>${S.prods.length}</strong><span class="t-bl">En catálogo</span></div><div class="ico gr">${ic('box')}</div></div>
    <div class="card kpi"><div><small>Modelos con stock bajo</small><strong>${S.cfg.alerts ? bajos.length : '—'}</strong><span class="t-or">Requieren atención</span></div><div class="ico or2">${ic('down')}</div></div>
  </div>
  <div class="g g2">
    <div class="card"><h3>Ventas de la semana</h3><div class="sub">Últimos 7 días</div>
      ${barChart(vals, days.map(lbl), days.map(ttl))}${semana}</div>
    <div class="card"><div class="head"><h3>Productos con bajo stock</h3><span class="t-or">${ic('down')}</span></div>
      ${!S.cfg.alerts ? '<div class="empty">Las alertas de stock bajo están desactivadas en Configuración.</div>' :
        bajos.length ? bajos.map(p => `<div class="row"><div><b>${esc(p.name)}</b><small>${esc(p.ref)} · ${esc(p.color)}</small>${lowSizes(p) ? `<small>Tallas con poco stock: ${lowSizes(p)}</small>` : ''}</div><span class="t-or"><b>${total(p)} pares</b></span></div>`).join('')
        : '<div class="empty">Todos los productos mantienen un stock saludable.</div>'}</div>
  </div></div>`;
}

/* ---------- Inventario (RF03) ---------- */
const sizeCfg = {lg:['260px','170px'], md:['190px','120px'], sm:['140px','80px']};
// Miniatura reutilizable (lista, tarjetas y panel de detalles). El tamaño lo controla el CSS del contenedor.
const thumb = p => p.photo
  ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" data-photo decoding="async">`
  : ic('bag');
// Clase visual del indicador de existencias (solo presentación)
const stkCls = p => total(p) === 0 ? 'out' : low(p) ? 'low' : '';
let q = '', menuOpen = false, verArch = false;

// Normaliza solo para comparar (no altera los datos de Supabase): sin tildes, minúsculas y espacios limpios
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

// Cada término de la búsqueda se evalúa de forma independiente; el producto debe cumplir todos (AND)
function coincide(p, terminos, archivados) {
  if (!terminos.length) return true;
  const campos = [p.color, p.type, p.name, p.ref].map(norm);
  return terminos.every(t => {
    // Talla: coincidencia exacta y con existencias (en archivadas el stock siempre es 0, basta con que exista)
    const talla = p.sizes.some(s => norm(s.t) === t && (archivados || s.q > 0));
    if (talla) return true;
    // Un número solo se compara con tallas (nunca con referencia ni precio)
    if (/^\d+(\.\d+)?$/.test(t)) return false;
    // Texto: también acepta plurales simples (botas → bota, mocasines → mocasin)
    const vars = [t, t.replace(/s$/, ''), t.replace(/es$/, '')].filter(v => v.length >= 3 || v === t);
    return vars.some(v => campos.some(c => c.includes(v)));
  });
}

function vInventario() {
  const lista = verArch ? S.archivados : S.prods;
  const terminos = q.split(',').map(norm).filter(Boolean);
  const f = lista.filter(p => coincide(p, terminos, verArch));
  const views = [['lg','grid','Íconos grandes'],['md','grid','Íconos medianos'],['sm','grid','Íconos pequeños'],['list','list','Vista de lista']];
  const cur = views.find(v => v[0] === S.view);
  const iconSm = n => ic(n).replace('class="ic "','class="ic" style="width:16px"');
  let body;
  if (!f.length) body = `<div class="card empty">${verArch ? (S.archivados.length ? 'No se encontraron referencias archivadas.' : 'No hay referencias archivadas.') : 'No se encontraron modelos.'}</div>`;
  else if (verArch) body = `<div class="card sc"><table><thead><tr><th>Modelo</th><th>Tipo</th><th>Color</th><th>Stock total</th><th></th></tr></thead><tbody>${f.map(p => `<tr class="cl" data-act="detail" data-id="${esc(p.id)}"><td><div class="pn"><div class="ico bl">${thumb(p)}</div><div><b>${esc(p.name)}</b><small>${esc(p.ref)}</small></div></div></td><td>${esc(p.type)}</td><td>${esc(p.color || '—')}</td><td><span class="stk out"><b>${total(p)}</b> pares</span></td><td class="num"><button type="button" class="btn out" data-act="restore" data-id="${esc(p.id)}">${iconSm('reset')} Restaurar</button></td></tr>`).join('')}</tbody></table></div>`;
  else if (S.view === 'list') body = `<div class="card sc"><table><thead><tr><th>Modelo</th><th>Tipo</th><th>Color</th><th>Stock total</th><th>Tallas</th></tr></thead><tbody>${f.map(p => `<tr class="cl" data-act="detail" data-id="${esc(p.id)}"><td><div class="pn"><div class="ico bl">${thumb(p)}</div><div><b>${esc(p.name)}</b><small>${esc(p.ref)}</small></div></div></td><td>${esc(p.type)}</td><td>${esc(p.color || '—')}</td><td><span class="stk ${stkCls(p)}"><b>${total(p)}</b> pares</span></td><td><span class="lk vt">Ver tallas ${ic('chev').replace('class="ic "','class="ic" style="width:12px;height:12px"')}</span></td></tr>`).join('')}</tbody></table></div>`;
  else { const [w, h] = sizeCfg[S.view]; body = `<div class="cards" style="--w:${w};--h:${h}">${f.map(p => `<div class="card pc" data-act="detail" data-id="${esc(p.id)}"><div class="ph">${thumb(p)}</div><b title="${esc(p.name)}">${esc(p.name)}</b><div class="mu" style="font-size:12px" title="${esc(p.ref)} · ${esc(p.color)}">${esc(p.ref)} · ${esc(p.color)}</div><div class="pc-f"><span class="stk ${stkCls(p)}"><b>${total(p)}</b> pares</span></div></div>`).join('')}</div>`; }
  const toggle = `<button class="btn out" data-act="toggarch">${verArch ? iconSm('box') + ' Volver al inventario' : iconSm('box') + ' Archivadas (' + S.archivados.length + ')'}</button>`;
  const acciones = verArch
    ? `<div class="menu mact">${toggle}</div>`
    : `<div class="menu mact">
    <button class="btn out" data-act="menu">${ic('list','').replace('class="ic "','class="ic" style="width:16px"')} ${cur[2]}</button>
    ${menuOpen ? `<div class="dd">${views.map(v => `<button class="${v[0] === S.view ? 'on' : ''}" data-act="setview" data-v="${v[0]}">${ic(v[1])} ${v[2]}</button>`).join('')}</div>` : ''}
    ${toggle}
    <button class="btn" data-act="add">${ic('plus')} Agregar calzado</button></div>`;
  return `<div class="head"><div>${verArch ? head('Referencias archivadas','Sin existencias · fuera del inventario activo y de ventas') : head('Inventario','Catálogo de calzado')}</div>${acciones}</div>
    <div class="search">${ic('search')}<input id="q" placeholder="Buscar por color, talla, tipo o modelo (ej. negro, 38, bota)..." value="${esc(q)}"></div>${body}`;
}
const TIPOS = ['Deportivo','Formal','Casual','Sandalia','Bota','Mocasín','Otro'];
function formModal(p) {
  const e = p || {name:'',ref:'',color:'',type:'',material:'',price:'',line:'',desc:'',photo:'',sizes:[{t:'',q:''}]};
  const row = s => `<div class="tr"><input placeholder="Talla (ej. 36)" value="${esc(s.t)}" class="st"><input type="number" min="0" placeholder="Cantidad" value="${esc(s.q)}" class="sq"><button type="button" data-act="rmsize">${ic('x')}</button></div>`;
  $('#overlay').innerHTML = `<div class="ov"><form class="modal" id="pf" novalidate><div class="mh"><div><h2>${p ? 'Editar calzado' : 'Agregar calzado'}</h2><small>Inventario · ${esc(S.cfg.biz)}</small></div><button type="button" data-act="close">${ic('x')}</button></div>
  <label>Nombre del modelo *</label><input id="f_name" placeholder="Ej. Deportivo Classic" value="${esc(e.name)}">
  <div class="r2"><div><label>Referencia *</label><input id="f_ref" placeholder="Ej. CR-001" value="${esc(e.ref)}"></div><div><label>Color</label><input id="f_color" placeholder="Ej. Negro" value="${esc(e.color)}"></div>
  <div><label>Tipo de calzado</label><select id="f_type"><option value="">Seleccionar tipo...</option>${TIPOS.map(t => `<option ${t === e.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label>Material</label><input id="f_mat" placeholder="Ej. Cuero genuino" value="${esc(e.material)}"></div>
  <div><label>Precio unitario</label><input id="f_price" type="number" min="0" placeholder="Ej. 85000" value="${esc(e.price)}"></div><div><label>Modelo / línea</label><input id="f_line" placeholder="Ej. Classic Series" value="${esc(e.line)}"></div></div>
  <label>Descripción (opcional)</label><textarea id="f_desc" rows="3" placeholder="Describe el calzado brevemente...">${esc(e.desc)}</textarea>
  <label>Fotografía del calzado</label><label class="up" style="margin:0" id="upl">${e.photo ? `<img src="${e.photo}">` : ''}${ic('up')} Subir fotografía<input type="file" accept="image/*" id="f_photo" class="hide"></label>
  <div class="head" style="margin-top:16px"><label style="margin:0">Tallas y cantidades</label><button type="button" class="lk" data-act="addsize">+ Agregar talla</button></div><div id="sizes" style="margin-top:8px">${e.sizes.map(row).join('')}</div>
  <p class="err hide" id="fe"></p><div class="mf"><button type="button" class="btn out" data-act="close">Cancelar</button><button class="btn">${p ? 'Guardar cambios' : 'Agregar calzado'}</button></div></form></div>`;
  
  let photo = e.photo;
  let photoFile = null;

  $('#f_photo').onchange = ev => {
    const file = ev.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast('Selecciona una imagen válida.');
      ev.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast('La imagen no puede superar los 5 MB.');
      ev.target.value = '';
      return;
    }

    photoFile = file;
    const preview = URL.createObjectURL(file);

    const upl = $('#upl'), fileInput = $('#f_photo');
    upl.innerHTML = `<img src="${preview}">${ic('up')} Cambiar fotografía`;
    upl.append(fileInput); // conservar el input para poder elegir otra imagen
  };

  $('#pf').onsubmit = async ev => {
    ev.preventDefault();

    const rows = [...document.querySelectorAll('#sizes .tr')];

    const sizes = rows.map(r => ({
      t: r.querySelector('.st').value.trim(),
      q: r.querySelector('.sq').value
    }));

    const d = {
      name: $('#f_name').value.trim(),
      ref: $('#f_ref').value.trim(),
      color: $('#f_color').value.trim(),
      type: $('#f_type').value,
      material: $('#f_mat').value.trim(),
      price: Number($('#f_price').value),
      line: $('#f_line').value.trim(),
      desc: $('#f_desc').value.trim()
    };

    const fe = $('#fe');

    const invalidSizes = sizes.length === 0 ||
      sizes.some(s =>
        !s.t ||
        s.q === '' ||
        !Number.isInteger(Number(s.q)) ||
        Number(s.q) < 0
      );

    const repeatedSizes =
      new Set(sizes.map(s => s.t.toLowerCase())).size !== sizes.length;

    if (
      !d.name || !d.ref || !d.type ||
      !Number.isFinite(d.price) || d.price <= 0 ||
      invalidSizes || repeatedSizes
    ) {
      fe.textContent = repeatedSizes
        ? 'No puedes registrar dos veces la misma talla.'
        : 'Completa los campos obligatorios y verifica las tallas y cantidades.';
      fe.classList.remove('hide');
      return;
    }

    if (!S.negocioId) {
      fe.textContent = 'No se encontró el negocio asociado a tu cuenta.';
      fe.classList.remove('hide');
      return;
    }

    const button = $('#pf').querySelector('button[type="submit"], button:not([type])');
    const label = p ? 'Guardar cambios' : 'Agregar calzado';
    button.disabled = true;
    button.textContent = 'Guardando...';
    fe.classList.add('hide');

    let uploadedPath = null;
    let productId = null;
    let committed = false; // true cuando los datos ya quedaron guardados en Supabase

    try {
      // Subir fotografía nueva (si se eligió una)
      if (photoFile) uploadedPath = await subirFotografia(photoFile);

      if (p) {
        // ----- EDICIÓN: producto y tallas se actualizan en una sola transacción -----
        const { error: updError } = await supabaseClient.rpc('actualizar_producto', {
          p_producto_id: p.id,
          p_nombre: d.name,
          p_referencia: d.ref,
          p_tipo: d.type,
          p_color: d.color,
          p_material: d.material,
          p_precio: d.price,
          p_linea: d.line,
          p_descripcion: d.desc,
          p_fotografia: uploadedPath || p.photoPath || null,
          p_tallas: sizes.map(s => ({ talla: s.t, cantidad: Number(s.q) }))
        });

        if (updError) throw updError;
        committed = true;

        // La base ya quedó actualizada: ahora sí se elimina la fotografía anterior
        if (uploadedPath) await eliminarFotografia(p.photoPath, p.id);

        await cargarNegocioYProductos(S.user);
        closeAll();
        toast('Calzado actualizado correctamente');
        return;
      }

      // ----- ALTA -----
      const { data: producto, error: productError } =
        await supabaseClient
          .from('productos')
          .insert({
            negocio_id: S.negocioId,
            nombre: d.name,
            referencia: d.ref,
            tipo: d.type,
            color: d.color,
            material: d.material,
            precio: d.price,
            linea: d.line,
            descripcion: d.desc,
            fotografia: uploadedPath
          })
          .select('id')
          .single();

      if (productError) throw productError;

      productId = producto.id;

      // Guardar tallas
      const inventoryRows = sizes.map(s => ({
        producto_id: productId,
        talla: s.t,
        cantidad: Number(s.q)
      }));

      const { error: sizesError } = await supabaseClient
        .from('inventario_tallas')
        .insert(inventoryRows);

      if (sizesError) throw sizesError;
      committed = true;

      // Recargar inventario
      await cargarNegocioYProductos(S.user);

      closeAll();
      toast('Calzado agregado correctamente');

    } catch (error) {
      console.error('Error al guardar producto:', error);

      // Solo se deshace lo hecho si NO llegó a guardarse completamente
      if (!committed) {
        if (productId) {
          await supabaseClient
            .from('productos')
            .delete()
            .eq('id', productId);
        }
        await eliminarArchivo(uploadedPath);
      }

      const refArch = !committed && error?.code === '23505' &&
        S.archivados.find(a => a.ref.toLowerCase() === d.ref.toLowerCase());
      fe.textContent = committed
        ? 'Los cambios se guardaron, pero no se pudo actualizar la lista. Recarga la página.'
        : refArch
          ? `La referencia «${d.ref}» ya existe en las referencias archivadas (${refArch.name}). Restáurala desde Inventario › Archivadas.`
          : mensajeError(error);
      fe.classList.remove('hide');

    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  };

}
function detail(id) {
  const p = prod(id);
  if (!p) return;
  const sm = n => ic(n).replace('class="ic "','class="ic" style="width:16px"');
  const pie = p.archived
    ? `<button class="btn" data-act="restore" data-id="${id}">${sm('reset')} Restaurar referencia</button>`
    : `<button class="btn out" data-act="edit" data-id="${id}">${sm('edit')} Editar</button><button class="btn out" data-act="archive" data-id="${id}" ${total(p) === 0 ? '' : 'disabled title="Solo se pueden archivar referencias con stock total en cero"'}>${sm('box')} Archivar</button><button class="btn red" data-act="del" data-id="${id}">${sm('trash')} Eliminar</button>`;
  $('#overlay').innerHTML = `<div class="ov" style="justify-content:flex-end;padding:0" data-act="close"><aside class="dr" data-stop><div class="h"><div><b>DETALLES DEL CALZADO</b><small>${p.archived ? 'Referencia archivada · solo consulta' : 'Consulta y gestiona existencias'}</small></div><button data-act="close">${ic('x')}</button></div>
  <div class="b"><div class="big">${thumb(p)}</div><h2 style="font-size:20px">${esc(p.name)}</h2><div class="mu" style="margin-top:4px">${esc(p.ref)}${p.archived ? ' · <span class="bd">Archivado</span>' : ''}</div>
  <div class="det"><div><small>Referencia</small><b>${esc(p.ref)}</b></div><div><small>Tipo de calzado</small><b>${esc(p.type)}</b></div><div><small>Color</small><b>${esc(p.color || '—')}</b></div><div><small>Material</small><b>${esc(p.material || '—')}</b></div><div><small>Precio</small><b>${money(p.price)}</b></div><div><small>Línea</small><b>${esc(p.line || '—')}</b></div></div>
  ${p.desc ? `<p class="mu" style="margin-bottom:14px">${esc(p.desc)}</p>` : ''}
  <div class="head" style="margin:6px 0 10px;align-items:center"><h3>Tallas y stock</h3><span class="bd">${total(p)} pares</span></div><div class="sz">${p.sizes.map(s => `<div class="${s.q <= 3 ? 'lw' : ''}"><span>Talla ${esc(s.t)}</span><b>${s.q}</b></div>`).join('')}</div></div>
  <div class="f" style="flex-wrap:wrap">${pie}</div></aside></div>`;
}

/* ---------- Ventas (RF04) ---------- */
let sel = null, vendiendo = false;
function vVentas() {
  const tot = ingreso(S.sales);
  const hist = [...S.sales].sort((a, b) => new Date(b.date) - new Date(a.date));
  const shown = hist.slice(0, 200);
  const conStock = sel ? sel.p.sizes.filter(s => s.q > 0) : [];
  return `${head('Ventas','Registra ventas de calzado')}<div class="g12 vg">
  <div class="card" style="align-self:start"><div class="ttl"><div class="ico bl" style="width:40px;height:40px">${ic('cart')}</div><div><h3 style="font-size:18px">Nueva Venta</h3><div class="sub">Selecciona modelo y talla</div></div></div>
    <form id="sf" novalidate><label>Producto</label><div class="search" style="margin:0">${ic('search')}<input id="sp" autocomplete="off" placeholder="Buscar nombre, referencia o color" value="${sel ? esc(sel.p.name + ' · ' + sel.p.ref) : ''}"><div class="sugg hide" id="sg"></div></div>
    <div id="szw" class="${sel ? '' : 'hide'}"><label>Talla</label><select id="st">${sel ? (conStock.length ? '<option value="">Seleccionar talla...</option>' + conStock.map(s => `<option value="${esc(s.t)}">Talla ${esc(s.t)} (${s.q} disp.)</option>`).join('') : '<option value="">Sin existencias disponibles</option>') : ''}</select></div>
    <label>Cantidad</label><input id="sq" type="number" min="1" step="1" placeholder="0"><label>Precio unitario</label><input id="sprc" type="number" min="0" placeholder="0.00" value="${sel ? sel.p.price : ''}">
    <p class="mu" id="stot" style="margin:12px 0 0;font-size:13px"></p><p class="err hide" id="se" style="text-align:left"></p>
    <button class="btn full" id="sb" style="margin-top:16px" disabled>Registrar Venta</button></form></div>
  <div style="display:grid;gap:16px;align-content:start"><div class="g g2" style="margin:0"><div class="card kpi"><div><small>Total ventas</small><strong>${money(tot)}</strong></div><div class="ico bl">${ic('dollar')}</div></div><div class="card kpi"><div><small>Ventas registradas</small><strong>${ventasContadas(S.sales)}</strong></div><div class="ico gr">${ic('cart')}</div></div></div>
  <div class="card"><div class="head"><div><h3 style="font-size:20px">Historial de Ventas</h3><div class="sub">Cada venta actualiza automáticamente el inventario.</div></div><span class="mu">${ic('cal')}</span></div>
  <div class="sc"><table style="margin-top:12px"><thead><tr><th>Producto</th><th>Talla</th><th class="num">Cantidad</th><th class="num">Precio unit.</th><th class="num">Total</th><th class="num">Fecha</th></tr></thead><tbody>${shown.length ? shown.map(v => { const p = prod(v.pid); return `<tr><td><div class="pn"><div class="ico bl">${ic('box','')}</div><div><b>${esc(p ? p.name : 'Eliminado')}</b><small>${esc(p ? p.ref : '')}</small></div></div></td><td>${esc(v.t)}</td><td class="num">${v.q}</td><td class="num mu">${money(v.price)}</td><td class="num"><b>${money(v.q * v.price)}</b></td><td class="num mu" style="font-size:12px">${new Date(v.date).toLocaleString('es-CO', {dateStyle:'short', timeStyle:'short'})}</td></tr>`; }).join('') : '<tr><td colspan="6"><div class="empty" style="margin:0">Aún no hay ventas registradas.</div></td></tr>'}</tbody></table></div>${hist.length > shown.length ? `<p class="mu" style="font-size:12px;margin-top:10px">Mostrando las ${shown.length} ventas más recientes de ${hist.length}.</p>` : ''}</div></div></div>`;
}
function bindVentas() {
  const sp = $('#sp'), sg = $('#sg'), chk = () => {
    const qraw = $('#sq').value, praw = $('#sprc').value;
    const qn = Number(qraw), pr = Number(praw), t = $('#st') && $('#st').value;
    const row = sel && t ? sel.p.sizes.find(s => s.t === t) : null, stock = row ? row.q : 0;
    const valid = !!row && Number.isInteger(qn) && qn > 0 && Number.isFinite(pr) && pr > 0;
    let msg = '';
    if (qraw !== '' && (!Number.isInteger(qn) || qn <= 0)) msg = 'La cantidad debe ser un número entero mayor a cero.';
    else if (praw !== '' && !(pr > 0)) msg = 'El precio unitario debe ser mayor a cero.';
    else if (valid && qn > stock) msg = `Solo hay ${stock} pares disponibles en la talla ${t}.`;
    $('#stot').innerHTML = valid && !msg ? `Valor total: <b style="color:var(--tx)">${money(qn * pr)}</b>` : '';
    $('#se').textContent = msg; $('#se').classList.toggle('hide', !msg);
    $('#sb').disabled = !valid || !!msg || vendiendo;
  };
  sp.oninput = () => { sel = null; const v = sp.value.toLowerCase(); const r = S.prods.filter(p => [p.name, p.ref, p.color].join(' ').toLowerCase().includes(v));
    sg.innerHTML = r.map(p => `<div data-pid="${esc(p.id)}"><b>${esc(p.name)}</b> <span class="mu">${esc(p.ref)} · ${esc(p.color)} · ${money(p.price)}</span></div>`).join('') || '<div class="mu">Sin resultados</div>'; sg.classList.remove('hide'); $('#szw').classList.add('hide'); chk(); };
  sp.onfocus = sp.oninput;
  sg.onmousedown = e => { const d = e.target.closest('[data-pid]'); if (!d) return; sel = {p: prod(d.dataset.pid)}; const qv = $('#sq').value; render(); $('#sq').value = qv; };
  ['sq','sprc'].forEach(i => $('#' + i).oninput = chk); if ($('#st')) $('#st').onchange = chk;
  sp.onblur = () => setTimeout(() => sg.classList.add('hide'), 150);

  $('#sf').onsubmit = async e => {
    e.preventDefault();
    if (vendiendo) return;

    const t = $('#st') ? $('#st').value : '', qn = Number($('#sq').value), pr = Number($('#sprc').value);
    const row = sel && t ? sel.p.sizes.find(s => s.t === t) : null;
    if (!row || !Number.isInteger(qn) || qn <= 0 || !(pr > 0) || qn > row.q) { chk(); return; }

    vendiendo = true;
    $('#sb').disabled = true;
    $('#sb').textContent = 'Registrando...';
    const pid = sel.p.id;
    let registrada = false;

    try {
      // Una sola transacción en la base: venta + detalle + descuento de inventario
      const { error } = await supabaseClient.rpc('registrar_venta', {
        p_negocio_id: S.negocioId,
        p_items: [{ producto_id: pid, talla: t, cantidad: qn, precio_unitario: pr }]
      });
      if (error) throw error;
      registrada = true;

      await cargarDatos(S.user);
      const p = prod(pid);
      const bajo = p ? low(p) : false;
      sel = null; vendiendo = false; render();
      toast(bajo && S.cfg.alerts ? 'Venta registrada · ¡Stock bajo en este modelo!' : 'Venta registrada y inventario actualizado');

    } catch (error) {
      console.error('Error al registrar la venta:', error);
      vendiendo = false;

      if (registrada) {
        sel = null; render();
        toast('La venta se registró, pero no se pudo actualizar la pantalla. Recarga la página.');
        return;
      }

      // Refrescar existencias reales y conservar lo que el usuario escribió
      try { await cargarDatos(S.user); } catch {}
      const p = prod(pid);
      sel = p ? {p} : null;
      render();
      if (sel && $('#st')) {
        $('#st').value = t; $('#sq').value = qn; $('#sprc').value = pr;
        $('#sq').dispatchEvent(new Event('input'));
      }
      if ($('#se')) { $('#se').textContent = mensajeError(error); $('#se').classList.remove('hide'); }
      toast('No se pudo registrar la venta');
    }
  };
}

/* ---------- Estadísticas (RF05) ---------- */

/* ---------- Estadísticas (RF05) ---------- */
function vEstadisticas() {
  const kg = (bg, fg, t, v, s, i) =>
    `<div class="kg" style="background:${bg}">
      <div><small>${t}</small><strong>${v}</strong><small>${s}</small></div>
      <div class="ico" style="color:${fg}">${ic(i)}</div>
    </div>`;

  const sales = S.sales, hasSales = sales.length > 0;
  const empty = `<div class="empty">Aún no hay ventas registradas. Las estadísticas aparecerán cuando se registren las primeras ventas de calzado.</div>`;

  const ingresos = ingreso(sales);
  const pares = sales.reduce((a, v) => a + v.q, 0);

  // Crecimiento: últimos 30 días frente a los 30 días anteriores
  const DAY = 864e5, now = Date.now();
  const ventana = (desde, hasta) => ingreso(sales.filter(v => {
    const t = new Date(v.date).getTime();
    return t > now - hasta * DAY && t <= now - desde * DAY;
  }));
  const actual = ventana(0, 30), previo = ventana(30, 60);
  const crec = previo > 0 ? (actual - previo) / previo * 100 : null;
  const crecTxt = crec === null ? '—' : (crec > 0 ? '+' : '') + crec.toLocaleString('es-CO', {maximumFractionDigits: 1}) + ' %';
  const crecSub = crec === null ? 'Sin datos para comparar' : 'Últimos 30 días vs. 30 días anteriores';

  // Productos más vendidos (por pares)
  const porProd = {};
  sales.forEach(v => {
    const p = prod(v.pid);
    if (!porProd[v.pid]) porProd[v.pid] = {n: p ? p.name : 'Producto eliminado', q: 0};
    porProd[v.pid].q += v.q;
  });
  const top = Object.values(porProd).sort((a, b) => b.q - a.q).slice(0, 5);
  const topMax = top.length ? top[0].q : 1;

  // Ventas por tipo de calzado (por pares)
  const porTipo = {};
  sales.forEach(v => { const p = prod(v.pid), k = (p && p.type) || 'Sin tipo'; porTipo[k] = (porTipo[k] || 0) + v.q; });
  const tipos = Object.entries(porTipo).sort((a, b) => b[1] - a[1]);
  const COLORS = ['#2563eb', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];
  let acc = 0;
  const stops = tipos.map(([, n], i) => { const desde = acc; acc += n / pares * 100; return `${COLORS[i % COLORS.length]} ${desde}% ${acc}%`; }).join(',');
  const leyenda = tipos.map(([n, c], i) => `<span><b style="background:${COLORS[i % COLORS.length]}"></b>${esc(n)} · ${c} (${Math.round(c / pares * 100)} %)</span>`).join('');

  // Ingresos de los últimos 6 meses
  const meses = [...Array(6)].map((_, i) => { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); d.setMonth(d.getMonth() - (5 - i)); return d; });
  const mvals = meses.map(m => ingreso(sales.filter(v => { const d = new Date(v.date); return d.getFullYear() === m.getFullYear() && d.getMonth() === m.getMonth(); })));
  const mlbl = meses.map(m => m.toLocaleDateString('es-CO', {month: 'short'}).replace('.', ''));
  const mttl = meses.map((m, i) => `${m.toLocaleDateString('es-CO', {month: 'long', year: 'numeric'})}: ${money(mvals[i])}`);

  return `
    ${head('Estadísticas', 'Análisis de calzado')}

    <div class="g g3">
      ${kg('linear-gradient(135deg,#155dfc,#1447e6)', '#155dfc', 'Ingresos totales', money(ingresos), hasSales ? `${ventasContadas(sales)} ventas registradas` : 'Sin registros', 'dollar')}
      ${kg('linear-gradient(135deg,#00a63e,#008236)', '#00a63e', 'Pares vendidos', pares.toLocaleString('es-CO'), hasSales ? 'Unidades vendidas' : 'Sin registros', 'cart')}
      ${kg('linear-gradient(135deg,#9810fa,#8200db)', '#9810fa', 'Crecimiento', crecTxt, crecSub, 'chart')}
    </div>

    <div class="g g2">
      <div class="card">
        <h3>Productos más vendidos</h3><div class="sub">Por pares vendidos</div>
        ${hasSales ? `<div style="margin-top:12px">${top.map(t => `<div class="hb"><span title="${esc(t.n)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.n)}</span><div style="flex:1;min-width:0"><i style="width:${Math.max(3, t.q / topMax * 100)}%"></i></div><b style="color:var(--tx)">${t.q}</b></div>`).join('')}</div>` : empty}
      </div>

      <div class="card">
        <h3>Ventas por tipo de calzado</h3><div class="sub">Participación por pares vendidos</div>
        ${hasSales ? `<div class="pie" style="background:conic-gradient(${stops})"></div><div class="leg">${leyenda}</div>` : empty}
      </div>
    </div>

    <div class="card">
      <h3>Ingresos mensuales</h3><div class="sub">Últimos 6 meses</div>
      ${hasSales ? barChart(mvals, mlbl, mttl) : empty}
    </div>
  `;
}


/* ---------- Liquidaciones (RF07) ---------- */
let liq = null, liqGuardando = false;
const PORC_PCT = 21.83; // RQ06: 21,83 % (coincide con el valor por defecto de liquidaciones.porcentaje)
function vLiquidaciones() {
  const rec = liq && liq.rec; // si ya se guardó, se muestran los valores reales de la base
  const rVal = rec ? rec.val : liq ? liq.v * PORC : 0;
  const rGen = rec ? rec.v : liq ? liq.v : 0;
  const rPct = rec ? rec.pct : PORC_PCT;
  const fmtPct = n => n.toLocaleString('es-CO', {maximumFractionDigits: 2});
  const res = liq ? `<div class="tot"><small class="mu">Valor de la liquidación</small><strong>${money(rVal)}</strong></div><div class="ln"><span class="mu">Empleado</span><b>${esc(rec ? rec.n : liq.n)}</b></div><div class="ln"><span class="mu">Valor total trabajado o generado</span><b>${money(rGen)}</b></div><div class="ln"><span class="mu">Porcentaje aplicado</span><b>${fmtPct(rPct)} %</b></div><div class="ln" style="border:0"><span class="mu">Cálculo</span><span>${money(rGen)} × ${(rPct / 100).toLocaleString('es-CO', {maximumFractionDigits: 4})}</span></div>
    ${liq.saved ? '<p class="t-ok" style="text-align:center;margin-top:14px">✓ Liquidación guardada en el historial</p>' : '<p class="mu" style="text-align:center;font-size:12px;margin-top:10px">Cálculo previo: el valor definitivo lo calcula la base de datos al guardar.</p><button type="button" class="btn full" style="margin-top:14px" data-act="liqsave">Guardar liquidación</button>'}`
    : `<div class="res"><div class="ico">${ic('calc')}</div><h4>Aún no hay un cálculo</h4><p>Completa el formulario y pulsa "Calcular liquidación" para ver el resultado.</p></div>`;
  const hist = S.liqs.length
    ? `<div class="sc"><table style="margin-top:12px"><thead><tr><th>Empleado</th><th class="num">Valor generado</th><th class="num">Porcentaje</th><th class="num">Liquidación</th><th class="num">Fecha</th><th></th></tr></thead><tbody>${S.liqs.map(l => `<tr><td><b>${esc(l.n)}</b></td><td class="num">${money(l.v)}</td><td class="num mu">${l.pct.toLocaleString('es-CO', {maximumFractionDigits: 2})} %</td><td class="num"><b>${money(l.val)}</b></td><td class="num mu" style="font-size:12px">${new Date(l.date).toLocaleString('es-CO', {dateStyle:'short', timeStyle:'short'})}</td><td class="num"><button type="button" class="btn out" style="min-height:34px;padding:6px 10px" data-act="liqdel" data-id="${esc(l.id)}" title="Eliminar liquidación" aria-label="Eliminar liquidación de ${esc(l.n)}">${ic('trash').replace('class="ic "','class="ic" style="width:16px"')}</button></td></tr>`).join('')}</tbody></table></div>`
    : '<div class="empty">Aún no hay liquidaciones guardadas.</div>';
  return `${head('Liquidaciones','Calcula la liquidación de un empleado')}<div class="g g2"><form class="card" id="lf" novalidate><div class="ttl"><div class="ico bl" style="width:40px;height:40px">${ic('calc')}</div><div><h3>Nueva liquidación</h3><div class="sub">Ingresa los datos del empleado</div></div></div>
  <label>Nombre del empleado</label><input id="ln" list="empl" autocomplete="off" placeholder="Ej. María Pérez" value="${liq ? esc(liq.n) : ''}"><datalist id="empl">${S.emps.map(e => `<option value="${esc(e.nombre)}"></option>`).join('')}</datalist><label>Valor total trabajado o generado (COP)</label><input id="lv" type="number" min="0" placeholder="Ej. 5.000.000" value="${liq ? liq.v : ''}">
  <div class="row" style="background:var(--soft);padding:11px 14px;justify-content:flex-start;color:var(--pr);font-size:13px">${ic('pct').replace('class="ic "','class="ic" style="width:16px"')} Porcentaje aplicado: <b>21,83 %</b></div><p class="err hide" id="le" style="text-align:left"></p>
  <div style="display:flex;gap:10px;margin-top:16px"><button class="btn" style="flex:1">Calcular liquidación</button><button type="button" class="btn out" data-act="liqreset">${ic('reset').replace('class="ic "','class="ic" style="width:16px"')} Limpiar</button></div></form>
  <div class="card"><div class="ttl"><div class="ico gr" style="width:40px;height:40px">${ic('check')}</div><div><h3>Resultado</h3><div class="sub">Detalle del cálculo</div></div></div>${res}</div></div>
  <div class="card"><div class="head"><div><h3 style="font-size:20px">Historial de liquidaciones</h3><div class="sub">Liquidaciones guardadas</div></div><span class="mu">${ic('cal')}</span></div>${hist}</div>`;
}

/* ---------- Configuración (RF06) ---------- */
let draft = null;
function vConfiguracion() {
  const c = draft || (draft = {...S.cfg});
  return `${head('Configuración','Configuración de StockFlex')}<div class="g g2"><div class="card"><div class="ttl"><div class="ico bl">${ic('store')}</div><h3>Información del Negocio</h3></div><label>Nombre del negocio</label><input id="c_biz" value="${esc(c.biz)}"><label>Tipo de negocio</label><select id="c_type">${['Calzado','Ropa','Accesorios','Otro'].map(t => `<option ${t === c.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  <div class="card"><div class="ttl"><div class="ico gr">${ic('user')}</div><h3>Perfil de Usuario</h3></div><label>Nombre completo</label><input id="c_name" placeholder="Tu nombre completo" value="${esc(c.name)}"><label>Correo electrónico</label><input id="c_mail" type="email" placeholder="correo@ejemplo.com" value="${esc(c.email)}" readonly title="Es el correo autorizado de la cuenta y no se puede cambiar aquí"></div>
  <div class="card"><div class="ttl"><div class="ico pu">${ic('bell')}</div><h3>Notificaciones</h3></div><div class="row"><div><b>Alertas de stock bajo</b><small>Recibe avisos cuando un producto tenga poco inventario</small></div><button type="button" class="tg ${c.alerts ? 'on' : ''}" data-act="tgl" aria-label="Alertas de stock bajo"></button></div></div>
  <div class="card"><div class="ttl"><div class="ico or2">${ic('pal')}</div><h3>Apariencia</h3></div><label>Tema de la aplicación</label><div class="r2" style="gap:14px"><button class="th ${c.theme === 'light' ? 'on' : ''}" data-act="theme" data-t="light"><i></i>Claro<small>${c.theme === 'light' ? 'Activo' : ''}</small></button><button class="th d ${c.theme === 'dark' ? 'on' : ''}" data-act="theme" data-t="dark"><i></i>Oscuro<small>${c.theme === 'dark' ? 'Activo' : ''}</small></button></div><p class="mu" style="font-size:11px;margin-top:8px">El tema se aplica inmediatamente a toda la aplicación</p></div></div>
  <div style="text-align:right"><button class="btn" data-act="savecfg">Guardar cambios</button></div>`;
}
const readCfg = () => { if (!$('#c_biz')) return; Object.assign(draft, {biz:$('#c_biz').value.trim() || 'CRIATTOS', type:$('#c_type').value, name:$('#c_name').value.trim(), email:$('#c_mail').value.trim()}); };

/* ---------- Render / router ---------- */
const route = () => (location.hash.replace('#/', '') || 'dashboard');
const views = {dashboard:vDashboard, inventario:vInventario, ventas:vVentas, estadisticas:vEstadisticas, liquidaciones:vLiquidaciones, configuracion:vConfiguracion};
function render() {
  document.documentElement.dataset.theme = (draft && route() === 'configuracion') ? draft.theme : S.cfg.theme;
  const logged = !!S.user; $('#login').classList.toggle('hide', logged); $('#app').classList.toggle('hide', !logged);
  document.querySelectorAll('.bizname').forEach(e => e.textContent = S.cfg.biz);
  if (!logged) return;
  const r = views[route()] ? route() : 'dashboard';
  $('#nav').innerHTML = NAV.map(n => `<a href="#/${n[0]}" class="${n[0] === r ? 'on' : ''}">${ic(n[2])}${n[1]}</a>`).join('');
  $('#view').innerHTML = views[r]();
  if (r === 'ventas') bindVentas();
  if (r === 'inventario') { const i = $('#q'); i.oninput = () => { q = i.value; const pos = i.selectionStart; render(); const n = $('#q'); n.focus(); n.setSelectionRange(pos, pos); }; }
  if (r === 'liquidaciones') $('#lf').onsubmit = e => { e.preventDefault(); const n = $('#ln').value.trim(), v = +$('#lv').value;
    if (!n || !(v > 0)) { $('#le').textContent = 'Ingresa el nombre del empleado y un valor mayor a cero.'; $('#le').classList.remove('hide'); return; } liq = {n, v}; render(); };
  const u = S.user; $('#uName').textContent = S.cfg.name || u.name; $('#uMail').textContent = S.cfg.email || u.email; $('#uAv').textContent = ($('#uName').textContent.split(' ').map(w => w[0]).join('').slice(0, 2) || 'UG').toUpperCase();
  $('#side').classList.remove('open');
}
const closeAll = () => $('#overlay').innerHTML = '';
// Si una fotografía no carga (archivo borrado, bucket privado, URL inválida) se muestra el ícono de calzado
document.addEventListener('error', e => {
  const img = e.target;
  if (img && img.tagName === 'IMG' && img.hasAttribute('data-photo')) img.outerHTML = ic('bag');
}, true);
window.addEventListener('hashchange', () => { draft = null; menuOpen = false; render(); });

document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) { if (menuOpen && !e.target.closest('.menu')) { menuOpen = false; render(); } return; }
  const act = a.dataset.act, id = a.dataset.id;
  if (act === 'close') { if (a.classList.contains('ov') && e.target.closest('[data-stop]')) return; closeAll(); }
  else if (act === 'detail') detail(id);
  else if (act === 'add') formModal();
  else if (act === 'edit') { const pe = prod(id); if (pe && !pe.archived) formModal(pe); }
  else if (act === 'del') eliminarProducto(id);
  else if (act === 'menu') { menuOpen = !menuOpen; render(); }
  else if (act === 'setview') { S.view = a.dataset.v; menuOpen = false; save(); render(); }
  else if (act === 'addsize') $('#sizes').insertAdjacentHTML('beforeend', `<div class="tr"><input placeholder="Talla (ej. 36)" class="st"><input type="number" min="0" placeholder="Cantidad" class="sq"><button type="button" data-act="rmsize">${ic('x')}</button></div>`);
  else if (act === 'rmsize') { if (document.querySelectorAll('#sizes .tr').length > 1) a.closest('.tr').remove(); }
  else if (act === 'liqreset') { liq = null; render(); }
  else if (act === 'tgl') { readCfg(); draft.alerts = !draft.alerts; render(); }
  else if (act === 'theme') { readCfg(); draft.theme = a.dataset.t; render(); }
  else if (act === 'savecfg') guardarConfiguracion();
  else if (act === 'liqsave') guardarLiquidacion();
  else if (act === 'liqdel') eliminarLiquidacion(id);
  else if (act === 'toggarch') { verArch = !verArch; q = ''; menuOpen = false; render(); }
  else if (act === 'archive') cambiarArchivado(id, true);
  else if (act === 'restore') cambiarArchivado(id, false);
});


/* ---------- Login con Supabase ---------- */


/* ---------- Conexión de inventario con Supabase ---------- */

/* ---------- Conexión con Supabase: datos del negocio ---------- */

const BUCKET = 'stockflex-productos';

// Traduce errores de Supabase/PostgREST a mensajes claros para el usuario
function mensajeError(error) {
  const msg = error?.message || '';
  if (error?.code === 'PGRST202') return 'Falta instalar en Supabase las funciones SQL de StockFlex. Ejecuta el script supabase_stockflex_funciones.sql y vuelve a intentar.';
  if (error?.code === '23505') return 'Ya existe un registro con esos datos (por ejemplo, una referencia repetida).';
  if (error?.code === '23503') return 'La operación no se puede completar porque el registro está relacionado con otros datos.';
  if (error?.code === '42501') return 'No tienes permiso para realizar esta operación.';
  if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) return 'No hay conexión con el servidor. Verifica tu internet.';
  return msg || 'Ocurrió un error inesperado.';
}

// Lee todas las filas de una consulta paginando de 1000 en 1000 (límite por defecto de Supabase)
async function fetchAll(factory, pageSize = 1000) {
  const rows = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await factory().range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < pageSize) break;
  }
  return rows;
}

// Columnas que se leen de liquidaciones (valor_liquidacion es GENERATED ALWAYS: lo calcula PostgreSQL)
const LIQ_COLS = 'id, valor_generado, porcentaje, valor_liquidacion, fecha, empleados(nombre)';

// Convierte una fila de Supabase en el formato de la aplicación (sin recalcular nada en el cliente)
const mapLiq = l => ({
  id: l.id,
  n: l.empleados?.nombre || '—',
  v: Number(l.valor_generado),
  pct: Number(l.porcentaje),
  val: Number(l.valor_liquidacion),
  date: l.fecha
});

async function cargarLiquidaciones() {
  const rows = await fetchAll(() =>
    supabaseClient
      .from('liquidaciones')
      .select(LIQ_COLS)
      .order('fecha', { ascending: false })
      .order('id')
  );

  S.liqs = rows.map(mapLiq);
}

// Carga negocio, inventario, ventas, configuración, perfil, empleados y liquidaciones (sin dibujar)
async function cargarDatos(user) {
  // Buscar el negocio asociado al administrador
  const { data: negocio, error: errorNegocio } =
    await supabaseClient
      .from('negocios')
      .select('id, nombre, tipo')
      .eq('propietario', user.id)
      .single();

  if (errorNegocio || !negocio) {
    console.error('Error al consultar el negocio:', errorNegocio);
    throw new Error('No se encontró el negocio asociado a esta cuenta.');
  }

  S.negocioId = negocio.id;
  S.cfg.biz = negocio.nombre;
  S.cfg.type = negocio.tipo || 'Calzado';

  let productos, ventas, configuracion, perfil, empleados;

  try {
    let rConfig, rPerfil;

    [productos, ventas, rConfig, rPerfil, empleados] = await Promise.all([
      // Productos y sus cantidades por talla
      fetchAll(() =>
        supabaseClient
          .from('productos')
          .select(`
            id,
            negocio_id,
            nombre,
            referencia,
            tipo,
            color,
            material,
            precio,
            linea,
            descripcion,
            fotografia,
            archivado,
            creado_en,
            inventario_tallas (
              id,
              talla,
              cantidad
            )
          `)
          .eq('negocio_id', negocio.id)
          .order('creado_en', { ascending: false })
          .order('id')
      ),

      // Historial de ventas con sus detalles
      fetchAll(() =>
        supabaseClient
          .from('ventas')
          .select('id, fecha, detalle_ventas(id, producto_id, talla, cantidad, precio_unitario)')
          .eq('negocio_id', negocio.id)
          .order('fecha', { ascending: false })
          .order('id')
      ),

      supabaseClient
        .from('configuracion')
        .select('alertas_stock, tema')
        .eq('negocio_id', negocio.id)
        .maybeSingle(),

      supabaseClient
        .from('perfiles')
        .select('nombre, correo')
        .eq('id', user.id)
        .maybeSingle(),

      fetchAll(() =>
        supabaseClient
          .from('empleados')
          .select('id, nombre')
          .eq('negocio_id', negocio.id)
          .order('nombre')
      ),

      cargarLiquidaciones()
    ]);

    if (rConfig.error) throw rConfig.error;
    if (rPerfil.error) throw rPerfil.error;
    configuracion = rConfig.data;
    perfil = rPerfil.data;

  } catch (error) {
    console.error('Error al cargar los datos del negocio:', error);
    throw new Error('No se pudieron cargar los datos del negocio. ' + mensajeError(error));
  }

  // Configuración y perfil
  S.cfg.alerts = configuracion?.alertas_stock ?? true;
  S.cfg.theme = configuracion?.tema || S.cfg.theme;
  S.cfg.name = perfil?.nombre || '';
  S.cfg.email = perfil?.correo || user.email || '';
  save();

  S.emps = empleados;

  // Convertir los datos de Supabase al formato de la aplicación
  const todos = (productos || []).map(p => {
    const foto = p.fotografia || '';

    const fotoUrl = foto.startsWith('http')
      ? foto
      : foto
        ? supabaseClient.storage
            .from(BUCKET)
            .getPublicUrl(foto).data.publicUrl
        : '';

    return {
      id: p.id,
      negocioId: p.negocio_id,
      name: p.nombre,
      ref: p.referencia,
      type: p.tipo,
      color: p.color || '',
      material: p.material || '',
      price: Number(p.precio || 0),
      line: p.linea || '',
      desc: p.descripcion || '',
      photo: fotoUrl,
      photoPath: foto,
      archived: !!p.archivado,
      sizes: (p.inventario_tallas || []).map(s => ({
        id: s.id,
        t: s.talla,
        q: Number(s.cantidad)
      })).sort((x, y) => String(x.t).localeCompare(String(y.t), 'es', {numeric: true}))
    };
  });

  // Los archivados salen del inventario activo, del dashboard y del selector de ventas,
  // pero se conservan para el historial, las estadísticas y la sección de archivadas.
  S.prods = todos.filter(p => !p.archived);
  S.archivados = todos.filter(p => p.archived);

  // Una fila por línea de venta (cada venta puede tener varias)
  S.sales = [];
  (ventas || []).forEach(v => (v.detalle_ventas || []).forEach(d => S.sales.push({
    id: v.id,
    did: d.id,
    pid: d.producto_id,
    t: d.talla,
    q: Number(d.cantidad),
    price: Number(d.precio_unitario),
    date: v.fecha
  })));
}

async function cargarNegocioYProductos(user) {
  await cargarDatos(user);
  render();
}

/* ----- Fotografías (Supabase Storage) ----- */

async function subirFotografia(file) {
  const porTipo = {'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif'};
  const ext = porTipo[file.type] ||
    (file.name.split('.').pop() || 'img').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'img';
  const path = `${S.negocioId}/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabaseClient
    .storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) throw error;
  return path;
}

// Elimina un archivo de Storage (ignora URLs externas). Nunca lanza error.
async function eliminarArchivo(path) {
  if (!path || /^https?:/i.test(path)) return;
  try {
    const { error } = await supabaseClient.storage.from(BUCKET).remove([path]);
    if (error) console.warn('No se pudo eliminar la fotografía:', error);
  } catch (error) {
    console.warn('No se pudo eliminar la fotografía:', error);
  }
}

// Elimina una fotografía solo si ningún otro producto la sigue utilizando
async function eliminarFotografia(path, exceptoId) {
  if (!path || [...S.prods, ...S.archivados].some(x => x.id !== exceptoId && x.photoPath === path)) return;
  await eliminarArchivo(path);
}

/* ----- Eliminación de productos ----- */

let eliminando = false;
async function eliminarProducto(id) {
  const p = prod(id);
  if (!p || eliminando) return;

  if (p.archived) { toast('Las referencias archivadas no se eliminan. Puedes restaurarla desde Inventario › Archivadas.'); return; }
  if (S.sales.some(v => v.pid === id)) {
    toast(`No se puede eliminar «${p.name}» porque tiene ventas en el historial. Deja sus existencias en 0 y archívalo.`);
    return;
  }

  if (!confirm(`¿Eliminar «${p.name}» del inventario?\nSe borrarán también sus tallas y existencias. Esta acción no se puede deshacer.`)) return;

  eliminando = true;
  try {
    const { data, error } = await supabaseClient
      .from('productos')
      .delete()
      .eq('id', id)
      .select('id');

    if (error) {
      // detalle_ventas -> productos no tiene ON DELETE CASCADE: se protege el historial de ventas
      if (error.code === '23503') {
        throw new Error(`No se puede eliminar «${p.name}» porque tiene ventas registradas en el historial. Si ya no lo vendes, deja sus existencias en 0 y archívalo.`);
      }
      throw error;
    }

    if (!data || !data.length) {
      throw new Error('No se encontró el producto o no tienes permiso para eliminarlo.');
    }

    // El producto ya no existe: se elimina su fotografía
    await eliminarFotografia(p.photoPath, id);

    await cargarNegocioYProductos(S.user);
    closeAll();
    toast('Calzado eliminado correctamente');

  } catch (error) {
    console.error('Error al eliminar producto:', error);
    toast(mensajeError(error));
  } finally {
    eliminando = false;
  }
}

/* ----- Archivado y restauración de productos ----- */
// La base de datos (triggers + funciones) es la que impide archivar con existencias y operar sobre archivados;
// aquí solo se validan las mismas reglas para dar un mensaje claro antes de llamar a Supabase.

let archivando = false;
async function cambiarArchivado(id, archivar) {
  const p = prod(id);
  if (!p || archivando) return;

  if (archivar) {
    if (p.archived) return;
    if (total(p) !== 0) { toast('Solo se pueden archivar referencias con stock total en cero.'); return; }
    if (!confirm(`¿Archivar «${p.name}»?\nDejará de aparecer en el inventario activo y en el selector de ventas.\nSe conservan fotografía, tallas, información e historial de ventas. Podrás restaurarla desde Inventario › Archivadas.`)) return;
  } else if (!p.archived) return;

  archivando = true;
  try {
    const { data, error } = await supabaseClient
      .from('productos')
      .update({ archivado: archivar })
      .eq('id', id)
      .select('id');

    if (error) throw error;
    if (!data || !data.length) throw new Error('No se encontró el producto o no tienes permiso para modificarlo.');

    if (archivar && sel && sel.p.id === id) sel = null; // limpiar el selector de ventas

    try {
      await cargarNegocioYProductos(S.user);
    } catch (e) {
      console.error(e);
      closeAll();
      toast('El cambio se guardó, pero no se pudo actualizar la pantalla. Recarga la página.');
      return;
    }
    closeAll();
    toast(archivar ? 'Referencia archivada' : 'Referencia restaurada al inventario');

  } catch (error) {
    console.error('Error al cambiar el estado de archivado:', error);
    toast(mensajeError(error));
  } finally {
    archivando = false;
  }
}

/* ----- Eliminación individual de liquidaciones ----- */

let liqEliminando = false;
async function eliminarLiquidacion(id) {
  const l = S.liqs.find(x => String(x.id) === String(id));
  if (!l || liqEliminando) return;

  const fecha = new Date(l.date).toLocaleString('es-CO', {dateStyle: 'short', timeStyle: 'short'});
  const pct = l.pct.toLocaleString('es-CO', {maximumFractionDigits: 2});
  if (!confirm(`¿Eliminar esta liquidación del historial?\n\nEmpleado: ${l.n}\nValor generado: ${money(l.v)}\nPorcentaje: ${pct} %\nLiquidación: ${money(l.val)}\nFecha: ${fecha}\n\nSolo se elimina este registro: el empleado y sus demás liquidaciones no se modifican. Esta acción no se puede deshacer.`)) return;

  liqEliminando = true;
  try {
    // Se elimina únicamente la fila seleccionada de liquidaciones (RLS decide si el usuario puede hacerlo)
    const { data, error } = await supabaseClient
      .from('liquidaciones')
      .delete()
      .eq('id', l.id)
      .select('id');

    if (error) throw error;
    if (!data || !data.length) throw new Error('No se pudo eliminar la liquidación: no existe o no tienes permiso (revisa la política DELETE de la tabla liquidaciones).');

    // Si era la que se acaba de guardar y aparece en el panel de resultado, se limpia ese panel
    if (liq && liq.rec && String(liq.rec.id) === String(l.id)) liq = null;

    try { await cargarLiquidaciones(); }
    catch (e) { console.error(e); S.liqs = S.liqs.filter(x => String(x.id) !== String(l.id)); }

    toast('Liquidación eliminada');

  } catch (error) {
    console.error('Error al eliminar la liquidación:', error);
    toast(mensajeError(error));
  } finally {
    liqEliminando = false;
    render();
  }
}

/* ----- Configuración (negocios + configuracion + perfiles) ----- */

async function guardarConfiguracion() {
  readCfg();
  if (!draft || !S.negocioId || !S.user) return;

  const btn = document.querySelector('[data-act="savecfg"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }

  try {
    const r1 = await supabaseClient
      .from('negocios')
      .update({ nombre: draft.biz, tipo: draft.type })
      .eq('id', S.negocioId)
      .select('id');
    if (r1.error) throw r1.error;
    if (!r1.data || !r1.data.length) throw new Error('No se pudo actualizar la información del negocio.');

    const r2 = await supabaseClient
      .from('configuracion')
      .upsert({ negocio_id: S.negocioId, alertas_stock: draft.alerts, tema: draft.theme }, { onConflict: 'negocio_id' });
    if (r2.error) throw r2.error;

    // El correo del perfil es siempre el de la cuenta autenticada (no se edita)
    const r3 = await supabaseClient
      .from('perfiles')
      .upsert({ id: S.user.id, nombre: draft.name || null, correo: S.user.email }, { onConflict: 'id' });
    if (r3.error) throw r3.error;

    draft.email = S.user.email;
    S.cfg = { ...draft };
    save();
    toast('Cambios guardados');
    render();

  } catch (error) {
    console.error('Error al guardar la configuración:', error);
    toast(mensajeError(error));
    if (btn) { btn.disabled = false; btn.textContent = 'Guardar cambios'; }
  }
}

/* ----- Liquidaciones (empleados + liquidaciones) ----- */

async function guardarLiquidacion() {
  if (!liq || liq.saved || liqGuardando || !S.negocioId) return;

  liqGuardando = true;
  const btn = document.querySelector('[data-act="liqsave"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }

  const norm = s => s.replace(/\s+/g, ' ').trim().toLowerCase();
  let guardada = false;

  try {
    const nombre = liq.n.replace(/\s+/g, ' ').trim();

    // Relacionar con el empleado existente (sin duplicarlo) o crearlo
    let emp = S.emps.find(e => norm(e.nombre) === norm(nombre));
    if (!emp) {
      const { data, error } = await supabaseClient
        .from('empleados')
        .insert({ negocio_id: S.negocioId, nombre })
        .select('id, nombre')
        .single();
      if (error) throw error;
      emp = data;
      S.emps.push(emp);
    }

    // Regla de negocio RQ06: 21,83 %. valor_liquidacion NO se envía: es una columna
    // generada y PostgreSQL la calcula; se recupera el registro tal como quedó guardado.
    const { data: fila, error } = await supabaseClient
      .from('liquidaciones')
      .insert({
        empleado_id: emp.id,
        valor_generado: liq.v,
        porcentaje: PORC_PCT
      })
      .select(LIQ_COLS)
      .single();
    if (error) throw error;

    guardada = true;
    liq.saved = true;
    liq.rec = mapLiq(fila); // valores reales guardados en la base

    // Control: el cálculo previo debe coincidir con el generado por PostgreSQL
    if (Math.abs(liq.rec.val - liq.v * PORC) > 1) {
      console.warn('La liquidación calculada en pantalla difiere de la generada por la base:', liq.v * PORC, liq.rec.val);
    }

    try { await cargarLiquidaciones(); } catch (e) { console.error(e); }
    toast('Liquidación guardada');

  } catch (error) {
    console.error('Error al guardar la liquidación:', error);
    toast(mensajeError(error));
  } finally {
    liqGuardando = false;
    render();
  }
}

// Limpia todos los datos en memoria al cerrar sesión
function limpiarSesion() {
  Object.assign(S, { user: null, negocioId: null, prods: [], archivados: [], sales: [], emps: [], liqs: [] });
  liq = null; sel = null; draft = null; menuOpen = false; verArch = false; q = '';
  closeAll();
}


// Cliente de Supabase
const supabaseClient = window.stockflexSupabase;

// Correo autorizado para StockFlex
const ADMIN_EMAIL = 'esneidercriado20@gmail.com';

// Configuración de iconos
$('#logoIc').innerHTML = ic('box');
$('#burger').innerHTML = ic('menu');

$('#logout').innerHTML = ic('out').replace(
  'class="ic "',
  'class="ic" style="width:16px"'
);

$('#eye').innerHTML = ic('eye').replace(
  'class="ic "',
  'class="ic" style="width:16px"'
);

// Mostrar u ocultar contraseña
$('#eye').onclick = () => {
  $('#pass').type =
    $('#pass').type === 'password' ? 'text' : 'password';
};

// Menú lateral
$('#burger').onclick = () => {
  $('#side').classList.toggle('open');
};

// Mostrar errores
const err = message => {
  $('#loginErr').textContent = message;
  $('#loginErr').classList.remove('hide');
};

// Limpiar errores
const clearLoginError = () => {
  $('#loginErr').textContent = '';
  $('#loginErr').classList.add('hide');
};

// Ingresar al sistema

const enter = async user => {
  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL) {
    limpiarSesion();
    render();
    return;
  }

  // Supabase puede emitir SIGNED_IN varias veces (login, volver a la pestaña):
  // si la sesión ya está cargada no se vuelven a pedir los datos.
  if (S.user && S.user.id === user.id) return;

  S.user = {
    id: user.id,
    name:
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      'Administrador CRIATTOS',
    email: user.email
  };

  try {
    await cargarDatos(user);
    if (!views[route()]) location.hash = '#/dashboard';
    render();
  } catch (error) {
    console.error('Error al iniciar StockFlex:', error);
    limpiarSesion();
    render();
    err(error.message || 'No se pudo cargar la información del negocio.');
  }
};


// ========================================
// INICIO DE SESIÓN
// ========================================

$('#loginForm').onsubmit = async e => {

  e.preventDefault();
  clearLoginError();

  if (!supabaseClient) {
    return err('No se pudo conectar con Supabase.');
  }

  const email = $('#email').value.trim().toLowerCase();
  const password = $('#pass').value;

  if (!email || !password) {
    return err('Ingresa tu correo y contraseña.');
  }

  if (email !== ADMIN_EMAIL) {
    return err('Este correo no está autorizado para acceder a StockFlex.');
  }

  const button = $('#loginForm').querySelector(
    'button[type="submit"], button:not([type])'
  );

  if (button) {
    button.disabled = true;
    button.textContent = 'Verificando...';
  }

  try {

    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      return err(
        'Credenciales incorrectas. Verifica tu correo y contraseña.'
      );
    }

    if (data.user.email?.toLowerCase() !== ADMIN_EMAIL) {
      await supabaseClient.auth.signOut();
      return err('El usuario no está autorizado.');
    }

    enter(data.user);

  } catch (error) {

    console.error('Error de inicio de sesión:', error);

    err('Ocurrió un problema al conectar con el servidor.');

  } finally {

    if (button) {
      button.disabled = false;
      button.textContent = 'Iniciar sesión';
    }
  }
};

// ========================================
// ACCESO CON GOOGLE
// ========================================

$('#google').onclick = () => {
  err('El acceso con Google todavía no está configurado. Utiliza tu correo y contraseña.');
};

// ========================================
// RECUPERAR CONTRASEÑA
// ========================================

$('#forgot').onclick = async e => {

  e.preventDefault();
  clearLoginError();

  const email = $('#email').value.trim().toLowerCase();

  if (!email) {
    return err('Escribe tu correo electrónico.');
  }

  if (email !== ADMIN_EMAIL) {
    return err('Este correo no está autorizado para StockFlex.');
  }

  try {

    const { error } =
      await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo:
          window.location.origin + window.location.pathname
      });

    if (error) {
      return err('No se pudo enviar el correo de recuperación.');
    }

    toast('Si el correo está registrado, recibirás las instrucciones de recuperación.');

  } catch (error) {

    console.error('Error de recuperación:', error);

    err('No fue posible solicitar la recuperación.');
  }
};

// ========================================
// REGISTRO DE CUENTAS
// ========================================

$('#signup').onclick = e => {

  e.preventDefault();

  err('El registro libre está deshabilitado. Solo el administrador autorizado puede ingresar.');
};

// ========================================
// CERRAR SESIÓN
// ========================================

$('#logout').onclick = async () => {

  try {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      return toast('No se pudo cerrar la sesión.');
    }

    limpiarSesion();
    render();

  } catch (error) {

    console.error('Error al cerrar sesión:', error);

    toast('Ocurrió un problema al cerrar sesión.');
  }
};

// ========================================
// RESTAURAR SESIÓN AL ABRIR LA APLICACIÓN
// ========================================


if (supabaseClient) {

  supabaseClient.auth.onAuthStateChange(
    (_event, session) => {

      const user = session?.user;

      if (user && user.email?.toLowerCase() === ADMIN_EMAIL) {
        setTimeout(() => enter(user), 0);
      } else {
        limpiarSesion();
        render();
      }
    }
  );

} else {

  console.error('StockFlex: cliente de Supabase no disponible.');

  S.user = null;
}


// Renderizado inicial
S.user = null;
render();
