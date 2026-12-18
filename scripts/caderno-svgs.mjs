// Como executar: node scripts/caderno-svgs.mjs   (grava assets/caderno/pagina-*.svg)
// Rodado por: à mão, quando mudar o título ou a ordem das páginas do caderno.
// Cabeçalho animado de cada página do caderno: título, "Página X de 5" e barra de progresso em cinco segmentos.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escrever } from './lib.mjs';
import { paginaCaderno } from './svgs.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGINAS = [
  ['pagina-capa', '📓 Caderno de estudos do Kevin'],
  ['pagina-como-eu-estudo', '🧠 Como eu estudo'],
  ['pagina-regua', '📈 Régua Júnior → Pleno'],
  ['pagina-quiz', '🃏 Quiz e flashcards'],
  ['pagina-completo', '📚 O caderno completo'],
];
PAGINAS.forEach(([arquivo, titulo], i) =>
  escrever(path.join(RAIZ, 'assets', 'caderno', `${arquivo}.svg`), paginaCaderno(i + 1, PAGINAS.length, titulo)));
console.log('páginas do caderno gravadas');
