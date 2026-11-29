#!/usr/bin/env node
// Estrae vincoli casuali per la skill /idee (gira in locale, senza rete).
// Uso: node scripts/vincoli-casuali.mjs [categoria] [quanti]
// Categorie: angolo, formato, lettore, dominio, scala, vincolo (senza categoria: uno per ognuna).
// Ispirato a constraint-entropy.ts di jwynia/agent-skills (MIT).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dati = JSON.parse(readFileSync(join(root, '.claude', 'skills', 'idee', 'vincoli.json'), 'utf8'));
const categorie = Object.keys(dati).filter(k => !k.startsWith('_'));
const [cat, n] = process.argv.slice(2);
const pesca = (lista, quanti) => [...lista].sort(() => Math.random() - 0.5).slice(0, quanti);
if (cat && !categorie.includes(cat)) { console.error(`Categorie: ${categorie.join(', ')}`); process.exit(1); }
if (cat) for (const v of pesca(dati[cat], Math.max(1, parseInt(n || '3', 10)))) console.log(`- ${v}`);
else for (const c of categorie) console.log(`${c}: ${pesca(dati[c], 1)[0]}`);
