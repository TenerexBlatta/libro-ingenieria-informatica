import json from '../generado/libro.json';
import type { CapituloD, DatosLibro, ParteD } from './datos.ts';
import { tramosDe, vecinosEn } from './tramos.ts';

export const datos = json as unknown as DatosLibro;

const porClave = new Map(datos.capitulos.map((c) => [c.clave, c]));
export const capitulo = (clave: string): CapituloD | undefined => porClave.get(clave);
export const parteDe = (c: CapituloD): ParteD | undefined => datos.partes.find((p) => p.clave === c.parte);
export const numeroSeccion = (c: CapituloD, i: number) => `${c.numero}.${i + 1}`;

export type { Tramo } from './tramos.ts';
export const tramos = tramosDe(datos.capitulos);
export const vecinos = (cap: string, seccion: string | null) => vecinosEn(tramos, cap, seccion);
