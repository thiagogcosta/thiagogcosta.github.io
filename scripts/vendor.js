// Copia as dependências de node_modules para vendor/, que é o que o site carrega.
const fs = require("fs");

const copies = [
  ["node_modules/bootstrap/dist", "vendor/bootstrap"],
  ["node_modules/@fortawesome/fontawesome-free/css", "vendor/fontawesome-free/css"],
  ["node_modules/@fortawesome/fontawesome-free/webfonts", "vendor/fontawesome-free/webfonts"],
  ["node_modules/jquery/dist", "vendor/jquery"],
];

fs.rmSync("vendor", { recursive: true, force: true });
for (const [from, to] of copies) fs.cpSync(from, to, { recursive: true });

fs.mkdirSync("vendor/jquery-easing", { recursive: true });
for (const file of fs.readdirSync("node_modules/jquery.easing")) {
  if (file.endsWith(".js")) fs.copyFileSync(`node_modules/jquery.easing/${file}`, `vendor/jquery-easing/${file}`);
}
