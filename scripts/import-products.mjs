import fs from 'node:fs';
import path from 'node:path';

/**
 * Importador de catálogo desde CSV (exportado desde Excel con separador `;`)
 * Uso: npm run import:products -- data/catalogo-plantilla.csv
 */
const inputPath = process.argv[2] || 'data/catalogo-plantilla.csv';
const resolvedInput = path.resolve(process.cwd(), inputPath);
const outputDir = path.resolve(process.cwd(), 'src/content/products');

if (!fs.existsSync(resolvedInput)) {
  console.error(`No se encontró el archivo: ${resolvedInput}`);
  process.exit(1);
}

const raw = fs.readFileSync(resolvedInput, 'utf8').trim();
const lines = raw.split(/\r?\n/).filter(Boolean);
if (lines.length < 2) {
  console.error('El CSV debe tener cabecera y al menos una fila de producto.');
  process.exit(1);
}

const headers = lines[0].split(';').map((h) => h.trim());

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function toYamlList(pipeSeparated) {
  return pipeSeparated
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => `  - ${JSON.stringify(item)}`)
    .join('\n');
}

let created = 0;
for (let i = 1; i < lines.length; i++) {
  const cols = lines[i].split(';');
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = (cols[idx] || '').trim();
  });

  if (!row.sku || !row.title) continue;

  const slug = slugify(row.title);
  const sizesSection = row.sizes ? `sizes:\n${toYamlList(row.sizes)}\n` : '';
  const md = `---
sku: ${JSON.stringify(row.sku)}
title: ${JSON.stringify(row.title)}
shortDescription: ${JSON.stringify(row.shortDescription || '')}
categoryLevel1: ${JSON.stringify(row.categoryLevel1)}
categoryLevel2: ${JSON.stringify(row.categoryLevel2)}
categoryLevel3: ${JSON.stringify(row.categoryLevel3)}
minOrder: ${Number(row.minOrder) || 25}
featured: ${row.featured === 'true'}
personalization:
${toYamlList(row.personalization || 'Bordado Computarizado')}
materials: ${JSON.stringify(row.materials || '')}
colors:
${toYamlList(row.colors || 'Negro|Azul Marino')}
${sizesSection}images:
${toYamlList(row.images || '/images/products/polo-pique-1.svg|/images/products/polo-pique-2.svg')}
leadTime: ${JSON.stringify(row.leadTime || '10 a 15 días hábiles')}
---

${row.body || row.shortDescription || ''}
`;

  fs.writeFileSync(path.join(outputDir, `${slug}.md`), md, 'utf8');
  created++;
}

console.log(`Importación completada: ${created} producto(s) generados en src/content/products/.`);
