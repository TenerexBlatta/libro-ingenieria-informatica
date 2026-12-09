// Sonido WebAudio heredado del atlas: roce, toque, hoja, entrar, salir, marca. Volumen a la mitad.
// Desactivable ("libro.sonido") y siempre apagado con movimiento reducido.
type Nombre = 'roce' | 'toque' | 'hoja' | 'entrar' | 'salir' | 'marca';

const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const leerPref = () => { try { return localStorage.getItem('libro.sonido') !== '0'; } catch { return true; } };

let ctx: AudioContext | null = null, salida: GainNode | null = null, ruido: AudioBuffer | null = null, ultimo = 0;
let activo = leerPref();

function iniciar(): AudioContext | null {
  if (ctx) { if (ctx.state === 'suspended') void ctx.resume(); return ctx; }
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
  salida = ctx.createGain(); salida.gain.value = 0.35;
  salida.connect(lp).connect(ctx.destination);
  ruido = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
  const d = ruido.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - (i / d.length) * 0.3);
  return ctx;
}
const env = (g: GainNode, t: number, a: number, dur: number, peak: number) => {
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
};
function rafaga(t: number, { f = 2500, q = 1, dur = 0.02, peak = 0.1, tipo = 'bandpass' as BiquadFilterType }) {
  const c = ctx!, s = c.createBufferSource(); s.buffer = ruido;
  const b = c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q;
  const g = c.createGain(); env(g, t, 0.0015, dur, peak);
  s.connect(b).connect(g).connect(salida!); s.start(t, Math.random() * 0.2); s.stop(t + dur + 0.02);
}
function tono(t: number, { f = 200, f2 = 0, dur = 0.1, peak = 0.2, tipo = 'sine' as OscillatorType }) {
  const c = ctx!, o = c.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = c.createGain(); env(g, t, 0.003, dur, peak);
  o.connect(g).connect(salida!); o.start(t); o.stop(t + dur + 0.02);
}
const sonidos: Record<Nombre, (t: number) => void> = {
  roce: (t) => rafaga(t, { f: 4200, q: 1.4, dur: 0.012, peak: 0.018 }),
  toque: (t) => { tono(t, { f: 260, f2: 150, dur: 0.085, peak: 0.16 }); rafaga(t, { f: 2200, q: 1.1, dur: 0.016, peak: 0.07 }); },
  hoja: (t) => { rafaga(t, { f: 3100, q: 0.6, dur: 0.07, peak: 0.035 }); rafaga(t + 0.028, { f: 1900, q: 0.8, dur: 0.05, peak: 0.022 }); },
  entrar: (t) => { tono(t, { f: 130, f2: 62, dur: 0.2, peak: 0.22 }); rafaga(t, { f: 700, q: 0.7, dur: 0.05, peak: 0.05, tipo: 'lowpass' }); },
  salir: (t) => { tono(t, { f: 92, f2: 128, dur: 0.16, peak: 0.16 }); rafaga(t, { f: 900, q: 0.7, dur: 0.04, peak: 0.04, tipo: 'lowpass' }); },
  marca: (t) => { rafaga(t, { f: 3600, q: 2, dur: 0.02, peak: 0.05 }); rafaga(t + 0.06, { f: 3000, q: 2, dur: 0.03, peak: 0.05 }); tono(t + 0.06, { f: 520, dur: 0.07, peak: 0.03, tipo: 'triangle' }); },
};

export const sonido = {
  get disponible() { return !reducido(); },
  get activo() { return activo && !reducido(); },
  alternar(): boolean {
    activo = !activo;
    try { localStorage.setItem('libro.sonido', activo ? '1' : '0'); } catch { /* sin almacén */ }
    if (this.activo) { iniciar(); this.tocar('toque'); }
    return this.activo;
  },
  tocar(nombre: Nombre) {
    if (!this.activo) return;
    const c = iniciar(); if (!c) return;
    if (nombre === 'roce') { const ahora = performance.now(); if (ahora - ultimo < 45) return; ultimo = ahora; }
    sonidos[nombre](c.currentTime + 0.005);
  },
};
