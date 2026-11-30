const exams = [
  {
    date: 'Lundi 30 novembre',
    duration: 25,
    title: 'Les bases',
    focus: 'Signes, opposés, distance à zéro et premiers placements.'
  },
  {
    date: 'Mardi 1er décembre',
    duration: 30,
    title: 'Graduations et encadrements',
    focus: 'Graduations décimales, encadrements et lecture de coordonnées.'
  },
  {
    date: 'Mercredi 2 décembre',
    duration: 30,
    title: 'En conditions de contrôle',
    focus: 'Comparaisons à justifier, symétrie sur la droite et coordonnées à déduire.'
  }
];

export function relatifsView() {
  const folder = './pdf/maths-relatifs';
  return `
    <div class="intro">
      <div>
        <div class="eyebrow">MATHÉMATIQUES · 5e</div>
        <h1>Nombres relatifs et repérage</h1>
        <p>Un examen blanc par jour pour préparer l’interrogation du jeudi 3 décembre.
        Imprime le sujet, réponds sans calculatrice, puis ouvre le corrigé.</p>
      </div>
    </div>
    <div class="grid weekly-grid">
      ${exams.map(({date, duration, title, focus}, index) => {
        const number = index + 1;
        return `
          <article class="card">
            <p>${date} · ${duration} min · sur 20</p>
            <h2>${title}</h2>
            <p>${focus}</p>
            <div class="actions">
              <a class="button" href="${folder}/sujet-${number}.pdf"
                target="_blank" rel="noopener" aria-label="Sujet PDF · ${date}">Sujet PDF</a>
              <a class="button secondary" href="${folder}/corrige-${number}.pdf"
                target="_blank" rel="noopener" aria-label="Corrigé PDF · ${date}">Corrigé PDF</a>
            </div>
          </article>`;
      }).join('')}
    </div>`;
}
