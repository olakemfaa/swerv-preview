// The cut designer: a practice head in a cape. Hair is grown in thin layers, and one length map decides the fade, the top and the beard.
const LEN = `uniform float fade,taper,top,beard,part;
float line(float a){float y=.545-.05*smoothstep(.2,.6,a);y=mix(y,.27,smoothstep(.70,.75,a));y=mix(y,-.17,smoothstep(1.10,1.15,a));y=mix(y,.155,smoothstep(1.44,1.54,a));y=mix(y,-.44,smoothstep(1.92,2.14,a));return y-.05*smoothstep(2.4,2.9,a);}
float azi(vec3 p){return atan(abs(p.x),p.z+.0);}
float sides(vec3 p,float a){float drop=.34*smoothstep(1.7,2.7,a);float lo=mix(-.30,.40,fade)-drop,hi=lo+.46;float f=smoothstep(lo,hi,p.y);f*=f;
 float tp=1.-(1.-smoothstep(-.14,.12,p.y))*smoothstep(1.05,1.15,a)*(1.-smoothstep(1.5,1.6,a));tp*=mix(1.,smoothstep(-.44,-.10,p.y),smoothstep(1.9,2.2,a));return mix(f,tp,taper);}
float scalp(vec3 p){float a=azi(p);return smoothstep(-.010,.012,p.y-line(a))*step(-.6,p.y);}
float cutline(vec3 p,float a){float y=mix(mix(.33,.62,fade),.40,taper)+.10*(a-.75);return step(0.,p.x)*smoothstep(.046,.032,abs(p.y-y))*step(.60,a)*smoothstep(1.95,1.85,a);}
float hlen(vec3 p){float a=azi(p);float s=sides(p,a);float up=smoothstep(mix(.30,.62,fade)*(1.-.45*taper)-.12,.86,p.y+.06*sin(a*3.));float side=mix(.030,.052,taper)+top*.18*taper;float l=mix(side,.032+top,up)*s;
 return l;}
float bmask(vec3 p){float a=azi(p),x=abs(p.x);float ck=mix(-.335,-.30,smoothstep(.1,.35,a));ck=mix(ck,-.37,smoothstep(.36,.62,a));ck=mix(ck,-.02,smoothstep(.75,1.22,a));
 float m=smoothstep(.012,-.012,p.y-ck)*smoothstep(1.50,1.45,a)*smoothstep(0.,.02,p.y+.60+.44*p.z);
 float lip=length(vec2(x/.185,(p.y+.480)/.082));m*=smoothstep(.96,1.06,lip);float dip=length(vec2((x-.13)/.055,(p.y+.60)/.045));m*=mix(1.,smoothstep(.8,1.1,dip),.6);return m;}
float blen(vec3 p){float a=azi(p);return beard*mix(.55,1.35,smoothstep(-.35,-.80,p.y))*mix(1.,.45,smoothstep(.9,1.3,a));}
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const VS = `precision highp float;attribute vec3 P,N;uniform mat4 V;uniform vec3 E;uniform float k,cape;varying vec3 p,n,e;varying float L;${LEN}
void main(){p=P*(cape>.5?1.:32767./16000.);n=normalize(N);float h=0.;L=0.;if(k>0.){float s=scalp(p),b=bmask(p)*step(.001,beard);L=max(s*hlen(p),b*blen(p));float c=.82+.36*ns(p*9.);h=L*k*mix(1.,c,step(.08,top)*s);}
vec3 q=p+n*h;e=E-q;gl_Position=V*vec4(q,1.);}`;
const FS = `precision highp float;varying vec3 p,n,e;varying float L;uniform float k,cape,T;${LEN}
uniform float rim;uniform vec3 K,R1,R2;vec3 lit(vec3 N,vec3 V,vec3 b,float g,float s){vec3 a=K,r1=R1,r2=R2;float d=max(0.,dot(N,a)*.72+.28);vec3 c=b*(d*d*vec3(1.75,1.60,1.44)+vec3(.050,.055,.085));vec3 H=normalize(a+V);c+=s*pow(max(0.,dot(N,H)),g)*vec3(1.,.92,.8);float f=pow(1.-max(0.,dot(N,V)),2.6);c+=f*rim*(max(0.,dot(N,r1)+.25)*vec3(.16,.27,1.05)*.75+max(0.,dot(N,r2)+.2)*vec3(1.05,.66,.24)*.62);return c;}
void main(){vec3 N=normalize(n),V=normalize(e);
 if(cape>1.5){gl_FragColor=vec4(pow(lit(N,V,vec3(.80,.78,.74),20.,.03),vec3(.4545)),1.);return;}
 if(cape>.5){float w=.5+.5*sin(p.x*260.)*sin(p.y*260.+p.z*200.);vec3 c=lit(N,V,vec3(.020,.052,.56)*(.92+.08*w),26.,.10);gl_FragColor=vec4(pow(c,vec3(.4545)),smoothstep(-2.30,-1.72,p.y));return;}
 float sc=scalp(p),hl=hlen(p),bm=bmask(p)*step(.001,beard);
 if(k<=0.){vec3 b=vec3(.235,.105,.058);float m=ns(p*46.)*.5+ns(p*110.)*.5;b*=.93+.12*m;b=mix(b,vec3(.27,.095,.07),.55*(1.-smoothstep(.75,1.05,length(vec2(p.x/.17,(p.y+.478)/.072))))*step(.6,p.z));
  float az=azi(p),sd=sides(p,az),fr=sqrt(clamp(sd,0.,1.)),pf=1.-pow(1.-fr,3.2);pf*=mix(.55+.75*ns(p*170.),1.,pf);float d=sc*clamp(pf*.97,0.,.96);d=max(d,sc*.07);d*=1.-.92*part*cutline(p,az)*sc;d=max(d,bm*.86);
  float br=(1.-smoothstep(.75,1.05,length(vec2((abs(p.x)-.235)/.150,(p.y-.128+.30*pow(abs(p.x)-.20,2.)*4.)/.030))))*step(.45,p.z);d=max(d,br*.86*(.7+.3*ns(vec3(p.x*160.,p.y*60.,1.))));
  float la=(1.-smoothstep(.6,1.,abs(p.y+.042-.55*pow(abs(p.x)-.222,2.)*3.)/.012))*(1.-smoothstep(.105,.125,abs(abs(p.x)-.222)))*step(.45,p.z);d=max(d,la*.8);
  vec3 c=lit(N,V,b,22.,.075*(1.-d)),hk=lit(N,V,vec3(.0125,.0088,.0070),12.,.02);float ao=smoothstep(-1.42,-.78,p.y);c*=mix(.32,1.,ao);gl_FragColor=vec4(mix(pow(c,vec3(.4545)),pow(hk,vec3(.4545)),d),1.);return;}
 float m=max(sc,bm);if(m<.5||L<.002||part*cutline(p,azi(p))>.5)discard;float dn=sc*(1.-bm)*(1.-smoothstep(.26,.74,sqrt(sides(p,azi(p)))));float cu=smoothstep(.06,.12,top)*sc*step(dn,.30),af=smoothstep(.22,.30,top)*sc;
 float h=L*k;float cs=mix(.0125,mix(.052,.021,af),cu);vec3 q=p;float cl=hash(floor(p/.09)+3.);
 q+=cu*mix(.020,.007,af)*vec3(sin(h*68.+cl*6.3+p.y*14.),cos(h*61.+cl*9.+p.x*17.),sin(h*57.+p.z*15.+1.));
 q+=(ns(p*32.)-.5)*.016;vec3 g=q/cs,i=floor(g),f=fract(g)-.5;vec3 j=(vec3(hash(i),hash(i+7.),hash(i+13.))-.5)*.5;vec3 o=f-j;o-=N*dot(o,N);float d=length(o),r=mix(.62,mix(.50,.56,af),cu)*sqrt(max(0.,1.-pow(k,1.5)*(.55+.6*hash(i+21.))));if(d>r||hash(i+31.)<dn)discard;
 vec3 sN=normalize(N+o*mix(.9,1.6,cu));float sh=mix(.22,1.,pow(k,.8));vec3 b=vec3(.0125,.0088,.0070)*(1.+.9*hash(i+5.));
 float wv=0.;if(top<.06){float rr=length(p-vec3(0.,1.02,-.42));wv=pow(.5+.5*sin(rr*66.+ns(p*7.)*3.4),3.)*smoothstep(.40,.62,p.y);}
 vec3 c=lit(sN,V,b,mix(16.,9.,cu),mix(.022,.045,cu)+wv*.20)*sh;gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}`;
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };
function drape() { // the cape and the paper strip at the neck
  const A = 96, R = 34, mk = (f, rows) => { const P = [], I = []; for (let r = 0; r <= rows; r++) for (let a = 0; a <= A; a++) P.push(...f(r / rows, a / A * Math.PI * 2)); for (let r = 0; r < rows; r++) for (let a = 0; a < A; a++) { const i = r * (A + 1) + a; I.push(i, i + 1, i + A + 1, i + 1, i + A + 2, i + A + 1); } const N = new Float32Array(P.length); for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3], u = [0, 1, 2].map(k => P[b + k] - P[a + k]), v = [0, 1, 2].map(k => P[c + k] - P[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const q of [a, b, c]) for (let k = 0; k < 3; k++) N[q + k] -= n[k]; } for (let r = 0; r <= rows; r++) for (let k = 0; k < 3; k++) { const x = r * (A + 1) * 3 + k, y = x + A * 3; N[x] = N[y] = N[x] + N[y]; } return { P: new Float32Array(P), N, I: new Uint16Array(I) }; };
  const cape = mk((t, a) => { const s = Math.pow(t, .62), out = Math.abs(Math.sin(a)), w = .50 + s * (1.02 + .42 * out), d = .50 + s * .78, fold = Math.min(1, t * 2.2) * (.050 * Math.sin(a * 11 + t * 2) + .030 * Math.sin(a * 19 - t * 3 + 1)), y = -1.13 - .10 * t - Math.pow(t, 1.9) * 1.25 - .06 * Math.cos(a); return [Math.sin(a) * (w + fold), y + fold * .5, -.20 + Math.cos(a) * (d + fold)]; }, R);
  return { cape, strip: mk((t, a) => [Math.sin(a) * (.485 + .02 * t), -1.00 - .16 * t - .06 * Math.cos(a), -.21 + Math.cos(a) * (.485 + .02 * t)], 3) };
}
export const LOOK = { fade: .5, taper: 0, top: .15, beard: .035, part: 0 };
export async function head(cv, url) {
  const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, 'P'); gl.bindAttribLocation(pr, 1, 'N'); gl.linkProgram(pr);
  const bin = await (await fetch(url)).arrayBuffer(); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getShaderInfoLog(gl.getAttachedShaders(pr)[0]), gl.getShaderInfoLog(gl.getAttachedShaders(pr)[1])); return null; }
  gl.useProgram(pr); const U = {}; for (const n of ['V', 'E', 'k', 'cape', 'rim', 'K', 'R1', 'R2', 'fade', 'taper', 'top', 'beard', 'part']) U[n] = gl.getUniformLocation(pr, n);
  const buf = (t, d) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }, part = (P, I, N, t) => ({ p: buf(gl.ARRAY_BUFFER, P), n: buf(gl.ARRAY_BUFFER, N), i: buf(gl.ELEMENT_ARRAY_BUFFER, I), c: I.length, t });
  const c = new Uint32Array(bin, 0, 4); let o = 16; const cut = (T, n) => { const a = new T(bin, o, n); o += Math.ceil(a.byteLength / 4) * 4; return a; }, rd = (v, f) => { const P = cut(Int16Array, v * 3), I = cut(Uint16Array, f * 3), N = cut(Int8Array, v * 3); return part(P, I, N, 1); };
  const face = rd(c[0], c[1]), hair = rd(c[2], c[3]), D = drape(), cape = part(D.cape.P, D.cape.I, D.cape.N), strip = part(D.strip.P, D.strip.I, D.strip.N);
  const use = m => { gl.bindBuffer(gl.ARRAY_BUFFER, m.p); gl.vertexAttribPointer(0, 3, m.t ? gl.SHORT : gl.FLOAT, !!m.t, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, m.n); gl.vertexAttribPointer(1, 3, m.t ? gl.BYTE : gl.FLOAT, !!m.t, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); }, go = m => gl.drawElements(gl.TRIANGLES, m.c, gl.UNSIGNED_SHORT, 0);
  gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enable(gl.DEPTH_TEST); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); let dead = false; cv.addEventListener('webglcontextlost', () => { dead = true; });
  return {
    draw(L, yaw, pitch = 0, { dist = 6.1, lift = -.13, layers = 24 } = {}) {
      if (dead) return; const w = cv.width, h = cv.height, f = 3.65 * Math.min(1, w / h / .92), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), fr = [sy * cp, sp, cy * cp], E = [fr[0] * dist, fr[1] * dist + lift, fr[2] * dist], r = [cy, 0, -sy], u = [-sy * sp, cp, -cy * sp], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const view = [r[0], u[0], fr[0], 0, r[1], u[1], fr[1], 0, r[2], u[2], fr[2], 0, -dot(r, E), -dot(u, E), -dot(fr, E), 1], n = 2, F = 14, pj = [f * h / w, 0, 0, 0, 0, f, 0, 0, 0, 0, (F + n) / (n - F), -1, 0, 0, 2 * F * n / (n - F), 0];
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U.V, false, mul(pj, view)); gl.uniform3fv(U.E, E); const L3 = (u, x, y, z) => { const l = Math.hypot(x, y, z); gl.uniform3f(u, (x * cy + z * sy) / l, y / l, (z * cy - x * sy) / l); }; L3(U.K, .55, .75, .8); L3(U.R1, -.95, .25, -.45); L3(U.R2, .95, .35, -.55); for (const k of ['fade', 'taper', 'top', 'beard', 'part']) gl.uniform1f(U[k], L[k]);
      gl.disable(gl.BLEND); gl.uniform1f(U.cape, 0); gl.uniform1f(U.k, 0); gl.uniform1f(U.rim, .75); use(face); go(face); gl.uniform1f(U.rim, .16); use(hair); for (let i = 1; i <= layers; i++) { gl.uniform1f(U.k, i / layers); go(hair); }
      gl.uniform1f(U.rim, .3); gl.uniform1f(U.k, 0); gl.uniform1f(U.cape, 2); use(strip); go(strip); gl.enable(gl.BLEND); gl.uniform1f(U.cape, 1); use(cape); go(cape);
    }, end() { dead = true; gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
