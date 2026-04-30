const fs = require('fs');
const path = require('path');

const srcRoot = path.resolve(__dirname, '..', 'extracted', 'src');

function getAllFiles(dir, arr = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) getAllFiles(full, arr);
        else if (full.endsWith('.tsx') || full.endsWith('.ts') || full.endsWith('.jsx') || full.endsWith('.js')) arr.push(full);
    }
    return arr;
}

function parseImports(content) {
    const lucideNames = new Set();
    const otherImports = new Set();
    const importRegex = /import\s+(?:\{([^}]+)\}|([A-Za-z0-9_]+))\s+from\s+['"]([^'"]+)['"]/g;
    let m;
    while ((m = importRegex.exec(content)) !== null) {
        const names = m[1];
        const defaultName = m[2];
        const from = m[3];
        if (from === 'lucide-react') {
            if (names) names.split(',').map(s => s.trim().replace(/\s+as\s+\w+$/, '')).forEach(n => lucideNames.add(n));
            if (defaultName) lucideNames.add(defaultName);
        } else {
            if (names) names.split(',').map(s => s.trim().replace(/\s+as\s+\w+$/, '')).forEach(n => otherImports.add(n));
            if (defaultName) otherImports.add(defaultName);
        }
    }
    return { lucideNames, otherImports };
}

function findCandidates(content) {
    const candidates = new Set();
    // icon: Name
    const iconRegex = /icon\s*:\s*([A-Z][A-Za-z0-9_]*)/g;
    let m;
    while ((m = iconRegex.exec(content))) candidates.add(m[1]);
    // JSX tags <Name
    const jsxRegex = /<([A-Z][A-Za-z0-9_]*)\b/g;
    while ((m = jsxRegex.exec(content))) candidates.add(m[1]);
    return Array.from(candidates);
}

function hasLocalDeclaration(content, name) {
    const patterns = [
        new RegExp('\\bfunction\\s+' + name + '\\b'),
        new RegExp('\\bclass\\s+' + name + '\\b'),
        new RegExp('\\bconst\\s+' + name + '\\b'),
        new RegExp('\\blet\\s+' + name + '\\b'),
        new RegExp('\\bvar\\s+' + name + '\\b'),
        new RegExp('export\\s+\\{?\\s*' + name + '\\s*\\}?'),
        new RegExp('export\\s+default\\s+' + name),
    ];
    return patterns.some(p => p.test(content));
}

const files = getAllFiles(srcRoot);
let issues = [];
for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const { lucideNames, otherImports } = parseImports(content);
    const candidates = findCandidates(content);
    for (const name of candidates) {
        // skip React/HTML builtins
        if (['div', 'span', 'img', 'svg', 'path'].includes(name.toLowerCase())) continue;
        // if name is imported from lucide-react or other imports or declared locally, it's fine
        if (lucideNames.has(name) || otherImports.has(name) || hasLocalDeclaration(content, name)) continue;
        // skip known local components referenced via default import alias from index barrel (rare)
        // report potential missing import
        issues.push({ file: path.relative(process.cwd(), file), name });
    }
}

if (issues.length === 0) {
    console.log('No missing icon/component imports detected by heuristic.');
    process.exit(0);
}

console.log('Potential missing imports detected (heuristic):');
const grouped = {};
for (const it of issues) {
    grouped[it.file] = grouped[it.file] || new Set();
    grouped[it.file].add(it.name);
}
for (const f of Object.keys(grouped)) {
    console.log('\nFile:', f);
    console.log('  Missing or unimported identifiers:', Array.from(grouped[f]).join(', '));
}
process.exit(2);
