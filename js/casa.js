import './calma.js';
// O índice: passar o mouse, tocar ou usar o teclado troca a foto do ambiente.
const b = [...document.querySelectorAll('.u-nomes button')], f = [...document.querySelectorAll('.u-telas figure')];
const vai = i => { b.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); f.forEach((x, k) => { x.hidden = k !== i; }); };
b.forEach((x, i) => { x.addEventListener('click', () => vai(i)); x.addEventListener('focus', () => x.matches(':focus-visible') && vai(i)); x.addEventListener('pointerenter', e => e.pointerType === 'mouse' && vai(i)); });
addEventListener('load', () => f.forEach(x => { const i = x.querySelector('img'); i.loading = 'eager'; }));
