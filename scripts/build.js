/**
 * Build script - Farmacia Vero Salvador
 * Concatenates CSS and JS files into dist/ for production
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC  = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function concatFiles(files, output) {
  const content = files
    .filter(f => fs.existsSync(f))
    .map(f => `/* ===== ${path.basename(f)} ===== */\n` + fs.readFileSync(f, 'utf8'))
    .join('\n\n');
  fs.writeFileSync(output, content, 'utf8');
  console.log(`  ✓  ${path.relative(ROOT, output)}`);
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
  console.log(`  ✓  ${path.relative(ROOT, dest)}/`);
}

function build(target = 'all') {
  console.log(`\n🔨 Building: ${target}\n`);

  ensureDir(path.join(DIST, 'css'));
  ensureDir(path.join(DIST, 'js'));

  if (target === 'all' || target === 'css') {
    concatFiles([
      path.join(SRC, 'css', 'reset.css'),
      path.join(SRC, 'css', 'variables.css'),
      path.join(SRC, 'css', 'main.css'),
      path.join(SRC, 'css', 'responsive.css'),
    ], path.join(DIST, 'css', 'styles.css'));
  }

  if (target === 'all' || target === 'js') {
    concatFiles([
      path.join(SRC, 'js', 'navigation.js'),
      path.join(SRC, 'js', 'animations.js'),
      path.join(SRC, 'js', 'form.js'),
      path.join(SRC, 'js', 'main.js'),
    ], path.join(DIST, 'js', 'bundle.js'));
  }

  if (target === 'all') {
    copyDir(path.join(SRC, 'images'), path.join(DIST, 'images'));
    copyDir(path.join(SRC, 'assets'), path.join(DIST, 'assets'));
    // Copy HTML replacing local CSS/JS paths with dist paths
    let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
    html = html
      .replace(/<link rel="stylesheet" href="css\/reset\.css">\s*/g, '')
      .replace(/<link rel="stylesheet" href="css\/variables\.css">\s*/g, '')
      .replace(/<link rel="stylesheet" href="css\/main\.css">/g, '<link rel="stylesheet" href="css/styles.css">')
      .replace(/<link rel="stylesheet" href="css\/responsive\.css">\s*/g, '')
      .replace(/<script src="js\/navigation\.js"><\/script>\s*/g, '')
      .replace(/<script src="js\/animations\.js"><\/script>\s*/g, '')
      .replace(/<script src="js\/form\.js"><\/script>\s*/g, '')
      .replace(/<script src="js\/main\.js"><\/script>/g, '<script src="js/bundle.js"></script>');
    fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf8');
    console.log(`  ✓  dist/index.html`);
  }

  console.log('\n🚀 Build complete!\n');
}

build(process.argv[2] || 'all');
