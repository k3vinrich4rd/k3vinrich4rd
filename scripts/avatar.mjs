// Como executar: node scripts/avatar.mjs   (grava assets/avatar-acenando.svg e assets/avatar-foto.svg)
// Rodado por: à mão, quando o desenho do avatar mudar. O PNG da foto de conta (460x460) sai de assets/avatar-foto.svg
// (por exemplo: npx @resvg/resvg-js-cli assets/avatar-foto.svg assets/avatar-foto.png).
import path from 'node:path';
import { escrever, RAIZ } from './lib.mjs';
import { avatarAcenando, avatarFoto } from './svgs.mjs';

escrever(path.join(RAIZ, 'assets', 'avatar-acenando.svg'), avatarAcenando());
escrever(path.join(RAIZ, 'assets', 'avatar-foto.svg'), avatarFoto());
console.log('avatar gravado');
