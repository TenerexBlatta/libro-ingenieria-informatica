#!/usr/bin/env node
// Atlas: herramienta del pozo de conocimiento y del libro. Node 24 la ejecuta sin compilar.
//
//   node herramientas/atlas.ts estado                 resumen del pozo
//   node herramientas/atlas.ts validar                comprueba todas las reglas (sale con 1 si hay errores)
//   node herramientas/atlas.ts compilar               valida y genera el libro
//   node herramientas/atlas.ts nuevo-id [n]           reserva n IDs nuevos (por defecto 1)
//   node herramientas/atlas.ts buscar <texto>         busca nodos por título o ID
//   node herramientas/atlas.ts paquete <ID> [salida]  genera el paquete de afirmaciones para el verificador
//   node herramientas/atlas.ts paquete-prosa <clave> [salida]  paquete de prosa de un capítulo para el verificador de prosa
//   node herramientas/atlas.ts aplicar <resultado>    aplica veredictos (de afirmaciones o de prosa)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cargar, leer, RAIZ } from './kb/cargar.ts';
import { validar } from './kb/validar.ts';
import { paquete, aplicarAfirmaciones, nuevoId } from './kb/verificacion.ts';
import { compilar } from './compilar.ts';
import { cargarLibro } from './libro/cargar.ts';
import { validarLibro } from './libro/validar.ts';
import { paqueteProsa, aplicarProsa } from './libro/prosa.ts';
import { escribir } from './kb/cargar.ts';
import { ESTADOS } from './kb/tipos.ts';
import type { Kb, Informe } from './kb/tipos.ts';

function estado(kb: Kb) {
  const cuenta = Object.fromEntries(ESTADOS.map((e) => [e, 0])) as Record<string, number>;
  for (const n of kb.nodos) cuenta[kb.contenido.get(n.id)?.estado || 'esqueleto']++;
  const tipos: Record<string, number> = {};
  for (const n of kb.nodos) tipos[n.tipo] = (tipos[n.tipo] || 0) + 1;
  let af = 0, ver = 0;
  for (const c of kb.contenido.values()) for (const a of c.afirmaciones) { af++; if (a.verificacion?.veredicto === 'respaldada') ver++; }
  console.log(`Nodos: ${kb.nodos.length}  (${Object.entries(tipos).map(([k, v]) => `${k} ${v}`).join(', ')})`);
  console.log(`Estados: ${Object.entries(cuenta).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  console.log(`Afirmaciones: ${af} (${ver} respaldadas por verificación independiente)`);
  console.log(`Fuentes registradas: ${kb.fuentes.length}`);
  console.log(`Siguiente ID libre: ATL:${String(kb.registro.siguiente).padStart(5, '0')}`);
}

function informar({ errores, avisos }: Informe): boolean {
  for (const a of avisos) console.log(`  aviso  ${a}`);
  for (const e of errores) console.log(`  ERROR  ${e}`);
  console.log(errores.length ? `\n${errores.length} error(es), ${avisos.length} aviso(s).` : `\nSin errores (${avisos.length} aviso(s)).`);
  return errores.length === 0;
}

function validarTodo(kb: Kb): Informe {
  const a = validar(kb);
  const b = validarLibro(kb, cargarLibro(kb.raiz));
  return { errores: [...a.errores, ...b.errores], avisos: [...a.avisos, ...b.avisos] };
}

const [cmd, ...args] = process.argv.slice(2);
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  try {
    if (cmd === 'estado') estado(cargar());
    else if (cmd === 'validar') process.exitCode = informar(validarTodo(cargar())) ? 0 : 1;
    else if (cmd === 'compilar') { const kb = cargar(); if (informar(validarTodo(kb))) compilar(kb); else process.exitCode = 1; }
    else if (cmd === 'nuevo-id') console.log(nuevoId(RAIZ, Number(args[0] || 1)).join('\n'));
    else if (cmd === 'buscar') {
      const q = (args.join(' ') || '').toLowerCase(); const kb = cargar();
      for (const n of kb.nodos) if (n.id.toLowerCase() === q || (n.titulo.es || '').toLowerCase().includes(q) || n.titulo.en.toLowerCase().includes(q))
        console.log(`${n.id}  ${n.tipo.padEnd(8)} ${kb.contenido.get(n.id)?.estado || 'esqueleto'}  ${n.titulo.es || n.titulo.en}  [${n.mapeos?.swebok_v4a || ''}]`);
    }
    else if (cmd === 'paquete') paquete(cargar(), args[0], args[1]);
    else if (cmd === 'paquete-prosa') {
      const kb = cargar(); const items = paqueteProsa(kb, cargarLibro(), args[0]);
      const out = args[1] ? path.resolve(args[1]) : path.join(RAIZ, 'verificacion', `prosa-${args[0]}.paquete.json`);
      fs.mkdirSync(path.dirname(out), { recursive: true }); escribir(out, items);
      console.log(`Paquete de prosa con ${items.length} bloques: ${path.relative(RAIZ, out)}`);
      console.log('Siguiente paso: lanzar el verificador con herramientas/plantillas/verificador-prosa.md');
    }
    else if (cmd === 'aplicar') {
      const archivo = path.resolve(args[0]);
      const res = leer<{ clave: string }[]>(archivo);
      const esProsa = res.length > 0 && res.every((r) => r.clave.split('#').length === 3);
      if (esProsa) {
        // El veredicto solo vale para lo que vio el verificador: se contrasta con su paquete.
        const paq = archivo.replace(/\.resultado\.json$/, '.paquete.json');
        if (paq === archivo || !fs.existsSync(paq)) throw new Error(`falta el paquete que vio el verificador: ${path.relative(RAIZ, paq)}`);
        aplicarProsa(cargar(), cargarLibro(), res as any, leer(paq));
      } else aplicarAfirmaciones(cargar(), res as any);
    }
    else console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 11).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  } catch (e) { console.error(`ERROR: ${(e as Error).message}`); process.exitCode = 1; }
}
