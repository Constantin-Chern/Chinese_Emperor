// 把 src/ 下的源码拼成根目录的单文件 index.html（玩家和 GitHub Pages 用的就是它）。
//
//   node scripts/build.js          构建
//   node scripts/build.js --check  只检查 index.html 是否与 src/ 一致（不一致则退出码 1）
//   node scripts/build.js --watch  监视 src/，改动后自动重新构建
//
// 模板 src/index.html 中，独占一行的 <!-- @include 路径 --> 会被替换为该文件的全部内容
// （路径相对于 src/）。被引入的文件也可以再 @include 其他文件。
// .html 文件中独占一行的 <!--# 说明 --> 是写给读源码的人看的，构建时删去。
// 所有 JS 文件被拼进同一个 <script> 的同一个 { } 块里，彼此共享作用域，
// 因此拆分只是为了方便阅读和修改，运行时与原来的单文件完全相同。
const fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'index.html');
const INCLUDE = /^[ \t]*<!--[ \t]*@include[ \t]+(\S+)[ \t]*-->[ \t]*$/;
const NOTE = /^[ \t]*<!--#.*-->[ \t]*$/; // 仅供阅读源码的注释行，构建时删去

function expand(file, stack = []) {
  if (stack.includes(file)) throw new Error(`循环引入：${[...stack, file].map(f => path.relative(SRC, f)).join(' → ')}`);
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n'); // Windows 换行统一为 LF
  if (text && !text.endsWith('\n')) throw new Error(`${path.relative(ROOT, file)} 末尾缺少换行`);
  const lines = text.split('\n');
  lines.pop(); // 末尾换行之后的空串
  let out = '';
  const isHtml = file.endsWith('.html');
  for (const line of lines) {
    if (isHtml && NOTE.test(line)) continue;
    const m = line.match(INCLUDE);
    if (!m) { out += line + '\n'; continue; }
    const inc = path.join(SRC, m[1]);
    if (!inc.startsWith(SRC + path.sep)) throw new Error(`引入路径超出 src/：${m[1]}`);
    if (!fs.existsSync(inc)) throw new Error(`${path.relative(ROOT, file)} 引入的文件不存在：${m[1]}`);
    out += expand(inc, [...stack, file]);
  }
  return out;
}

const build = () => expand(path.join(SRC, 'index.html'));

function run(mode) {
  const html = build();
  if (mode === '--check') {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
    if (cur !== html) {
      console.error('index.html 与 src/ 不一致：请运行 npm run build 后再提交（不要直接改 index.html）');
      process.exit(1);
    }
    console.log('index.html 已是最新构建');
    return;
  }
  fs.writeFileSync(OUT, html);
  console.log(`已构建 index.html（${(Buffer.byteLength(html) / 1024).toFixed(0)} KB）`);
}

const mode = process.argv[2];
if (mode && !['--check', '--watch'].includes(mode)) { console.error(`未知参数：${mode}`); process.exit(2); }
try { run(mode); } catch (e) { console.error(e.message); process.exit(1); }

if (mode === '--watch') {
  let timer = null;
  console.log('监视 src/ 中……（Ctrl+C 退出）');
  fs.watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => { try { run(); } catch (e) { console.error(e.message); } }, 100);
  });
}
