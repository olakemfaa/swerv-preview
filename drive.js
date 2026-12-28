// Ride with him: scrolling drives a night road, and each stop is a real place he cut, with his video in the window
import { quad } from './cape.js';
const FS = `precision highp float;uniform vec2 R;uniform float D,H,F,Z,C,A,B,T;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float X(float z){return 5.*sin(z*.0523);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float x=(q.x-R.x*.5)/F,y=(q.y-H)/F,cs=cos(A),sn=sin(A);vec2 d=vec2(x*cs+sn,cs-x*sn);float an=atan(d.x,d.y);vec3 c;
 float up=max(0.,-y);vec3 glow=vec3(.20,.085,.045);
 c=mix(vec3(.030,.026,.050)+glow*.62*exp(-pow(an-.25,2.)*3.),vec3(.0035,.004,.013),smoothstep(0.,.55,up));
 vec2 sg=vec2(an*90.,up*90.);float st=h2(floor(sg));c+=step(.988,st)*smoothstep(.16,.02,length(fract(sg)-.5))*.35*smoothstep(.1,.35,up);
 float bi=floor(an*26.),bh=(.030+.095*pow(h1(bi+3.),2.2))*(.55+.45*cos(an*2.));vec2 wn=vec2(fract(an*26.)*7.,up*210.);float inb=step(up,bh)*step(.06,fract(an*26.));if(up>0.){c=mix(c,vec3(.006,.006,.013),inb);c+=inb*step(.70,h2(floor(wn)+bi*17.))*step(.3,fract(wn.x))*step(.35,fract(wn.y))*vec3(.52,.30,.10)*.42;}
 float tr=.010+.035*n1(an*21.+4.)+.013*n1(an*90.);c=mix(c,vec3(.003,.0035,.006),smoothstep(tr+.004,tr-.002,up));
 if(y>0.){float t=1.3/max(y,.0008);vec2 w=vec2(C,Z)+d*t;float rx=w.x-X(w.y),px=t/F*1.4;float ax=abs(rx);
  float fz=smoothstep(14.,3.,t);float g=.5+.5*(h2(floor(w*70.))-.5)*fz+.35*(n1(w.x*2.3+n1(w.y*.7)*3.)-.5)+.25*(n1(w.y*1.1+w.x)-.5);vec3 as=vec3(.020,.020,.027)*(.75+.5*g),gr=vec3(.007,.011,.009)*(.5+g);float rd=smoothstep(5.2+px,5.2-px,ax);vec3 gd=mix(gr,as,rd);
  float ln=smoothstep(.07+px,.07-px*.3,abs(ax-4.55))*.8;float ye=smoothstep(.055+px,.055,abs(abs(rx)-.17));float pv=min(1.,.12/px);vec3 paint=ln*vec3(.75)*pv+ye*vec3(.85,.52,.08)*pv;
  float ch=cos(B),sh=sin(B);vec2 v=w-vec2(C,Z);vec2 l=vec2(v.x*ch-v.y*sh,v.x*sh+v.y*ch);float hw=1.1+max(l.y,0.)*.20;float be=(exp(-pow((l.x-.6)/hw,2.))+exp(-pow((l.x+.8)/hw,2.)))*smoothstep(.8,5.,l.y)*exp(-max(l.y,0.)/15.);
  vec3 li=vec3(.55,.60,.85)*.55+vec3(1.,.90,.70)*be*7.;vec3 pool=vec3(0.);for(int i=0;i<8;i++){float k=floor(Z/20.)-1.+float(i);float sd=mod(k,2.)<.5?1.:-1.;vec2 L=vec2(X(k*20.)+sd*5.4,k*20.);vec2 e=w-L;pool+=vec3(1.,.55,.20)*exp(-dot(e,e)/26.);}
  c=gd*(li+pool*9.)+paint*(li*.16+pool*.6);c+=glow*.10*exp(-y*9.)*rd;c=mix(c,vec3(.026,.018,.028),smoothstep(26.,120.,t)*.85);}
 for(int i=0;i<8;i++){float k=floor(Z/20.)-1.+float(i);float sd=mod(k,2.)<.5?1.:-1.;vec2 r=vec2(X(k*20.)+sd*5.9-C,k*20.-Z);float zc=r.x*sn+r.y*cs;if(zc<1.2)continue;float xc=(r.x*cs-r.y*sn)/zc,yh=-4.6/zc,yb=1.3/zc,hx=xc-sd*1.1/zc*cs;float fd=smoothstep(1.2,5.,zc)*exp(-zc/70.);
  c=mix(c,vec3(.006),smoothstep(.05/zc+.0012,.05/zc,abs(x-xc))*step(yh,y)*step(y,yb)*.9);c=mix(c,vec3(.006),smoothstep(.04/zc+.001,.04/zc,abs(y-yh))*step(min(xc,hx),x)*step(x,max(xc,hx))*.9);
  float ds=length(vec2(x-hx,(y-yh)*1.5))*zc;c+=vec3(1.,.56,.21)*fd*(.05/(ds*ds+.035)*.42+.10*exp(-ds*.75));if(y>0.){float yr=5.9/zc;c+=vec3(1.,.50,.17)*fd*.20*exp(-abs(x-hx)*zc*2.1)*exp(-pow((y-yr)*zc*.30,2.))*(.55+.45*n1(y*zc*8.));}}
 c*=1.-.30*pow(length((q/R-.5)*vec2(1.,.8))*1.2,2.);gl_FragColor=vec4(pow(c/(1.+c*.55),vec3(.4545))+ (h2(q)-.5)*.012,1.);}`;
const X = z => 5 * Math.sin(z * .0523), GAP = 60, OFF = 6.6, BACK = 9, sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export function drive(sec, { calm, src }) {
  const box = sec.querySelector('.road'), cv = box.querySelector('canvas'), G = quad(cv, FS, ['R', 'D', 'H', 'F', 'Z', 'C', 'A', 'B', 'T']); if (!G || calm) { sec.classList.add('still'); G?.end(); return { still: true, go() {}, end() {} }; }
  const { gl, U } = G, st = [...box.querySelectorAll('.stop')], say = [...box.querySelectorAll('.quote')], N = st.length; let raf = 0, stop = false, on = false, W, HH, d, s = 0, goal = 0, extra = 0, slow = 0, last = 0, cap = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.25 : 1), seen = -1;
  const size = () => { W = box.clientWidth; HH = box.clientHeight; d = cap; cv.width = Math.round(W * d); cv.height = Math.round(HH * d); }, read = () => { const r = sec.getBoundingClientRect(); goal = Math.max(0, Math.min(N, -r.top / Math.max(1, r.height - HH) * N)); };
  const frame = t => {
    raf = 0; if (stop || !on) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; s += (goal - s) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - s) < .0004) s = goal; extra *= Math.exp(-dt * 2.3); if (extra < .02) extra = 0;
    const i = Math.min(N - 1, Math.floor(s)), fr = s - i, Z = GAP * (i + sm(.16, .84, fr)) - BACK - extra, side = k => k % 2 ? -1 : 1, H = HH * (W < 900 ? .50 : .52), F = Math.min(W * 1.25, HH * .95), slope = Math.atan(5 * .0523 * Math.cos(Z * .0523)); let yaw = slope; const C = X(Z) + 1.9; let near = -1;
    const pos = st.map((e, k) => { const z = GAP * (k + 1), x = X(z) + side(k) * OFF + (side(k) > 0 ? 1.9 : 0); return [x - C, z - Z]; });
    pos.forEach(([x, z], k) => { if (z < .5) return; const w = sm(27, BACK + .5, z) * (k === N - 1 ? 1 : sm(1.5, BACK - .5, z)); if (w > 0) { yaw += (Math.atan2(x, z) - slope) * w; near = k; } });
    const cs = Math.cos(yaw), sn = Math.sin(yaw), D0 = Math.hypot(OFF, BACK); st.forEach((e, k) => { const [x, z] = pos[k], zc = x * sn + z * cs, xc = x * cs - z * sn, vis = zc > 3.6 && zc < 92; e.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const q = D0 / zc; e.style.zIndex = 100 - Math.round(zc); e.style.opacity = Math.min(1, (zc - 3.6) / 2.4) * sm(92, 60, zc); e.style.transform = `translate3d(${(W / 2 + F * xc / zc).toFixed(1)}px,${(H + F * 1.3 / zc).toFixed(1)}px,0) scale(${q.toFixed(4)})`; });
    say.forEach((e, k) => { const a = k ? Math.max(0, 1 - Math.abs(s - k) / .24) : 1 - s / .3, v = k === N && s > N - .24 ? 1 : a; e.style.opacity = Math.max(0, Math.min(1, v * 1.8)); e.style.visibility = v > .02 ? 'visible' : 'hidden'; e.style.transform = `translateY(${((1 - Math.min(1, Math.max(0, v) * 1.8)) * 18).toFixed(1)}px)`; });
    const k0 = Math.round(s) - 1; if (k0 !== seen) { seen = k0; st.forEach((e, k) => { const v = e.querySelector('video'); if (!v) return; if (Math.abs(k - k0) <= 1 && !v.src) { v.src = src(v.dataset.src); } if (k === k0 || (k0 < 0 && k === 0)) v.play().catch(() => {}); else v.pause(); }); }
    gl.uniform2f(U.R, W, HH); gl.uniform1f(U.D, d); gl.uniform1f(U.H, H); gl.uniform1f(U.F, F); gl.uniform1f(U.Z, Z); gl.uniform1f(U.C, C); gl.uniform1f(U.A, yaw); gl.uniform1f(U.B, slope); G.draw();
    if (dt > .028) { if (++slow > 14 && cap > .7) { cap *= .8; slow = 0; size(); } } else slow = Math.max(0, slow - .3); if (s !== goal || extra) raf = requestAnimationFrame(frame);
  }, kick = () => { raf ||= requestAnimationFrame(frame); }, sc = () => { if (on) { read(); kick(); } }, rs = () => { if (box.clientWidth === W && Math.abs(box.clientHeight - HH) < 2) return; size(); sc(); };
  const io = new IntersectionObserver(e => { on = e.at(-1).isIntersecting; if (on) { size(); read(); last = 0; kick(); } else { st.forEach(x => x.querySelector('video')?.pause()); seen = -2; } }, { rootMargin: '60px' }); io.observe(sec); addEventListener('scroll', sc, { passive: true }); addEventListener('resize', rs); cv.addEventListener('webglcontextlost', () => { if (!stop) { stop = true; sec.classList.add('still'); } }); size();
  return { info: () => ({ s, goal, on, cap }), go() { extra = 42; kick(); }, end() { stop = true; io.disconnect(); removeEventListener('scroll', sc); removeEventListener('resize', rs); G.end(); } };
}
