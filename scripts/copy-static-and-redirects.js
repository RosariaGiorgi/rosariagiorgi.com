#!/usr/bin/env node
/**
 * Post-build: emit static redirect files for legacy rosariagiorgi.com URLs.
 *
 * The old site served the following paths; each now gets a folder with an
 * index.html that redirects (meta refresh + JS fallback + canonical link).
 * These files work on GitHub Pages and any static host.
 * (Docusaurus already copies static/ into build/, including robots.txt.)
 */
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');

const REDIRECTS = {
  '/theasthunkind': '/books/the-less-unkind',
  '/theasthunkind/curios': '/books/the-less-unkind/curiosities',
  '/theasthunkind/curios/': '/books/the-less-unkind/curiosities',
  '/theasthunkind/': '/books/the-less-unkind',
  '/TheLessUnkind': '/books/the-less-unkind',
  '/TheLessUnkind/curios': '/books/the-less-unkind/curiosities',
  '/TheLessUnkind/curios/': '/books/the-less-unkind/curiosities',
  '/TheLessUnkind/Curios': '/books/the-less-unkind/curiosities',
  '/TheLessUnkind/Curios/': '/books/the-less-unkind/curiosities',
  '/thelessunkind': '/books/the-less-unkind',
  '/thelessunkind/curios': '/books/the-less-unkind/curiosities',
  '/thelessunkind/curios/': '/books/the-less-unkind/curiosities',
};

function redirectPage(dest) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>Redirecting…</title>
<link rel="canonical" href="${dest}">
<meta http-equiv="refresh" content="0; url=${dest}">
<script>window.location.replace("${dest}");</script>
</head>
<body>
<p>This page has moved. <a href="${dest}">Click here if you are not redirected</a>.</p>
</body>
</html>
`;
}

function main() {
  let count = 0;
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const folder = path.join(BUILD, from.replace(/\/+$/, ''));
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'index.html'), redirectPage(to));
    count += 1;
    console.log(`${from} -> ${to}`);
  }
  console.log(`${count} redirect page(s) generated.`);
}

main();
