/* School Revision Q&A: shared helpers and the month list.
   Each month has its own file in this folder (june.js, july.js ...).
   Item fields
     q  question          a  answer           i  picture(s)      n  short "why" note
     e  English meaning   my big Myanmar text o  quiz choices    v  drawing / number boxes
     t  tiles to put in order (written in the correct order)
     full  the complete word or sentence      key  the quiz answer when it is shorter than "a"
     open  true = many good answers, not in the quiz     check  1 = shows a "please check" mark
   Pictures: 'apple' = img/photo/apple.webp (colour photo), '~girl' = img/pic/girl.webp (drawing), 'img/...' = any file
   In drawings, a value that starts with ? is a blank: '?12' shows ? first, and 12 when the answer is open. */
window.KGREV = { months: [
  { k: 'june', n: 'June', c: '#ef476f', em: '🌈', top: 'My body, my family, colours and numbers to 10' },
  { k: 'july', n: 'July', c: '#d9600a', em: '🏠', top: 'My home, jobs, food, sports, more and less' },
  { k: 'august', n: 'August', c: '#07845f', em: '🐘', top: 'Animals, kitchen words and numbers to 20' },
  { k: 'september', n: 'September', c: '#0f7799', em: '🌻', top: 'Plants, fruits, vegetables and sentences' },
  { k: 'october', n: 'October', c: '#7a2fe0', em: '🐳', top: 'Special sounds, living things, tens and ones' },
  { k: 'november', n: 'November', c: '#c9184a', em: '🐄', top: 'Animal homes, being kind and word problems' }
], papers: [] };
window.REV = {
  ALL33: 'က ခ ဂ ဃ င စ ဆ ဇ ဈ ည ဋ ဌ ဍ ဎ ဏ တ ထ ဒ ဓ န ပ ဖ ဗ ဘ မ ယ ရ လ ဝ သ ဟ ဠ အ'.split(' '),
  add: (m, s, secs) => window.KGREV.papers.push({ id: m + '-' + s, m, s, secs }),
  sec: (t, items, x) => Object.assign({ t, items }, x || {}),
  q: (q, a, i, x) => Object.assign({ q, a, i }, x || {}),
  tf: (q, yes, i, n) => ({ q, a: yes ? 'True' : 'False', i, n, o: ['True', 'False'] }),
  /* pick: choose every right picture. list = [picture, word, 1 if correct] */
  pick: (q, list, n) => ({ q, a: list.filter(x => x[2]).map(x => x[1]).join(', '), v: { pick: list }, n }),
  /* find: choose every cell that matches */
  find: (q, hit, cells, x) => {
    cells = cells.split(' '); const hs = [].concat(hit);
    return Object.assign({ q, a: hs.map(k => k + '  ×  ' + cells.filter(c => c === k).length).join('      '), v: { find: cells, hit: hs } }, x || {});
  },
  /* letters of the alphabet from a to b */
  run: (a, b) => REV.ALL33.slice(REV.ALL33.indexOf(a), REV.ALL33.indexOf(b) + 1),
  order: (q, e, a, b) => { const L = REV.run(a, b); return { q, e, a: L.join(' '), v: { row: L.map(x => '?' + x) }, t: L, join: ' ' }; },
  next: s => s.split(' ').map(x => {
    const A = REV.ALL33, k = A.indexOf(x), n = A[k + 1];
    return { q: x + ' ၊ ____', a: n, v: { row: [x, '?' + n] }, o: [n, A[(k + 3) % 33], A[(k + 32) % 33]] };
  }),
  /* three steps row (short, low, high tone) with blanks at the given places */
  steps: (a, b, c, blanks, o) => ({ q: 'Fill in the missing word.', a: [a, b, c].join('    '), v: { row: [a, b, c].map((x, i) => (blanks.includes(i) ? '?' : '') + x) }, key: blanks.map(i => [a, b, c][i]).join(' ၊ '), o }),
  /* make a sentence from mixed words */
  sent: (w, a, i) => ({ q: w, a, i, t: a.replace('.', '').split(' '), join: ' ' })
};
