import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{t}from"./react.D5YvUFAZ.js";import{A as le,B as it,C as i,D as a,F as o,I as s,L,M,O,P,R as y,T,_,d,f,g,h,j as ee,k as te,m,n as ne,p,r as re,u as ie,v as ae,x as oe,y as se,z as ce}from"./ferrofluid.T9U0j--V.js";import{t as n}from"./jsx-runtime.CCsx2DCg.js";var x=e(t(),1);function ue(e,t,n){return e>=768&&n===`right`?{top:88,bottom:32,left:Math.round(e*.48),right:24}:{top:Math.round(t*.48),bottom:20,left:0,right:0}}var S=n(),C=Math.PI*2,w=e=>Array.from({length:e},(e,t)=>t),b=(e,t,n,r)=>[e+Math.cos(r)*n,t+Math.sin(r)*n];function E(e,t,n,r,i){let a=``;for(let o of w(r)){let s=o/r*C,[L,M]=b(e,t,n,s),[O,P]=b(e,t,n+i,s+Math.PI/r),[y,T]=b(e,t,n,s+C/r),[_,d]=b(e,t,n,s+.75*Math.PI/r),[f,g]=b(e,t,n,s+1.25*Math.PI/r);a+=`${o?``:`M${L} ${M}`}Q${_} ${d} ${O} ${P}Q${f} ${g} ${y} ${T}`}return a+`Z`}var D={fill:`url(#ferro-page-iron)`,stroke:h.accent,strokeWidth:1.4,strokeOpacity:.85},u={fill:`none`,stroke:h.accent,strokeWidth:1.5},k={solutions:()=>{let e=w(6).map(e=>b(200,150,105,e/6*C));return S.jsxs(S.Fragment,{children:[S.jsx(`path`,{d:`M`+e.map(e=>e.join(` `)).join(`L`)+`Z`,...u,strokeWidth:5,strokeOpacity:.55}),e.map(([e,t])=>S.jsx(`path`,{d:E(e,t,30,14,9),...D},e+`,`+t))]})},workshops:()=>S.jsxs(S.Fragment,{children:[w(6).map(e=>S.jsx(`ellipse`,{cx:200,cy:180,rx:190-e*30,ry:(190-e*30)*.42,...D},e)),S.jsx(`path`,{d:`M170 184 Q196 170 200 105 Q204 170 230 184 Z`,...D})]}),work:()=>S.jsx(S.Fragment,{children:w(3).flatMap(e=>w(4).map(t=>{let n=92+t*62-e*26,r=118+t*24+e*44;return S.jsxs(`g`,{children:[S.jsx(`path`,{d:`M${n} ${r-20}L${n+33} ${r}L${n} ${r+20}L${n-33} ${r}Z`,...D}),S.jsx(`path`,{d:`M${n-9} ${r}Q${n-1} ${r-4} ${n} ${r-36}Q${n+1} ${r-4} ${n+9} ${r}Z`,...D})]},`${e}-${t}`)}))}),rd:()=>S.jsxs(S.Fragment,{children:[[60,105,150,190].flatMap(e=>[-1,1].map(t=>S.jsx(`path`,{d:`M200 108C${200+t*e} 40 ${200+t*e} 260 200 192`,...u,strokeOpacity:.35+40/e},e*t))),S.jsx(`path`,{d:E(200,150,42,18,8),...D})]}),security:()=>S.jsxs(S.Fragment,{children:[[0,62,122].map(e=>S.jsx(`ellipse`,{cx:200,cy:150,rx:138,ry:46,transform:`rotate(${e} 200 150)`,...u,strokeOpacity:.7},e)),S.jsx(`path`,{d:`M`+w(8).map(e=>b(200,150,80,e/8*C).join(` `)).join(`L`)+`Z`,...D}),S.jsx(`path`,{d:`M`+w(8).map(e=>b(200,150,80,e*3/8*C).join(` `)).join(`L`)+`Z`,...u,strokeOpacity:.4})]}),vision:()=>S.jsxs(S.Fragment,{children:[S.jsx(`ellipse`,{cx:200,cy:248,rx:170,ry:30,...D}),S.jsx(`path`,{d:`M118 250 Q188 232 200 20 Q212 232 282 250 Z`,...D}),w(9).map(e=>{let t=64+e*34;return e===4?null:S.jsx(`path`,{d:`M${t-9} 262Q${t} 256 ${t} 224Q${t} 256 ${t+9} 262Z`,...D},e)})]}),"get-started":()=>S.jsx(`path`,{d:E(200,150,112,40,9),...D}),resources:()=>S.jsxs(S.Fragment,{children:[S.jsx(`ellipse`,{cx:200,cy:150,rx:162,ry:40,transform:`rotate(-14 200 150)`,...u}),S.jsx(`circle`,{cx:200,cy:150,r:94,...D}),w(5).map(e=>S.jsx(`circle`,{cx:48+e*76,cy:[196,204,190,142,106][e],r:7,...D},e))]}),"ai-receptionist":()=>S.jsx(S.Fragment,{children:w(39).map(e=>{let t=20+e*9.5,n=(e-19)/19,r=6+92*Math.exp(-n*n*3)*Math.abs(Math.sin(e*.72));return S.jsx(`rect`,{x:t-3,y:150-r,width:6,height:r*2,rx:3,...D},e)})}),assessment:()=>S.jsxs(S.Fragment,{children:[S.jsx(`path`,{d:`M56 214L128 182L200 150L272 118L344 86`,...u}),w(5).map(e=>S.jsx(`path`,{d:E(56+e*72,214-e*32,17+e*4,14,3+e*2),...D},e))]})};function A({variant:e,safeInsets:t,align:n}){let r=x.useRef(null),[i,a]=x.useState({w:1440,h:900});x.useEffect(()=>{if(!r.current)return;let e=new ResizeObserver(([e])=>a({w:e.contentRect.width,h:e.contentRect.height}));return e.observe(r.current),()=>e.disconnect()},[]);let o=t??ue(i.w,i.h,n);return S.jsx(`div`,{ref:r,"data-ferro-fallback":e,style:{position:`absolute`,inset:0,background:h.base},children:S.jsxs(`svg`,{viewBox:`0 0 400 300`,"aria-hidden":`true`,style:{position:`absolute`,left:o.left??0,top:o.top??0,width:Math.max(0,i.w-(o.left??0)-(o.right??0)),height:Math.max(0,i.h-(o.top??0)-(o.bottom??0))},children:[S.jsx(`defs`,{children:S.jsxs(`radialGradient`,{id:`ferro-page-iron`,cx:`35%`,cy:`25%`,r:`80%`,children:[S.jsx(`stop`,{offset:`0%`,stopColor:`#8a8f9c`}),S.jsx(`stop`,{offset:`28%`,stopColor:h.surface}),S.jsx(`stop`,{offset:`100%`,stopColor:`#07070a`})]})}),k[e]()]})})}function j(e,t,n,r,i,a){let o=[],s=[];for(let s=0;s<=t;s++)for(let L=0;L<=e;L++)o.push(n+(r-n)*L/e,i+(a-i)*s/t,0);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+e+1;s.push(r,r+1,i,r+1,i+1,i)}return{position:o,index:s}}function l(e,t){let n=[0,0,0],r=[],i=[0];for(let r=1;r<=e;r++){i.push(n.length/3);let a=6*r;for(let i=0;i<a;i++){let o=i/a*Math.PI*2;n.push(Math.cos(o)*t*r/e,Math.sin(o)*t*r/e,0)}}let a=(e,t)=>e===0?0:i[e]+t%(6*e);for(let t=0;t<e;t++)for(let e=0;e<6;e++)for(let n=0;n<=t;n++){let i=a(t+1,e*(t+1)+n),o=a(t+1,e*(t+1)+n+1),s=a(t,e*t+n);r.push(s,i,o),n<t&&r.push(s,o,a(t,e*t+n+1))}return{position:n,index:r}}function N(e){let t=(1+Math.sqrt(5))/2,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],i=[],a=[],o=new Map;for(let t of r){let[r,s,L]=[n[t[0]],n[t[1]],n[t[2]]],M=[];for(let t=0;t<=e;t++){M.push([]);for(let n=0;n<=e-t;n++){let a=e-t-n,O=[0,1,2].map(i=>(r[i]*a+s[i]*t+L[i]*n)/e),P=Math.hypot(O[0],O[1],O[2]),y=O.map(e=>e/P),T=y.map(e=>e.toFixed(5)).join(`,`),_=o.get(T);_===void 0&&(_=i.length/3,o.set(T,_),i.push(y[0],y[1],y[2])),M[t].push(_)}}for(let t=0;t<e;t++)for(let n=0;n<e-t;n++)a.push(M[t][n],M[t+1][n],M[t][n+1]),n<e-t-1&&a.push(M[t+1][n],M[t+1][n+1],M[t][n+1])}return{position:i,index:a}}var v=`
attribute float part;
uniform float uTime, uExc, uScroll, uAspect;
uniform vec3 uMag, uDir;
uniform vec3 uC[6];
uniform float uClose, uSize;
uniform vec2 uGrid;
uniform vec4 uRip[6];
uniform float uRipAmp[6];
varying float vTrough, vGlow, vMag, vAlpha;

#define TAU 6.28318530718
#define PHI 1.6180339887

struct Out { float trough; float glow; float mag; float alpha; };

mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float hsh(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float cone(float d, float sharp) {
  float dd = sqrt(d * d + 0.0016) - 0.04;
  return pow(max(1.0 - dd, 0.0), sharp) + 0.045 * exp(-d * d * 5.0);
}
float breathe(vec3 d, float amp) {
  return amp * (0.55 * sin(dot(d, vec3(2.1, 1.3, -1.7)) * 1.6 + uTime * 1.15)
              + 0.35 * sin(dot(d, vec3(-1.4, 2.6, 1.9)) * 1.9 - uTime * 0.83)
              + 0.10 * sin(dot(d, vec3(2.9, -2.2, 2.4)) * 2.3 + uTime * 1.7));
}

/* cones on a spherical Fibonacci lattice: 4 candidates per vertex */
vec3 sfPoint(float i, float n) {
  float phi = TAU * fract(i * (PHI - 1.0));
  float z = 1.0 - (2.0 * i + 1.0) / n;
  return vec3(vec2(cos(phi), sin(phi)) * sqrt(clamp(1.0 - z * z, 0.0, 1.0)), z);
}
float fibSpikes(vec3 p, float n, float radius, float sharp) {
  float k = max(2.0, floor(log(n * 3.14159265 * sqrt(5.0) * max(1.0 - p.z * p.z, 1e-6)) / log(PHI * PHI)));
  float fk = pow(PHI, k) / sqrt(5.0);
  vec2 F = vec2(floor(fk + 0.5), floor(fk * PHI + 0.5));
  vec2 dphi = TAU * (fract((F + 1.0) * (PHI - 1.0)) - (PHI - 1.0));
  vec2 dz = -2.0 * F / n;
  vec2 cell = floor(inverse(mat2(dphi.x, dz.x, dphi.y, dz.y)) * vec2(atan(p.y, p.x), p.z - (1.0 - 1.0 / n)));
  float v = 0.0;
  for (int s = 0; s < 4; s++) {
    float z = dot(dz, vec2(float(s - (s / 2) * 2), float(s / 2)) + cell) + (1.0 - 1.0 / n);
    z = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(n * 0.5 - z * n * 0.5);
    v = max(v, cone(length(p - sfPoint(i, n)) / radius, sharp));
  }
  return v;
}
float troughOf(float v) { return 1.0 - smoothstep(0.03, 0.4, v); }
float facing(vec3 d, vec3 to, float k) { return exp(-(1.0 - dot(d, to)) * k); }

float ripples(vec3 p) {
  float y = 0.0;
  for (int i = 0; i < 6; i++) {
    float t = uRip[i].w;
    if (t > 2.2 || uRipAmp[i] <= 0.0) continue;
    float r = distance(p, uRip[i].xyz), w = 0.11 + 0.14 * t;
    float x = (r - 1.55 * t) / w;
    y += uRipAmp[i] * exp(-x * x) * sin((r - 1.55 * t) * 22.0 + 1.6 * x * x) * exp(-t * 1.4) / sqrt(0.35 + r);
  }
  return y;
}

/* point on a tube of radius r around the curve (a = centre, b = centre slightly ahead) */
vec3 tube(vec3 a, vec3 b, vec3 ref, float v, float r) {
  vec3 t = normalize(b - a);
  vec3 n = normalize(cross(t, ref));
  vec3 m = cross(t, n);
  return a + (cos(v) * n - sin(v) * m) * r;
}
`,F={solutions:`
bool onSphere(float part) { return part < 5.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 5.5) {
    int i = int(part + 0.5);
    vec3 c = uC[i], d = p;
    vec3 to = normalize(uMag - c + vec3(0.0, 0.0, 0.25));
    float near = uExc * exp(-dot(uMag.xy - c.xy, uMag.xy - c.xy) * 0.85);
    vec3 hub = normalize(-c + vec3(0.0, 0.0, 0.7));
    vec3 q = d; q.xz = rot2(uTime * 0.11 + part) * q.xz; q.xy = rot2(part * 1.3) * q.xy;
    float v = fibSpikes(q, 96.0, 0.25, mix(1.8, 2.6, uExc));
    float h = pow(max(dot(d, hub), 0.0), 3.0);
    float w = facing(d, to, 2.2);
    float H = 0.01 + 0.09 * h + uExc * w * (0.07 + 0.34 * near);
    o.trough = troughOf(v); o.mag = w * near; o.glow = o.trough * h * 0.16;
    float R = uSize * (1.0 + 0.02 * sin(uTime * 1.4 + part * 1.7)) + breathe(d, 0.016);
    return c + d * (R + H * v) + to * near * 0.1 + d * ripples(c + d * R);
  }
  int i = int(part - 5.5);
  vec3 a = uC[i], b = uC[(i + 1) - 6 * ((i + 1) / 6)];
  float u = p.x;
  vec3 sag = vec3(0.0, 0.05 * sin(uTime * 1.2 + part), 0.1 * sin(u * 3.14159));
  vec3 c0 = mix(a, b, u) + sag * sin(u * 3.14159);
  vec3 c1 = mix(a, b, u + 0.02) + sag * sin((u + 0.02) * 3.14159);
  float pulse = pow(0.5 + 0.5 * sin(u * 9.0 - uTime * 3.2 + part * 1.1), 8.0);
  float r = (0.016 + 0.05 * pow(abs(u - 0.5) * 2.0, 4.0) + 0.028 * pulse * (1.0 + uExc)) * mix(1.0, uClose, step(10.5, part));
  o.glow = 0.05 + pulse * 0.55;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), p.y, r);
}
`,workshops:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  vec2 q = p.xy, s = vec2(uMag.x, -uMag.z);
  float r = length(q), k = 10.5, w = 1.7;
  float dm = length(q - s);
  float wave = sin(r * k - uTime * w) * exp(-r * 0.28);
  float second = uExc * sin(dm * 13.0 - uTime * 7.0) * exp(-dm * 1.5);
  float rim = 1.0 - smoothstep(1.85, 2.2, r);
  float h = (0.085 * wave + 0.07 * second) * rim + 0.3 * exp(-r * r * 9.0) * (1.0 + 0.06 * sin(uTime * 1.7));
  /* small spikes riding the crests */
  float ring = floor((r * k - uTime * w - 1.5708) / TAU + 0.5);
  float rk = (ring * TAU + 1.5708 + uTime * w) / k;
  float v = 0.0;
  if (rk > 0.22 && rk < 2.0) {
    float n = floor(TAU * rk / 0.19);
    float a = (floor(atan(q.y, q.x) / TAU * n) + 0.5) / n * TAU;
    vec2 c = vec2(cos(a), sin(a)) * rk;
    float near = uExc * exp(-dot(c - s, c - s) * 2.6);
    v = cone(length(q - c) / 0.095, 2.2);
    h += v * (0.045 * exp(-rk * 0.4) + 0.42 * near) * rim;
    o.mag = near;
  }
  o.mag = max(o.mag, uExc * exp(-dm * dm * 2.6));
  o.trough = smoothstep(0.1, -0.95, wave) * rim;
  o.glow = o.trough * exp(-r * 0.9) * 0.15 + 0.1 * exp(-r * r * 14.0) * (1.0 - v);
  o.alpha = 1.0 - smoothstep(1.75, 2.2, r);
  vec3 pos = vec3(q.x, h, -q.y);
  pos.y += ripples(pos);
  return pos;
}
`,work:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  float cols = uGrid.x, rows = uGrid.y;
  float ix = mod(part, cols), iz = floor(part / cols);
  if (part > cols * rows - 0.5) { o.alpha = 0.0; return vec3(p.x * 0.001, -3.0, -p.y * 0.001); }
  vec2 q = p.xy;
  float e = max(abs(q.x), abs(q.y));
  float se = pow(pow(abs(q.x), 6.0) + pow(abs(q.y), 6.0), 1.0 / 6.0);
  vec2 local = q * (e / max(se, 1e-4)) * 0.3;                // rounded square
  vec2 c = vec2(ix - (cols - 1.0) * 0.5, iz - (rows - 1.0) * 0.5) * 0.68;
  vec2 cw = rot2(0.5) * c;
  float near = uExc * exp(-dot(cw - uMag.xz, cw - uMag.xz) * 1.7);
  float wave = 0.5 + 0.5 * sin(uTime * 1.25 - (ix + iz) * 0.85 + uScroll * 6.0);
  float plate = 0.1 * (1.0 - pow(e, 14.0)) - 0.09 * smoothstep(0.9, 1.0, e);
  float v = cone(length(q) / 0.72, 2.7);
  float H = 0.12 + 0.22 * wave * wave + 0.6 * near;
  float nodes = cone(length(abs(q) - 0.62) / 0.2, 1.8) * (0.035 + 0.12 * near);
  float lift = 0.2 * near + 0.015 * sin(uTime + part);
  float seam = 1.0 - smoothstep(0.0, 0.07, abs(e - 0.82));
  o.trough = troughOf(v) * step(e, 0.8); o.mag = near;
  o.glow = seam * (0.07 + 0.5 * wave * wave * wave + 0.7 * near);
  vec2 xz = rot2(0.5) * (c + vec2(local.x, -local.y));
  vec3 pos = vec3(xz.x, lift + plate + H * v + nodes, xz.y);
  pos.y += ripples(pos) * 0.6;
  return pos;
}
`,rd:`
bool onSphere(float part) { return part < 0.5; }
vec3 axisDir() {
  vec3 a = normalize(vec3(0.42 + 0.1 * sin(uTime * 0.31), 1.0, 0.3 * cos(uTime * 0.23)));
  return normalize(mix(a, normalize(uMag + vec3(0.0, 0.5, 0.3)), 0.42 * uExc));
}
vec3 surface(vec3 p, float part, inout Out o) {
  vec3 A = axisDir();
  vec3 E1 = normalize(cross(A, vec3(0.0, 0.0, 1.0))), E2 = cross(A, E1);
  if (part < 0.5) {
    vec3 d = p, q = d; q.xz = rot2(uTime * 0.16) * q.xz;
    float v = fibSpikes(q, 150.0, 0.2, 2.4);
    float pole = pow(abs(dot(d, A)), 5.0);
    float w = facing(d, uDir, 2.4);
    float H = 0.008 + 0.3 * pole + uExc * w * 0.3;
    o.trough = troughOf(v); o.mag = w * uExc; o.glow = o.trough * pole * 0.3;
    return d * (0.46 + breathe(d, 0.012) + H * v) + d * ripples(d * 0.46);
  }
  float fi = part - 1.0;
  float L = mix(0.95, 1.95, fract(fi * 0.381));
  float phi = fi * 2.39996 + uTime * (0.1 + 0.11 * hsh(fi)) + uScroll * 2.5;
  float th0 = asin(sqrt(0.36 / L));
  vec3 c0, c1;
  for (int s = 0; s < 2; s++) {
    float u = p.x + float(s) * 0.012;
    float th = mix(th0, 3.14159 - th0, u);
    float rr = L * sin(th) * sin(th);
    vec3 c = rr * (sin(th) * (cos(phi) * E1 + sin(phi) * E2) + cos(th) * A);
    vec3 pull = uMag - c;
    c += pull * uExc * 0.5 * exp(-dot(pull, pull) * 0.9) * sin(clamp(u, 0.0, 1.0) * 3.14159);
    c *= 1.0 + 0.025 * sin(uTime * 1.5 + fi + u * 9.0);
    if (s == 0) c0 = c; else c1 = c;
  }
  float bead = pow(0.5 + 0.5 * sin(p.x * 26.0 - uTime * 3.4 + fi * 2.0), 6.0);
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.2);
  o.mag = near;
  o.glow = 0.008 + bead * 0.5 + near * 0.35;
  float r = 0.014 + 0.036 * bead * (1.0 + 1.6 * near);
  return tube(c0, c1, A, p.y, r);
}
`,security:`
bool onSphere(float part) { return part < 0.5; }
/* 32 facet normals: icosahedron (12) and dodecahedron (20) vertices */
void facet(vec3 d, out float m1, out float m2, out float soft) {
  m1 = -1.0; m2 = -1.0; soft = 0.0;
  const float a = 0.525731112, b = 0.850650808, c = 0.577350269, e = 0.356822090, f = 0.934172359;
  vec3 base[8] = vec3[8](vec3(0.0, a, b), vec3(a, b, 0.0), vec3(b, 0.0, a), vec3(c, c, c),
                         vec3(0.0, e, f), vec3(e, f, 0.0), vec3(f, 0.0, e), vec3(c, -c, c));
  for (int i = 0; i < 8; i++) {
    for (int s = 0; s < 4; s++) {
      vec3 sg = vec3((s == 1 || s == 3) ? -1.0 : 1.0, s >= 2 ? -1.0 : 1.0, 1.0);
      vec3 n = base[i];
      if (i == 3) n = vec3(c, c, c) * sg;
      else if (i == 7) n = vec3(c, c, -c) * sg;
      else if (i == 0 || i == 4) n = n * vec3(1.0, sg.x, sg.y);
      else if (i == 1 || i == 5) n = n * vec3(sg.x, sg.y, 1.0);
      else n = n * vec3(sg.x, 1.0, sg.y);
      float x = dot(d, n);
      if (x > m1) { m2 = m1; m1 = x; } else if (x > m2) m2 = x;
      soft += exp(90.0 * (x - 1.0));
    }
  }
  soft = 1.0 + log(soft) / 90.0;
}
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 0.5) {
    vec3 d = p, q = d;
    q.xz = rot2(uTime * 0.14 + uScroll * 2.0) * q.xz; q.yz = rot2(0.45) * q.yz;
    float m1, m2, soft; facet(q, m1, m2, soft);
    float w = facing(d, uDir, 2.2);
    float v = cone(acos(clamp(m1, -1.0, 1.0)) / 0.2, 2.4);
    float H = 0.012 + uExc * (0.04 + 0.34 * w);
    float seam = 1.0 - smoothstep(0.0, 0.018, m1 - m2);
    float sweep = exp(-pow((d.y - 1.25 * sin(uTime * 0.85)) * 5.0, 2.0));
    o.trough = troughOf(v) * 0.6; o.mag = w * uExc;
    o.glow = seam * (0.2 + 0.85 * sweep + 0.6 * w * uExc) + sweep * 0.02;
    float R = 0.8 / soft * (1.0 + 0.006 * sin(uTime * 1.6));
    return d * (R + H * v) + d * ripples(d * R);
  }
  float i = part - 1.0;
  float u = p.x * TAU;
  float tiltX = 1.15 + i * 1.05 + uTime * (0.13 + 0.05 * i) * (i > 0.5 && i < 1.5 ? -1.0 : 1.0);
  float tiltY = i * 1.9 + uTime * 0.11;
  float R = 1.14 + 0.13 * i;
  vec3 c0 = vec3(cos(u) * R, sin(u) * R, 0.0), c1 = vec3(cos(u + 0.02) * R, sin(u + 0.02) * R, 0.0);
  c0.yz = rot2(tiltX) * c0.yz; c1.yz = rot2(tiltX) * c1.yz;
  c0.xz = rot2(tiltY) * c0.xz; c1.xz = rot2(tiltY) * c1.xz;
  float tick = pow(0.5 + 0.5 * cos(u * 3.0 - uTime * (2.0 + i)), 14.0);
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.1);
  o.mag = near;
  o.glow = tick * 0.7 + near * 0.6 + 0.03;
  float r = 0.017 + 0.022 * tick + 0.02 * near;
  return tube(c0, c1, normalize(c0), p.y, r);
}
`,vision:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  float rr = length(p.xy) / 2.1;
  float ang = atan(p.y, p.x + 1e-6);
  float r = 2.1 * pow(rr, 1.7);
  vec2 q = vec2(cos(ang), sin(ang)) * r;
  float flute = 1.0 + (0.055 + 0.13 * uExc) * sin(ang * 11.0 + r * 16.0 - uTime * 2.2) * smoothstep(0.02, 0.2, r);
  float H = 2.15 * (1.0 + 0.025 * sin(uTime * 1.3)) * (1.0 + 0.06 * uExc);
  float base = max(1.0 - sqrt(r * r + 0.0004) / 0.8 + 0.02, 0.0);
  float spire = H * pow(min(base, 1.0), 3.0) * flute;
  float h = spire + 0.12 * exp(-r * r * 2.2) - 0.018 * sin(r * 13.0 - uTime * 2.4) * exp(-r);
  vec2 s = vec2(uMag.x, -uMag.z);
  for (int k = 0; k < 2; k++) {                              // two rings of attendant spikes
    float rk = k == 0 ? 0.92 : 1.3, n = k == 0 ? 26.0 : 40.0;
    float a = (floor((ang + uTime * 0.04) / TAU * n) + 0.5) / n * TAU - uTime * 0.04;
    vec2 c = vec2(cos(a), sin(a)) * rk;
    float near = uExc * exp(-dot(c - s, c - s) * 0.9);
    h += cone(length(q - c) / 0.11, 2.1) * ((k == 0 ? 0.11 : 0.07) + 0.6 * near);
    o.mag = max(o.mag, near * exp(-dot(q - c, q - c) * 20.0));
  }
  float t = clamp(h / H, 0.0, 1.0);
  vec2 lean = clamp(vec2(uMag.x, uMag.z), -1.5, 1.5) * 0.3 * uExc;
  o.trough = exp(-h * 7.0) * step(r, 1.55);
  o.glow = 0.13 * exp(-pow((r - 0.6) * 4.0, 2.0)) * (1.0 - t) + 0.015 * (1.0 - t) + o.mag * 0.3;
  o.alpha = 1.0 - smoothstep(1.55, 2.1, r);
  vec3 pos = vec3(q.x + lean.x * t * t, h, -q.y + lean.y * t * t);
  pos.y += ripples(pos) * step(0.4, r);
  return pos;
}
`,"get-started":`
bool onSphere(float part) { return true; }
vec3 surface(vec3 d, float part, inout Out o) {
  vec3 q = d; q.xz = rot2(uTime * 0.09) * q.xz;
  float v = fibSpikes(q, 190.0, 0.175, 2.2);
  float w = facing(d, uDir, 2.0);
  float reach = pow(max(dot(d, uDir), 0.0), 12.0);
  vec3 up = normalize(vec3(0.0, 1.0, 0.25));
  float hello = pow(max(dot(d, up), 0.0), 18.0) * (0.5 + 0.5 * sin(uTime * 1.1));
  float H = 0.006 + uExc * w * 0.17 + 0.025 * pow(max(sin(dot(q, vec3(2.6, 1.7, -2.1)) + uTime * 0.7), 0.0), 3.0);
  float R = 0.9 * (1.0 + 0.022 * sin(uTime * 1.5)) + breathe(d, 0.034) + uExc * 0.46 * reach + 0.11 * hello;
  o.trough = troughOf(v); o.mag = w * uExc;
  o.glow = 0.09 * pow(max(-d.y, 0.0), 2.0) + 0.2 * reach * uExc;
  return d * (R + H * v) + d * ripples(d * R);
}
`,resources:`
bool onSphere(float part) { return part < 0.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 0.5) {
    vec3 d = p, q = d; q.xz = rot2(uTime * 0.05) * q.xz;
    float v = fibSpikes(q, 120.0, 0.2, 2.0);
    float w = facing(d, uDir, 3.0);
    float swell = sin(d.y * 7.0 - uTime * 0.9) * 0.014 + breathe(d, 0.022);
    o.trough = troughOf(v); o.mag = w * uExc;
    float R = 0.78 * (1.0 + 0.028 * sin(uTime * 0.7)) + swell;
    return d * (R + (0.004 + uExc * w * 0.2) * v) + d * ripples(d * R);
  }
  float u = p.x * TAU;
  vec3 c0 = vec3(cos(u), 0.0, sin(u)) * 1.3, c1 = vec3(cos(u + 0.02), 0.0, sin(u + 0.02)) * 1.3;
  c0.yz = rot2(0.3) * c0.yz; c1.yz = rot2(0.3) * c1.yz;
  c0.xy = rot2(-0.24) * c0.xy; c1.xy = rot2(-0.24) * c1.xy;
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.4);
  float bead = pow(0.5 + 0.5 * cos(u * 9.0 - uTime * 0.9), 24.0);
  o.mag = near; o.glow = bead * 0.5 + 0.05 + near * 0.5;
  return tube(c0, c1, vec3(0.0, 1.0, 0.0), p.y, 0.009 + 0.05 * bead * (1.0 + near));
}
`,"ai-receptionist":`
bool onSphere(float part) { return false; }
float voice(float x) {
  return exp(-x * x * 0.42) * (0.58 + 0.42 * sin(x * 2.3 - uTime * 2.4) * sin(x * 0.9 + uTime * 1.3));
}
vec3 spine(float u, float part) {
  float x = (u - 0.5) * 4.6 * uAspect;
  float xs = x / uAspect;
  float y = voice(xs) * (0.55 + 0.14 * part) * sin(xs * (4.6 + part * 1.3) - uTime * (3.6 - part * 0.7) + part * 2.1) / mix(1.0, uAspect, 0.6);
  float near = uExc * exp(-(x - uMag.x) * (x - uMag.x) * 2.2);
  y = mix(y, clamp(uMag.y, -0.8, 0.8), near * 0.62);
  return vec3(x, y, part * 0.16 * cos(xs * 2.0 + uTime));
}
vec3 surface(vec3 p, float part, inout Out o) {
  float u = p.x, v = p.y, k = part > 1.5 ? -1.0 : part;
  vec3 c0 = spine(u, k), c1 = spine(u + 0.004, k);
  float x = (u - 0.5) * 4.6;
  float env = voice(x);
  float ends = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
  float near = uExc * exp(-(c0.x - uMag.x) * (c0.x - uMag.x) * 2.2);
  o.mag = near;
  if (abs(part) < 0.5) {
    vec2 cell = vec2(u * 46.0, v / TAU * 9.0);
    cell.x += 0.5 * step(1.0, mod(floor(cell.y), 2.0));
    float cv = cone(length(fract(cell) - 0.5) / 0.55, 2.2);
    float r = (0.035 + 0.16 * env) * ends;
    r += cv * (0.075 * env + 0.3 * near) * ends;
    o.trough = troughOf(cv) * ends; o.glow = o.trough * env * 0.17 + 0.03;
    return tube(c0, c1, vec3(0.0, 0.0, 1.0), v, r);
  }
  float pulse = pow(0.5 + 0.5 * sin(x * 3.0 - uTime * 4.0 * k), 10.0);
  o.glow = 0.12 + 0.6 * pulse;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), v, (0.009 + 0.012 * pulse + 0.012 * near) * ends);
}
`,assessment:`
bool onSphere(float part) { return part < 4.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 4.5) {
    int i = int(part + 0.5);
    vec3 c = uC[i], d = p, q = d;
    q.xz = rot2(uTime * 0.12 + part) * q.xz;
    float near = uExc * exp(-(uMag.x - c.x) * (uMag.x - c.x) * 3.0);
    float v = fibSpikes(q, 70.0 + part * 16.0, 0.29 - part * 0.016, 2.3);
    float w = facing(d, normalize(uMag - c + vec3(0.0, 0.0, 0.6)), 1.4);
    float H = 0.004 + part * 0.018 + near * (0.05 + 0.22 * w);
    float lit = pow(0.5 + 0.5 * cos(uTime * 1.5 - part * 1.25), 6.0);
    o.trough = troughOf(v); o.mag = w * near; o.glow = o.trough * (0.03 + 0.11 * part * lit) + near * 0.04;
    float R = uSize * (0.72 + 0.14 * part) * (1.0 + 0.1 * near) + breathe(d, 0.01);
    return c + d * (R + H * v) + d * ripples(c + d * R);
  }
  float u = p.x * 4.0;
  int i = int(min(floor(u), 3.0));
  vec3 a = uC[i], b = uC[i + 1];
  vec3 c0, c1;
  for (int s = 0; s < 2; s++) {
    float f = u - float(i) + float(s) * 0.02;
    vec3 c = mix(a, b, f);
    c.y += sin(f * 3.14159) * sin(f * 12.566 - uTime * 3.0) * (0.08 + 0.22 * uExc * exp(-(uMag.x - c.x) * (uMag.x - c.x) * 2.0));
    if (s == 0) c0 = c; else c1 = c;
  }
  float pulse = pow(0.5 + 0.5 * sin(u * 4.0 - uTime * 3.0), 10.0);
  o.glow = 0.1 + pulse * 0.6;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), p.y, 0.016 + 0.02 * pulse);
}
`},de=e=>v+F[e],et=`
Out o = Out(0.0, 0.0, 0.0, 1.0);
vec3 fP = surface(position, part, o);
Out n1 = o, n2 = o;
vec3 pu, pv;
if (onSphere(part)) {
  vec3 d = normalize(position);
  vec3 t1 = normalize(cross(abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), d));
  vec3 t2 = cross(d, t1);
  pu = surface(normalize(d + t1 * 0.006), part, n1);
  pv = surface(normalize(d + t2 * 0.006), part, n2);
} else {
  pu = surface(position + vec3(0.003, 0.0, 0.0), part, n1);
  pv = surface(position + vec3(0.0, 0.003, 0.0), part, n2);
}
vec3 objectNormal = cross(pu - fP, pv - fP);
objectNormal = dot(objectNormal, objectNormal) > 1e-16 ? normalize(objectNormal) : vec3(0.0, 1.0, 0.0);
vTrough = o.trough; vGlow = o.glow; vMag = o.mag; vAlpha = o.alpha;
`,tt=`
uniform float uExc, uTime;
uniform vec3 uAccent, uAccentText;
varying float vTrough, vGlow, vMag, vAlpha;
`,nt=`
{
  float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float exc = clamp(uExc, 0.0, 1.0);
  float ember = 0.9 + 0.1 * sin(uTime * 2.4);
  totalEmissiveRadiance += uAccent * pow(1.0 - ndv, 4.5) * (0.3 + 0.18 * exc);
  totalEmissiveRadiance += uAccent * vTrough * (vMag * vMag * 0.42 + exc * 0.02) * ember;
  totalEmissiveRadiance += uAccentText * vTrough * vTrough * vTrough * vMag * vMag * 0.2;
  totalEmissiveRadiance += uAccent * vGlow;
}
`,I=Math.PI*2,c=(e,t,n)=>Math.min(n,Math.max(t,e)),R=(e,t,n)=>new ce(e,t,n),z=(e,t,n=24)=>Array.from({length:n},(r,i)=>R(Math.cos(i/n*I)*e,t,Math.sin(i/n*I)*e)),B=(e,t)=>[...[-1,1].flatMap(e=>[R(e*t,0,0),R(0,e*t,0),R(0,0,e*t)]),...[-1,1].flatMap(e=>[-1,1].flatMap(n=>[R(e,n,.5),R(e,n,-.5)].map(e=>e.multiplyScalar(t*.74))))].map(t=>t.add(e)),V=()=>Array.from({length:6},(e,t)=>R(Math.cos(t/6*I)*1.3,Math.sin(t/6*I)*1.12,t%2?-.18:.18)),H=e=>Array.from({length:5},(t,n)=>R((n-2)*.82,(n-2)*(e?.36:.3),0)),U=e=>N(e?48:72),rt={solutions:{bodies:e=>[...Array.from({length:6},()=>N(e?18:28)),...Array.from({length:6},()=>j(e?40:64,10,0,1,0,I))],elevation:4,floor:null,centres:V,extent:()=>V().flatMap(e=>B(e,.56))},workshops:{bodies:e=>[l(e?100:150,2.2)],elevation:36,floor:.1,extent:()=>[...z(2.05,0),...z(1.3,.45),R(0,.65,0)]},work:{bodies:e=>Array.from({length:12},()=>j(e?40:56,e?40:56,-1,1,-1,1)),elevation:37,floor:.2,extent:()=>[-1.02,-.34,.34,1.02].flatMap(e=>[-.68,0,.68].flatMap(t=>[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3],[0,0]].flatMap(([n,r])=>{let i=e+n,a=t+r,o=Math.cos(.5),s=Math.sin(.5),L=e=>R(o*i-s*a,e,s*i+o*a);return[L(-.1),L(n?.3:.95)]})))},rd:{bodies:e=>[N(e?30:44),...Array.from({length:e?16:22},()=>j(e?80:130,8,0,1,0,I))],elevation:12,floor:null,extent:()=>[...z(1.85,0),...z(1.15,.85),...z(1.15,-.85),R(0,1.05,0),R(0,-1.05,0)]},security:{bodies:e=>[U(e),...Array.from({length:3},()=>j(e?120:180,8,0,1,0,I))],elevation:8,floor:null,extent:()=>B(R(0,0,0),1.46),color:`#5a5f6c`},vision:{bodies:e=>[l(e?100:150,2.1)],elevation:11,floor:.15,extent:()=>[R(0,2.4,0),R(-.45,2.3,0),R(.45,2.3,0),...z(1.85,0),...z(.5,.8)]},"get-started":{bodies:e=>[U(e)],elevation:6,floor:null,extent:()=>B(R(0,0,0),1.32)},"ai-receptionist":{bodies:e=>[j(e?330:520,e?36:45,0,1,0,I),j(e?200:300,6,0,1,0,I),j(e?200:300,6,0,1,0,I)],elevation:7,floor:null,extent:e=>[-2.3,0,2.3].flatMap(t=>[R(t*e,.95,.2),R(t*e,-.95,.2)])},resources:{bodies:e=>[U(e),j(e?180:260,10,0,1,0,I)],elevation:10,floor:null,extent:()=>[...B(R(0,0,0),1.02),...z(1.36,0).map(e=>e.applyAxisAngle(R(1,0,0),.3).applyAxisAngle(R(0,0,1),-.24))]},assessment:{bodies:e=>[...Array.from({length:5},()=>N(e?20:30)),j(e?180:260,8,0,1,0,I)],elevation:5,floor:null,centres:H,extent:e=>H(e<1.5).flatMap((e,t)=>B(e,.34+.075*t))}};function W(e,t,n,r){let x=rt[t],S=document.createElement(`canvas`);S.style.cssText=`display:block;width:100%;height:100%`,S.setAttribute(`aria-hidden`,`true`);let C=window.matchMedia(`(pointer: coarse)`).matches,w=window.matchMedia(`(max-width: 767px)`).matches||(navigator.hardwareConcurrency||8)<=4,b=new ae({canvas:S,antialias:!0,powerPreference:`high-performance`});e.appendChild(S),b.toneMapping=7,b.debug.onShaderError=(e,t,n,i)=>{console.error(`Ferrofluid shader error`,e.getShaderInfoLog(n),e.getShaderInfoLog(i)),r(!0)};let E=Math.min(window.devicePixelRatio||1,1.5),D=new o,u=new ee(30,1,.1,60),k=g(b);D.environment=k.texture;let A=e=>new i(e),j=e=>new i().setStyle(e,a),l={uTime:{value:0},uExc:{value:0},uScroll:{value:0},uAspect:{value:1},uMag:{value:R(0,3,0)},uDir:{value:R(0,0,1)},uC:{value:Array.from({length:6},()=>R(0,0,0))},uClose:{value:1},uSize:{value:.34},uGrid:{value:new y(4,3)},uRip:{value:Array.from({length:6},()=>new it(0,0,0,10))},uRipAmp:{value:[,,,,,,].fill(0)},uAccent:{value:A(h.accent)},uAccentText:{value:A(h.accentText)}},N=new le({color:A(x.color??`#565b68`),metalness:1,roughness:.11,clearcoat:1,clearcoatRoughness:.035,transparent:!0});N.customProgramCacheKey=()=>`ferro-page-`+t,N.onBeforeCompile=e=>{Object.assign(e.uniforms,l),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+de(t)).replace(`#include <beginnormal_vertex>`,et).replace(`#include <begin_vertex>`,`vec3 transformed = fP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+tt).replace(`#include <lights_physical_fragment>`,_.lights_physical_fragment.replace(/float geometryRoughness = [^;]*;/,`float geometryRoughness = 0.0;`)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+nt).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
gl_FragColor.a *= vAlpha;`)};let v=function(e){let t=[],n=[],r=[];e.forEach((e,i)=>{let a=t.length/3;for(let n of e.position)t.push(n);for(let t=0;t<e.position.length/3;t++)n.push(i);for(let t of e.index)r.push(a+t)});let i=new oe;return i.setAttribute(`position`,new T(t,3)),i.setAttribute(`part`,new T(n,1)),i.setAttribute(`normal`,new T(new Float32Array(t.length),3)),i.setIndex(r),i.boundingSphere=new L(new ce,8),i}(x.bodies(w)),F=new te(v,N);F.frustumCulled=!1,D.add(F);let I={uRes:{value:new y(1,1)},uCenter:{value:new y},uSize:{value:new y(1,1)},uGlow:{value:.8},uBase:{value:j(h.base)},uSurface:{value:j(h.surface)},uAccent:{value:j(h.accent)}},z=new oe;z.setAttribute(`position`,new T([-1,-1,0,3,-1,0,-1,3,0],3));let B=new s({uniforms:I,vertexShader:re,fragmentShader:ne,depthWrite:!1,depthTest:!1}),V=new te(z,B);V.frustumCulled=!1,V.renderOrder=-1,D.add(V);let H=``,U=O.degToRad(x.elevation),W=R(0,0,0),at=R(0,-Math.sin(U),-Math.cos(U)),ot=(t=!1)=>{let r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=n().safeInsets??ue(r,i,n().align??`center`),o=[r,i,E,a.top,a.right,a.bottom,a.left].join();if(!t&&o===H)return;H=o,b.setPixelRatio(E),b.setSize(r,i,!1);let s=Math.max(40,r-(a.left??0)-(a.right??0)),L=Math.max(40,i-(a.top??0)-(a.bottom??0));l.uAspect.value=c(s/L/2.1,.62,1.5),x.centres?.(s/L<1.5).forEach((e,t)=>l.uC.value[t].copy(e));let M=x.extent(l.uAspect.value);new se().setFromPoints(M).getCenter(W),u.position.copy(at).multiplyScalar(-11).add(W),u.lookAt(W),u.clearViewOffset(),u.updateMatrixWorld();let P=1/0,y=-1/0,T=1/0,_=-1/0;for(let e of M){let t=e.clone().applyMatrix4(u.matrixWorldInverse);P=Math.min(P,t.x/-t.z),y=Math.max(y,t.x/-t.z),T=Math.min(T,t.y/-t.z),_=Math.max(_,t.y/-t.z)}let d=Math.min(s*.94/(y-P),L*.94/(_-T));u.fov=O.radToDeg(2*Math.atan(i/2/d)),u.aspect=r/i;let f=(a.left??0)+s/2,g=(a.top??0)+L/2;u.setViewOffset(r,i,(P+y)/2*d-(f-r/2),-((T+_)/2)*d-(g-i/2),r,i),u.updateProjectionMatrix(),I.uRes.value.set(r,i),I.uCenter.value.set(f,g),I.uSize.value.set(s*.55,L*.55)},G={x:0,y:0,at:-1e9,down:!1,tapped:!1},st=(e,t)=>{let n=S.getBoundingClientRect();t<n.top||t>n.bottom||e<n.left||e>n.right||(G.x=(e-n.left)/n.width*2-1,G.y=-((t-n.top)/n.height*2-1),G.at=performance.now())},ct=e=>{e.pointerType!==`touch`&&(st(e.clientX,e.clientY),e.type===`pointerdown`&&(G.tapped=!0))},lt=e=>{let t=e.touches[0];t&&(G.down=!0,st(t.clientX,t.clientY),e.type===`touchstart`&&(G.tapped=!0))},ut=()=>G.down=!1,dt={passive:!0},en=[[`pointermove`,ct],[`pointerdown`,ct],[`touchstart`,lt],[`touchmove`,lt],[`touchend`,ut],[`touchcancel`,ut]];for(let[e,t]of en)window.addEventListener(e,t,dt);let K=new P,tn=new y,nn=new M,q=R(0,0,0),rn=R(0,0,1),an=p(0),on=p(0),sn=p(0),cn=ie(),J=Math.random()*20,Y=0,X=0,Z=0,ln=0,Q=0,un=0,dn=!0,er=!1,tr=e=>{Z=requestAnimationFrame(tr);let t=X?c((e-X)/1e3,.001,.05):1/60;X&&++un>30&&(Q=e-X>22?Q+1:Math.max(0,Q-1))>40&&E>.75&&(E=Math.max(.75,E-.25),Q=0),X=e,ot(),J+=t,Y=d(Y,c(n().scrollProgressRef?.current??0,0,1),8,t);let r=G.down||performance.now()-G.at<1600,i,a,o;if(r)i=G.x,a=G.y,o=1;else{let e=R(W.x,W.y,W.z).project(u);i=e.x+Math.cos(J*.7)*.45,a=e.y+Math.sin(J*1.1)*.14,o=C?.42:.1}let s=m(an,i,80,.65,t),L=m(on,a,80,.65,t);l.uExc.value=c(m(sn,o,34,.8,t),0,1.1),K.setFromCamera(tn.set(s,L),u),x.floor===null?nn.setFromNormalAndCoplanarPoint(at,W):nn.set(R(0,1,0),-x.floor),K.ray.intersectPlane(nn,q)||K.ray.at(11,q),q.clampLength(0,4),l.uMag.value.copy(q),rn.copy(u.position).normalize(),l.uDir.value.copy(q).clampLength(0,1.6).addScaledVector(rn,.42).normalize(),ln-=t;let M=r?Math.hypot(an.v,on.v):0;if(ln<=0&&(G.tapped||M>2.2)){let e=x.floor===null&&!x.centres?l.uDir.value.clone().multiplyScalar(.9):q;f(cn,e.x,e.y,e.z,G.tapped?.07:.035),ln=.22}G.tapped=!1,cn.forEach((e,n)=>{e.age+=t,l.uRip.value[n].set(e.x,e.y,e.z,e.age),l.uRipAmp.value[n]=e.amp}),l.uScroll.value=Y,l.uTime.value=J+Y*3,I.uGlow.value=.75+.35*l.uExc.value,b.render(D,u),S.dataset.drawCalls=String(b.info.render.calls),S.dataset.triangles=String(b.info.render.triangles)},$=()=>{let e=dn&&!er&&document.visibilityState!==`hidden`;e&&!Z?(X=0,Z=requestAnimationFrame(tr)):!e&&Z&&(cancelAnimationFrame(Z),Z=0),S.dataset.running=String(e)},nr=new IntersectionObserver(e=>{dn=e[e.length-1].isIntersecting,$()});nr.observe(e);let rr=e=>{e.preventDefault(),er=!0,r(!0),$()},ir=()=>{er=!1,k.dispose(),k=g(b),D.environment=k.texture,r(!1),$()};return S.addEventListener(`webglcontextlost`,rr),S.addEventListener(`webglcontextrestored`,ir),document.addEventListener(`visibilitychange`,$),ot(!0),$(),{dispose(){Z&&cancelAnimationFrame(Z),Z=0,nr.disconnect();for(let[e,t]of en)window.removeEventListener(e,t);document.removeEventListener(`visibilitychange`,$),S.removeEventListener(`webglcontextlost`,rr),S.removeEventListener(`webglcontextrestored`,ir),v.dispose(),N.dispose(),z.dispose(),B.dispose(),k.dispose(),b.dispose(),b.forceContextLoss(),S.remove()}}}function r(e){let t=x.useRef(null),n=x.useRef(e);n.current=e;let[r,i]=x.useState(!1),a=function(){let e=`(prefers-reduced-motion: reduce)`,[t,n]=x.useState(()=>typeof window<`u`&&window.matchMedia(e).matches);return x.useEffect(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return t.addEventListener(`change`,r),r(),()=>t.removeEventListener(`change`,r)},[]),t}(),o=e.reducedMotion??a,{variant:s}=e;return x.useEffect(()=>{if(o||!t.current)return;i(!1);let e;try{e=W(t.current,s,()=>n.current,i)}catch(e){console.warn(`Ferrofluid: WebGL2 unavailable, showing static art.`,e),t.current.replaceChildren(),i(!0)}return()=>e?.dispose()},[o,s]),S.jsxs(`div`,{"aria-hidden":`true`,className:e.className,"data-ferro-variant":s,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:`none`,...e.style},children:[S.jsx(`div`,{ref:t,style:{position:`absolute`,inset:0}}),(o||r)&&S.jsx(A,{variant:s,safeInsets:e.safeInsets,align:e.align??`center`})]})}export{r as InnerPageFerroHero};