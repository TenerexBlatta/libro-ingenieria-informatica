import { ESTADOS, ESTATUS, TIPOS, NIVELES, VEREDICTOS } from './tipos.ts';
import type { Kb, Nodo, RefFuente, Informe } from './tipos.ts';

const ID_RE = /^ATL:\d{5}$/;
const incluye = (lista: readonly string[], v: unknown) => typeof v === 'string' && lista.includes(v);

export function validar(kb: Kb): Informe {
  const errores: string[] = [], avisos: string[] = [];
  const E = (m: string) => { errores.push(m); }, A = (m: string) => { avisos.push(m); };
  const { registro, fuentes, nodos, contenido, origen } = kb;
  const porId = new Map<string, Nodo>();
  const fuenteIds = new Set<string>();

  for (const s of fuentes) {
    if (!/^SRC:[a-z0-9-]+$/.test(s.id || '')) E(`fuentes.json: id de fuente inválido "${s.id}"`);
    if (fuenteIds.has(s.id)) E(`fuentes.json: fuente duplicada ${s.id}`);
    fuenteIds.add(s.id);
    if (!incluye(NIVELES, s.nivel)) E(`${s.id}: nivel "${s.nivel}" no es A-D`);
    for (const c of ['cita', 'titulo', 'etiqueta', 'anio', 'consultada'] as const) if (!s[c]) E(`${s.id}: falta "${c}"`);
    if (!s.url && !s.doi && !s.isbn) A(`${s.id}: sin url, doi ni isbn: costará re-localizarla`);
  }
  const usaFuente = (f: RefFuente | undefined, donde: string) => {
    if (!f || !f.ref) return E(`${donde}: fuente sin "ref"`);
    if (!fuenteIds.has(f.ref)) E(`${donde}: la fuente ${f.ref} no está en fuentes.json`);
    if (!f.loc) E(`${donde}: fuente ${f.ref} sin localizador (capítulo, página o sección)`);
  };

  const sig = Number(String(registro.siguiente));
  const retirados = new Set(registro.retirados || []);
  for (const n of nodos) {
    const donde = `${origen.get(n.id) || '?'} ${n.id}`;
    if (!ID_RE.test(n.id || '')) { E(`${donde}: ID con formato inválido (se espera ATL:00000)`); continue; }
    if (porId.has(n.id)) E(`${donde}: ID duplicado`);
    porId.set(n.id, n);
    if (Number(n.id.slice(4)) >= sig) E(`${donde}: ID mayor o igual que registro.siguiente (${sig}); reserva IDs con "nuevo-id"`);
    if (retirados.has(n.id)) E(`${donde}: usa un ID retirado`);
    if (!incluye(TIPOS, n.tipo)) E(`${donde}: tipo "${n.tipo}" no válido`);
    if (!n.titulo || !n.titulo.en) E(`${donde}: falta titulo.en (título original de la fuente)`);
  }
  for (const n of nodos) {
    const donde = `${origen.get(n.id) || '?'} ${n.id}`;
    if (n.padre !== null && n.padre !== undefined && !porId.has(n.padre)) E(`${donde}: padre ${n.padre} no existe`);
    if (n.tipo !== 'campo' && !n.padre) E(`${donde}: sin padre`);
    for (const r of n.relaciones || []) {
      if (!porId.has(r.con)) E(`${donde}: relación con ${r.con}, que no existe`);
      if (!['relacionada', 'prerrequisito', 'parte-de', 'contrasta-con'].includes(r.tipo)) E(`${donde}: tipo de relación "${r.tipo}" no válido`);
      usaFuente(r.fuente, `${donde} relación→${r.con}`);
    }
  }
  for (const n of nodos) {
    const vistos = new Set<string>(); let p: Nodo | undefined = n;
    while (p && p.padre) { if (vistos.has(p.id)) { E(`${n.id}: ciclo en la jerarquía`); break; } vistos.add(p.id); p = porId.get(p.padre); }
  }

  const nivel = new Map(fuentes.map((s) => [s.id, s.nivel]));
  for (const [id, c] of contenido) {
    const donde = `${c._archivo}`;
    if (!porId.has(id)) { E(`${donde}: el contenido es de ${id}, que no existe en estructura/`); continue; }
    if (!incluye(ESTADOS, c.estado) || c.estado === 'esqueleto') E(`${donde}: estado "${c.estado}" no válido para un nodo con contenido`);
    if (!c.resumen || c.resumen.length < 80) E(`${donde}: resumen ausente o demasiado breve`);
    if (!Array.isArray(c.afirmaciones) || c.afirmaciones.length === 0) E(`${donde}: sin afirmaciones atómicas`);
    const ids = new Set<string>(); const refs = new Set<string>(); let pend = 0, malas = 0;
    for (const a of c.afirmaciones || []) {
      const d2 = `${donde} ${a.id}`;
      if (ids.has(a.id)) E(`${d2}: id de afirmación repetido`); ids.add(a.id);
      if (!incluye(ESTATUS, a.estatus)) E(`${d2}: estatus epistemológico "${a.estatus}" no válido`);
      if (!a.fuentes || a.fuentes.length === 0) E(`${d2}: afirmación sin fuente (regla: nada sin respaldo)`);
      for (const f of a.fuentes || []) { usaFuente(f, d2); refs.add(f.ref); }
      const v = a.verificacion || ({} as { veredicto?: string });
      if (!incluye(VEREDICTOS, v.veredicto)) E(`${d2}: veredicto "${v.veredicto}" no válido`);
      if (v.veredicto === 'pendiente') pend++;
      if (v.veredicto === 'no_respaldada') malas++;
      if (/—/.test(a.texto)) A(`${d2}: usa raya larga (estilo: evitarla)`);
    }
    if (malas) E(`${donde}: ${malas} afirmación(es) no respaldada(s): corrígelas o elimínalas`);
    if (pend) A(`${donde}: ${pend} afirmación(es) pendientes de verificación independiente`);
    if (c.estado === 'verificado') {
      if (pend) E(`${donde}: "verificado" exige que no haya afirmaciones pendientes`);
      if ((c.afirmaciones || []).some((a) => a.verificacion?.veredicto !== 'respaldada')) E(`${donde}: "verificado" exige todas las afirmaciones respaldadas`);
      if (refs.size < 2) E(`${donde}: "verificado" exige al menos dos fuentes independientes (hay ${refs.size})`);
      const ab = [...refs].filter((r) => ['A', 'B'].includes(nivel.get(r) ?? ''));
      if (ab.length < 2) E(`${donde}: "verificado" exige dos fuentes distintas de nivel A o B (PROTOCOLO §4); hay ${ab.length}`);
    }
    if (c.adaptacion && !c.adaptacion.donde_falla) E(`${donde}: la adaptación didáctica debe decir dónde falla`);
    for (const f of c.siguiente_lectura || []) usaFuente(f, `${donde} siguiente_lectura`);
    if (!Array.isArray(c.historial) || !c.historial.length) E(`${donde}: sin historial de cambios`);
  }

  const sinEs = nodos.filter((n) => !n.titulo?.es).length;
  if (sinEs) A(`${sinEs} nodos sin título en español (se muestra el original)`);
  const sinCcs = nodos.filter((n) => n.tipo === 'area' && !n.mapeos?.acm_ccs2012).length;
  if (sinCcs) A(`${sinCcs} áreas sin correspondencia ACM CCS 2012 verificada`);
  return { errores, avisos };
}
