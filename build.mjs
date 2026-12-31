// Turns receipts-source.json into receipts.js, scrambled so answers aren't readable at a glance.
// Run: node build.mjs
import fs from 'fs';
globalThis.window=globalThis;
(0,eval)(fs.readFileSync('names.js','utf8'));
const src = JSON.parse(fs.readFileSync('receipts-source.json','utf8'));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').replace(/^the /,'').replace(/\s+/g,' ').trim();
let bad = 0;
const fail = m => { console.log('FIX: '+m); bad++; };
src.forEach((r,i)=>{
  const who = `Receipt ${i+1} (${r.answer})`, list = NAMES[r.category];
  if(r.items.length!==7) fail(who+' needs 7 items');
  if(!list) return fail(`${who}: no names for category "${r.category}"`);
  if(!list.includes(r.answer)) return fail(who+' is missing from names.js');
  // Typing the first 2 or 3 letters must also bring up other names.
  const main = norm(r.answer).split(' ').filter(w=>!['of','and','da','the'].includes(w));
  for(const [j,w] of main.entries()) for(const [n,min] of j?[[2,3]]:[[2,5],[3,3]]){
    const p = w.slice(0,n), c = list.filter(x=>(' '+norm(x)).includes(' '+p)).length;
    if(c<min) fail(`${who}: "${p}" only suggests ${c}, needs ${min}. Add lookalikes to names.js`);
  }
});
// Daily receipts need a date and a reason, and there can't be two on one day or a gap in between.
const dates = src.filter(r=>r.date).map(r=>r.date).sort();
src.forEach(r=>{ if(r.date && !r.today) fail(`${r.date} needs a "today" line`); });
dates.forEach((d,i)=>{ if(i && Date.parse(d)-Date.parse(dates[i-1])!==864e5) fail(`Gap or repeat between ${dates[i-1]} and ${d}`); });
if(bad) process.exit(1);
const enc = r => Buffer.from(JSON.stringify(r)).toString('base64').split('').reverse().join('');
fs.writeFileSync('receipts.js','window.RECEIPTS=[\n'+src.map(r=>JSON.stringify(enc(r))).join(',\n')+'\n];\n');
console.log(src.length+` receipts written, all checks passed. Daily receipts run through ${dates.at(-1)}.`);
