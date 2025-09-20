const fs = require('fs');
const path = require('path');
const nunjucks = require('nunjucks');

const SRC = path.join(__dirname, 'src', 'templates');
const DIST = path.join(__dirname, 'dist');
const ASSETS_SRC = path.join(__dirname, 'src', 'assets');

if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

const env = nunjucks.configure(SRC, { autoescape: false });

function copyFolder(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const item of fs.readdirSync(src)) {
    const s = path.join(src, item);
    const d = path.join(dest, item);
    if (fs.lstatSync(s).isDirectory()) {
      copyFolder(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}
copyFolder(ASSETS_SRC, path.join(DIST, 'assets'));

const files = fs.readdirSync(SRC).filter(f => f.endsWith('.njk'));
for (const file of files) {
  const name = path.basename(file, '.njk');
  const rendered = env.render(file, { site: JSON.parse(fs.readFileSync(path.join(__dirname,'src','data','site.json'),'utf8')) });
  fs.writeFileSync(path.join(DIST, `${name}.html`), rendered);
  console.log('Rendered', name + '.html');
}