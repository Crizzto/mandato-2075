// Empaqueta el juego en un solo archivo HTML.
//   node build.js            → dist/mandato-2075.html (independiente, se abre con doble clic o se sube a cualquier hosting)
//   node build.js --fragmento <ruta> → versión sin <!doctype>/<html> para publicarla como Artifact
const fs = require("fs"), path = require("path");
const dir = __dirname;
const leer = (p) => fs.readFileSync(path.join(dir, p), "utf8");

const index = leer("index.html");
const entre = (a, b) => index.split(a)[1].split(b)[0].trim();
const head = entre("<!--HEAD-->", "<!--/HEAD-->");
const body = entre("<!--BODY-->", "<!--/BODY-->");
const css = leer("style.css");
const scripts = [...index.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => leer(m[1]));
const js = scripts.join("\n;\n").replace(/<\/script/gi, "<\\/script");

const fragmento = `${head}\n<style>\n${css}\n</style>\n${body}\n<script>\n${js}\n</script>\n`;
const completo = `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${head}\n<style>\n${css}\n</style>\n</head>\n<body>\n${body}\n<script>\n${js}\n</script>\n</body>\n</html>\n`;

fs.mkdirSync(path.join(dir, "dist"), { recursive: true });
fs.writeFileSync(path.join(dir, "dist", "mandato-2075.html"), completo);
const i = process.argv.indexOf("--fragmento");
if (i > 0) fs.writeFileSync(process.argv[i + 1], fragmento);
console.log(`dist/mandato-2075.html (${(completo.length / 1024).toFixed(0)} KB)`);
