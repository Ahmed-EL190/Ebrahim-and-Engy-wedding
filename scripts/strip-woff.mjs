// After the single-file build: drop the legacy .woff copy of every inlined font (woff2 is enough
// for every browser that can run this page). Cuts the single file by roughly 40%.
import { readFileSync, writeFileSync } from 'node:fs'
const f = new URL('../dist-single/index.html', import.meta.url)
const before = readFileSync(f, 'utf8')
const after = before.replace(/,\s*url\(data:font\/woff;base64,[^)]*\)\s*format\(["']woff["']\)/g, '')
writeFileSync(f, after)
console.log(`single-file: ${(before.length / 1024).toFixed(0)} kB -> ${(after.length / 1024).toFixed(0)} kB`)
