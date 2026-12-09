import { mount } from 'svelte';
import 'katex/dist/katex.min.css';
import './estilos/fuentes.css';
import './estilos/tokens.css';
import './estilos/tipografia.css';
import './estilos/matematicas.css';
import './estilos/movimiento.css';
import App from './App.svelte';

mount(App, { target: document.getElementById('app')! });
