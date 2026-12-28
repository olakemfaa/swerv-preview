import { hero, CLIPPER, calm } from './hair.js'; import { cape } from './cape.js'; import { drive } from './drive.js'; import { chair, words } from './chair.js'; import { REELS, CUTS, miles, findTown, now } from './data.js'; import * as P from './pages.js'; import { book, wire, add, B } from './book.js';
const main = document.getElementById('main'), $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], HERO = $('.hero').outerHTML, TITLES = { home: 'Swerv Cuts: the barber who comes to you in New Jersey', work: 'His work | Swerv Cuts', prices: 'Prices | Swerv Cuts', gabe: 'Gabe | Swerv Cuts', book: 'Book a cut | Swerv Cuts' };
let H = null, R = null, K = null, here = '', io = []; const LOOK = { side: 'Mid', top: 'Curls', beard: 'Short', part: false }, wide = () => innerWidth >= 900;
const watch = (els, fn, o) => { const i = new IntersectionObserver(es => es.forEach(e => fn(e, i)), o); els.forEach(e => i.observe(e)); io.push(i); return i; };
function clean() { H?.end(); R?.end(); K?.end(); H = R = K = null; io.forEach(i => i.disconnect()); io = []; main.oninput = main.onsubmit = main.onclick = null; }
function polish() {
  if (!calm()) { const el = $$('main h2, .him figure, .feed .tile, .cards li').filter(e => !e.closest('.ride') && e.getBoundingClientRect().top > innerHeight); el.forEach(e => e.classList.add('up')); watch(el, (e, i) => { if (e.isIntersecting) { e.target.classList.add('in'); i.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' }); }
  watch($$('video[data-auto]'), e => { const v = e.target; if (e.isIntersecting && !calm()) { if (!v.src) v.src = P.src(v.dataset.src); v.play().catch(() => {}); } else v.pause(); }, { threshold: .4 });
  const t = $(`.hrs [data-d="${now().day}"]`); t?.classList.add('now');
}
function home(first) {
  if (!first) { main.innerHTML = HERO + '<div id="rest"></div>'; const v = $('#hv'); v.poster = P.src('vid/hero.webp'); v.src = P.src('vid/hero.mp4'); v.muted = true; }
  $('#rest').innerHTML = P.home(); $$('.tool').forEach(t => { t.innerHTML = CLIPPER; });
  const v = $('#hv'); v.muted = true; if (calm()) { v.removeAttribute('autoplay'); v.pause(); } else watch([v], e => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); });
  H = wide() ? hero($('.hero')) : cape($('.hero'), calm());
  K = chair($('.design'), LOOK, { calm: calm(), src: P.src, change: k => { const c = CUTS.find(c => c.id === (k.side === 'Taper' ? 'taper' : 'fade')); $('.take strong').textContent = `$${c.price}`; $('.take span').textContent = words(k); } });
  $('#take').onclick = () => { delete B.cuts.taper; delete B.cuts.fade; B.cuts[LOOK.side === 'Taper' ? 'taper' : 'fade'] = 1; B.look = { ...LOOK }; B.pic = K.snap(); B.style = ''; B.sent = false; B.step = B.town ? 1 : 0; location.hash = 'book'; };
  const ride = $('.ride'); R = drive(ride, { calm: calm(), src: P.src });
  const pull = name => { const t = findTown(name), m = t && miles(t); B.town = t || name.trim(); $('#sign').textContent = B.town; $('#town').value = B.town; $('#far').textContent = !t ? `${B.town} isn’t on this map yet. Send it in and Gabe will tell you.` : m < 1 ? 'You’re right where he starts.' : m < 10 ? `${t} is about ${m} mile${m > 1 ? 's' : ''} from where he starts.` : `${t} is about ${m} miles out. Ten or more, the price can change.`; $$('[data-town]').forEach(c => c.setAttribute('aria-pressed', c.dataset.town === t)); R.go(); };
  $('#find').onsubmit = e => { e.preventDefault(); const i = $('#town'); if (!i.value.trim()) return i.focus(); i.blur(); pull(i.value); }; $$('[data-town]').forEach(c => c.onclick = () => pull(c.dataset.town)); $('#fromtown').onclick = () => { B.step = B.town ? 1 : 0; B.sent = false; location.hash = 'book'; }; $('#skip').onclick = () => scrollTo({ top: ride.offsetTop + ride.offsetHeight - innerHeight, behavior: 'instant' });
  const s = $('.slide'); $('input', s).oninput = e => s.style.setProperty('--x', e.target.value + '%');
}
function route() {
  let p = location.hash.slice(1) || 'home'; if (p === 'main') return; const cut = p === 'cut'; if (!TITLES[p]) p = 'home'; const chairTop = () => cut && requestAnimationFrame(() => $('#cut').scrollIntoView({ behavior: 'instant' })); if (p === here && cut) return $('#cut').scrollIntoView(); const first = !here; if (p === here && p !== 'book') return; clean(); if ($('#view')?.open) $('#view').close();
  document.title = TITLES[p]; document.body.classList.toggle('light', p === 'prices' || p === 'book'); $('footer').classList.toggle('quiet', p === 'book'); $$('#nav a').forEach(a => a.getAttribute('href') === '#' + p ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (p === 'home') home(first && !!$('#hv')); else if (p === 'book') { main.innerHTML = book(); wire(main); } else main.innerHTML = P[p]();
  if (p === 'work') $$('[data-tag]').forEach(b => b.onclick = () => { $$('[data-tag]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.tile').forEach(t => { t.hidden = b.dataset.tag !== 'all' && REELS.find(r => r.id === t.dataset.reel).tag !== b.dataset.tag; }); });
  if (!first) { scrollTo({ top: 0, behavior: 'instant' }); (p === 'book' ? $('h1', main) : main)?.focus({ preventScroll: true }); } here = p; if (p !== 'book') polish(); chairTop(); document.body.dataset.ready = '1';
}
// Full-screen videos: swipe up for the next, only the one on screen and the one after it load
function view(id) {
  let d = $('#view'); if (!d) { d = document.createElement('dialog'); d.id = 'view'; d.setAttribute('aria-label', 'Videos'); document.body.append(d); d.addEventListener('close', () => { d.io?.disconnect(); d.innerHTML = ''; document.documentElement.style.overflow = ''; }); }
  const tag = here === 'work' ? $('[data-tag][aria-pressed=true]')?.dataset.tag : 'all', L = REELS.filter(r => tag === 'all' || r.tag === tag);
  d.innerHTML = `<button class="shut" aria-label="Close videos">×</button><div class="reel" tabindex="0">${L.map(r => `<article data-id="${r.id}"><video muted loop playsinline preload="none" poster="${P.src(`vid/${r.id}.webp`)}" data-src="${P.src(`vid/${r.id}.mp4`)}" aria-label="${r.name}"></video><div class="cap2"><h2>${r.name}</h2><p>${r.say}</p><button class="btn" data-cut="${r.cut}">Book this cut</button></div></article>`).join('')}</div>`;
  d.showModal(); document.documentElement.style.overflow = 'hidden'; const a = $$('article', d), load = v => { if (v && !v.src) { v.src = v.dataset.src; v.load(); } }; $(`[data-id="${id}"]`, d).scrollIntoView({ behavior: 'instant' });
  d.io = new IntersectionObserver(es => es.forEach(e => { const v = $('video', e.target); if (e.isIntersecting) { load(v); if (!calm()) v.play().catch(() => {}); else v.controls = true; setTimeout(() => load($('video', a[a.indexOf(e.target) + 1] || e.target)), 900); } else v.pause(); }), { root: $('.reel', d), threshold: .6 }); a.forEach(x => d.io.observe(x));
  $('.shut', d).onclick = () => d.close(); $$('video', d).forEach(v => v.onclick = () => v.paused ? v.play() : v.pause());
}
addEventListener('click', e => { const t = e.target.closest('[data-reel],[data-cut]'); if (!t) return; if (t.dataset.reel) return view(t.dataset.reel); add(t.dataset.cut); B.sent = false; B.step = B.town ? 1 : 0; $('#view')?.open && $('#view').close(); location.hash = 'book'; });
const pole = $('.pole b'); addEventListener('scroll', () => { pole.style.transform = `translateX(${-(scrollY * .4 % 48)}px)`; }, { passive: true });
addEventListener('hashchange', route); route();
window.__s = { B, hero: () => H?.info?.(), ride: () => R?.info?.(), chair: () => K?.info?.() };
