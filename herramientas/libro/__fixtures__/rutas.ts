import path from 'node:path';
import { fileURLToPath } from 'node:url';
const AQUI = path.dirname(fileURLToPath(import.meta.url));
export const KBMIN = path.join(AQUI, '..', '..', 'kb', '__fixtures__', 'kb-min');
export const LIBMIN = path.join(AQUI, 'libro-min');
