// Execute `node generate-pages.mjs` após alterar o HTML principal ou adicionar apps.
// As entradas físicas permitem acessar e atualizar URLs diretamente no GitHub Pages.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const template = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const games = vm.runInNewContext(appSource.slice(0, appSource.indexOf('let lang =')) + '\ngames');
const routes = [{ route: 'jogos', title: 'Jogos e Apps - StuDH.io' }];
for (const game of games) {
  routes.push(
    { route: `jogos/${game.id}`, title: `${game.name} - StuDH.io` },
    {
      route: `jogos/${game.id}/privacidade`,
      title: `${game.name} · Política de privacidade - StuDH.io`,
    },
    { route: `jogos/${game.id}/termos`, title: `${game.name} · Termos de Serviço - StuDH.io` },
  );
}

for (const { route, title } of routes) {
  const folder = path.join(root, route);
  const depth = route.split('/').length;
  const html = template
    .replace('<head>', `<head>\n    <base href="${'../'.repeat(depth)}" />`)
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), html);
}
console.log(`${routes.length} entradas de páginas geradas para URLs sem #.`);
