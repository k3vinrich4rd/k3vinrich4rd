// Como executar: node scripts/progresso-udemy.mjs caminho/para/udemy.json
// Entrada: [{ "title": "...", "completion_ratio": 17 }] (gerado pelo snippet do COMO-FUNCIONA.md, colado no console do Chrome logado na Udemy).
// Atualiza o "progresso" dos cursos da Udemy em cursos.json casando pelo título (campo "titulo" ou "nome"). O % da DevSuperior não passa por aqui.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arquivo = process.argv[2];
if (!arquivo) { console.error('Uso: node scripts/progresso-udemy.mjs udemy.json'); process.exit(1); }

const norm = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\[new\]/gi, '').replace(/[^a-z0-9]+/gi, ' ').trim().toLowerCase();
const lidos = JSON.parse(fs.readFileSync(arquivo, 'utf8').replace(/^﻿/, ''));
const mapa = new Map(lidos.map((c) => [norm(c.title), Math.max(0, Math.min(100, Math.round(Number(c.completion_ratio) || 0)))]));

const caminho = path.join(RAIZ, 'cursos.json');
const dados = JSON.parse(fs.readFileSync(caminho, 'utf8'));
let mudou = 0;
for (const c of [...(dados.cursos ?? []), ...(dados.concluidos ?? [])]) {
  if (c.plataforma !== 'Udemy') continue;
  const p = mapa.get(norm(c.titulo ?? c.nome));
  if (p === undefined) { console.warn(`Sem correspondência na Udemy: ${c.nome}`); continue; }
  if (c.progresso !== p) { console.log(`${c.nome}: ${c.progresso}% -> ${p}%`); c.progresso = p; mudou++; }
}
if (mudou) {
  dados.atualizado = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2) + '\n');
}
console.log(mudou ? `${mudou} curso(s) atualizado(s).` : 'Nada mudou.');
