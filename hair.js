// Hair you can cut. One small picture of waves, one mask of where the clippers went, one light shader.
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;uniform sampler2D H,M;uniform vec2 R;uniform float D,open,skin,wide,shine;uniform vec2 F;
float cut(vec2 q){return smoothstep(.1,.72,texture2D(M,q/R).r);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;
 vec3 t=texture2D(H,q/300.).rgb;float c=cut(q);
 float ax=mix(q.y/R.y,1.-q.x/R.x,wide);
 float f=smoothstep(F.x,F.y,ax);float len=mix(1.,f,open)*(1.-c);
 float a=smoothstep(t.g-.07,t.g+.07,len*1.16-.08);
 float band=.5+.5*sin(q.y*.021+sin(q.x*.012)*1.7+shine);
 float l=pow(t.r,1.7);
 vec3 hair=mix(vec3(.018,.016,.018),vec3(.30,.245,.215),l*(.38+.62*band))+vec3(.10,.13,.30)*pow(t.r,5.)*band;
 hair*=mix(.55,1.,len);
 vec3 col=hair;float al=a;
 if(skin>.5){float sh=cut(q+vec2(-3.,-5.));float n=t.b*.05;
  vec3 sk=vec3(.50,.305,.20)+n;sk*=mix(.38,1.,sh);sk*=.86+.14*sin(q.x*.01+q.y*.013);
  col=mix(sk,hair,a);al=1.;}
 gl_FragColor=vec4(col*al,al);}`;
export function hair(cv, { skin = false, wide = false, fade = [.34, .6] } = {}) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = n => gl.getUniformLocation(P, n), U = Object.fromEntries(['H', 'M', 'R', 'D', 'open', 'skin', 'wide', 'shine', 'F'].map(n => [n, u(n)]));
  const mk = document.createElement('canvas'), c = mk.getContext('2d'), Q = 2; let W, HH, dead = false, last = null, ready = false;
  const tex = (i, wrap) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
  tex(0, gl.REPEAT); tex(1, gl.CLAMP_TO_EDGE); gl.uniform1i(U.H, 0); gl.uniform1i(U.M, 1);
  const me = {
    open: 0, shine: 0, fade, wide,
    size() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return; W = r.width; HH = r.height; me.w = W; me.h = HH; cv.width = Math.round(W * d); cv.height = Math.round(HH * d); me.d = cv.width / W; mk.width = Math.ceil(W / Q); mk.height = Math.ceil(HH / Q); c.lineCap = 'round'; me.wipe(); },
    wipe() { c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, mk.width, mk.height); last = null; },
    lift() { last = null; },
    cut(x, y, r) { const p = last || [x, y]; for (const [w, a] of [[r * 2.1, .35], [r * 1.75, 1]]) { c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = w / Q; c.beginPath(); c.moveTo(p[0] / Q, p[1] / Q); c.lineTo(x / Q + .01, y / Q); c.stroke(); } last = [x, y]; },
    regrow(a) { c.fillStyle = `rgba(0,0,0,${a})`; c.fillRect(0, 0, mk.width, mk.height); },
    draw() { if (dead || !ready || !W) return; gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, mk); gl.uniform2f(U.R, W, HH); gl.uniform1f(U.D, me.d); gl.uniform1f(U.open, me.open); gl.uniform1f(U.skin, skin ? 1 : 0); gl.uniform1f(U.wide, me.wide ? 1 : 0); gl.uniform1f(U.shine, me.shine); gl.uniform2f(U.F, me.fade[0], me.fade[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    end() { dead = true; gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
  me.ready = pic().then(im => { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); ready = true; });
  cv.addEventListener('webglcontextlost', () => { if (!dead) { dead = true; cv.parentElement.classList.add('flat'); } });
  me.size(); return me;
}
let P0; const pic = () => P0 ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = window.IMG?.['img/hair.webp'] || 'img/hair.webp'; });
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const CLIPPER = `<svg class="clip" viewBox="0 0 40 92" aria-hidden="true"><defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="var(--gold-lo)"/><stop offset=".3" stop-color="var(--gold-hi)"/><stop offset=".55" stop-color="var(--gold)"/><stop offset="1" stop-color="var(--gold-lo)"/></linearGradient></defs><path d="M3 9V2h2.6v5h2.2V2h2.6v5h2.2V2h2.6v5h2.2V2h2.6v5h2.2V2h2.6v5h2.2V2h2.6v5h2.2V2H37v7l-3 7H6z" fill="var(--steel)"/><path d="M7 16h26l2 9-3 52c-.6 9-5 13-12 13S8.6 86 8 77L5 25z" fill="url(#gd)"/><rect x="15" y="34" width="10" height="22" rx="5" fill="var(--ink)" opacity=".8"/></svg>`;

// The opening: clippers run an S through the hair, then the top fades to skin and he's there, working
export function hero(root) {
  const cv = root.querySelector('canvas'), h = hair(cv); if (!h) { root.classList.add('flat'); return { end() {} }; }
  const tool = root.querySelector('.tool'), hint = root.querySelector('.hint'); let raf = 0, stop = false, on = false, idle = 0, t0 = 0, played = false, top = .5;
  const lay = () => { h.wide = innerWidth >= 900; h.size(); const a = root.querySelector('h1').getBoundingClientRect().top - root.getBoundingClientRect().top; top = Math.max(.3, Math.min(.62, (a - 6) / h.h)); h.fade = h.wide ? [.40, .62] : [top - .17, top + .005]; };
  const put = (x, y, a) => { tool.style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`; }, show = v => tool.classList.toggle('on', v);
  const S = t => { const w = h.w, H = h.h, X = h.wide ? .74 : .5, A = h.wide ? .17 : .36, th = t * Math.PI * (h.wide ? 3 : 2.5), y = .02 + (t + .36 * Math.sin(2 * th) / (2 * th / t || 1)) * (h.wide ? .96 : top - .11); return [w * (X + A * Math.cos(th) * (1 - .1 * t)), H * y]; };
  const frame = t => {
    raf = 0; if (stop) return; t0 ||= t; const e = (t - t0) / 1000; let more = true;
    if (!played) { const k = Math.min(1, e / 1.35), o = Math.max(0, Math.min(1, (e - 1.05) / .95)), n = 5; for (let i = 1; i <= n; i++) { const s = Math.max(0, k - (n - i) * .004); h.cut(...S(s), h.wide ? 50 : 40); } const p = S(k), b = S(Math.max(0, k - .02)); put(p[0], p[1], Math.atan2(p[1] - b[1], p[0] - b[0]) * 57.3 + 90); show(k < 1); h.open = o * o * (3 - 2 * o); h.shine = e * .8; if (e > 2.05) { played = true; h.open = 1; h.lift(); root.classList.add('done'); idle = 0; } }
    else if (on) h.shine += .01; else { idle++; if (idle > 50) h.regrow(.035); if (idle > 190) { h.wipe(); more = false; } }
    h.draw(); if (more) kick();
  }, kick = () => { raf ||= requestAnimationFrame(frame); };
  let lx, ly; const move = e => { if (!played || e.target.closest('a,button')) { on = false; show(false); return; } const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (!on) { h.lift(); lx = x; ly = y; } on = true; idle = 0; h.cut(x, y, h.wide ? 30 : 24); if (Math.hypot(x - lx, y - ly) > 5) { put(x, y, Math.atan2(y - ly, x - lx) * 57.3 + 90); lx = x; ly = y; show(true); hint?.classList.add('gone'); } kick(); }, off = () => { on = false; show(false); h.lift(); kick(); };
  root.addEventListener('pointermove', move, { passive: true }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) root.addEventListener(n, off);
  const rs = () => { if (Math.abs(root.clientWidth - h.w) < 2 && innerWidth < 900) return; lay(); if (played) h.open = 1; kick(); }; addEventListener('resize', rs); lay();
  h.ready.then(() => { if (calm()) { played = true; h.open = 1; root.classList.add('done'); idle = 999; } kick(); }).catch(() => root.classList.add('flat'));
  return { info: () => ({ played, open: h.open, on, w: h.w, h: h.h }), end() { stop = true; removeEventListener('resize', rs); h.end(); } };
}

// The road: the line he cuts runs from New Brunswick to the visitor's town, then he drives it
export function road(root, bearing) {
  const cv = root.querySelector('canvas'), h = hair(cv, { skin: true }), tool = root.querySelector('.tool'), car = root.querySelector('.car'), A = root.querySelector('.from'), B = root.querySelector('.to'); let raf = 0, stop = false, job = null;
  const path = (dx, dy, mi) => { const w = root.clientWidth, H = root.clientHeight, px = w < 700 ? 64 : 190, py = 92, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = -dy / L, sx = (w / 2 - px) / Math.max(.25, Math.abs(ux)), sy = (H / 2 - py) / Math.max(.25, Math.abs(uy)), s = Math.min(sx, sy), a = [w / 2 - ux * s, H / 2 - uy * s], b = [w / 2 + ux * s, H / 2 + uy * s], n = mi < 8 ? 1 : mi < 25 ? 1.5 : 2, amp = Math.min(w * .2, 88); return { a, b, at: t => { const w2 = Math.PI * 2 * n, k = Math.sin(t * w2) * amp * Math.min(1, t * 5, (1 - t) * 5); t -= .55 * Math.sin(2 * w2 * t) / (2 * w2); return [a[0] + (b[0] - a[0]) * t + uy * k, a[1] + (b[1] - a[1]) * t - ux * k]; } }; };
  const put = (el, p, a, s = 1) => { el.style.transform = `translate(${p[0]}px,${p[1]}px) rotate(${a}deg) scale(${s})`; }, dir = (P, t) => { const p = P.at(Math.max(0, t - .01)), q = P.at(Math.min(1, t + .01)); return Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3 + 90; }, tag = (el, p) => { const w = el.offsetWidth, x = Math.max(8, Math.min(root.clientWidth - w - 8, p[0] - w / 2)), y = p[1] > root.clientHeight / 2 ? p[1] + 34 : p[1] - 34 - el.offsetHeight; el.style.transform = `translate(${x}px,${y}px)`; };
  const frame = t => { raf = 0; if (stop || !job) return; const j = job; j.t0 ||= t; const e = j.now ? 99 : (t - j.t0) / 1000, k = Math.min(1, e / j.c), r = 17; if (h && j.k < 1) { for (let s = j.k; s <= k; s = Math.min(s + .006, s === k ? 9 : k)) h.cut(...j.P.at(s), r); j.k = k; } if (k < 1) { put(tool, j.P.at(k), dir(j.P, k), .8); tool.classList.add('on'); } else tool.classList.remove('on');
    const m = Math.max(0, Math.min(1, (e - j.c - .1) / j.d)), q = m < .5 ? 2 * m * m : 1 - (2 - 2 * m) ** 2 / 2; car.classList.toggle('on', e > j.c); put(car, j.P.at(q), dir(j.P, q)); if (h) { h.shine = Math.min(e, 6) * .5; h.draw(); } if (m >= 1) { root.classList.add('there'); j.done?.(); job = null; return; } raf = requestAnimationFrame(frame); };
  const go = (dx, dy, mi, done, now) => { root.classList.remove('there'); h?.size(); const P = path(dx, dy, mi); tag(A, P.a); tag(B, P.b); job = { P, k: 0, c: 1 + Math.min(.5, mi / 80), d: 1.5, done, now: now || calm() }; raf ||= requestAnimationFrame(frame); };
  if (!h) root.classList.add('flat'); h?.ready.then(() => { h.draw(); });
  return { go, blank() { h?.draw(); }, busy: () => !!job, end() { stop = true; h?.end(); } };
}
