// 提取 index.html 中的内联脚本，按 ES2020 语法解析，确保老一些的浏览器也能运行。
const fs = require('fs'), path = require('path'), acorn = require('acorn');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.error('未找到内联脚本'); process.exit(1); }
for (const [i, src] of scripts.entries()) {
  try { acorn.parse(src, { ecmaVersion: 2020 }); }
  catch (e) { console.error(`脚本 #${i} 语法错误：${e.message}`); console.error(src.slice(Math.max(0, e.pos - 80), e.pos + 40)); process.exit(1); }
}
console.log(`语法检查通过（${scripts.length} 段脚本，ES2020）`);
