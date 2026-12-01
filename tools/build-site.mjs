import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = fs.readFileSync(path.join(root, 'design', 'frames.html'), 'utf8');

const styleMatch = source.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('style block not found');
let css = styleMatch[1];
const boardMarker = css.indexOf('/* design canvas chrome only */');
if (boardMarker !== -1) css = css.slice(0, boardMarker).trim();

const templateMatch = source.match(/<template id="page-template">([\s\S]*?)<\/template>/);
if (!templateMatch) throw new Error('page template not found');
const page = templateMatch[1].trim();

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#FAFAFA">
<meta name="description" content="Wexper Builds designs fast, high-converting landing pages for UK aesthetic and skin clinics. Send your clinic URL on Instagram for a free 60-second teardown.">
<title>Wexper Builds | Landing Pages for UK Aesthetic Clinics</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Manrope:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
${css}
</style>
</head>
<body>
${page}
</body>
</html>
`;

const outDir = path.join(root, 'site');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-label="Wexper Builds mark">
<rect width="24" height="24" rx="4" fill="#F3E8E1"/>
<rect x="1" y="1" width="22" height="22" rx="2" fill="none" stroke="#2B2320" stroke-width="1"/>
<path d="M8 5H11V19H5V8Z" fill="#2B2320"/>
<path d="M13 13H21V16L18 19H13Z" fill="#2B2320"/>
</svg>
`;
fs.writeFileSync(path.join(outDir, 'favicon.svg'), favicon, 'utf8');

const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/index.html
  Cache-Control: public, max-age=0, must-revalidate
/favicon.svg
  Cache-Control: public, max-age=86400
/apple-touch-icon.png
  Cache-Control: public, max-age=86400
`;
fs.writeFileSync(path.join(outDir, '_headers'), headers, 'utf8');

const distDir = path.join(root, 'dist');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
for (const file of fs.readdirSync(outDir)) {
  fs.copyFileSync(path.join(outDir, file), path.join(distDir, file));
}
console.log(`wrote ${path.join(outDir, 'index.html')} (${html.length} bytes)`);
console.log(`wrote ${path.join(distDir, 'index.html')} for Cloudflare Pages`);
