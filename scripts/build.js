import {mkdir,copyFile,cp,rm} from 'node:fs/promises';
const files=['espagnol-don-quijote.html','symetrie-centrale.html','symetrie-centrale.js','anglais-seances.html','geographie-louise.html','maths-relatifs.js','geo-week.js','english-exam-2.js','geography-exam2.js','spanish.js','journal.js','maths.js','geometry.js','geography.js','exam-plan.js','figures.js','index.html','app.js','core.js','data.js','english.js','catalog.js','planning.js','views-v2.js','sync.js','config.js','styles.css','sw.js','manifest.webmanifest','icon.svg'];
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
for(const file of files) await copyFile(file,`dist/${file}`);
await cp('pdf', 'dist/pdf', { recursive: true });
console.log('Application statique prête dans dist/');
