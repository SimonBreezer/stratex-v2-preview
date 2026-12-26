import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{t}from"./react.D5YvUFAZ.js";import{n as i,r as y,t as n}from"./jsx-runtime.CJIOSWIZ.js";var a=(e,t,n)=>n>t?t:n<e?e:n,o={},s=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e),c=e=>typeof e==`object`&&!!e,l=e=>/^0[^.\s]+$/u.test(e),u=e=>e,d=(...e)=>e.reduce((e,t)=>n=>t(e(n))),f=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},p=class{constructor(){this.subscriptions=[]}add(e){return function(e,t){e.indexOf(t)===-1&&e.push(t)}(this.subscriptions,e),()=>this.remove(e)}remove(e){(function(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)})(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},m=e=>e*1e3,h=e=>e/1e3,g=(e,t)=>t?1e3/t*e:0,_=(e,t,n)=>e*(3*(1-e)*((1-e)*t+e*n)+e*e);function v(e,t,n,r){return e===t&&n===r?u:i=>{let a=0,o=1,s=i;for(let t=0;;t++){s>=a&&s<=o||(s=(a+o)/2);let r=_(s,e,n)-i;if(r*r<1e-28||t===40)break;r>0?o=s:a=s,s-=r*1e-7/(_(s+1e-7,e,n)-i-r)}return _(s,t,r)}}var r=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,b=e=>t=>1-e(1-t),x=v(.33,1.53,.69,.99),S=b(x),C=r(S),w=e=>e>=1?1:(e*=2)<1?.5*S(e):.5*(2-2**(-10*(e-1))),T=e=>1-Math.sin(Math.acos(e)),E=b(T),D=r(T),O=v(.42,0,1,1),k=v(0,0,.58,1),A=v(.42,0,.58,1),j=e=>Array.isArray(e)&&typeof e[0]!=`number`,M=e=>Array.isArray(e)&&typeof e[0]==`number`,N={linear:u,easeIn:O,easeInOut:A,easeOut:k,circIn:T,circInOut:D,circOut:E,backIn:S,backInOut:C,backOut:x,anticipate:w},P=e=>typeof e==`string`,F=e=>{if(M(e)){let[t,n,r,i]=e;return v(t,n,r,i)}return P(e)?N[e]:e},ee={delta:0,timestamp:0,isProcessing:!1},te;function ne(){te=void 0}var re={now:()=>(te===void 0&&re.set(ee.isProcessing||o.useManualTiming?ee.timestamp:performance.now()),te),set:e=>{te=e,queueMicrotask(ne)}},ie=5;function I(e,t,n=0){return t<=0?n:e.velocity?e.velocity(t):function(e,t,n){let r=Math.max(t-ie,0);return g(n-e(r),t-r)}(t=>e.next(t).value,t,e.next(t).value)}var L=e=>e.startsWith(`--`);function R(e,t,n){L(t)?e.style.setProperty(t,n):e.style[t]=n}var z=(e,t,n)=>e.animate(t,n),ae=(e,t,n)=>new Animation(new KeyframeEffect(e,t,n));function oe(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a,o,s=0;for(let t=0;t<e.length;t++){let n=e[t];n!==null&&(s++||(a=n),o=n)}let c=i<0||t&&n!==`loop`&&t%2==1?0:s-1;return!c||r===void 0?c?o:a:r}var B=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},se=2e4;function ce(e,t=50,n=se,r){let i=0,a=e.next(i);for(r?.push(a.value);!a.done&&i<n;)i+=t,a=e.next(i),r?.push(a.value);return i>=n?1/0:i}function V(e,t=100,n){let{keyframes:r,velocity:i}=e,a=r&&r[r.length-1]-r[0],o=n({...e,velocity:i&&a?i*t/a:i,keyframes:[0,t]}),s=Math.min(ce(o),se);return{type:`keyframes`,ease:e=>o.next(s*e).value/t,duration:h(s)}}var le=100,ue=10,de=1,fe=800,pe=.3,me=.3,he=.01,ge=2,H=.005,U=.5,_e=.01,ve=10,W=.05,ye=e=>e<0?1/Math.max(1+e,W):Math.max(1-e,W);function G(e,t){if(!(e>1))return 1;let n=Math.sqrt(e*e-1),r=e-n,i=e+n,a=2*n*Math.exp(-t)*(1+t);return xe(e=>i*Math.exp(-r*e)-r*Math.exp(-i*e)-a,e=>Math.exp(-i*e)-Math.exp(-r*e),t)/t}function K(e,t){return e*Math.sqrt(1-t*t)}var be=12;function xe(e,t,n){let r=n;for(let n=1;n<be;n++)r-=e(r)/t(r);return r}var Se=.001;function Ce({duration:e=fe,bounce:t=pe}){let n,r,i=ye(t);e=a(_e,ve,h(e)),i<1?(n=t=>{let n=t*i,r=n*e,a=K(t,i),o=Math.exp(-r);return Se-n/a*o},r=t=>{let r=t*i*e,a=i*i*t*t*e,o=Math.exp(-r),s=K(t*t,i);return(-n(t)+Se>0?-1:1)*-a*o/s}):(n=t=>-.001+Math.exp(-t*e)*(t*e+1),r=t=>Math.exp(-t*e)*(-t*(e*e)));let o=5/e,s=xe(n,r,o),c=s*G(i,s*e),l=c*c;return{stiffness:l,damping:i*2*Math.sqrt(l),duration:m(e)}}var we=(e,t)=>(t?e>=0:e>0)&&e<1/0;function Te(e,t){if(we(e,t))return e}function Ee(e=me,t=pe){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},r=n.keyframes[0],i=n.keyframes[n.keyframes.length-1],a={done:!1,value:r},{stiffness:o,damping:s,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:d}=function(e){let t=Te(e.stiffness),n=Te(e.damping,!0),r=Te(e.mass),i={...e,stiffness:t??le,damping:n??ue,mass:r??de,isResolvedFromDuration:!1,isTimeDefined:(t??n??r)===void 0&&(e.duration!==void 0||e.bounce!==void 0)};if(i.isTimeDefined){if(e.visualDuration){let t=ye(e.bounce||0),n=2*Math.PI/(e.visualDuration*1.2)*G(t,2*Math.PI/1.2);i.stiffness=n*n,i.damping=2*t*Math.sqrt(i.stiffness)}else Object.assign(i,Ce(i)),i.isResolvedFromDuration=!0;we(i.stiffness)&&we(i.damping,!0)||(i.stiffness=le,i.damping=ue)}return i}(n),f=e=>u?0:-h(e),p=s/(2*Math.sqrt(o*c)),g=h(Math.sqrt(o/c)),_=p*g,v={target:i,delta:i-r,velocity:f(n.velocity)||0,restSpeed:0,restDelta:0},y=()=>{let e=Math.abs(v.delta)<5;v.restSpeed=n.restSpeed||(e?he:ge),v.restDelta=n.restDelta||(e?H:U)};y();let b,x,S;if(p<1){let e=K(g,p),t={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{t.A=(v.velocity+_*v.delta)/e,t.sinC=_*t.A+v.delta*e,t.cosC=_*v.delta-t.A*e};let n=n=>{n!==t.t&&(t.t=n,t.env=Math.exp(-_*n),t.sin=Math.sin(e*n),t.cos=Math.cos(e*n))};b=e=>(n(e),v.target-t.env*(t.A*t.sin+v.delta*t.cos)),x=e=>(n(e),t.env*(t.sinC*t.sin+t.cosC*t.cos))}else if(p===1){let e={C:0};S=()=>{e.C=v.velocity+g*v.delta},b=t=>v.target-Math.exp(-g*t)*(v.delta+e.C*t),x=t=>Math.exp(-g*t)*(g*e.C*t-v.velocity)}else{let e=g*Math.sqrt(p*p-1),t=_-e,n=_+e,r=e<1||d?1/0:300/e,i=(e,t)=>Math.exp(t>r?(_-e)*r-_*t:-e*t),a={S:0,F:0};S=()=>{let t=(v.velocity+_*v.delta)/e;a.S=(v.delta+t)/2,a.F=(v.delta-t)/2},b=e=>v.target-a.S*i(t,e)-a.F*i(n,e),x=e=>t*a.S*i(t,e)+n*a.F*i(n,e)}S();let C=u&&l||null,w={calculatedDuration:C,retarget:(e,t)=>{v.target=e[e.length-1],v.delta=v.target-e[0],v.velocity=f(t),n.restSpeed&&n.restDelta||y(),w.calculatedDuration=C,a.done=!1,S()},velocity:e=>m(x(e)),next:e=>{let t=b(e);if(u)a.done=e>=l;else{let n=m(x(e));a.done=Math.abs(n)<=v.restSpeed&&Math.abs(v.target-t)<=v.restDelta}return a.value=a.done?v.target:t,a},toString:()=>{let e=Math.min(ce(w),se),t=B(t=>w.next(e*t).value,e,30);return e+`ms `+t}};return w}var et=Object.assign(Ee,{applyToOptions:e=>{let t=V(e,100,Ee);return e.ease=t.ease,e.duration=m(t.duration),e.type=`keyframes`,e}});function tt({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>e<s||e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o?o(g):g;_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>{let t=v(e);f.done=Math.abs(t)<=l,f.value=f.done?_:e?_+t:d},b,x,S=e=>{p(f.value)&&(b=e,x=et({keyframes:[f.value,m(f.value)],velocity:-v(e)/r*1e3,damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return S(0),{calculatedDuration:null,next:e=>{let t=!1;return!x&&b===void 0&&(t=!0,y(e),S(e)),b!==void 0&&e>=b?x.next(e-b):(!t&&y(e),f)}}}var nt=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function rt(e){let t=new Set,n=new Set,r=!1,i=!1,a,o=new Set,s;function c(t){o.has(t)&&(n.add(t),e());try{(a=t)(s)}catch(e){queueMicrotask(()=>{throw e})}}let l={schedule:(e,i=!1,s=!1)=>{let c=s&&r,l=c?t:n;return i&&o.add(e),c&&e!==a&&l.delete(e),l.add(e),e},cancel:e=>{n.delete(e),o.delete(e)},process:e=>{if(s=e,r){i=!0;return}r=!0;let o=t;t=n,n=o,t.forEach(c),t.clear(),a=void 0,r=!1,i&&(i=!1,l.process(e))}};return l}function it(e,t,n={delta:0,timestamp:0,isProcessing:!1}){let r=!1,i=!0,a=()=>r=!0,s={},c={};for(let e of nt){let t=s[e]=rt(a);c[e]=(e,n=!1,i=!1)=>(r||v(),t.schedule(e,n,i))}let{setup:l,read:u,resolveKeyframes:d,preUpdate:f,update:p,preRender:m,render:h,postRender:g}=s,_=()=>{let a=o.useManualTiming,s=a?n.timestamp:performance.now();r=!1,a||(n.delta=i?1e3/60:Math.max(Math.min(s-n.timestamp,40),1)),n.timestamp=s,n.isProcessing=!0,l.process(n),u.process(n),d.process(n),f.process(n),p.process(n),m.process(n),h.process(n),g.process(n),n.isProcessing=!1,r&&t&&(i=!1,e(_))},v=()=>{r=!0,i=!0,n.isProcessing||e(_)};return{schedule:c,cancel:e=>{for(let t=0;t<nt.length;t++)s[nt[t]].cancel(e)},state:n,steps:s}}var at=it(typeof requestAnimationFrame<`u`?requestAnimationFrame:u,!0,ee),ot=at.schedule,st=at.cancel,ct=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>ot.update(t,e),stop:()=>st(t),now:()=>ee.isProcessing?ee.timestamp:re.now()}},lt=e=>Math.round(e*1e5)/1e5,ut=e=>t=>typeof t==`string`&&t.startsWith(e),dt=ut(`--`),ft=ut(`var(--`),pt=e=>ft(e)?mt.test(e.split(`/*`)[0].trim()):!1,mt=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ht(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var gt=e=>typeof e==`number`,_t={test:gt,parse:parseFloat,transform:e=>e},vt={test:gt,parse:parseFloat,transform:e=>a(0,1,e)},yt={test:gt,parse:parseFloat,transform:e=>e,default:1},bt=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu,xt=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu,St=(e,t)=>n=>!!(typeof n==`string`&&xt.test(n)&&n.startsWith(e)||t&&n!=null&&Object.prototype.hasOwnProperty.call(n,t)),Ct=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(bt);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},wt={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>Math.round(a(0,255,e))},Tt=({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+wt.transform(e)+`, `+wt.transform(t)+`, `+wt.transform(n)+`, `+lt(vt.transform(r))+`)`,Et={test:St(`rgb`,`red`),parse:Ct(`red`,`green`,`blue`),transform:Tt},en=(e,t,n)=>{let r=e.substring(1+t*n,1+(t+1)*n);return n>1?r:r+r},tn={test:St(`#`),parse:function(e){let t=e.length>5?2:1,n=en(e,3,t);return{red:parseInt(en(e,0,t),16),green:parseInt(en(e,1,t),16),blue:parseInt(en(e,2,t),16),alpha:n?parseInt(n,16)/255:1}},transform:Tt},nn=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),rn=nn(`deg`),an=nn(`%`),q=nn(`px`),on=nn(`vh`),sn=nn(`vw`),cn={...an,parse:e=>an.parse(e)/100,transform:e=>an.transform(e*100)},ln={test:St(`hsl`,`hue`),parse:Ct(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+an.transform(lt(t))+`, `+an.transform(lt(n))+`, `+lt(vt.transform(r))+`)`},un={test:e=>Et.test(e)||tn.test(e)||ln.test(e),parse:e=>Et.test(e)?Et.parse(e):ln.test(e)?ln.parse(e):tn.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?Et.transform(e):ln.transform(e),getAnimatableNone:e=>{let t=un.parse(e);return t.alpha=0,un.transform(t)}},dn=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,fn=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i,pn=`number`,mn=`color`,hn=`var`,gn=`var(`,_n="${}",vn=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function yn(e){let t=e.toString();return dn.test(t)||fn.test(t)}function bn(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(vn,e=>(un.test(e)?(r.color.push(a),i.push(mn),n.push(un.parse(e))):e.startsWith(gn)?(r.var.push(a),i.push(hn),n.push(e)):(r.number.push(a),i.push(pn),n.push(parseFloat(e))),++a,_n)).split(_n),indexes:r,types:i}}function xn({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===pn?lt(r[a]):e===mn?un.transform(r[a]):r[a]}return i}}var Sn=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:un.test(e)?un.getAnimatableNone(e):e,Cn={test:function(e){return isNaN(e)&&typeof e==`string`&&yn(e)},parse:function(e){return bn(e).values},createTransformer:function(e){return xn(bn(e))},getAnimatableNone:function(e){let t=bn(e);return xn(t)(t.values.map((e,n)=>Sn(e,t.split[n])))}};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Tn({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=wn(s,r,e+1/3),a=wn(s,r,e),o=wn(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function En(e,t){return n=>n>0?t:e}var er=(e,t,n)=>e+(t-e)*n,tr=(e,t)=>n=>er(e,t,n),nr=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},rr=[tn,Et,ln],ir=e=>rr.find(t=>t.test(e));function ar(e){let t=ir(e);if(!t)return!1;let n=t.parse(e);return t===ln&&(n=Tn(n)),n}var or=(e,t)=>{let n=ar(e),r=ar(t);if(!n||!r)return En(e,t);let i={...n};return e=>(i.red=nr(n.red,r.red,e),i.green=nr(n.green,r.green,e),i.blue=nr(n.blue,r.blue,e),i.alpha=er(n.alpha,r.alpha,e),Et.transform(i))},sr=new Set([`none`,`hidden`]);function cr(e){return typeof e==`number`?tr:typeof e==`string`?pt(e)?En:un.test(e)?or:dr:Array.isArray(e)?lr:typeof e==`object`?un.test(e)?or:ur:En}function lr(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>cr(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function ur(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=cr(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}var dr=(e,t)=>{let n=bn(e),r=bn(t);return n.indexes.var.length===r.indexes.var.length&&n.indexes.color.length===r.indexes.color.length&&n.indexes.number.length>=r.indexes.number.length?sr.has(e)&&!r.values.length||sr.has(t)&&!n.values.length?function(e,t){return sr.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}(e,t):d(lr(function(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}(n,r),r.values),xn(r)):En(e,t)},fr=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function pr(e,t,n){if(typeof e==`number`&&typeof t==`number`&&typeof n==`number`)return er(e,t,n);if(typeof e==`string`&&typeof t==`string`){let n=function(e,t){let n=fr.exec(e);if(!n)return;let r=fr.exec(t);if(!r||n[2]!==r[2])return;let i=n[2],a=parseFloat(n[1]),o=parseFloat(r[1]);return e=>lt(er(a,o,e))+i}(e,t);if(n)return n}return cr(e)(e,t)}function mr(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let s=e.length;if(s===1)return()=>t[0];if(s===2&&t[0]===t[1])return()=>t[1];let c=e[0]===e[1];e[0]>e[s-1]&&(e=[...e].reverse(),t=[...t].reverse());let l=function(e,t,n){let r=[],i=o.mix||pr,a=e.length-1;for(let o=0;o<a;o++){let a=n?.(e[o],e[o+1])||i(e[o],e[o+1]);t&&(a=d(Array.isArray(t)?t[o]||u:t,a)),r.push(a)}return r}(t,r,i),p=l.length,m=n=>{if(c&&n<e[0])return t[0];let r=0;if(p>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=f(e[r],e[r+1],n);return l[r](i)};return n?t=>m(a(e[0],e[s-1],t)):m}function hr(e){let t=[0],n=e.length-1;for(let e=1;e<=n;e++)t.push(e/n);return t}function gr(e){return _r(e,pr,mr)}function _r({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`,mixer:i},a,s){let c=typeof t[0]==`number`?void 0:i,l=j(r)?r.map(F):F(r)||A,u={done:!1,value:t[0]},d=s?-1:0;if(s&&!c){for(let e=1;e<t.length;e++)if(t[e]!==t[e-1]){if(d>=0){d=-2;break}d=e-1}}let f=n&&n.length===t.length?n:hr(t);if(d>=0||!s){let n=f[d]*e,r=f[d+1]*e,i=t[d],s=t[d+1],c=Array.isArray(l)?l[d]:l,p=(o.mix||a)(i,s),m=t.length-2;return{calculatedDuration:e,next:t=>(u.value=d&&t<n?p(0):d<m&&(t>=r||!e)?typeof s==`number`?s:p(1):p(c(t>=r||!e?1:t<=n?0:(t-n)/(r-n))),u.done=t>=e,u)}}let p=s(function(e,t){return e.map(e=>e*t)}(f,e),t,{ease:Array.isArray(l)?l:function(e,t){return e.map(()=>t||A).splice(0,e.length-1)}(t,l),mixer:c});return{calculatedDuration:e,next:t=>(u.value=p(t),u.done=t>=e,u)}}var vr={decay:tt,inertia:tt,spring:et};function yr(e,t){let{type:n}=e;typeof n==`string`&&(e.type=n===`tween`||n===`keyframes`?t:vr[n])}function br(e,t){let{options:n}=e;yr(n,gr);let{type:r,repeat:i=0,repeatDelay:a=0,repeatType:o,velocity:s=0}=n,{keyframes:c}=n,l=r||gr;if(t&&l===gr&&o!==`mirror`){xr(e,n.duration??300,i,a),e.generator=void 0,e.mixKeyframes=void 0;return}if(e.mixKeyframes=void 0,l!==gr&&typeof c[0]!=`number`){let t=n.mixer?.(c[0],c[1])||pr(c[0],c[1]);e.mixKeyframes=e=>t(e/100),c=[0,100]}let u=l(c===n.keyframes?n:{...n,keyframes:c});o===`mirror`&&(e.mirroredGenerator=l({...n,keyframes:[...c].reverse(),velocity:-s})),u.calculatedDuration===null&&(u.calculatedDuration=ce(u)),xr(e,u.calculatedDuration,i,a),e.generator=u}function xr(e,t,n,r){e.calculatedDuration=t,e.resolvedDuration=t+r,e.totalDuration=e.resolvedDuration*(n+1)-r}function Sr(e,t,n){let{generator:r,totalDuration:i,mixKeyframes:o,mirroredGenerator:s,resolvedDuration:c}=e,{keyframes:l,repeat:u,repeatType:d,repeatDelay:f}=e.options;if(n){let t=e.delayState||={done:!1,value:void 0};return t.value=l[0],t}let p=t,m=r;if(u){let e=Math.min(t,i)/c,n=Math.floor(e),r=e%1;!r&&e>=1&&(r=1),r===1&&n--,(n=Math.min(n,u+1))%2&&(d===`reverse`?(r=1-r,f&&(r-=f/c)):d===`mirror`&&(m=s)),p=a(0,1,r)*c}let h=m.next(p);return o&&(h.value=o(h.value)),h}var Cr=40,wr=(e,t)=>t-e>Cr&&!o.useManualTiming?t:e;function Tr(e,t){return{kind:e,animation:t,timestamp:re.now(),frameTimestamp:ee.timestamp,frameIsProcessing:ee.isProcessing}}var Er=class{constructor(){this.isResolved=!1}get finished(){return this._finished||=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e})}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}},ei=new WeakMap,ti={},ni=new Set,ri=(e,t)=>{t?ni.add(e):ni.delete(e),ni.size},ii=new Map,ai=new Map,oi=e=>e.size>=6,si=()=>oi(ai)||oi(ii),ci=new Set,li=1e3/60,ui=li,di=0,fi=0,pi=0,mi=0,hi=0,gi=0,_i=0,vi,yi=()=>mi=performance.now(),bi=4,xi=()=>{let e=performance.now();if(!pi||e-mi>500)return _i=0;gi+=Math.max(e-_i-bi-1,0),_i=e,setTimeout(xi,bi)},Si={computer:2e3,touch:100,max:500},Ci,wi=()=>typeof matchMedia<`u`&&(Ci||=matchMedia(`(pointer:coarse)`)).matches,Ti=e=>Math.max(ai.size,ii.size)>e,Ei=()=>Ti(wi()?Si.touch:Si.computer),ea=e=>ui>li*e&&di>(Ti(Si.max)&&wi()?Ti(Si.max*2)?1/0:li:Math.max(li,fi)/4),ta=!1,na=0,ra=0,ia=30,aa=e=>e.schedule(!0),oa=e=>{ta=e,na=12,ra=0,e?(ci.forEach(aa),ci.clear()):ni.forEach(la)},sa=()=>{let{timestamp:e}=ee;if(pi&&e-pi<500&&(ui+=(Math.min(e-pi,100)-ui)*.1,di+=(Math.max(gi-hi,0)-di)*.1,fi+=(hi-fi)*.1,li=Math.max(4,Math.min(li,ui))),pi=e,gi=0,hi=(mi=performance.now())-e,!vi&&typeof MessageChannel<`u`&&typeof requestAnimationFrame<`u`){let e=new MessageChannel;vi=e.port2,e.port1.onmessage=()=>{hi+=performance.now()-mi,requestAnimationFrame(yi)}}_i||(_i=mi,setTimeout(xi,bi)),vi?.postMessage(0),na&&--na||(ta?ea(1.1)?ra=0:++ra>=ia&&(ia*=2,oa(!1)):ea(1.25)?oa(!0):ni.forEach(la))},ca=e=>!!(ti.mark=fa)&&si()&&!ta&&Ei()&&!!ci.add(e),la=e=>e.isScrolling||ca(e)&&e.demote(!0),ua=e=>ci.delete(e),da=()=>{ii=ai,ai=new Map,ii.forEach((e,t)=>e?.animation?.state===`running`&&ai.set(t,e)),si()&&Ei()?sa():(oa(!0),ta=!1,na=pi=di=fi=0,ui=li=1e3/60,ia=30),ii.size?ot.postRender(da):pi=0},fa=(e,t)=>{ai.has(e)?t&&ai.set(e,t):(ai.size||ot.postRender(da),ai.set(e,t))},pa=class extends Er{constructor(e,t,n,r,i){super(),this.parent=e,this.options=t,this.value=n,this.plan=r,this.onDone=i,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>function(e){e.isStopped||(e.parent.state===`idle`||e.options.onStop?.(),e.isStopped=!0,e.resolver?.cancel(),ao(e),function(e,t){so(e,t),t.group?.release(t),t.isReady||e.numPending--,t.isDone&&(t.isDone=!1,e.numDone--),e.isInterrupted=!0,e.numOut++,e.numOut===e.tracks.length&&oo(e)}(e.parent,e))}(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,this.isStopped||(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),br(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state===`running`&&ma(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??to(this.parent,this,function(e,t){return e.holdTime??Math.round((t-e.startTime)*e.playbackSpeed*1e4)/1e4}(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||br(this);let{options:r,totalDuration:i}=this;return e-=r.delay||0,!n&&e>=i&&r.type!==tt?oe(r.keyframes,r,t?void 0:r.finalKeyframe):Sr(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(ro(e,this),this.generator||br(this),e.state===`running`&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=Ca(this,...t);n.playbackRate=e.playbackSpeed,wa(e,n)}catch{}}sync(){Ea(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(re.now()):void 0}get state(){return this.isDone?`finished`:this.isStopped?`idle`:this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===tt?this.sampleAt(re.now()):ga(this)),ha(this))}};function ma(e){Ta(e.parent,re.now());let t=e.group=e.composition.join(e);t.isJS||t.schedule(!1)}function ha(e){let{parent:t,group:n}=e;e.isDone||t.numDone++,e.isDone=!0,e.notifyFinished(),e.onDone(),e.pooled&&ua(e),e.plan.transition.onComplete?.(),n&&!n.isFinishing&&n.release(e),(e.native||n)&&io(t)}function ga(e){let{options:t}=e;return oe(t.keyframes,t,t.finalKeyframe,e.parent.playbackSpeed)}var _a=class extends Er{constructor(e){super(),this.state=`idle`,this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,r){let i=new pa(this,e,t,n,r);return this.tracks.push(i),this.numPending++,i}onTrackReady(e,t=e){(function(e,t,n){let r=globalThis.__MOTION_INSPECT__;if(r)try{r({...Tr(`animation-start`,e),options:t})}catch{}})(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:r,options:i}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let a=r+(i.delay||0);a>this.totalDuration&&(this.totalDuration=a)}start(){(function(e){let{driver:t=ct,startTime:n}=e.options;e.driver||=t(t=>{e.tick(t),e.isOffloaded&&e.driver?.stop()}),va(e,`onPlay`);let r=e.driver.now();e.state===`finished`?(e.updateFinished(),e.startTime=r+(e.playbackSpeed<0?e.calculatedDuration:0)):e.holdTime===null?e.startTime||=n??(e.pendingStartTime=r):e.startTime=r-e.holdTime/(e.playbackSpeed||1),e.holdTime=null,e.state=`running`,e.driver.start()})(this),this.options.autoplay===!1?function(e){e.state=`paused`,e.updateTime(re.now()),e.holdTime=e.currentTime}(this):function(e,t,n){for(let t of e.tracks){let{group:e}=t;!t.composition||!t.isReady||t.isStopped||t.isDone||t.scrollTimeline||ma(t)}}(this,!1,!0),function(e,t,n){for(let n of e.tracks){let{native:e}=n;e&&!n.isStopped&&!n.isScrolling&&t(e,n)}}(this,e=>wa(this,e))}pool(e,t,n){if(e.name===`transform`&&!n[0].pseudoElement&&(e.pooled=[t,n],ca(e)))return e.init();e.resolver=void 0;let r=xa(e,n),i;r&&ya?.[0]===this&&ya[1]===t&&ya[2]===r?(ya[4][e.name]=e.options.keyframes,i=ya[3],Sa.set(i,(Sa.get(i)||1)+1),i.effect.setKeyframes(ya[4]),uo(e.native=i,e)):(i=Ca(e,t,n),r&&i.effect.setKeyframes&&(ya||queueMicrotask(()=>ya=void 0),ya=[this,t,r,i,ba]));let{duration:a,iterations:o}=n[0];e.calculatedDuration=e.resolvedDuration=a,e.totalDuration=a*o,e.isReady=!0,this.onTrackReady(e),wa(this,i)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;Ta(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:r,tracks:i}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let a=this.currentTime,o=t>=0,s=n===null,c=this.state===`finished`&&s,l=this.state===`running`&&s,u=no(this),d=this.numPending,f=0,p=!1;for(let e=0;e<i.length;e++){let t=i[e];if(t.isDone||t.isStopped||!t.isReady)continue;let{options:n}=t,r=n.delay||0,s=t.totalDuration,m=to(this,t,a,u)-(o?r:-r),h=o?m<0:m>s,g=c?s:Math.max(m,0);if(p||(p=!0,this.currentTime=g),t.native||!c&&!this.isCancelling&&t.isAccelerated()){d++,f++;continue}if(h&&!c&&t.value.get?.()===n.keyframes[0]&&!t.plan.transition.onUpdate&&!t.value.passiveEffect){d++;continue}t.generator||br(t);let _=Sr(t,g,h),{value:v}=_,y=!h&&(o?t.calculatedDuration<1/0?g>=s:_.done:g<=0),b=c||l&&y;b&&n.type!==tt&&(v=ga(t)),t.update(v),b?ha(t):d++}this.numOut&&=(this.tracks=i.filter(e=>!e.isStopped),0),this.isOffloaded=d>0&&d===f,!d&&(l||c)&&this.finish()}finish(){oo(this,`finished`),io(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||so(this,e);this.isStopped=!0,function(e){e.tracks.forEach(ao)}(this),this.state!==`idle`&&(oo(this),va(this,`onStop`)),function(e){for(let t of e.tracks)t.group?.release(t)}(this)}};function va(e,t){for(let n of e.tracks)n.isStopped||n.options[t]?.()}var ya,ba,xa=({name:e,plan:t,options:{delay:n,times:r,keyframes:i}},[a,o])=>e!==`transform`&&e!==`opacity`||a.pseudoElement||o||r?``:[a.duration,a.easing,a.iterations,a.direction,n,i.length,t.base.allowFlatten]+``,Sa=new WeakMap;function Ca(e,t,[n,r]){let{name:i,keyframes:a,times:o,delay:s}=e.options,c=ba={[i]:a};o&&(c.offset=o),r&&(c.easing=r);let l=z(t,c,{...n,delay:s});return uo(e.native=l,e),l}function wa(e,t){if(e.isCancelled)return t.cancel();e.startTime!==null&&(e.state===`paused`?(t.pause(),t.currentTime=e.holdTime??0):(t.startTime=Ta(e,re.now()),e.holdTime===null||(t.currentTime=e.holdTime)))}function Ta(e,t){return e.startTime===e.pendingStartTime&&(e.startTime=wr(e.startTime,t)),e.pendingStartTime=void 0,e.startTime}function Ea(e,t){let n=re.now(),{state:r,playbackSpeed:i}=e.parent,a=t(n);return e.value.setWithVelocity(r===`running`&&i?t(n-10):a,a,10),a}var eo=(e,t)=>e.sampleTime(e.at(t),!1,!0);function to(e,{calculatedDuration:t,options:n},r,i=no(e)){return i?r*(t+(n.delay||0))/i:r}function no(e){return e.unfollow&&m(e.iterationDuration)}function ro(e,t){let n=t.native,r=t.options.pseudoElement;t.native=void 0,uo(n,t,!1),ya?.[3]===n&&(ya=void 0);let i=(Sa.get(n)||1)-1,a=i>0;if(a&&Sa.set(n,i),a&&n.effect.setKeyframes(n.effect.getKeyframes().map(({[t.name]:e,...n})=>n)),!t.isDone&&e.startTime!==null){let e=Ea(t,e=>eo(t,e));r||lo(t,e)}r||a||n.cancel()}function io(e){e.numDone<e.tracks.length-e.numOut||(e.startTime!==null&&(e.currentTime=e.playbackSpeed<0?0:e.totalDuration,oo(e,`finished`)),e.isInterrupted||e.notifyFinished())}function ao(e){let{value:t}=e;t.animation===e&&(t.animation=void 0)}function oo(e,t=`idle`){e.state=t,e.driver?.stop(),e.driver=void 0,e.startTime=e.holdTime=null}function so(e,t){if(t.pooled&&ua(t),t.native)ro(e,t);else if(t.isAccelerated())t.sync();else{let n=re.now();t.isReady&&!t.isDone&&e.startTime!==null&&t.value.updatedAt!==n&&(t.value.updatedAt=n,t.update(eo(t,n)))}}function co(){let e=this.tracks;if(uo(this),!e[0].options.pseudoElement){for(let t of e){let e=ga(t);t.update(e),lo(t,e)}this.cancel()}e.forEach(e=>e.isStopped||ha(e))}var lo=(e,t)=>{let n=e.value.owner.current;n&&R(n,e.name,t)};function uo(e,t,n=!0){let r=e.tracks||[];for(let e of t?[t]:r)e.pooled&&ri(e,!!t&&n);r=t?r.filter(e=>e!==t).concat(n?t:[]):[],e.tracks=r.length?r:void 0,e.onfinish=r.length?co:null}var fo={},po=e=>e*180/Math.PI,mo=e=>go(po(Math.atan2(e[1],e[0]))),ho={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:mo,rotateZ:mo,skewX:e=>po(Math.atan(e[1])),skewY:e=>po(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},go=e=>((e%=360)<0&&(e+=360),e),_o=mo,vo=e=>Math.hypot(e[0],e[1]),yo=e=>Math.hypot(e[4],e[5]),bo={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:vo,scaleY:yo,scaleZ:e=>Math.hypot(e[8],e[9],e[10]),scale:e=>(vo(e)+yo(e))/2,rotateX:e=>go(po(Math.atan2(e[6],e[5]))),rotateY:e=>go(po(Math.atan2(-e[2],e[0]))),rotateZ:_o,rotate:_o,skewX:e=>po(Math.atan(e[4])),skewY:e=>po(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function xo(e){return+!!e.includes(`scale`)}function So(e,t){if(!e||e===`none`)return xo(t);let n=e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!n)return xo(t);let r=(n[1]?bo:ho)[t],i=n[2].split(`,`).map(e=>parseFloat(e));return typeof r==`function`?r(i):i[r]}var Co=!1,wo,To,Eo=(e,t)=>(Co&&e===wo||(wo=e,To=getComputedStyle(e).transform||`none`),So(To,t)),es=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function ts(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(bt)||[];if(!r)return e;let i=n.replace(r,``),a=+!!es.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var ns=/\b([a-z-]*)\(.*?\)/gu,rs=Object.assign({},Cn,{getAnimatableNone:e=>{let t=e.match(ns);return t?t.map(ts).join(` `):e}}),is=Object.assign({},Cn,{getAnimatableNone:e=>{let t=Cn.parse(e);return Cn.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}}),as,os,ss;function cs(e,t){return e===as&&t===os||(ss=(e===`filter`||e===`WebkitFilter`?rs:e===`mask`||e===`WebkitMask`?is:Cn).getAnimatableNone(t),as=e,os=t),ss}function ls(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var us=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`scaleZ`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],ds=new Set([...us,`pathRotation`]),fs=e=>e===_t||e===q,ps=new Set([`x`,`y`,`z`]),ms=us.filter(e=>!ps.has(e)),hs=new Set([`bottom`,`right`]);function gs(e,t,n,r,i,a){let o=parseFloat(e);if(!isNaN(o))return o;let{min:s,max:c}=t()[n],l=c-s;return a===`border-box`?l:l-parseFloat(r)-parseFloat(i)}var _s=({transform:e})=>So(e,`x`),vs=({transform:e})=>So(e,`y`),ys={width:({width:e,paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r},i)=>gs(e,i,`x`,t,n,r),height:({height:e,paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r},i)=>gs(e,i,`y`,t,n,r),top:({top:e})=>parseFloat(e),left:({left:e})=>parseFloat(e),bottom:({top:e},t)=>{let{y:n}=t();return parseFloat(e)+(n.max-n.min)},right:({left:e},t)=>{let{x:n}=t();return parseFloat(e)+(n.max-n.min)},x:_s,y:vs,translateX:_s,translateY:vs},bs=new Set,xs=!1,Ss=!1,Cs=!1;function ws(){if(Ss){let e=[],t=new Set,n=new Set;bs.forEach(r=>{r.needsMeasurement&&(e.push(r),t.add(r.element),hs.has(r.name)&&n.add(r.element))});let r=new Map;n.forEach(e=>{let t=function(e){let t=[];return ms.forEach(n=>{let r=e.getValue(n);if(r!==void 0){let e=r.get(),i=xo(n);if(e===i)return;t.push([n,e]),r.set(i)}}),t}(e);t.length&&(r.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=r.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}xs=Ss=!1,bs.forEach(e=>e.complete(Cs)),bs.clear()}function Ts(){(function(e){Co=!0;try{e()}finally{Co=!1,wo=To=void 0}})(()=>bs.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Ss=!0)}))}var Es=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(bs.add(this),xs||(xs=!0,ot.read(Ts),ot.resolveKeyframes(ws))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=function(e,t,n){if(typeof e==`string`){if(s(e)||l(e))return parseFloat(e);if(!Cn.test(e)&&Cn.test(n))return cs(t,n)}return e??void 0}(n.readValue(t,a),t,a);r!==void 0&&(e[0]=r)}if(e[0]===void 0&&(e[0]=a),r&&i===void 0){let i=e[0];e.some(e=>e!==null&&e!==i)?function(e,t,n,r){e.setCurrent(t),r&&n?.latestValues&&(n.latestValues[r]=t)}(r,i,n,t):r.set(i)}}ls(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),bs.delete(this)}cancel(){this.state===`scheduled`&&(bs.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},ec=(e,t)=>t&&typeof e==`number`?t.transform(e):e,tc={test:e=>typeof e==`number`,parse:parseFloat,transform:Math.round},nc={rotate:rn,pathRotation:rn,rotateX:rn,rotateY:rn,rotateZ:rn,scale:yt,scaleX:yt,scaleY:yt,scaleZ:yt,skew:rn,skewX:rn,skewY:rn,distance:q,translateX:q,translateY:q,translateZ:q,x:q,y:q,z:q,perspective:q,transformPerspective:q,opacity:vt,originX:cn,originY:cn,originZ:q},rc=Object.assign({borderWidth:q,borderTopWidth:q,borderRightWidth:q,borderBottomWidth:q,borderLeftWidth:q,borderRadius:q,borderTopLeftRadius:q,borderTopRightRadius:q,borderBottomRightRadius:q,borderBottomLeftRadius:q,width:q,maxWidth:q,height:q,maxHeight:q,top:q,right:q,bottom:q,left:q,inset:q,insetBlock:q,insetBlockStart:q,insetBlockEnd:q,insetInline:q,insetInlineStart:q,insetInlineEnd:q,padding:q,paddingTop:q,paddingRight:q,paddingBottom:q,paddingLeft:q,paddingBlock:q,paddingBlockStart:q,paddingBlockEnd:q,paddingInline:q,paddingInlineStart:q,paddingInlineEnd:q,margin:q,marginTop:q,marginRight:q,marginBottom:q,marginLeft:q,marginBlock:q,marginBlockStart:q,marginBlockEnd:q,marginInline:q,marginInlineStart:q,marginInlineEnd:q,fontSize:q,backgroundPositionX:q,backgroundPositionY:q},nc,{zIndex:tc,fillOpacity:vt,strokeOpacity:vt,numOctaves:tc}),ic={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},ac={},oc=(e,t,n=ec(t,nc[e]))=>(ac[e]||(ac[e]=(ic[e]||e)+`(`))+n+`)`,sc=(e,t)=>(typeof t==`number`?t:parseFloat(t))===+!!e.startsWith(`scale`);function cc(e,t,n,r=us){let i=``;for(let a=0;a<r.length;a++){let o=r[a],s=e[o];if(s===void 0)continue;let c=n&&(t[o]=ec(s,rc[o]));sc(o,s)||(i+=(i&&` `)+oc(o,s,c||void 0))}let a=e.pathRotation;return a&&(i+=(i&&` `)+oc(`rotate`,a)),n?n(t,i):i||`none`}var lc=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,uc={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:lc([0,.65,.55,1]),circOut:lc([.55,0,1,.45]),backIn:lc([.31,.01,.66,-.59]),backOut:lc([.33,1.53,.69,.99])},dc=new Set([`opacity`,`clipPath`,`filter`,`transform`]),fc=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,pc=e=>e.some(e=>typeof e==`string`&&fc.test(e)),mc=({mixer:e,keyframes:t})=>e&&typeof t[0]!=`number`&&t.some((n,r)=>r&&e(t[r-1],n)),hc=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),gc=()=>!o.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,`animate`);function _c(e,t){let{onUpdate:n,transformTemplate:r}=e.motionValue.owner.getProps();return!n&&!e.hasOnUpdate&&(!t||!r)&&e.type!==`inertia`&&!mc(e)}var vc=function(e,t){let n=function(e){let t;return()=>(t===void 0&&(t=e()),t)}(e);return()=>fo[t]??n()}(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),yc={},bc=new Map,xc=(e,t,n)=>{e=Math.ceil(e);let r=bc.get(e);if(!r){let n=r=new Set;bc.set(e,r),setTimeout(()=>{bc.delete(e),n.forEach(e=>e())},e-t)}return r.add(n),()=>r.delete(n)},Sc=new WeakMap,Cc=(e,t)=>{let n=Sc.get(e);return n?.[0]!==t&&Sc.set(e,n=[t,B(e,t+1,1)]),n[1]},wc=(e,t)=>{if(M(e))return lc(e);let n=typeof e==`string`&&uc[e];return n&&n[0]!==`c`?n:Cc(F(e),t)},Tc=(e,t)=>e-t,Ec=e=>e.motionValue.owner,el=e=>ei.get(e),tl=({state:e})=>e===`idle`||e===`finished`,nl=e=>!e.scrollTimeline&&(e.parent.holdTime!==null||!e.speed),rl=e=>e.startTime+((e.options.delay||0)+e.totalDuration)/e.speed,il=(e,t)=>{let n=e.getValue(t);return n?n.get():e.latestValues?.[t]},al=e=>{let t=``;for(let n in e)t+=oc(n,e[n])+` `;return t||`none`},ol={canAccelerate:function(e){let t=Ec(e);return(il(t,`transform`)||`none`)===`none`&&!il(t,`pathRotation`)&&!t.projection?.isProjecting()&&_c(e,!0)},join:function(e){let t=Ec(e.options),n=el(t.current)||function(e){let t=e.current,n=new Set,r={},i=[],a=[],o=new Set,s=new Map,c,l=()=>I(!0),u=e=>{clearTimeout(c),e===void 0||(c=setTimeout(l,e))},d,f,p,m=0,h=0,g=!1,_=!1,v,y=!1,b=!1,x=!1,S=!1,C=!1,w=-1/0,T=e=>{for(let t of n)if(t.name===e)return!0},E=()=>{let n={},r;for(let t of us){let i=il(e,t);i!==void 0&&(r=n[t]=i)}o.forEach(n=>{let r=il(e,n);r!==void 0&&R(t,n,r)}),r!==void 0&&R(t,`transform`,cc(n,{}))},D=(e=!0)=>{e&&E(),clearTimeout(c),v?.(),d=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=p=void 0,z.isScrolling=!1,ri(z,!1))},O=t=>{let s={};r={},a=[];for(let e of n){let{name:n}=e;s[n]=e,ds.has(n)||(a.push(n),o.add(n),nl(e)&&(r[n]=e.sampleAt(t)))}return i=us.filter(n=>{let i=s[n];if(i&&!nl(i))return!0;let a=r[n]=i?i.sampleAt(t):il(e,n);return a!==void 0&&!sc(n,a)}),s},k=()=>{let e=i.length?{transform:[]}:{};for(let t of a)e[t]=[];return e},A=(e,n)=>{let r=ae(t,e,n);return r.oncancel=()=>f===r&&L(),f||ri(z,!0),f=r},j=(e,t)=>{let n={},o,s=!1,c=[],l=i.concat(a),u={};for(let r of l){let i=e[r];if(!i||nl(i))continue;let a=cl(i,t);if(!a)return;n[r]=a;let{curve:o}=i.options;o&&!(u[o]?.[1]>=a[1])&&(u[o]=a)}for(let t in n){let r=n[t],i=u[e[t].options.curve];if(i&&(r[1]=i[1],r[7]=i[7]),o){if(r[2]!==o[2]||r[3]!==o[3]||r[4]!==o[4])return;s||=Math.abs(r[0]-o[0])>1||Math.abs(r[1]-o[1])>1}o||=r}if(!o)return null;let{0:d,1:f,2:p,3:m,4:h}=o,g=Object.values(n);if(s){if(p!==1||!(h>0))return;d=Math.min(...g.map(e=>e[0])),f=Math.max(...g.map(([e,t])=>(e-d)*h+t));let e=d;for(let[t,n]of[...g].sort((e,t)=>e[0]-t[0])){if(t>e+1)return;e=Math.max(e,t+n/h)}for(let e of g){let t=(e[0]-d)*h;e[5]=e[5].map(n=>(t+n*e[1])/f)}}for(let e of g)for(let t of e[5])c.includes(t)||c.push(t);if(c.sort(Tc),g.every(e=>e[5].length===c.length)){let e=[],t=k(),i=!0;for(let a=0;a<c.length;a++){let o={},s;for(let e of l){let c=n[e],l=c?c[6][a]:r[e];c&&l!==c[6][a+1]&&(s&&s!==c[7][a]&&(i=!1),s=c[7][a]),t[e]?t[e].push(l):o[e]=l}t.transform?.push(al(o)),a<c.length-1&&e.push(s||`linear`)}if(i)return[d,f,p,m,h,c,t,e]}let _=p===1&&!t,v=e=>d+e*f/h,b=(e,t)=>{let n=e.length-1,r=e.indexOf(t);return r>=0||t>e[n]?r>=0?r:n:e.findIndex(e=>e>t)-1},x=(e,t)=>t>=0&&t<e.length-1&&e[t]!==e[t+1],S=c.slice(1).map((e,r)=>{let i=`linear`,a,o=!0;for(let s in n){let{5:l,6:u,7:d}=n[s],f=b(l,c[r]);if(!x(u,f))continue;let p=d[f];((l[f]!==c[r]||l[f+1]!==e)&&(t||p!==`linear`)||a&&a!==p)&&(o=!1),i=a=p}if(o)return i}),C=0;if(S.forEach((e,t)=>e===void 0&&(C+=c[t+1]-c[t])),C&&!_)return;let w=Math.max(32*h/f,2*C/50),T=[],E=[],D=k(),O=(t,i,a)=>{let o={};for(let s of l){let l=r[s];if(n[s]){let{5:r,6:o}=n[s],u=b(r,c[i]);if(l=o[Math.max(u,0)],x(o,u)&&(a||r[u]!==t)){let n=l;if(typeof(l=e[s].sampleAt(v(t)))!=typeof n)return!0}}D[s]?D[s].push(l):o[s]=l}D.transform?.push(al(o)),T.push(t)};for(let e=0;e<c.length;e++){if(O(c[e],e))return;if(e<S.length){let t=S[e];if(t===void 0){for(let t=c[e]+w;t<c[e+1]-w/2;t+=w)if(E.push(`linear`),O(t,e,!0))return}E.push(t||`linear`)}}return y=s,[d,f,p,m,h,T,D,E]},M=(e,t)=>{let n=[t,i+``,a+``],o;for(let t of i.concat(a)){let i=e[t];if(i&&!nl(i)){let{delay:e,velocity:t,times:r,keyframes:a}=i.options;n.push(i.plan,i.startTime,i.speed,e,t,r+``,a.length,...a)}else n.push(r[t])}if(ll&&ul(ll[0],n))[,o,y]=ll;else{if(!(o=j(e)))return o;ll||ot.postRender(()=>ll=void 0),ll=[n,o,y]}let s=[...o];return s[6]={...o[6]},s},N=(e,t)=>{let o=1/0,s=[],c=[];for(let e of n){if(e.speed<0)return;nl(e)||(c.push(e),o=Math.min(o,rl(e)))}if(!(o<1/0))return;let l=o-t,u=Math.max(16,l/50);for(let e=t;e<o;e+=u)s.push(e);s.push(o);for(let e of c){let{startTime:n,speed:r,resolvedDuration:i,options:a}=e,{delay:c,repeat:l,repeatType:u}=a;if(!l||u!==`loop`)continue;let d=n+c/r,f=i/r;for(let e=d+f*Math.ceil((t-d)/f);e<o;e+=f)e>t&&s.push(e,e+.01)}s.sort(Tc);let d=(t,n)=>{let i=e[t];return i&&!nl(i)?i.sampleAt(n):r[t]},f=k();for(let e of s){let t={};for(let n of i)t[n]=d(n,e);f.transform?.push(al(t));for(let t of a)f[t].push(d(t,e))}return[t,l,1,`normal`,1,s.map(e=>(e-t)/l),f]},P=e=>{x=!1,s.clear();for(let t of n)s.set(t,[t.at(e),t.speed,nl(t)]);let t=O(e);y=!1;let r=M(t,e);if(r===void 0&&(r=N(t,e)),D(!1),r===null)return E(),!0;if(!r)return;let[i,a,o,c,f,p,g,_]=r,v=0;if(o===1&&f>0){let t=Object.values(g),r=e=>t.map(t=>t[e])+``,o=0,s=p.length-1;for(;o<s&&r(o+1)===r(o);)o++;for(;s>o&&r(s-1)===r(s);)s--;if(o<s){let t=p[o],r=p[s]-t;i+=t*a/f,v=(1-p[s])*a,a*=r,p=p.slice(o,s+1).map(e=>(e-t)/r);for(let e in g)g[e]=g[e].slice(o,s+1);_&&=_.slice(o,s);let c=Math.floor((i-fl)/fl)*fl-e;if(c>0)return n.forEach(e=>e.sync()),u(d=c),!0}}let b=null,S=!1;for(let e in g){let t=g[e];t.some(e=>e!==t[0])?(b||={})[e]=t:S=!0}S&&E(),b&&p.length>2&&(b.offset=p,_?.some(e=>e!==`linear`)&&(b.easing=_)),m=i-e,h=a*o+v;let C=A(b,{duration:a,iterations:o,direction:c,endDelay:v,easing:p.length>2?`linear`:_?.[0]||`linear`,fill:`both`});return f!==1&&(C.playbackRate=f),C.startTime=re.now()+m,o<1/0&&(C.onfinish=l),!0},F=e=>{s.clear();let t=j(O(re.now()),!0);if(D(!1),!t)return t===null?E():L(!0);let n=t[6];n.offset=t[5],n.easing=t[7];let r=A(n,{duration:1e3,fill:`both`});r.timeline=e.timeline,e.onAttach?e.onAttach(r):r.play(),p=r,z.isScrolling=!0,ua(z)},te=()=>!n.size&&(S=!0,ua(z),el(t)===z&&ei.delete(t),z.isJS||D(),!0),ne=()=>{let t=re.now();if(z.isJS||(z.isFinishing=!0,n.forEach(n=>{if(n.state!==`running`||n.scrollTimeline)return;let{speed:i}=n;(i>0?rl(n)<=t+1:i<0&&n.at(t)<=1)&&(n.complete(),r[n.name]=il(e,n.name),s.has(n)||(g=!0))}),z.isFinishing=!1),_=!1,S||(n.forEach(e=>tl(e)&&n.delete(e)),te()))return;let i=!1;for(let e of n){let{scrollTimeline:t}=e;if(!e.canAccelerate||i!==!1&&t!==i)return L(!0);i=t}if(!i&&ca(z))return L(!0);z.isJS&&(z.isJS=!1,g=!0);let a=g,o=C,c=b&&f;if(g=C=b=!1,i)return F(i);if(x||=!!c,!c&&(a||x||!yc.retime?.(n,s,f,d,m,h,u,t,o))){if(o){if(t-w<100)return L();w=t}if(!P(t))return L(!0)}else if(d!==void 0&&!o)return;ie(t),n.forEach(e=>nl(e)&&e.sync())},ie=e=>{if(v?.(),!f||!y)return;let t=1/0,r=0;for(let i of n){if(nl(i)||i.speed<=0)continue;let n=rl(i);n>e+1&&(t=Math.min(t,n)),r=Math.max(r,n)}t<r-1&&(v=xc(t,e,()=>{let e=_;I(!1),b=!e}))},I=(e,t)=>{S||(b=!1,g||=e,C||=!!t,_||(_=!0,ee.isProcessing?ot.render(ne,!1,!0):pl(ne)))},L=e=>{if(!(z.isJS||S))return n.forEach(t=>{t.isAccelerated()&&t.sync(),e||(t.canAccelerate=!1)}),z.isJS=!0,s.clear(),D(),n.forEach(e=>tl(e)||e.parent.js?.start()),n.forEach(e=>e.scrollTimeline&&e.observe()),!0},z={tracks:n,isJS:!1,isFinishing:!1,schedule:I,demote:L,scrollTime(e){let t=!z.isJS&&p?.effect?.getComputedTiming().progress;return typeof t==`number`?t*e.iterationDuration*1e3:void 0},release(e){tl(e)&&n.delete(e),te()||I(!0)},check(){if(!z.isJS){for(let t in r)if(il(e,t)!==r[t]&&!T(t))return I(!0,!0)}}};return ei.set(t,z),z}(t);return n.tracks.add(e),n}},sl=(e,t,n)=>(e!==`pathRotation`&&ds.has(e)||n&&e!==`transform`&&dc.has(e))&&t.owner?.current instanceof HTMLElement&&gc()&&vc()?ol:void 0;function cl(e,t){let{startTime:n,calculatedDuration:r,resolvedDuration:i,totalDuration:o,options:s}=e,{speed:c}=e,{keyframes:l,repeat:u,repeatType:d,repeatDelay:f,type:p,delay:m}=s,h=a(2,50,Math.ceil(r/10)),{ease:g,times:_}=s,v=_||hr(l),y;if(!(i<1/0)||!c||d===`mirror`||t&&u||v.length!==l.length||v[0]||v[v.length-1]!==1||v.some((e,t)=>t&&e<=v[t-1]))return;if(p===gr)g??=`easeInOut`,y=v.slice(1).map((e,t)=>wc(j(g)?g[t]||`linear`:g,h));else{let t=parseFloat(l[0]),n=parseFloat(l[1])-t;if(!(Math.abs(n)>0))return;v=[0,1],y=[B(i=>(parseFloat(e.sampleTime(m+i*r,!0))-t)/n,h+1,1)]}let b=l,x=n+m/c,S=u?i:o,C=u+1,w=d===`reverse`,T=()=>{v.unshift(0),b=[b[0],...b],y.unshift(`linear`)};if(t){if(m){let e=o/(m+o);v=v.map(t=>1-e+t*e),T()}x=S=0,C=c=1}else if(u&&f){let e=r/i,t=w?(1-e)/2:0;v=[...v.map(n=>t+n*e),1],b=[...b,b[b.length-1]],y.push(`linear`),w&&(T(),x-=t*i/c),C-=1-e-t}return[x,S,C,u&&w?`alternate`:`normal`,c,v,b,y]}var ll,ul=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),dl,fl=100,pl=e=>{dl||queueMicrotask(()=>{let e=dl;dl=void 0,e.forEach(e=>e())}),(dl||=[]).push(e)};function ml(e,t){if(e)return typeof e==`function`?vc()?B(e,t):`ease-out`:M(e)?lc(e):Array.isArray(e)?e.map(e=>ml(e,t)||uc.easeOut):uc[e]}function hl(e){return typeof e==`function`&&`applyToOptions`in e}var gl=e=>Array.from(e).sort((e,t)=>e.sortNodePosition(t));function _l(e,t,n,r=0,i=1,a){let o=typeof n==`function`;if(!o&&!r)return 0;let s=(a||gl(e)).indexOf(t),c=e.size;return o?n(s,c):i===1?s*r:(c-1-s)*r}var vl=30,yl=e=>!isNaN(parseFloat(e)),bl={current:void 0},xl=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=re.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=yl(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){var n;return e===`change`?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||={})[e]||(n[e]=new p)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let n=(t=this.events||={}).change||(t.change=new p);this.changeSubscriber&&=(n.add(this.changeSubscriber),void 0),n.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){ot.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||=e=>this.updateAndNotify(e)):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=re.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||=new Set).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=re.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=yl(e)),e!==n&&(this.dirty(),this.dependents))for(let e of this.dependents)e.dirty()}get(){bl.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=re.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>vl)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,vl),{current:n,prevFrameValue:r}=this;return g(typeof n==`number`&&typeof r==`number`?n-r:parseFloat(n)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Sl(e,t){return new xl(e,t)}var Cl=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(Cn.test(e)||e===`0`)&&!e.startsWith(`url(`)),wl={type:`spring`,stiffness:500,damping:25,restSpeed:10},Tl=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),El={type:`keyframes`,duration:.8},eu={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},tu=(e,{keyframes:t})=>t.length>2?El:ds.has(e)?e.startsWith(`scale`)?Tl(t[1]):wl:eu;function nu(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function ru(e,t){let n=e?.[t]??e?.default??e;return n===e?n:nu(n,e)}var iu=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`,`out`,`mixer`]);function au(e){e.duration=0,e.type=`keyframes`}var ou=(e,t)=>e===t||Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>e===t[n]);function su(e,t){let{type:n,repeat:r=0,repeatType:i,pseudoElement:a}=e,{duration:o=300}=e;if(hl(n))vc()&&({duration:o,ease:t}=n.applyToOptions({...e}));else if(n!==gr)return!1;let s=ml(t===`anticipate`||t===`backInOut`||t===`circInOut`?F(t):t,o),c=Array.isArray(s);return[{duration:o,easing:c?`linear`:s,fill:`both`,iterations:r+1,direction:i===`reverse`?`alternate`:`normal`,pseudoElement:a},c?s:void 0]}function cu(e,t,n,r,i){let{options:a}=e,s=(r,s)=>{let{name:c,type:l,velocity:u,delay:d}=a,f=function(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=Cl(i,t),s=Cl(a,t);return!o||!s?!1:function(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}(e)||(n===`spring`||hl(n))&&r}(r,c,l,u);if(f||((o.instantAnimations||!d)&&e.update(oe(r,a,s)),r[0]=r[r.length-1],au(a),a.repeat=0),a.finalKeyframe=s,a.keyframes=r,i&&f&&function(e,t){let{keyframes:n}=e,r=Math.abs(parseFloat(n[1])-parseFloat(n[0]))||100,i=[e.stiffness,e.damping,e.mass,e.duration,e.bounce,e.visualDuration,e.restDelta,e.restSpeed]+``,a=i+r;if(!t[a]){let n=V(e,r,et);t[a]={ease:n.ease,duration:m(n.duration),type:gr,curve:i}}Object.assign(e,t[a])}(a,i),f&&!e.composition&&function(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,keyframes:o}=e,s=!!(n&&dc.has(n));if(!s&&!(n&&hc.has(n)))return!1;let c=t?.owner?.current;return!(c instanceof HTMLElement)&&!(c instanceof SVGElement)?!1:gc()&&(s||pc(o))&&!r&&i!==`mirror`&&a!==0&&_c(e,n===`transform`)}(a)){yr(a,gr);let{plan:r}=e,i=a.type===gr?r.waapi??=su(a,r.base.ease):su(a,r.base.ease);if(e.isStopped||t.isStopped)return;if(i)try{return t.pool(e,n.owner.current,i)}catch{}}e.init()},c=r&&(r.KeyframeResolver||Es);if(c){let t=new c(a.keyframes,s,a.name,n,r);e.resolver=t,t.scheduleResolve()}else s(function(e,t){let n=[...e];if(n[0]===null){let e=t.get();n[0]=e??n[n.length-1],e===void 0&&t.set(n[0])}return ls(n),n}(a.keyframes,n))}var lu=(e,t,n,r,i={},a,s,c,l)=>u=>{let d=e||{},f=ru(i,t)||{},p=Array.isArray(r)?r:[null,r],h=function(e,t,n,r,i){let a=e.plans||={},s=a[t];return s&&function(e,t){if(e===t)return!0;let n=0;for(let r in e){if(r!==`delay`&&r!==`times`&&!ou(e[r],t[r]))return!1;n++}for(let e in t)n--;return n===0}(s.transition,n)&&s.isLong===r.length>2&&(s.target===r[1]||s.target!==0&&r[1]!==0)&&s.base.element?.shouldSkipAnimations===i?.shouldSkipAnimations||(s=a[t]=function(e,t,n,r){let i={ease:`easeOut`,...t,name:e,element:r,hasOnUpdate:!!t.onUpdate};i.onUpdate=i.onComplete=i.velocity=void 0,function(e){for(let t in e)if(!iu.has(t))return!0;return!1}(t)||Object.assign(i,tu(e,{keyframes:n})),i.duration&&=m(i.duration),i.repeatDelay&&=m(i.repeatDelay);let a=i.type===!1||i.duration===0&&!i.repeatDelay,s=!!(o.instantAnimations||o.skipAnimations||r?.shouldSkipAnimations||t.skipAnimations);return(a||s)&&au(i),i.allowFlatten=!t.type&&!t.ease,function(e){e.autoplay??=!0,e.delay??=0,e.type??=`keyframes`,e.repeat??=0,e.repeatDelay??=0,e.repeatType??=`loop`}(i),{transition:t,base:i,isInstant:a,isSkipped:s,isLong:n.length>2,target:n[1]}}(t,n,r,i)),s}(d,t,f,p,s),{base:g}=h,_=h.isSkipped?0:-((i.elapsed||0)-m(f.delay||i.delay||0));if(g.from!==void 0&&(p[0]=g.from),(h.isSkipped||h.isInstant&&!_)&&!l&&n.get()!==void 0){let e=oe(p,f);if(e!==void 0){ot.update(()=>{n.set(e),f.onUpdate?.(e),u(),f.onComplete?.()});return}}let v=`velocity`in f?f.velocity:n.getVelocity(),y=a?.(t,n,c),b=d.animation||=new _a(g.driver),x=b.options;g.autoplay===!1&&(x.autoplay=!1),x.startTime??=g.startTime;let S=l||g.isSync?void 0:s,C={...g,element:S,ease:y?g.ease:function(e){if(!(`ease`in e)){let{ease:t}=e.base;e.ease=j(t)?t:F(t)}return e.ease}(h),keyframes:p,times:f.times,delay:_,velocity:v,motionValue:n},{type:w}=C,T=y&&(w===`spring`||w===et)&&!v&&(d.springs||={}),E=b.add(C,n,h,u);return E.composition=y,cu(E,b,n,S,T),e||b.start(),E},uu=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function du(e,t,n=1){let[r,i]=function(e){let t=uu.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return s(e)?parseFloat(e):e}return pt(i)?du(i,t,n+1):i}var fu=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...us]);function pu(e,t,n,r){let i=t=>typeof t==`function`?t(n===void 0?e.custom:n,...function(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}(r)):t;return typeof(t=i(t))==`string`&&(t=e.variants&&e.variants[t]),i(t)}function mu(e,t,n){return pu(e.getProps(),t,n,e)}var hu=(e,t)=>t===`exit`?e.presenceContext?.custom:void 0,gu=e=>Array.isArray(e);function _u(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Sl(n))}function vu(e){return gu(e)?e[e.length-1]||0:e}function yu(e,t){let{transitionEnd:n={},transition:r={},...i}=mu(e,t)||{};i={...i,...n};for(let t in i)_u(e,t,vu(i[t]))}var bu=e=>!!(e&&e.getVelocity);function xu(e,t){let n=e.getValue(`willChange`);if(function(e){return!!(bu(e)&&e.add)}(n))return n.add(t);if(!n&&o.WillChange){let n=new o.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}var Su=`data-framer-appear-id`;function Cu(e){return e.props[Su]}var wu=typeof window<`u`;function Tu({protectedKeys:e,needsAnimating:t},n){let r=n in e&&!t[n];return t[n]=!1,r}function Eu(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?nu(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f={},p={},m=i&&e.animationState?.getState()[i],h=a?.path;h&&(h.animateValues?h.animateValues(t=>e.getValue(t,e.latestValues[t]??0),s,a,n,d):h.animateVisualElement?.(e,s,a,n,d));for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||m&&Tu(m,t))continue;let o={delay:n,...ru(m?.out[t]||a,t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){ot.update(()=>r.set(i));continue}let h=!1;if(wu&&window.MotionHandoffAnimation){let n=Cu(e);if(n){let e=window.MotionHandoffAnimation(n,t,ot);e!==null&&(o.startTime=e,h=!0)}}xu(e,t);let g=l??e.shouldReduceMotion;r.run(lu(h?p:f,t,r,i,g&&fu.has(t)?{type:!1}:o,sl,e,!1,h));let _=r.animation;_&&d.push(_)}if(f.animation?.start(),p.animation?.start(),o){let t=()=>ot.update(()=>yu(e,o));d.length?Promise.all(d).then(t):t()}return d}function ed(e,t,n={}){let r=mu(e,t,hu(e,n.type)),i=n.transitionOverride||(r?.transition??(e.getDefaultTransition()||{})),a=()=>Promise.all(r?Eu(e,r,n):[]),o=(r=0)=>{let{variantChildren:a}=e,{delayChildren:o=0,staggerChildren:s,staggerDirection:c}=i,l=[],u=a&&(typeof o==`function`||s)&&gl(a);return a?.forEach(e=>{e.notify(`AnimationStart`,t),l.push(ed(e,t,{...n,delay:r+(typeof o==`function`?0:o)+_l(a,e,o,s,c,u||void 0)}).then(()=>e.notify(`AnimationComplete`,t)))}),Promise.all(l)},{when:s}=i;return s?s===`beforeChildren`?a().then(()=>o()):o().then(a):Promise.all([a(),o(n.delay)])}function td(e,t,n={}){return e.notify(`AnimationStart`,t),(Array.isArray(t)?Promise.all(t.map(t=>ed(e,t,n))):typeof t==`string`?ed(e,t,n):Promise.all(Eu(e,mu(e,t,n.custom),n))).then(()=>{e.notify(`AnimationComplete`,t)})}var nd={test:e=>e===`auto`,parse:e=>e},rd=e=>t=>t.test(e),id=[_t,q,an,rn,sn,on,nd],ad=e=>id.find(rd(e));function od(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||l(e)}var sd=new Set([`auto`,`none`,`0`]),cd=class extends Es{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let t=0;t<e.length;t++)if(ht(t?e[t]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),pt(r))){let i=du(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!fu.has(n)||e.length!==2)return;let[r,i]=e;if(typeof r==`number`&&typeof i==`number`)return;let a=ad(r),o=ad(i);if(ht(r)!==ht(i)&&ys[n])this.needsMeasurement=!0;else if(a!==o){if(fs(a)&&fs(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else ys[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||od(e[t]))&&n.push(t);n.length&&function(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!sd.has(t)&&yn(t)&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]!==i&&(e[r]=cs(n,i))}(e,n,t)}measure(){let{element:e,name:t}=this;return ys[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}},ld=new WeakMap,ud={},dd=e=>ud.current?ud.current.bind(e):e,fd=()=>({min:0,max:0}),pd=()=>({x:fd(),y:fd()}),md={},hd=new Map,gd=class{constructor(e=ot.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=function(e){let t=hd.get(e);if(!t){let n={nodes:[],flush:()=>{let{nodes:t}=n;n.nodes=[];for(let e=0;e<t.length;e++)t[e].flush();n.nodes.length&&e(n.flush)}};hd.set(e,t=n)}return t}(e)}set(e,t,n){this.unbind(e);let{latestValues:r,isSync:i,onChange:a}=this,o={render:n,value:t,onChange:void 0};if(this.bindings[e]=o,t){this.values.set(e,t);let s=t.get();s!==void 0&&(r[e]=s,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(o.onChange=t=>{i&&ee.isProcessing?n?.(t):(r[e]=t,a?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===o&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n){if(n.shared)this.schedule(n);else{let{pending:e}=this;for(let t=0;t<this.numPending;t++)e[t]===n&&(e[t]=e[--this.numPending])}}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Sl(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let r in t){let i=t[r]?.render;i&&n[r]!==void 0&&(!e||e(r))&&this.queue(i)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return pd()}getProps(){return md}},_d=(e,t,n)=>{let r=e.shared||={};return r[t]||(r[t]=Object.assign(n(),{shared:!0}))},vd=/^(c[xy]|r[xy]?)$/,yd=(e,t)=>ec(e.latestValues[t],rc[t]||(vd.test(t)?q:void 0)),bd={},xd=(e,t,n)=>{let r=_d(t,`transform`,()=>{let n=[],r=e=>t.values?.get(e)?.isAnimating(),i=t.scheduleRender?void 0:n,{style:a}=e,o=e.ownerSVGElement!==void 0&&e.tagName!==`svg`,s=()=>{ei.get(e)?.check();let{latestValues:c}=t;if(c.transform)return;let{transformTemplate:l}=t.getProps(),u=cc(c,l?{}:bd,l,i),d=u===`none`&&a.transform&&a.transform!==`none`&&n.some(r);a.transform=d?`translateX(0px)`:u,d&&t.schedule?.(s),o&&(a.transformOrigin||=`50% 50%`,a.transformBox||=c.transformBox||t.getProps().style?.transformBox||`fill-box`)};return Object.assign(s,{keys:n})}),{keys:i}=r,a=n?us.indexOf(n):-1;if(a>=0&&!i.includes(n)){let e=i.length;for(;e&&us.indexOf(i[e-1])>a;)e--;i.splice(e,0,n)}return r},Sd=(e,t,n)=>ds.has(n)?xd(e,t,n):n.startsWith(`origin`)?_d(t,`origin`,()=>()=>{e.style.transformOrigin=`${yd(t,`originX`)??`50%`} ${yd(t,`originY`)??`50%`} ${yd(t,`originZ`)??0}`}):Cd(e,t,n),Cd=(e,t,n)=>{let r=dc.has(n);return()=>{if(!r){let r=t.values?.get(n);r?.isAnimating()&&ti.mark?.(e,r)}R(e,n,yd(t,n))}},wd=(e,t,n,r)=>t.set(n,r,Sd(e,t,n)),Td=(e,t)=>{if(ds.has(t))return Eo(e,t);let n=getComputedStyle(e),r=L(t)?n.getPropertyValue(t):n[t];return typeof r==`string`&&r.trim()||0};function Ed(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var ef=[`transform`,`opacity`,`clipPath`,`filter`,`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`],tf=(e,{latestValues:t},n,r=n)=>{let i=function(e,t){if(!(t in e))return!1;let n=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),t)||Object.getOwnPropertyDescriptor(e,t);return n&&typeof n.set==`function`}(e,r);!i&&(r.startsWith(`data`)||r.startsWith(`aria`))&&(r=Ed(r));let a=rc[n]||rc[r];return i?()=>{e[r]=ec(t[n],rc[n])}:()=>{let i=ec(t[n],a);i==null?e.removeAttribute(r):e.setAttribute(r,String(i))}},nf=e=>ds.has(e)||e.startsWith(`origin`)||L(e),rf=(e,t,n)=>{let{latestValues:r}=t;return n.startsWith(`path`)&&!ds.has(n)?n===`pathOffset`?()=>{e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dashoffset`,`${-r.pathOffset}`)}:_d(t,`dash`,()=>()=>{let{pathLength:t=1,pathSpacing:n}=r;e.setAttribute(`pathLength`,`1`),e.setAttribute(`stroke-dasharray`,`${t} ${n??1-Number(t)}`)}):n.startsWith(`attr`)?tf(e,t,n,sf(n)):n===`d`?()=>{let t=r.d?.replace(/path\(|["')]/g,``);t===void 0?e.removeAttribute(n):e.setAttribute(n,t)}:(nf(n)||n in e.style&&(n!==`offset`||e.tagName!==`stop`)?Sd:tf)(e,t,n)},af=(e,t,n,r)=>t.set(n,r,rf(e,t,n)),of=(e,t)=>ds.has(t)?rc[t]?.default||0:L(t)||ef.includes(t)?Td(e,t)||e.getAttribute(Ed(t))||0:(t=sf(t),e.getAttribute(Ed(t))??e.getAttribute(t)??void 0);function sf(e){return e.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function cf({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}var lf=it(queueMicrotask,!1).schedule,uf={};function df(e){return bu(e)?e.get():e}var ff=e=>typeof e==`number`?e:parseFloat(e);function pf(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var mf={current:void 0},hf={current:null},gf={current:!1},_f=typeof window<`u`,vf=new Set,yf=({timestamp:e})=>{vf.forEach(t=>t.tick(e))},bf=class extends Er{constructor(e){super(),this.state=`idle`,this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.factory=e.type,this.generator=this.factory(e);let{driver:t}=e;t&&(this.driver=t(e=>this.tick(e))),this.startTime=this.now(),this.state=`running`,this.driver?this.driver.start():(vf.size||ot.update(yf,!0),vf.add(this))}setTarget(e,t){this.nextTarget=e,this.nextVelocity=t,this.hasNextTarget=!0}retarget(e,t){let{options:n,generator:r}=this;n.keyframes=e,n.velocity=t,this.startTime=this.now(),this.currentTime=0,r.retarget?r.retarget(e,t):this.generator=this.factory(n)}tick(e){let{options:t,hasNextTarget:n}=this,{delay:r=0,onUpdate:i,onPlay:a}=t;this.started||(this.startTime=wr(this.startTime,e));let o=Math.round(e-this.startTime)-r,s=this.currentTime=Math.max(0,o),c=this.generator.next(s),l=o<0?t.keyframes[0]:c.value;if(n){this.hasNextTarget=!1;let{keyframes:e}=t;e[0]=l,e[1]=this.nextTarget,this.retarget(e,this.nextVelocity??this.getGeneratorVelocity())}(n||!this.started)&&(this.started=!0,a?.()),this.state===`running`&&(i?.(l),c.done&&o>=0&&!n&&!this.hasNextTarget&&this.state===`running`&&(this.notifyFinished(),this.teardown(),this.state=`finished`,t.onComplete?.()))}getGeneratorVelocity(){return I(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():re.now()}teardown(){this.state=`idle`,this.driver?this.driver.stop():(vf.delete(this),vf.size||st(yf))}},xf=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,Sf={x:!1,y:!1};function Cf(){return Sf.x||Sf.y}function wf(e,t){let n=function(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let t=(ud.current?.root||document).querySelectorAll(e);return t?Array.from(t):[]}return Array.from(e).filter(e=>e!=null)}(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},function(e){return ud.current?.add(e),e}(()=>r.abort())]}function Tf(e,t,n={}){t=dd(t);let[r,i,a]=wf(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{e.pointerType!==`touch`&&(n?r=!0:s(e))};e.addEventListener(`pointerenter`,n=>{if(n.pointerType===`touch`||Cf())return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}var Ef=(e,t)=>t?e===t||Ef(e,t.parentElement):!1,ep=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]),tp=new WeakSet;function np(e){return t=>{t.key===`Enter`&&e(t)}}function rp(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var ip=(e,t)=>{let n=!1,r=np(()=>{n||tp.has(e)||(n=!0,rp(e,`down`))}),i=np(()=>{n&&(n=!1,rp(e,`up`))});e.addEventListener(`keydown`,r,t),e.addEventListener(`keyup`,i,t),e.addEventListener(`blur`,()=>{e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),n&&rp(e,`cancel`)},{...t,once:!0})},ap=new WeakSet,op=100,sp=8,cp=(e,t,n)=>Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)>n,lp=e=>e.preventDefault();function up(e,t,n={}){t=dd(t);let[r,i,a]=wf(e,n),o=new WeakMap,s=e=>{let r=e.currentTarget;if(!function(e){return xf(e)&&!Cf()}(e)||ap.has(e))return;n.stopPropagation&&ap.add(e);let{count:a=1,countTimeout:s=.3,hold:c=0,repeat:l}=n,u=re.now(),d=m(c),f=m(s),p=o.get(r);p?.expire(cp(p.event,e,op))?p=void 0:p&&(st(p.expire),o.delete(r));let h=p?p.count+1:1,g=h>=a,_=g&&(c||l),v=!c,y=0,b;if(tp.add(r),p)b=p.handlers;else{let n=t(r,e);b=typeof n==`function`?{onComplete:n}:n||{}}g&&v&&b.onActive?.();let x=m(l),S=d||x,C=u+S,w=!0,T=()=>{if(i.signal.aborted)return st(T);let e=Math.min(1-(C-re.now())/S,1);w&&e<1&&(e=0),w=!1,b.onHold?.(e),e<1||(v?b.onRepeat?.(++y):(v=!0,b.onActive?.()),l?(w=!0,C+=S=x):st(T))},E={...i,capture:!0},D=(t,n)=>{if(xf(t)){if(window.removeEventListener(`pointerup`,O,E),window.removeEventListener(`pointercancel`,k,E),window.removeEventListener(`pointermove`,A,E),r.removeEventListener(`contextmenu`,lp),st(T),tp.delete(r),Cf()&&(n=!1),n&&!g){let n=re.now(),a=e=>{let s=i.signal.aborted;if(s||e===!0||re.now()-n>f)return st(a),o.delete(r),s||b.onComplete?.(t,{success:!1}),!0};o.set(r,{count:h,event:e,handlers:b,expire:a}),ot.update(a,!0)}else b.onComplete?.(t,{success:n&&v})}},O=e=>{D(e,r===window||r===document||n.useGlobalTarget||Ef(r,e.target))},k=e=>{D(e,!1)},A=t=>{xf(t)&&((l||!v)&&cp(e,t,sp)||a>1&&Cf())&&k(t)};window.addEventListener(`pointerup`,O,E),window.addEventListener(`pointercancel`,k,E),(_||a>1)&&window.addEventListener(`pointermove`,A,E),_&&(ot.update(T,!0),r.addEventListener(`contextmenu`,lp,{...i,passive:!1}))};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,s,i),function(e){return c(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}(e)&&(e.addEventListener(`focus`,()=>ip(e,i),i),!function(e){return ep.has(e.tagName)||e.isContentEditable===!0}(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}function dp(e,t){return t?e+t:e}function fp(e,t,n){return function(e,t,n){let r=e.get(),i=null,a,o=typeof r==`string`?r.replace(/[\d.-]+(?:e[-+]?\d+)?/gi,``):void 0,s=e=>a(o?e+o:e),c=()=>e.events?.animationStart?.notify(),l=()=>{i&&=(i.stop(),null),e.animation=void 0};if(e.attach((t,r)=>{a=r;let o=ff(t);if(i?.state===`running`){i.setTarget(o,n.velocity);return}let u=ff(e.get()),d=i?i.getGeneratorVelocity():e.getVelocity();if(l(),u===o)return;let f=i=new bf({keyframes:[u,o],velocity:d,restDelta:.001,restSpeed:.01,...n,onUpdate:s,onPlay:c});e.animation=f,f.then(()=>{i===f&&(i=null,e.animation=void 0,e.events?.animationComplete?.notify())})},l),bu(t)){let r=n.skipInitialAnimation===!0,i=t=>{r?(r=!1,e.jump(dp(t,o),!1)):e.set(dp(t,o))},a=t.on(`change`,i),s=t.get();ff(s)-ff(e.get())&&i(s);let c=e.on(`destroy`,a);return()=>{a(),c(),l()}}return l}(e,t,{...n,type:et})}var pp={};function mp(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function hp(e){return typeof e==`string`||Array.isArray(e)}var gp=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`whilePinch`,`exit`],_p=[`initial`].concat(gp);function vp(e){if(mp(e.animate))return!0;for(let t=0;t<_p.length;t++)if(hp(e[_p[t]]))return!0;return!1}function yp(e){return!!(vp(e)||e.variants)}var bp=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],xp=class extends gd{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){super(),this.children=new Set,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.features={},this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.scheduleRender=()=>{this.current&&(this.requestFlush(),this.isAllPending=!0)},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.renderNow=()=>this.render();let{latestValues:c,motionValues:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=vp(t),this.isVariantNode=yp(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let u=this.scrapeMotionValuesFromProps(t,{},this);for(let e in u){let t=u[e];e!==`willChange`&&c[e]!==void 0&&bu(t)&&(l&&t.get()!==l[e]?c[e]=t.get():t.set(c[e]))}}mount(e){let t=this.presenceContext;if(this.hasBeenMounted&&t?.isPresent!==!1&&!t?.keepValuesOnRemount)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];if(this.current=e,ld.set(e,this),this.projection?.instance||this.projection?.mount(e),this.isVariantNode&&!this.isControllingVariants){let e=this;do e=e.props.inherit!==!1&&e.parent;while(e&&!e.isVariantNode);if(e){let{variantChildren:t}=e;t.add(this),this.removeFromVariantTree=()=>t.delete(this)}}this.values.forEach((e,t)=>this.bindValue(t,e)),this.hasBeenMounted&&this.scheduleRender();let{reducedMotionConfig:n}=this;this.shouldReduceMotion=n!==`never`&&(n===`always`||(gf.current||function(){if(gf.current=!0,_f){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>hf.current=e.matches;e.addEventListener(`change`,t),t()}else hf.current=!1}}(),hf.current)),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection?.unmount(),st(this.notifyUpdate);for(let e in this.bindings){let t=this.bindings[e];t&&this.stop(t)}this.bindings={},this.shared=void 0,this.numPending=0,this.isAllPending=!1,this.removeFromVariantTree?.(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),(this.enteringChildren||=new Set).add(e)}removeChild(e){this.children.delete(e),this.enteringChildren?.delete(e)}bindValue(e,t){let n=t?.accelerate;if(n?.bind&&dc.has(e)&&this.current instanceof HTMLElement){this.unbind(e),this.values.set(e,t);let r=t.get();r!==void 0&&(this.latestValues[e]=r),this.bindings[e]={stop:n.bind(this.current,e,n)}}else if(this.isSilent=!0,super.bindValue(e,t),this.isSilent=!1,t&&typeof window<`u`&&window.MotionCheckAppearSync){let n=this.bindings[e];if(n){let{stop:r}=n,i=window.MotionCheckAppearSync(this,e,t);n.stop=()=>{r?.(),i?.()}}}}hasValue(e){return this.values.has(e)}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}queueAll(e){if(!e)for(let e in this.latestValues)this.bindings[e]||this.bindValue(e);super.queueAll(e)}onChange(e){this.props.onUpdate&&ot.preRender(this.notifyUpdate),this.projection&&ds.has(e)&&(this.projection.isTransformDirty=!0)}sortNodePosition(e){return!this.current||!e.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in pp){let t=pp[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):pd()}update(e,t){let{transformTemplate:n,onUpdate:r}=this.props;(e.transformTemplate||n)&&this.current&&(this.requestFlush(),this.queueAll()),(e.transformTemplate&&!n||e.onUpdate&&!r)&&ei.get(this.current)?.demote(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<bp.length;t++){let n=bp[t],r=e[`on`+n];this.propEventSubscriptions[n]?.(),this.propEventSubscriptions[n]=r?this.on(n,r):void 0}this.prevMotionValues=function(e,t,n){for(let r in t){let i=t[r],a=n[r];if(bu(i))e.addValue(r,i);else if(bu(a))e.addValue(r,Sl(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,Sl(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue?.()}getProps(){return this.props}getVariant(e){return this.props.variants?.[e]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getValue(e,t){return this.props.values?.[e]||super.getValue(e,t)}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(s(n)||l(n))?n=parseFloat(n):typeof n!=`number`&&!Cn.test(n)&&Cn.test(t)&&(n=cs(e,t)),this.setBaseTarget(e,bu(n)?n.get():n)),bu(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}on(e,t){return(this.events[e]||(this.events[e]=new p)).add(t)}notify(e,...t){this.events[e]?.notify(...t)}scheduleRenderMicrotask(){lf.render(this.renderNow)}},Sp=class extends xp{constructor(e,t){super(e,t),this.KeyframeResolver=cd}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}queueAll(e){super.queueAll(e),this.props.transformTemplate&&this.queue(xd(this.current,this))}flush(){this.projection?.prepareFlush(this),super.flush(),this.current&&this.projection?.applyProjectionStyles(this.current.style,this.props.style)}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;bu(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}},Cp=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function wp(e,{layout:t,layoutId:n}){return ds.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!uf[e]||e===`opacity`)}function Tp(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(bu(r[t])||i&&bu(i[t])||wp(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}var Ep=class extends Sp{constructor(e,t){super(e,t),this.type=`html`,this.bind=wd}mount(e){super.mount(e)}readValueFromInstance(e,t){if(ds.has(t))return this.projection?.isProjecting?xo(t):Eo(e,t);{let n=function(e){return window.getComputedStyle(e)}(e),r=(dt(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return function(e,t){return cf(function(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}(e.getBoundingClientRect(),t))}(e,t)}scrapeMotionValuesFromProps(e,t,n){return Tp(e,t,n)}};function em(e,t,n){let r=Tp(e,t,n);for(let n in e)if(n!==`children`&&(bu(e[n])||bu(t[n]))){let t=us.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var tm=class extends Sp{constructor(e,t){super(e,t),this.type=`svg`,this.measureInstanceViewportBox=pd,this.bind=af}getBaseTargetFromProps(e,t){return ds.has(t)?super.getBaseTargetFromProps(e,t)??xo(t):e[t]}getDefaultValue(e){return ds.has(e)?this.latestValues[e]??xo(e):void 0}readValueFromInstance(e,t){return of(e,t)}scrapeMotionValuesFromProps(e,t,n){return em(e,t,n)}};function nm(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var rm=[...gp].reverse(),im={},am=e=>e?.out===!0?e:e?.out;function om(){let e={};for(let t of gp)e[t]={isActive:t===`animate`,protectedKeys:im,needsAnimating:{},prevResolvedValues:im,out:{}};return e}var sm={setProperty(e,t){this[e]=t}};function cm(e,t,n,r){let i={},a={style:Object.create(sm),attrs:i,tagName:r,ownerSVGElement:r&&null,setAttribute:(e,t)=>i[e.replace(/^stroke-d/,`strokeD`)]=t,removeAttribute:e=>delete i[e]},o={latestValues:t,getProps:()=>n};for(let n in t){let t=e(a,o,n);t.shared||t()}n.transformTemplate&&xd(a,o);for(let e in o.shared)o.shared[e]();return a}var lm=(e,t,n)=>(e.tagName===`svg`?n!==`viewBox`:ef.includes(n))?Sd(e,t,n):rf(e,t,n),J=e(t(),1),um=J.createContext(null),dm=J.createContext({}),fm=J.createContext({});function pm(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function mm(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var hm={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},gm={duration:.5,overwrite:!1,delay:0},_m,vm,ym,bm=1e8,xm=1/bm,Sm=Math.PI*2,Cm=Sm/4,wm=0,Tm=Math.sqrt,Em=Math.cos,eh=Math.sin,th=function(e){return typeof e==`string`},nh=function(e){return typeof e==`function`},rh=function(e){return typeof e==`number`},ih=function(e){return e===void 0},ah=function(e){return typeof e==`object`},oh=function(e){return e!==!1},sh=function(){return typeof window<`u`},ch=function(e){return nh(e)||th(e)},lh=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},uh=Array.isArray,dh=/random\([^)]+\)/g,fh=/,\s*/g,ph=/(?:-?\.?\d|\.)+/gi,mh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,hh=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,gh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_h=/[+-]=-?[.\d]+/,vh=/[^,'"\[\]\s]+/gi,yh=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,bh,xh,Sh,Ch,wh={},Th={},Eh,eg=function(e){return(Th=a_(e,wh))&&wy},tg=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},ng=function(e,t){return!t&&console.warn(e)},rg=function(e,t){return e&&(wh[e]=t)&&Th&&(Th[e]=t)||wh},ig=function(){return 0},ag={suppressEvents:!0,isStart:!0,kill:!1},og={suppressEvents:!0,kill:!1},sg={suppressEvents:!0},cg={},lg=[],ug={},dg,fg={},pg={},mg=30,hg=[],gg=``,_g=function(e){var t=e[0],n,r;if(ah(t)||nh(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=hg.length;r--&&!hg[r].targetTest(t););n=hg[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new sv(e[r],n)))||e.splice(r,1);return e},vg=function(e){return e._gsap||_g(h1(e))[0]._gsap},yg=function(e,t,n){return(n=e[t])&&nh(n)?e[t]():ih(n)&&e.getAttribute&&e.getAttribute(t)||n},bg=function(e,t){return(e=e.split(`,`)).forEach(t)||e},xg=function(e){return Math.round(e*1e5)/1e5||0},Sg=function(e){return Math.round(e*1e7)/1e7||0},Cg=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},wg=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Tg=function(){var e=lg.length,t=lg.slice(0),n,r;for(ug={},lg.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Eg=function(e){return!!(e._initted||e._startAt||e.add)},e_=function(e,t,n,r){lg.length&&!vm&&Tg(),e.render(t,n,r||!!(vm&&t<0&&Eg(e))),lg.length&&!vm&&Tg()},t_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(vh).length<2?t:th(e)?e.trim():e},n_=function(e){return e},r_=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},i_=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},a_=function(e,t){for(var n in t)e[n]=t[n];return e},o_=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=ah(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},s_=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},c_=function(e){var t=e.parent||bh,n=e.keyframes?i_(uh(e.keyframes)):r_;if(oh(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},l_=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},u_=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},d_=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},f_=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},p_=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},m_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},h_=function(e,t,n,r){return e._startAt&&(vm?e._startAt.revert(og):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},g_=function e(t){return!t||t._ts&&e(t.parent)},__=function(e){return e._repeat?v_(e._tTime,e=e.duration()+e._rDelay)*e:0},v_=function(e,t){var n=Math.floor(e=Sg(e/t));return e&&n===e?n-1:n},y_=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},b_=function(e){return e._end=Sg(e._start+(e._tDur/Math.abs(e._ts||e._rts||xm)||0))},x_=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Sg(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),b_(e),n._dirty||p_(n,e)),e},S_=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=y_(e.rawTime(),t),!t._dur||l1(0,t.totalDuration(),n)-t._tTime>xm)&&t.render(n,!0),p_(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-xm}},C_=function(e,t,n,r){return t.parent&&f_(t),t._start=Sg((rh(n)?n:!n&&e1(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==bh?o1(e,n,t):e._time)+t._delay),t._end=Sg(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),u_(e,t,`_first`,`_last`,e._sort?`_start`:0),e1(t)||(e._recent=t),r||S_(e,t),e._ts<0&&x_(e,e._tTime),e},w_=function(e,t){return(wh.ScrollTrigger||tg(`scrollTrigger`,t))&&wh.ScrollTrigger.create(t,e)},T_=function(e,t,n,r,i){if(gv(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!vm&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&dg!==b0.frame)return lg.push(e),e._lazy=[i,r],1},E_=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},e1=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},t1=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&E_(e)&&(e._initted||!e1(e))||(e._ts<0||e._dp._ts<0)&&!e1(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=l1(0,e._tDur,t),l=v_(s,o),e._yoyo&&l&1&&(a=1-a),l!==v_(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||vm||r||e._zTime===xm||!t&&e._zTime){if(!e._initted&&T_(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?xm:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&h_(e,t,n,!0),e._onUpdate&&!n&&a0(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&a0(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&f_(e,1),!n&&!vm&&(a0(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},n1=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},r1=function(e,t,n,r){var i=e._repeat,a=Sg(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Sg(a*(i+1)+e._rDelay*i):a,o>0&&!r&&x_(e,e._tTime=e._tDur*o),e.parent&&b_(e),n||p_(e.parent,e),e},i1=function(e){return e instanceof lv?p_(e):r1(e,e._dur)},a1={_start:0,endTime:ig,totalDuration:ig},o1=function e(t,n,r){var i=t.labels,a=t._recent||a1,o=t.duration()>=bm?a.endTime(!1):t._dur,s,c,l;return th(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(uh(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},s1=function(e,t,n){var r=rh(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=oh(s.vars.inherit)&&s.parent;a.immediateRender=oh(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Cv(t[0],a,t[i+1])},c1=function(e,t){return e||e===0?t(e):t},l1=function(e,t,n){return n<e?e:n>t?t:n},u1=function(e,t){return!th(e)||!(t=yh.exec(e))?``:t[1]},d1=function(e,t,n){return c1(n,function(n){return l1(e,t,n)})},f1=[].slice,p1=function(e,t){return e&&ah(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&ah(e[0]))&&!e.nodeType&&e!==xh},m1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return th(e)&&!t||p1(e,1)?(r=n).push.apply(r,h1(e)):n.push(e)})||n},h1=function(e,t,n){return ym&&!t&&ym.selector?ym.selector(e):th(e)&&!n&&(Sh||!x0())?f1.call((t||Ch).querySelectorAll(e),0):uh(e)?m1(e,n):p1(e)?f1.call(e,0):e?[e]:[]},g1=function(e){return e=h1(e)[0]||ng(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return h1(t,n.querySelectorAll?n:n===e?ng(`Invalid scope`)||Ch.createElement(`div`):e)}},_1=function(e){return e.sort(function(){return .5-Math.random()})},v1=function(e){if(nh(e))return e;var t=ah(e)?e:{each:e},n=nv(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return th(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(!(S=t.grid===`auto`?0:(t.grid||[1,bm])[1])){for(b=-1e8;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===bm?0:s?f*u/S-.5:r/S|0,b=0,x=bm,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Tm(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&_1(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=u1(t.amount||t.each)||0,n=n&&f<0?tv(n):n}return f=(p[e]-p.min)/p.max||0,Sg(p.b+(n?n(f):f)*p.v)+p.u}},y1=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Sg(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(rh(n)?0:u1(n))}},b1=function(e,t){var n=uh(e),r,i;return!n&&ah(e)&&(r=n=e.radius||bm,e.values?(e=h1(e.values),(i=!rh(e[0]))&&(r*=r)):e=y1(e.increment)),c1(t,n?nh(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=bm,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||rh(t)?s:s+u1(t)}:y1(e))},x1=function(e,t,n,r){return c1(uh(e)?!t:n===!0?!!(n=0):!r,function(){return uh(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},S1=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},C1=function(e,t){return function(n){return e(parseFloat(n))+(t||u1(n))}},w1=function(e,t,n){return n0(e,t,0,1,n)},T1=function(e,t,n){return c1(n,function(n){return e[~~t(n)]})},E1=function e(t,n,r){var i=n-t;return uh(t)?T1(t,e(0,t.length),n):c1(r,function(e){return(i+(e-t)%i)%i+t})},e0=function e(t,n,r){var i=n-t,a=i*2;return uh(t)?T1(t,e(0,t.length-1),n):c1(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},t0=function(e){return e.replace(dh,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(fh);return x1(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},n0=function(e,t,n,r,i){var a=t-e,o=r-n;return c1(i,function(t){return n+((t-e)/a*o||0)})},r0=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=th(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(uh(t)&&!uh(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=a_(uh(t)?[]:{},t));if(!u){for(c in n)dv.call(s,t,c,`get`,n[c]);a=function(e){return ay(e,s)||(o?t.p:t)}}}return c1(r,a)},i0=function(e,t,n){var r=e.labels,i=bm,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},a0=function(e,t,n){var r=e.vars,i=r[t],a=ym,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&lg.length&&Tg(),o&&(ym=o),l=s?i.apply(c,s):i.call(c),ym=a,l},o0=function(e){return f_(e),e.scrollTrigger&&e.scrollTrigger.kill(!!vm),e.progress()<1&&a0(e,`onInterrupt`),e},s0,c0=[],l0=function(e){if(e){if(e=!e.name&&e.default||e,sh()||e.headless){var t=e.name,n=nh(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ig,render:ay,add:dv,kill:sy,modifier:oy,rawVars:0},a={targetTest:0,get:0,getSetter:ty,aliases:{},register:0};if(x0(),e!==r){if(fg[t])return;r_(r,r_(s_(e,i),a)),a_(r.prototype,a_(i,s_(e,a))),fg[r.prop=t]=r,e.targetTest&&(hg.push(r),cg[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}rg(t,r),e.register&&e.register(wy,r,uy)}else c0.push(e)}},u0=255,d0={aqua:[0,u0,u0],lime:[0,u0,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,u0],navy:[0,0,128],white:[u0,u0,u0],olive:[128,128,0],yellow:[u0,u0,0],orange:[u0,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[u0,0,0],pink:[u0,192,203],cyan:[0,u0,u0],transparent:[u0,u0,u0,0]},f0=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*u0+.5|0},p0=function(e,t,n){var r=e?rh(e)?[e>>16,e>>8&u0,e&u0]:0:d0.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),d0[e])r=d0[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&u0,r&u0,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&u0,e&u0]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(ph),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=f0(s+1/3,i,a),r[1]=f0(s,i,a),r[2]=f0(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(mh),n&&r.length<4&&(r[3]=1),r}else r=e.match(ph)||d0.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/u0,a=r[1]/u0,o=r[2]/u0,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},m0=function(e){var t=[],n=[],r=-1;return e.split(g0).forEach(function(e){var i=e.match(hh)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},h0=function(e,t,n){var r=``,i=(e+r).match(g0),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=p0(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=m0(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(g0,`1`).split(hh),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(g0),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},g0=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in d0)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),_0=/hsl[a]?\(/,v0=function(e){var t=e.join(` `),n;if(g0.lastIndex=0,g0.test(t))return n=_0.test(t),e[1]=h0(e[1],n),e[0]=h0(e[0],n,m0(e[1])),!0},y0,b0=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Eh&&(!Sh&&sh()&&(xh=Sh=window,Ch=xh.document||{},wh.gsap=wy,(xh.gsapVersions||(xh.gsapVersions=[])).push(wy.version),eg(Th||xh.GreenSockGlobals||!xh.gsap&&xh||{}),c0.forEach(l0)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},y0=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),y0=0,l=ig},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),x0(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),x0=function(){return!y0&&b0.wake()},S0={},C0=/^[\d.\-M][\d.\-,\s]/,w0=/["']/g,T0=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(w0,``).trim():+c,r=s.substr(o+1).trim();return t},E0=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},ev=function(e){var t=(e+``).split(`(`),n=S0[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[T0(t[1])]:E0(e).split(`,`).map(t_)):S0._CE&&C0.test(e)?S0._CE(``,e):n},tv=function(e){return function(t){return 1-e(1-t)}},nv=function(e,t){return e&&(nh(e)?e:S0[e]||ev(e))||t},rv=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return bg(e,function(e){for(var t in S0[e]=wh[e]=i,S0[a=e.toLowerCase()]=n,i)S0[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=S0[e+`.`+t]=i[t]}),i},iv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},av=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Sm*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*eh((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:iv(s);return a=Sm/a,c.config=function(n,r){return e(t,n,r)},c},ov=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:iv(r);return i.config=function(n){return e(t,n)},i};bg(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;rv(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),S0.Linear.easeNone=S0.none=S0.Linear.easeIn,rv(`Elastic`,av(`in`),av(`out`),av()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};rv(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),rv(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),rv(`Circ`,function(e){return-(Tm(1-e*e)-1)}),rv(`Sine`,function(e){return e===1?1:-Em(e*Cm)+1}),rv(`Back`,ov(`in`),ov(`out`),ov()),S0.SteppedEase=S0.steps=wh.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-xm;return function(e){return((r*l1(0,a,e)|0)+i)*n}}},gm.ease=S0[`quad.out`],bg(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return gg+=e+`,`+e+`Params,`});var sv=function(e,t){this.id=wm++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:yg,this.set=t?t.getSetter:ty},cv=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,r1(this,+e.duration,1,1),this.data=e.data,ym&&(this._ctx=ym,ym.data.push(this)),y0||b0.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,r1(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(x0(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(x_(this,e),!n._dp||n.parent||S_(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&C_(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===xm||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),e_(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+__(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+__(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?v_(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-xm?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?y_(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-xm?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(l1(-Math.abs(this._delay),i,n),t!==!1),b_(this),m_(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{x0(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==xm,r;if(n)for(this._tTime-=xm,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+xm){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Sg(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&C_(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(oh(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?y_(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=sg);var t=vm;return vm=e,Eg(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),vm=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,i1(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,i1(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(o1(this,e),oh(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,oh(t)),this._dur||(this._zTime=-xm),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-xm:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-xm,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-xm)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=nh(e)?e:n_,a=function(){var e=t.then;t.then=null,n&&n(),nh(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){o0(this)},e}();r_(cv.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-xm,_prom:0,_ps:!1,_rts:1});var lv=function(e){mm(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=oh(t.sortChildren),bh&&C_(t.parent||bh,pm(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&w_(pm(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return s1(0,arguments,this),this},n.from=function(e,t,n){return s1(1,arguments,this),this},n.fromTo=function(e,t,n,r){return s1(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,c_(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Cv(e,t,o1(this,n),1),this},n.call=function(e,t,n){return C_(this,Cv.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Cv(e,n,o1(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,c_(n).immediateRender=oh(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,c_(r).immediateRender=oh(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Sg(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==bh&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Sg(o%f),o===i?(d=this._repeat,c=a):(_=Sg(o/f),(d=~~_)&&d===_&&(c=a,d--),c>a&&(c=a)),_=v_(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Sg(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&a0(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=n1(this,Sg(r),Sg(c)))&&(o-=c-(c=m._start)),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(a0(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-xm);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||vm&&Eg(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-xm:xm);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-xm)._zTime=c>=r?1:-1,this._ts))return this._start=g,b_(this),this.render(e,t,n);this._onUpdate&&!t&&a0(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&f_(this,1),t||e<0&&!r||!o&&!r&&i||(a0(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(rh(t)||(t=o1(this,t,e)),!(e instanceof cv)){if(uh(e))return e.forEach(function(e){return n.add(e,t)}),this;if(th(e))return this.addLabel(e,t);if(nh(e))e=Cv.delayedCall(0,e);else return this}return this===e?this:C_(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Cv?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return th(e)?this.removeLabel(e):nh(e)?this.killTweensOf(e):(e.parent===this&&d_(this,e),e===this._recent&&(this._recent=this._last),p_(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Sg(b0.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=o1(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Cv.delayedCall(0,t||ig,n);return r.data=`isPause`,this._hasPause=1,C_(this,r,o1(this,e))},n.removePause=function(e){var t=this._first;for(e=o1(this,e);t;)t._start===e&&t.data===`isPause`&&f_(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)mv!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=h1(e),i=this._first,a=rh(t),o;i;)i instanceof Cv?wg(i._targets,r)&&(a?(!mv||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=o1(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Cv.to(n,r_({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||xm,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&r1(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,r_({startAt:{time:o1(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),i0(this,o1(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),i0(this,o1(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+xm)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Sg(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return p_(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),p_(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=bm,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,C_(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Sg(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;r1(n,n===bh&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(bh._ts&&(e_(bh,y_(e,bh)),dg=b0.frame),b0.frame>=mg){mg+=hm.autoSleep||120;var t=bh._first;if((!t||!t._ts)&&hm.autoSleep&&b0._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||b0.sleep()}}},t}(cv);r_(lv.prototype,{_lock:0,_hasPause:0,_forcing:0});var uv=function(e,t,n,r,i,a,o){var s=new uy(this._pt,e,t,0,1,iy,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=t0(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(gh)||[];u=gh.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Cg(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=gh.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(_h.test(r)||g)&&(s.e=0),this._pt=s,s},dv=function(e,t,n,r,i,a,o,s,c,l){nh(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?nh(u)?c?e[t.indexOf(`set`)||!nh(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=nh(u)?c?Ev:Tv:wv,p;if(th(r)&&(~r.indexOf(`random(`)&&(r=t0(r)),r.charAt(1)===`=`&&((p=Cg(d,r)+(u1(d)||0))||p===0)&&(r=p)),!l||d!==r||hv)return!isNaN(d*r)&&r!==``?(p=new uy(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?ry:ny,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&tg(t,r),uv.call(this,e,t,d,r,f,s||hm.stringFilter,c))},fv=function(e,t,n,r,i){if(nh(e)&&(e=bv(e,i,t,n,r)),!ah(e)||e.style&&e.nodeType||uh(e)||lh(e))return th(e)?bv(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=bv(e[o],i,t,n,r);return a},pv=function(e,t,n,r,i,a){var o,s,c,l;if(fg[e]&&(o=new fg[e]).init(i,o.rawVars?t[e]:fv(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new uy(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==s0))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},mv,hv,gv=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!_m,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=nv(a,gm.ease),t._rEase=x&&(nv(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?vg(g[0]).harness:0,N=k&&i[k.prop],S=s_(i,cg),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?og:ag),h._lazy=0),o){if(f_(t._startAt=Cv.set(g,r_({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&oh(c),startAt:null,delay:0,onUpdate:l&&function(){return a0(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(vm||!s&&!p)&&t._startAt.revert(og),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=r_({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&oh(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),f_(t._startAt=Cv.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(vm?t._startAt.revert(og):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,xm,xm);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&oh(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||_g(g)[C]._gsap,t._ptLookup[C]=j={},ug[O.id]&&lg.length&&Tg(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new uy(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)fg[w]&&(A=pv(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=dv.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(mv=t,bh.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,mv=0),t._pt&&c&&(ug[O.id]=1)}D&&ly(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(bm,!0,!0)},_v=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return hv=1,e.vars[t]=`+=0`,gv(e,o),hv=0,s?ng(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=xg(n)+u1(u.e)),u.b&&(u.b=l.s+u1(u.b))},vv=function(e,t){var n=e[0]?vg(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=a_({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},yv=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(uh(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},bv=function(e,t,n,r,i){return nh(e)?e.call(t,n,r,i):th(e)&&~e.indexOf(`random(`)?t0(e):e},xv=gg+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Sv={};bg(xv+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Sv[e]=1}),xv=xv.split(`,`);var Cv=function(e){mm(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:c_(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||bh,g=(uh(t)||lh(t)?rh(t[0]):`length`in n)?[t]:h1(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?_g(g):ng(`GSAP target `+t+` not found. https://gsap.com`,!hm.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||ch(s)||ch(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if((_=a.timeline=new lv({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g})).kill(),_.parent=_._dp=pm(a),_._start=0,u||ch(s)||ch(c)){if(b=g.length,C=u&&v1(u),ah(u))for(x in u)~xv.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=s_(n,Sv),y.stagger=0,T&&(y.easeReverse=T),w&&a_(y,w),S=g[v],y.duration=+bv(s,pm(a),v,S,g),y.delay=(+bv(c,pm(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=S0.none;_.duration()?s=c=0:a.timeline=0}else if(f){c_(r_(_.vars.defaults,{ease:`none`})),_._ease=nv(f.ease||n.ease||`none`);var E=0,D,O,k;if(uh(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||yv(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),v=E=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!_m&&(mv=pm(a),bh.killTweensOf(g),mv=0),C_(h,pm(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Sg(h._time)&&oh(l)&&g_(pm(a))&&h.data!==`nested`)&&(a._tTime=-xm,a.render(Math.max(0,-c)||0)),m&&w_(pm(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-xm&&!o?i:e<xm?0:e,c,l,u,d,f,p,m,h;if(!a)t1(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Sg(s%d),s===i?(u=this._repeat,c=a):(f=Sg(s/d),(u=~~f)&&u===f?(c=a,u--):c>a&&(c=a)),(p=this._yoyo&&u&1)&&(c=a-c),f=v_(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Sg(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(T_(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(a0(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&h_(this,e,t,n),a0(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&a0(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&h_(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&f_(this,1),!t&&(!o||r)&&(s||r||p)&&(a0(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){y0||b0.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||gv(this,a),o=this._ease(a/this._dur),_v(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(x_(this,0),this.parent||u_(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?o0(this):this.scrollTrigger&&this.scrollTrigger.kill(!!vm),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,mv&&mv.vars.overwrite!==!0)._first||o0(this),this.parent&&n!==this.timeline.totalDuration()&&r1(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?h1(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&l_(r,i))return t===`all`&&(this._pt=0),o0(this);for(s=this._op=this._op||[],t!==`all`&&(th(t)&&(d={},bg(t,function(e){return d[e]=1}),t=d),t=vv(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)(f=c&&c[d])&&(`kill`in f.d&&f.d.kill(d)!==!0||d_(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&o0(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return s1(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return s1(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return bh.killTweensOf(e,t,n)},t}(cv);r_(Cv.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),bg(`staggerTo,staggerFrom,staggerFromTo`,function(e){Cv[e]=function(){var t=new lv,n=f1.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var wv=function(e,t,n){return e[t]=n},Tv=function(e,t,n){return e[t](n)},Ev=function(e,t,n,r){return e[t](r.fp,n)},ey=function(e,t,n){return e.setAttribute(t,n)},ty=function(e,t){return nh(e[t])?Tv:ih(e[t])&&e.setAttribute?ey:wv},ny=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ry=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},iy=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ay=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},oy=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},sy=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?d_(this,t,`_pt`):t.dep||(n=1),t=r;return!n},cy=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ly=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},uy=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||ny,this.d=o||this,this.set=s||wv,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=cy,this.m=e,this.mt=n,this.tween=t},e}();bg(gg+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return cg[e]=1}),wh.TweenMax=wh.TweenLite=Cv,wh.TimelineLite=wh.TimelineMax=lv,bh=new lv({sortChildren:!1,defaults:gm,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),hm.stringFilter=v0;var dy=[],fy={},py=[],my=0,hy=0,gy=function(e){return(fy[e]||py).map(function(e){return e()})},_y=function(){var e=Date.now(),t=[];e-my>2&&(gy(`matchMediaInit`),dy.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=xh.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),gy(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),my=e,gy(`matchMedia`))},vy=function(){function e(e,t){this.selector=t&&g1(t),this.data=[],this._r=[],this.isReverted=!1,this.id=hy++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){nh(e)&&(n=t,t=e,e=nh);var r=this,i=function(){var e=ym,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=g1(n)),ym=r,a=t.apply(r,arguments),nh(a)&&r._r.push(a),ym=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===nh?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=ym;ym=null,e(this),ym=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Cv&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof lv?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Cv)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=dy.length;r--;)dy[r].id===this.id&&dy.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(_y):e.removeEventListener(`change`,_y)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),yy=function(){function e(e){this.contexts=[],this.scope=e,ym&&ym.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){ah(e)||(e={matches:e});var r=new vy(0,n||this.scope),i=r.conditions={},a,o,s;for(o in ym&&!r.selector&&(r.selector=ym.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=xh.matchMedia(e[o]))&&(dy.indexOf(r)<0&&dy.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(_y):a.addEventListener(`change`,_y),(r._mqs||=[]).push(a));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),by={registerPlugin:function(){[...arguments].forEach(function(e){return l0(e)})},timeline:function(e){return new lv(e)},getTweensOf:function(e,t){return bh.getTweensOf(e,t)},getProperty:function(e,t,n,r){th(e)&&(e=h1(e)[0]);var i=vg(e||{}).get,a=n?n_:t_;return n===`native`&&(n=``),e&&(t?a((fg[t]&&fg[t].get||i)(e,t,n,r)):function(t,n,r){return a((fg[t]&&fg[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=h1(e)).length>1){var r=e.map(function(e){return wy.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=fg[t],o=vg(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;s0._pt=0,r.init(e,n?t+n:t,s0,0,[e]),r.render(1,r),s0._pt&&ay(1,s0)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=wy.to(e,r_((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return bh.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=nv(e.ease,gm.ease)),o_(gm,e||{})},config:function(e){return o_(hm,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!fg[e]&&!wh[e]&&ng(t+` effect requires `+e+` plugin.`)}),pg[t]=function(e,t,r){return n(h1(e),r_(t||{},i),r)},a&&(lv.prototype[t]=function(e,n,r){return this.add(pg[t](e,ah(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){S0[e]=nv(t)},parseEase:function(e,t){return arguments.length?nv(e,t):S0},getById:function(e){return bh.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new lv(e),r,i;for(n.smoothChildTiming=oh(e.smoothChildTiming),bh.remove(n),n._dp=0,n._time=n._tTime=bh._time,r=bh._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Cv&&r.vars.onComplete===r._targets[0]))&&C_(n,r,r._start-r._delay),r=i;return C_(bh,n,0),n},context:function(e,t){return e?new vy(e,t):ym},matchMedia:function(e){return new yy(e)},matchMediaRefresh:function(){return dy.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||_y()},addEventListener:function(e,t){var n=fy[e]||(fy[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=fy[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:E1,wrapYoyo:e0,distribute:v1,random:x1,snap:b1,normalize:w1,getUnit:u1,clamp:d1,splitColor:p0,toArray:h1,selector:g1,mapRange:n0,pipe:S1,unitize:C1,interpolate:r0,shuffle:_1},install:eg,effects:pg,ticker:b0,updateRoot:lv.updateRoot,plugins:fg,globalTimeline:bh,core:{PropTween:uy,globals:rg,Tween:Cv,Timeline:lv,Animation:cv,getCache:vg,_removeLinkedListItem:d_,reverting:function(){return vm},context:function(e){return e&&ym&&(ym.data.push(e),e._ctx=ym),ym},suppressOverwrites:function(e){return _m=e}}};bg(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return by[e]=Cv[e]}),b0.add(lv.updateRoot),s0=by.to({},{duration:0});var xy=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Sy=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=xy(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Cy=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(th(n)&&(r={},bg(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Sy(e,n)}}}},wy=by.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)vm?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Cy(`roundProps`,y1),Cy(`modifiers`),Cy(`snap`,b1))||by;Cv.version=lv.version=wy.version=`3.15.1`,Eh=1,sh()&&x0(),S0.Power0,S0.Power1,S0.Power2,S0.Power3,S0.Power4,S0.Linear,S0.Quad,S0.Cubic,S0.Quart,S0.Quint,S0.Strong,S0.Elastic,S0.Back,S0.SteppedEase,S0.Bounce,S0.Sine,S0.Expo,S0.Circ;var Ty,Ey,e2,t2,n2,r2,i2,a2=function(){return typeof window<`u`},o2={},s2=180/Math.PI,c2=Math.PI/180,l2=Math.atan2,u2=1e8,d2=/([A-Z])/g,f2=/(left|right|width|margin|padding|x)/i,p2=/[\s,\(]\S/,m2={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},h2=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},g2=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_2=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},v2=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},y2=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},b2=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},x2=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},S2=function(e,t,n){return e.style[t]=n},C2=function(e,t,n){return e.style.setProperty(t,n)},w2=function(e,t,n){return e._gsap[t]=n},T2=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},E2=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},e4=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},t4=`transform`,n4=t4+`Origin`,r4=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in o2&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=m2[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=S4(i,e)}):this.tfm[t]=o.x?o[t]:S4(i,t),t===n4&&(this.tfm.zOrigin=o.zOrigin);else return m2.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(t4)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(n4,n,``)),t=t4}(a||n)&&this.props.push(t,n,a[t])},i4=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},a4=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(d2,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=i2())&&i.isStart||n[t4]||(i4(n),r.zOrigin&&n[n4]&&(n[n4]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},o4=function(e,t){var n={target:e,props:[],revert:a4,save:r4};return e._gsap||wy.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},s4,c4=function(e,t){var n=Ey.createElementNS?Ey.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Ey.createElement(e);return n&&n.style?n:Ey.createElement(e)},l4=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(d2,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,d4(n)||n,1)||``},u4=`O,Moz,ms,Ms,Webkit`.split(`,`),d4=function(e,t,n){var r=(t||n2).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(u4[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?u4[i]:``)+e},f4=function(){a2()&&window.document&&(Ty=window,Ey=Ty.document,e2=Ey.documentElement,n2=c4(`div`)||{style:{}},c4(`div`),t4=d4(t4),n4=t4+`Origin`,n2.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,s4=!!d4(`perspective`),i2=wy.core.reverting,t2=1)},p4=function(e){var t=e.ownerSVGElement,n=c4(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),e2.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),e2.removeChild(n),i},m4=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},h4=function(e){var t,n;try{t=e.getBBox()}catch{t=p4(e),n=1}return t&&(t.width||t.height)||n||(t=p4(e)),t&&!t.width&&!t.x&&!t.y?{x:+m4(e,[`x`,`cx`,`x1`])||0,y:+m4(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},g4=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!h4(e))},_4=function(e,t){if(t){var n=e.style,r;t in o2&&t!==n4&&(t=t4),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(d2,`-$1`).toLowerCase())):n.removeAttribute(t)}},v4=function(e,t,n,r,i,a){var o=new uy(e._pt,t,n,0,1,a?x2:b2);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},y4={deg:1,rad:1,turn:1},b4={grid:1,flex:1},x4=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=n2.style,c=f2.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||y4[i]||y4[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&g4(t),(f||o===`%`)&&(o2[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],xg(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==Ey&&m.appendChild||(m=Ey.body),(h=m._gsap)&&f&&h.width&&c&&h.time===b0.time&&!h.uncache)return xg(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:_4(t,n)}else(f||o===`%`)&&!b4[l4(m,`display`)]&&(s.position=l4(t,`position`)),m===t&&(s.position=`static`),m.appendChild(n2),p=n2[u],m.removeChild(n2),s.position=`absolute`;return c&&f&&(h=vg(m),h.time=b0.time,h.width=m[u]),xg(d?p*a/100:p&&a?100/p*a:0)},S4=function(e,t,n,r){var i;return t2||f4(),t in m2&&t!==`transform`&&~(t=m2[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),o2[t]&&t!==`transform`?(i=s3(e,r),i=t===`transformOrigin`?i.svg?i.origin:c3(l4(e,n4))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=e3[t]&&e3[t](e,t,n)||l4(e,t)||yg(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?x4(e,t,i,n)+n:i},C4=function(e,t,n,r){if(!n||n===`none`){var i=d4(t,e,1),a=i&&l4(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=l4(e,`borderTopColor`))}var o=new uy(this._pt,e.style,t,0,1,iy),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=l4(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=l4(e,t)||r,m?e.style[t]=m:_4(e,t)),l=[n,r],v0(l),n=l[0],r=l[1],d=n.match(hh)||[],(r.match(hh)||[]).length){for(;u=hh.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Cg(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=hh.lastIndex-v.length,v||(v=v||hm.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=x4(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?x2:b2;return _h.test(r)&&(o.e=0),this._pt=o,o},w4={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},T4=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=w4[n]||n,t[1]=w4[r]||r,t.join(` `)},E4=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],o2[o]&&(s=1,o=o===`transformOrigin`?n4:t4),_4(n,o);s&&(_4(n,t4),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,s3(n,1),a.uncache=1,i4(r)))}},e3={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new uy(e._pt,t,n,0,0,E4);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},t3=[1,0,0,1,0,0],n3={},r3=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},i3=function(e){var t=l4(e,t4);return r3(t)?t3:t.substr(7).match(mh).map(xg)},a3=function(e,t){var n=e._gsap||vg(e),r=e.style,i=i3(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?t3:i):(i===t3&&!e.offsetParent&&e!==e2&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,e2.appendChild(e)),i=i3(e),s?r.display=s:_4(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):e2.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},o3=function(e,t,n,r,i,a){var o=e._gsap,s=i||a3(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==t3&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=h4(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[n4]=`0px 0px`,a&&(v4(a,o,`xOrigin`,c,y),v4(a,o,`yOrigin`,l,b),v4(a,o,`xOffset`,u,o.xOffset),v4(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},s3=function(e,t){var n=e._gsap||new sv(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=l4(e,n4)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,ee,te,ne;return n.svg=!!(e.getCTM&&g4(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[t4]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[t4]===`none`?``:a[t4])),r.scale=r.rotate=r.translate=`none`),b=a3(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),o=n.xOrigin-j.x+`px `+(n.yOrigin-j.y)+`px`,A=``):A=!t&&e.getAttribute(`data-svg-origin`),o3(e,A||o,!!A||n.originIsAbsolute,n.smooth!==!1,b)),v=n.xOrigin||0,y=n.yOrigin||0,b!==t3&&(w=b[0],T=b[1],E=b[2],D=b[3],s=O=b[4],c=k=b[5],b.length===6?(u=Math.sqrt(w*w+T*T),d=Math.sqrt(D*D+E*E),f=w||T?l2(T,w)*s2:0,(h=E||D?l2(E,D)*s2+f:0)&&(d*=Math.abs(Math.cos(h*c2))),n.svg&&(s-=v-(v*w+y*E),c-=y-(v*T+y*D))):(ne=b[6],ee=b[7],N=b[8],P=b[9],F=b[10],te=b[11],s=b[12],c=b[13],l=b[14],x=l2(ne,F),p=x*s2,x&&(S=Math.cos(-x),C=Math.sin(-x),A=O*S+N*C,j=k*S+P*C,M=ne*S+F*C,N=O*-C+N*S,P=k*-C+P*S,F=ne*-C+F*S,te=ee*-C+te*S,O=A,k=j,ne=M),x=l2(-E,F),m=x*s2,x&&(S=Math.cos(-x),C=Math.sin(-x),A=w*S-N*C,j=T*S-P*C,M=E*S-F*C,te=D*C+te*S,w=A,T=j,E=M),x=l2(T,w),f=x*s2,x&&(S=Math.cos(x),C=Math.sin(x),A=w*S+T*C,j=O*S+k*C,T=T*S-w*C,k=k*S-O*C,w=A,O=j),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=xg(Math.sqrt(w*w+T*T+E*E)),d=xg(Math.sqrt(k*k+ne*ne)),x=l2(O,k),h=Math.abs(x)>2e-4?x*s2:0,_=te?1/(te<0?-te:te):0),n.svg&&(A=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!r3(l4(e,t4)),A&&e.setAttribute(`transform`,A))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=xg(u),n.scaleY=xg(d),n.rotation=xg(f)+`deg`,n.rotationX=xg(p)+`deg`,n.rotationY=xg(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[n4]=c3(o)),n.xOffset=n.yOffset=0,n.force3D=hm.force3D,n.renderTransform=n.svg?h3:s4?m3:u3,n.uncache=0,n},c3=function(e){return(e=e.split(` `))[0]+` `+e[1]},l3=function(e,t,n){var r=u1(t);return xg(parseFloat(t)+parseFloat(x4(e,`x`,n+`px`,r)))+r},u3=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,m3(e,t)},d3=`0deg`,f3=`0px`,p3=`) `,m3=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==d3||l!==d3)){var x=parseFloat(l)*c2,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*c2,w=Math.cos(x),a=l3(_,a,S*w*-v),o=l3(_,o,-Math.sin(x)*-v),s=l3(_,s,C*w*-v+v)}h!==f3&&(y+=`perspective(`+h+p3),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==f3||o!==f3||s!==f3)&&(y+=s!==f3||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+p3),c!==d3&&(y+=`rotate(`+c+p3),l!==d3&&(y+=`rotateY(`+l+p3),u!==d3&&(y+=`rotateX(`+u+p3),(d!==d3||f!==d3)&&(y+=`skew(`+d+`, `+f+p3),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+p3),_.style[t4]=y||`translate(0, 0)`},h3=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=c2,c*=c2,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=c2,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=xg(b),x=xg(x),S=xg(S),C=xg(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=x4(f,`x`,a,`px`),y=x4(f,`y`,o,`px`)),(p||m||h||g)&&(v=xg(v+p-(p*b+m*S)+h),y=xg(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=xg(v+r/100*w.width),y=xg(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[t4]=w)},g3=function(e,t,n,r,i){var a=th(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?s2:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*u2)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*u2)%360-~~(o/360)*360)),e._pt=l=new uy(e._pt,t,n,r,o,g2),l.e=s,l.u=`deg`,e._props.push(n),l},_3=function(e,t){for(var n in t)e[n]=t[n];return e},v3=function(e,t,n){var r=_3({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[t4]=t,a=s3(n,1),_4(n,t4),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[t4],i[t4]=t,a=s3(n,1),i[t4]=s),o2)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=u1(s),f=u1(c),l=d===f?parseFloat(s):x4(n,o,s,f),u=parseFloat(c),e._pt=new uy(e._pt,a,o,l,u-l,h2),e._pt.u=f||0,e._props.push(o));_3(a,r)};bg(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});e3[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return S4(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var y3={name:`css`,register:f4,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in t2||f4(),this.styles=this.styles||o4(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(fg[m]&&pv(m,t,n,r,e,i)))){if(f=typeof l,p=e3[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=t0(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,g0.lastIndex=0,g0.test(c)||(h=u1(c),(g=u1(l))?h!==g&&(c=x4(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],th(c)&&~c.indexOf(`random(`)&&(c=t0(c)),u1(c+``)||c===`auto`||(c+=hm.units[m]||u1(S4(e,m))||``),(c+``).charAt(1)===`=`&&(c=S4(e,m))):c=S4(e,m),d=parseFloat(c),(_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),m in m2&&(m===`autoAlpha`&&(d===1&&S4(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),v4(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&~(m=m2[m]).indexOf(`,`)&&(m=m.split(`,`)[0])),v=m in o2){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=l4(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=l4(e,`perspective`),T?e.style.perspective=T:_4(e,`perspective`)}u=parseFloat(l)}if(y||((b=e._gsap).renderTransform&&!t.parseTransform||s3(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new uy(this._pt,o,t4,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new uy(this._pt,b,`scaleY`,b.scaleY,(_?Cg(b.scaleY,_+u):u)-b.scaleY||0,h2),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(n4,0,o[n4]),l=T4(l),b.svg?o3(e,l,0,x,0,this):((g=parseFloat(l.split(` `)[2])||0)!==b.zOrigin&&v4(this,b,`zOrigin`,b.zOrigin,g),v4(this,o,m,c3(c),c3(l)));continue}else if(m===`svgOrigin`){o3(e,l,1,x,0,this);continue}else if(m in n3){g3(this,b,m,d,_?Cg(d,_+l):l);continue}else if(m===`smoothOrigin`){v4(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){v3(this,l,e);continue}}else m in o||(m=d4(m)||m);if(v||(u||u===0)&&(d||d===0)&&!p2.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=u1(l)||(m in hm.units?hm.units[m]:h),h!==g&&(d=x4(e,m,c,g)),this._pt=new uy(this._pt,v?b:o,m,d,(_?Cg(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?y2:h2),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=v2):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=_2);else if(m in o)C4.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){tg(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&ly(this)},render:function(e,t){if(t.tween._time||!i2())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:S4,aliases:m2,getSetter:function(e,t,n){var r=m2[t];return r&&r.indexOf(`,`)<0&&(t=r),t in o2&&t!==n4&&(e._gsap.x||S4(e,`x`))?n&&r2===n?t===`scale`?T2:w2:(r2=n||{})&&(t===`scale`?E2:e4):e.style&&!ih(e.style[t])?S2:~t.indexOf(`-`)?C2:ty(e,t)},core:{_removeProperty:_4,_getMatrix:a3}};wy.utils.checkPrefix=d4,wy.core.getStyleSaver=o4,(function(e,t,n,r){var i=bg(e+`,`+t+`,`+n,function(e){o2[e]=1});bg(t,function(e){hm.units[e]=`deg`,n3[e]=1}),m2[i[13]]=e+`,`+t,bg(r,function(e){var t=e.split(`:`);m2[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),bg(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){hm.units[e]=`px`}),wy.registerPlugin(y3);var b3=wy.registerPlugin(y3)||wy;b3.core.Tween;var x3,S3,C3,w3,T3,E3,e6,t6,n6,r6,i6,a6,o6,s6=function(){return x3||typeof window<`u`&&(x3=window.gsap)&&x3.registerPlugin&&x3},c6=1,l6=[],u6=[],d6=[],f6=Date.now,p6=function(e,t){return t},m6=function(){var e=n6.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,u6),r.push.apply(r,d6),u6=n,d6=r,p6=function(e,n){return t[e](n)}},h6=function(e,t){return~d6.indexOf(e)&&d6[d6.indexOf(e)+1][t]},g6=function(e){return!!~r6.indexOf(e)},_6=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},v6=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},y6=`scrollLeft`,b6=`scrollTop`,x6=function(){return i6&&i6.isPressed||u6.cache++},S6=function(e,t){var n=function n(r){if(r||r===0){c6&&C3.history.scrollRestoration!==`manual`&&(C3.history.scrollRestoration=`manual`);var i=i6&&i6.isPressed;r=n.v=Math.round(r)||(i6&&i6.iOS?1:0),e(r),n.cacheID=u6.cache,i&&p6(`ss`,r)}else(t||u6.cache!==n.cacheID||p6(`ref`))&&(n.cacheID=u6.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},C6={s:y6,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:S6(function(e){return arguments.length?C3.scrollTo(e,w6.sc()):C3.pageXOffset||w3[y6]||T3[y6]||E3[y6]||0})},w6={s:b6,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:C6,sc:S6(function(e){return arguments.length?C3.scrollTo(C6.sc(),e):C3.pageYOffset||w3[b6]||T3[b6]||E3[b6]||0})},T6=function(e,t){return(t&&t._ctx&&t._ctx.selector||x3.utils.toArray)(e)[0]||(typeof e==`string`&&x3.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},E6=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},eb=function(e,t){var n=t.s,r=t.sc;g6(e)&&(e=w3.scrollingElement||T3);var i=u6.indexOf(e),a=r===w6.sc?1:2;!~i&&(i=u6.push(e)-1),u6[i+a]||_6(e,`scroll`,x6);var o=u6[i+a],s=o||(u6[i+a]=S6(h6(e,n),!0)||(g6(e)?r:S6(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=x3.getProperty(e,`scrollBehavior`)===`smooth`),s},tb=function(e,t,n){var r=e,i=e,a=f6(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=f6();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=f6();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},nb=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},rb=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ib=function(){(n6=x3.core.globals().ScrollTrigger)&&n6.core&&m6()},ab=function(e){return x3=e||s6(),!S3&&x3&&typeof document<`u`&&document.body&&(C3=window,w3=document,T3=w3.documentElement,E3=w3.body,r6=[C3,w3,T3,E3],x3.utils.clamp,o6=x3.core.context||function(){},t6=`onpointerenter`in E3?`pointer`:`mouse`,e6=ob.isTouch=C3.matchMedia&&C3.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in C3||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,a6=ob.eventTypes=(`ontouchstart`in T3?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in T3?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return c6=0},500),S3=1),n6||ib(),S3};C6.op=w6,u6.cache=0;var ob=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){S3||ab(x3)||console.warn(`Please gsap.registerPlugin(Observer)`),n6||ib();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,ee=e.onDisable,te=e.onClick,ne=e.scrollSpeed,re=e.capture,ie=e.allowClicks,I=e.lockAxis,L=e.onLockAxis;this.target=i=T6(i)||T3,this.vars=e,u&&=x3.utils.toArray(u),t||=1e-9,n||=0,d||=1,ne||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(C3.getComputedStyle(E3).lineHeight)||22;var R,z,ae,oe,B,se,ce,V=this,le=0,ue=0,de=e.passive||!s&&e.passive!==!1,fe=eb(i,C6),pe=eb(i,w6),me=fe(),he=pe(),ge=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&a6[0]===`pointerdown`,H=g6(i),U=i.ownerDocument||w3,_e=[0,0,0],ve=[0,0,0],W=0,ye=function(){return W=f6()},G=function(e,t){return(V.event=e)&&u&&E6(e.target,u)||t&&ge&&e.pointerType!==`touch`||A&&A(e,t)},K=function(){V._vx.reset(),V._vy.reset(),z.pause(),c&&c(V)},be=function(){var e=V.deltaX=rb(_e),n=V.deltaY=rb(ve),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(V,e,n,_e,ve),r&&(v&&V.deltaX>0&&v(V),y&&V.deltaX<0&&y(V),S&&S(V),T&&V.deltaX<0!=le<0&&T(V),le=V.deltaX,_e[0]=_e[1]=_e[2]=0),i&&(x&&V.deltaY>0&&x(V),b&&V.deltaY<0&&b(V),C&&C(V),E&&V.deltaY<0!=ue<0&&E(V),ue=V.deltaY,ve[0]=ve[1]=ve[2]=0),(oe||ae)&&(k&&k(V),ae&&=(p&&ae===1&&p(V),h&&h(V),0),oe=!1),se&&!(se=!1)&&L&&L(V),B&&=(P(V),!1),R=0},xe=function(e,t,n){_e[n]+=e,ve[n]+=t,V._vx.update(e),V._vy.update(t),o?R||=requestAnimationFrame(be):be()},Se=function(e,t){I&&!ce&&(V.axis=ce=Math.abs(e)>Math.abs(t)?`x`:`y`,se=!0),ce!==`y`&&(_e[2]+=e,V._vx.update(e,!0)),ce!==`x`&&(ve[2]+=t,V._vy.update(t,!0)),o?R||=requestAnimationFrame(be):be()},Ce=function(e){if(!G(e,1)){e=nb(e,s);var t=e.clientX,r=e.clientY,i=t-V.x,a=r-V.y,o=V.isDragging;V.x=t,V.y=r,(o||(i||a)&&(Math.abs(V.startX-t)>=n||Math.abs(V.startY-r)>=n))&&(ae||=o?2:1,o||(V.isDragging=!0),Se(i,a))}},we=V.onPress=function(e){G(e,1)||e&&e.button||(V.axis=ce=null,z.pause(),V.isPressed=!0,e=nb(e),le=ue=0,V.startX=V.x=e.clientX,V.startY=V.y=e.clientY,V._vx.reset(),V._vy.reset(),_6(j?i:U,a6[1],Ce,de,!0),V.deltaX=V.deltaY=0,g&&g(V))},Te=V.onRelease=function(e){if(!G(e,1)){v6(j?i:U,a6[1],Ce,!0);var t=!isNaN(V.y-V.startY),n=V.isDragging,r=n&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),a=nb(e);!r&&t&&(V._vx.reset(),V._vy.reset(),s&&ie&&x3.delayedCall(.08,function(){if(f6()-W>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(U.createEvent){var t=U.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,C3,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,c&&n&&!j&&z.restart(!0),ae&&be(),m&&n&&m(V),_&&_(V,r)}},Ee=function(e){return e.touches&&e.touches.length>1&&(V.isGesturing=!0)&&M(e,V.isDragging)},et=function(){return(V.isGesturing=!1)||N(V)},tt=function(e){if(!G(e)){var t=fe(),n=pe();xe((t-me)*ne,(n-he)*ne,1),me=t,he=n,c&&z.restart(!0)}},nt=function(e){if(!G(e)){e=nb(e,s),P&&(B=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?C3.innerHeight:1)*d;xe(e.deltaX*t,e.deltaY*t,0),c&&!j&&z.restart(!0)}},rt=function(e){if(!G(e)){var t=e.clientX,n=e.clientY,r=t-V.x,i=n-V.y;V.x=t,V.y=n,oe=!0,c&&z.restart(!0),(r||i)&&Se(r,i)}},it=function(e){V.event=e,D(V)},at=function(e){V.event=e,O(V)},ot=function(e){return G(e)||nb(e,s)&&te(V)};z=V._dc=x3.delayedCall(l||.25,K).pause(),V.deltaX=V.deltaY=0,V._vx=tb(0,50,!0),V._vy=tb(0,50,!0),V.scrollX=fe,V.scrollY=pe,V.isDragging=V.isGesturing=V.isPressed=!1,o6(this),V.enable=function(e){return V.isEnabled||(_6(H?U:i,`scroll`,x6),r.indexOf(`scroll`)>=0&&_6(H?U:i,`scroll`,tt,de,re),r.indexOf(`wheel`)>=0&&_6(i,`wheel`,nt,de,re),(r.indexOf(`touch`)>=0&&e6||r.indexOf(`pointer`)>=0)&&(_6(i,a6[0],we,de,re),_6(U,a6[2],Te),_6(U,a6[3],Te),ie&&_6(i,`click`,ye,!0,!0),te&&_6(i,`click`,ot),M&&_6(U,`gesturestart`,Ee),N&&_6(U,`gestureend`,et),D&&_6(i,t6+`enter`,it),O&&_6(i,t6+`leave`,at),k&&_6(i,t6+`move`,rt)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=oe=ae=!1,V._vx.reset(),V._vy.reset(),me=fe(),he=pe(),e&&e.type&&we(e),F&&F(V)),V},V.disable=function(){V.isEnabled&&(l6.filter(function(e){return e!==V&&g6(e.target)}).length||v6(H?U:i,`scroll`,x6),V.isPressed&&(V._vx.reset(),V._vy.reset(),v6(j?i:U,a6[1],Ce,!0)),v6(H?U:i,`scroll`,tt,re),v6(i,`wheel`,nt,re),v6(i,a6[0],we,re),v6(U,a6[2],Te),v6(U,a6[3],Te),v6(i,`click`,ye,!0),v6(i,`click`,ot),v6(U,`gesturestart`,Ee),v6(U,`gestureend`,et),v6(i,t6+`enter`,it),v6(i,t6+`leave`,at),v6(i,t6+`move`,rt),V.isEnabled=V.isPressed=V.isDragging=!1,ee&&ee(V))},V.kill=V.revert=function(){V.disable();var e=l6.indexOf(V);e>=0&&l6.splice(e,1),i6===V&&(i6=0)},l6.push(V),j&&g6(i)&&(i6=V),V.enable(f)},function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();ob.version=`3.15.1`,ob.create=function(e){return new ob(e)},ob.register=ab,ob.getAll=function(){return l6.slice()},ob.getById=function(e){return l6.filter(function(t){return t.vars.id===e})[0]},s6()&&x3.registerPlugin(ob);var Y,sb,cb,lb,ub,db,fb,pb,mb,hb,gb,_b,vb,yb,bb,xb,Sb,Cb,wb,Tb,Eb,e8,t8,n8,r8,i8,a8,o8,s8,c8,l8,u8,d8,f8,p8=1,m8=Date.now,h8=m8(),g8=0,_8=0,v8=function(e,t,n){var r=sx(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},y8=function(e,t){return t&&(!sx(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},b8=function e(){return _8&&requestAnimationFrame(e)},x8=function(){return yb=1},S8=function(){return yb=0},C8=function(e){return e},w8=function(e){return Math.round(e*1e5)/1e5||0},T8=function(){return typeof window<`u`},E8=function(){return Y||T8()&&(Y=window.gsap)&&Y.registerPlugin&&Y},ex=function(e){return!!~fb.indexOf(e)},tx=function(e){return(e===`Height`?l8:cb[`inner`+e])||ub[`client`+e]||db[`client`+e]},nx=function(e){return h6(e,`getBoundingClientRect`)||(ex(e)?function(){return n9.width=cb.innerWidth,n9.height=l8,n9}:function(){return a5(e)})},rx=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=h6(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?tx(i):e[`client`+i])||0}},ix=function(e,t){return!t||~d6.indexOf(e)?nx(e):function(){return n9}},ax=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=h6(e,n))?a()-nx(e)()[i]:ex(e)?(ub[n]||db[n])-tx(r):e[n]-e[`offset`+r])},ox=function(e,t){for(var n=0;n<wb.length;n+=3)(!t||~t.indexOf(wb[n+1]))&&e(wb[n],wb[n+1],wb[n+2])},sx=function(e){return typeof e==`string`},cx=function(e){return typeof e==`function`},lx=function(e){return typeof e==`number`},ux=function(e){return typeof e==`object`},dx=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},fx=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},px=Math.abs,mx=`left`,hx=`top`,gx=`right`,_x=`bottom`,vx=`width`,yx=`height`,bx=`Right`,xx=`Left`,Sx=`Top`,Cx=`Bottom`,wx=`padding`,Tx=`margin`,Ex=`Width`,e5=`Height`,t5=`px`,n5=function(e){return cb.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},r5=function(e){var t=n5(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},i5=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},a5=function(e,t){var n=t&&n5(e)[bb]!==`matrix(1, 0, 0, 1, 0, 0)`&&Y.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},o5=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},s5=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},c5=function(e){return function(t){return Y.utils.snap(s5(e),t)}},l5=function(e){var t=Y.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},u5=function(e){return function(t,n){return l5(s5(e))(t,n.direction)}},d5=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},f5=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},p5=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},m5=function(e,t,n){(n&&=n.wheelHandler)&&(e(t,`wheel`,n),e(t,`touchmove`,n))},h5={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},g5={toggleActions:`play`,anticipatePin:0},_5={top:0,left:0,center:.5,bottom:1,right:1},v5=function(e,t){if(sx(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in _5?_5[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},y5=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=lb.createElement(`div`),m=ex(n)||h6(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?db:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===w6?gx:_x)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],b5(p,0,r,_),p},b5=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Ex]=1,i[`border`+o+Ex]=0,i[n.p]=t+`px`,Y.set(e,i)},x5=[],S5={},C5,w5=function(){return m8()-g8>34&&(C5||=requestAnimationFrame(b7))},T5=function(){(!t8||!t8.isPressed||t8.startX>db.clientWidth)&&(u6.cache++,t8?C5||=requestAnimationFrame(b7):b7(),g8||i7(`scrollStart`),g8=m8())},E5=function(){i8=cb.innerWidth,r8=cb.innerHeight},e7=function(e){u6.cache++,(e===!0||!vb&&!e8&&!lb.fullscreenElement&&!lb.webkitFullscreenElement&&(!n8||i8!==cb.innerWidth||Math.abs(cb.innerHeight-r8)>cb.innerHeight*.25))&&pb.restart(!0)},t7={},n7=[],r7=function e(){return p5(l9,`scrollEnd`,e)||g7(!0)},i7=function(e){return t7[e]&&t7[e].map(function(e){return e()})||n7},a7=[],o7=function(e){for(var t=0;t<a7.length;t+=5)(!e||a7[t+4]&&a7[t+4].query===e)&&(a7[t].style.cssText=a7[t+1],a7[t].getBBox&&a7[t].setAttribute(`transform`,a7[t+2]||``),a7[t+3].uncache=1)},s7=function(){u6.cache++,u6.forEach(function(e){return cx(e)&&(e.rec=e())})},c7=function(e,t){var n;for(xb=0;xb<x5.length;xb++)(n=x5[xb])&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));u8=!0,t&&o7(t),t||i7(`revert`)},l7=function(e,t){u6.cache++,(t||!u7)&&u6.forEach(function(e){return cx(e)&&e.cacheID++&&(e.rec=0)}),sx(e)&&(s8=e,cb.history.scrollRestoration!==e&&(cb.history.scrollRestoration=e))},u7,d7=0,f7,p7=function(){if(f7!==d7){var e=f7=d7;requestAnimationFrame(function(){return e===d7&&g7(!0)})}},m7=function(){db.appendChild(c8),l8=!t8&&c8.offsetHeight||cb.innerHeight,db.removeChild(c8)},h7=function(e){return mb(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},g7=function(e,t){if(ub=lb.documentElement,db=lb.body,fb=[cb,lb,ub,db],g8&&!e&&!u8)f5(l9,`scrollEnd`,r7);else{m7(),u7=l9.isRefreshing=!0,u8||s7();var n=i7(`refreshInit`);Tb&&l9.sort(),t||c7(),u6.forEach(function(e){cx(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),x5.slice(0).forEach(function(e){return e.refresh()}),u8=!1,x5.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),d8=1,h7(!0),x5.forEach(function(e){var t=ax(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),h7(!1),d8=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),u6.forEach(function(e){cx(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),l7(s8,1),pb.pause(),d7++,u7=2,b7(2),x5.forEach(function(e){return cx(e.vars.onRefresh)&&e.vars.onRefresh(e)}),u7=l9.isRefreshing=!1,i7(`refresh`)}},_7=0,v7=1,y7,b7=function(e){if(e===2||!u7&&!u8){l9.isUpdating=!0,y7&&y7.update(0);var t=x5.length,n=m8(),r=n-h8>=50,i=t&&x5[0].scroll();if(v7=_7>i?-1:1,u7||(_7=i),r&&(g8&&!yb&&n-g8>200&&(g8=0,i7(`scrollEnd`)),gb=h8,h8=n),v7<0){for(xb=t;xb-->0;)x5[xb]&&x5[xb].update(0,r);v7=1}else for(xb=0;xb<t;xb++)x5[xb]&&x5[xb].update(0,r);l9.isUpdating=!1}C5=0},x7=[mx,hx,_x,gx,Tx+Cx,Tx+bx,Tx+Sx,Tx+xx,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],S7=x7.concat([vx,yx,`boxSizing`,`max`+Ex,`max`+e5,`position`,Tx,wx,wx+Sx,wx+bx,wx+Cx,wx+xx]),C7=function(e,t,n){E7(n);var r=e._gsap;if(r.spacerIsNative)E7(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},w7=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=x7.length,a=t.style,o=e.style,s;i--;)a[s=x7[i]]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[_x]=o[gx]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[vx]=o5(e,C6)+t5,a[yx]=o5(e,w6)+t5,a[wx]=o[Tx]=o[hx]=o[mx]=`0`,E7(r),o[vx]=o[`max`+Ex]=n[vx],o[yx]=o[`max`+e5]=n[yx],o[wx]=n[wx],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},T7=/([A-Z])/g,E7=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Y.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(T7,`-$1`).toLowerCase())}},e9=function(e){for(var t=S7.length,n=e.style,r=[],i=0;i<t;i++)r.push(S7[i],n[S7[i]]);return r.t=e,r},t9=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},n9={left:0,top:0},r9=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){cx(e)&&(e=e(s)),sx(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?v5(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),lx(e))f&&(e=Y.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&b5(o,n,r,!0);else{cx(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=T6(t,s)||db,(y=a5(_)||{})&&(y.left||y.top)||n5(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=a5(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=v5(v[0],y[r.d]),x=v5(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&b5(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,b5(a,C,r,w&&C>20||!w&&(u?Math.max(db[h],ub[h]):a.parentNode[h])<=C+1),u&&(c=a5(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+t5))}return f&&_&&(h=a5(_),f.seek(d),g=a5(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},i9=/(webkit|moz|length|cssText|inset)/i,a9=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===db){for(a in e._stOrig=i.cssText,o=n5(e))!+a&&!i9.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Y.core.getCache(e).uncache=1,t.appendChild(e)}},o9=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},s9=function(e,t,n){var r={};r[t.p]=`+=`+n,Y.set(e,r)},c9=function(e,t){var n=eb(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=o9(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){u6.cache++,t.tween&&b7()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Y.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},f5(e,`wheel`,n.wheelHandler),l9.isTouch&&f5(e,`touchmove`,n.wheelHandler),i},l9=function(){function e(t,n){sb||e.register(Y)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),o8(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!_8)this.update=this.refresh=this.kill=C8;else{t=i5(sx(t)||lx(t)||t.nodeType?{trigger:t}:t,g5);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?C6:w6,T=!l&&l!==0,E=T6(t.scroller||cb),D=Y.core.getCache(E),O=ex(E),k=(`pinType`in t?t.pinType:h6(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:g5.markers,N=O?0:parseFloat(n5(E)[`border`+w.p2+Ex])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},ee=rx(E,O,w),te=ix(E,O),ne=0,re=0,ie=0,I=eb(E,w),L,R,z,ae,oe,B,se,ce,V,le,ue,de,fe,pe,me,he,ge,H,U,_e,ve,W,ye,G,K,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):I,ae=I(),u8&&I.rec==null&&(I.rec=ae),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Tb=1,t.refreshPriority===-9999&&(y7=P)),D.tweenScroll=D.tweenScroll||{top:c9(E,w6),left:c9(E,C6)},P.tweenTo=L=D.tweenScroll[w.p],P.scrubDuration=function(e){(et=lx(e)&&e)?Ee?Ee.duration(e):Ee=Y.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:et,paused:!0,onComplete:function(){return h&&h(P)}}):(Ee&&Ee.progress(1).kill(),Ee=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),we=0,o||=n.vars.id),v&&((!ux(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in db.style&&Y.set(O?[db,ub]:E,{scrollBehavior:`auto`}),u6.forEach(function(e){return cx(e)&&e.target===(O?lb.scrollingElement||ub:E)&&(e.smooth=!1)}),z=cx(v.snapTo)?v.snapTo:v.snapTo===`labels`?c5(n):v.snapTo===`labelsDirectional`?u5(n):v.directional===!1?Y.utils.snap(v.snapTo):function(e,t){return l5(v.snapTo)(e,m8()-re<500?0:t.direction)},tt=v.duration||{min:.1,max:2},tt=ux(tt)?hb(tt.min,tt.max):hb(tt,tt),nt=Y.delayedCall(v.delay||et/2||.1,function(){var e=I(),t=m8()-re<500,r=L.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!yb&&ne!==e){var i=(e-B)/pe,a=n&&!T?n.totalProgress():i,o=t?0:(a-Te)/(m8()-gb)*1e3||0,s=Y.utils.clamp(-i,1-i,px(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=z(c,P),lx(l)||(l=c),u=Math.max(0,Math.round(B+l*pe)),e<=se&&e>=B&&u!==e){if(r&&!r._initted&&r.data<=px(u-e))return;v.inertia===!1&&(s=l-i),L(u,{duration:tt(px(Math.max(px(c-a),px(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:px(u-e),onInterrupt:function(){return nt.restart(!0)&&p&&fx(P,p)},onComplete:function(){P.update(),ne=I(),n&&!T&&(Ee?Ee.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),we=Te=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&fx(P,m)}},e,s*pe,u-e-s*pe),f&&fx(P,f,L.tween)}}else P.isActive&&ne!==e&&nt.restart(!0)}).pause()),o&&(S5[o]=P),u=P.trigger=T6(u||d!==!0&&d),ot=u&&u._gsap&&u._gsap.stRevert,ot&&=ot(P),d=d===!0?u:T6(d),sx(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Tx||(f=!f&&d.parentNode&&d.parentNode.style&&n5(d.parentNode).display===`flex`?!1:wx),P.pin=d,(R=Y.core.getCache(d)).spacer?me=R.pinState:(b&&((b=T6(b))&&!b.nodeType&&(b=b.current||b.nativeElement),R.spacerIsNative=!!b,b&&(R.spacerState=e9(b))),R.spacer=H=b||lb.createElement(`div`),H.classList.add(`pin-spacer`),o&&H.classList.add(`pin-spacer-`+o),R.pinState=me=e9(d)),t.force3D!==!1&&Y.set(d,{force3D:!0}),P.spacer=H=R.spacer,Ce=n5(d),G=Ce[f+w.os2],_e=Y.getProperty(d),ve=Y.quickSetter(d,w.a,t5),w7(d,H,Ce),ge=e9(d)),M){de=ux(M)?i5(M,h5):h5,le=y5(`scroller-start`,o,E,w,de,0),ue=y5(`scroller-end`,o,E,w,de,0,le),U=le[`offset`+w.op.d2];var st=T6(h6(E,`content`)||E);ce=this.markerStart=y5(`start`,o,st,w,de,U,0,x),V=this.markerEnd=y5(`end`,o,st,w,de,U,0,x),x&&(at=Y.quickSetter([ce,V],w.a,t5)),!k&&!(d6.length&&h6(E,`fixedMarkers`)===!0)&&(r5(O?db:E),Y.set([le,ue],{force3D:!0}),be=Y.quickSetter(le,w.a,t5),Se=Y.quickSetter(ue,w.a,t5))}if(x){var ct=x.vars.onUpdate,lt=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),ct&&ct.apply(x,lt||[])})}if(P.previous=function(){return x5[x5.indexOf(P)-1]},P.next=function(){return x5[x5.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=vb;r!==P.isReverted&&(r&&(rt=Math.max(I(),P.scroll.rec||0),ie=P.progress,it=n&&n.progress()),ce&&[ce,V,le,ue].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(vb=P,P.update(r)),!d||y&&P.isActive||(r?C7(d,H,me):w7(d,H,n5(d),K)),r||P.update(r),vb=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!vb&&P.enabled||i){if(d&&r&&g8)f5(e,`scrollEnd`,r7);else{!u7&&F&&F(P),vb=P,L.tween&&!a&&(L.tween.kill(),L.tween=0),Ee&&Ee.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=ee(),l=te(),m=x?x.duration():ax(E,w),h=pe<=.01||!pe,g=0,_=o||0,v=ux(a)?a.end:t.end,b=t.endTrigger||u,S=ux(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&T6(t.pinnedContainer,P),D=u&&Math.max(0,x5.indexOf(P))||0,A=D,j,R,z,de,U,ve,G,be,Se,Ce,we,Te,et;for(M&&ux(a)&&(Te=Y.getProperty(le,w.p),et=Y.getProperty(ue,w.p));A-->0;)(ve=x5[A]).end||ve.refresh(0,1)||(vb=P),(G=ve.pin)&&(G===u||G===d||G===C)&&!ve.isReverted&&((Ce||=[]).unshift(ve),ve.revert(!0,!0)),ve!==x5[A]&&(D--,A--);for(cx(S)&&(S=S(P)),S=v8(S,`start`,P),B=r9(S,u,s,w,I(),ce,le,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),cx(v)&&(v=v(P)),sx(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(sx(S)?S.split(` `)[0]:``)+v:(g=v5(v.substr(2),s),v=sx(S)?S:(x?Y.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,B):B)+g,b=u)),v=v8(v,`end`,P),se=Math.max(B,r9(v||(b?`100% 0`:m),b,s,w,I()+g,V,ue,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)ve=x5[A]||{},(G=ve.pin)&&ve.start-ve._pinPush<=B&&!x&&ve.end>0&&(j=ve.end-(P._startClamp?Math.max(0,ve.start):ve.start),(G===u&&ve.start-ve._pinPush<B||G===C)&&isNaN(S)&&(g+=j*(1-ve.progress)),G===d&&(_+=j));if(B+=g,se+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!u7&&(P._endClamp=se||-.001,se=Math.min(se,ax(E,w))),pe=se-B||(B-=.01)&&.001,h&&(ie=Y.utils.clamp(0,1,Y.utils.normalize(B,se,rt))),P._pinPush=_,ce&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+I()),Y.set([ce,V],j)),d&&!(d8&&P.end>=ax(E,w)))j=n5(d),de=w===w6,z=I(),W=parseFloat(_e(w.a))+_,!m&&se>1&&(we=(O?lb.scrollingElement||ub:E).style,we={style:we,value:we[`overflow`+w.a.toUpperCase()]},O&&n5(db)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(we.style[`overflow`+w.a.toUpperCase()]=`scroll`)),w7(d,H,j),ge=e9(d),R=a5(d,!0),be=k&&eb(E,de?C6:w6)(),f?(K=[f+w.os2,pe+_+t5],K.t=H,(A=f===wx?o5(d,w)+pe+_:0)&&(K.push(w.d,A+t5),H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+t5)),E7(K),C&&x5.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&I(rt)):(A=o5(d,w))&&H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+t5),k&&(U={top:R.top+(de?z-B:be)+t5,left:R.left+(de?be:z-B)+t5,boxSizing:`border-box`,position:`fixed`},U[vx]=U[`max`+Ex]=Math.ceil(R.width)+t5,U[yx]=U[`max`+e5]=Math.ceil(R.height)+t5,U[Tx]=U[Tx+Sx]=U[Tx+bx]=U[Tx+Cx]=U[Tx+xx]=`0`,U[wx]=j[wx],U[wx+Sx]=j[wx+Sx],U[wx+bx]=j[wx+bx],U[wx+Cx]=j[wx+Cx],U[wx+xx]=j[wx+xx],he=t9(me,U,y),u7&&I(0)),n?(Se=n._initted,Eb(1),n.render(n.duration(),!0,!0),ye=_e(w.a)-W+pe+_,xe=Math.abs(pe-ye)>1,k&&xe&&he.splice(he.length-2,2),n.render(0,!0,!0),Se||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Eb(0)):ye=pe,we&&(we.value?we.style[`overflow`+w.a.toUpperCase()]=we.value:we.style.removeProperty(`overflow-`+w.a));else if(u&&I()&&!x)for(R=u.parentNode;R&&R!==db;)R._pinOffset&&(B-=R._pinOffset,se-=R._pinOffset),R=R.parentNode;Ce&&Ce.forEach(function(e){return e.revert(!1,!0)}),P.start=B,P.end=se,ae=oe=u7?rt:I(),x||u7||u8||(ae<rt&&I(rt),P.scroll.rec=0),P.revert(!1,!0),re=m8(),nt&&(ne=-1,nt.restart(!0)),vb=0,n&&T&&(n._initted||it)&&n.progress()!==it&&n.progress(it||0,!0).render(n.time(),!0,!0),(h||ie!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ie||n.vars.immediateRender!==!1)&&n.totalProgress(x&&B<-.001&&!ie?Y.utils.normalize(B,se,0):ie,!0),P.progress=h||(ae-B)/pe===ie?0:ie),d&&f&&(H._pinOffset=Math.round(P.progress*ye)),Ee&&Ee.invalidate(),isNaN(Te)||(Te-=Y.getProperty(le,w.p),et-=Y.getProperty(ue,w.p),s9(le,w,Te),s9(ce,w,Te-(o||0)),s9(ue,w,et),s9(V,w,et-(o||0))),h&&!u7&&P.update(),c&&!u7&&!fe&&(fe=!0,c(P),fe=!1)}}},P.getVelocity=function(){return(I()-oe)/(m8()-gb)*1e3||0},P.endAnimation=function(){dx(P.callbackAnimation),n&&(Ee?Ee.progress(1):n.paused()?T||dx(n,P.direction<0,1):dx(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(B||P.refresh()||B)+n.labels[e]/n.duration()*pe||0},P.getTrailing=function(e){var t=x5.indexOf(P),n=P.direction>0?x5.slice(0,t).reverse():x5.slice(t+1);return(sx(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=B:e.start>=se})},P.update=function(e,t,r){if(!x||r||e){var o=u7===!0?rt:P.scroll(),c=e?0:(o-B)/pe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(oe=ae,ae=x?I():o,v&&(Te=we,we=n&&!T?n.totalProgress():u)),m&&d&&!vb&&!p8&&g8&&(!u&&B<o+(o-oe)/(m8()-gb)*m?u=1e-4:u===1&&se>o+(o-oe)/(m8()-gb)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!vb&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(cx(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Ee&&!vb&&!p8?(Ee._dp._time-Ee._start!==Ee._time&&Ee.render(Ee._dp._time-Ee._start),Ee.resetTo?Ee.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Ee.vars.totalProgress=u,Ee.invalidate().restart())):n&&n.totalProgress(u,!!(vb&&(re||e)))),d){if(e&&f&&(H.style[f+w.os2]=G),!k)ve(w8(W+ye*u));else if(O){if(N=!e&&u>p&&se+1>o&&o+1>=ax(E,w),y){if(!e&&(h||N)){var ee=a5(d,!0),te=o-B;a9(d,db,ee.top+(w===w6?te:0)+t5,ee.left+(w===w6?0:te)+t5)}else a9(d,H)}E7(h||N?he:ge),xe&&u<1&&h||ve(W+(u===1&&!N?ye:0))}}v&&!L.tween&&!vb&&!p8&&nt.restart(!0),a&&(M||_&&u&&(u<1||!f8))&&mb(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!vb?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!f8)&&(s&&M&&fx(P,s),A[b]&&fx(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&fx(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(lx(S)?S:2500)&&(dx(P.callbackAnimation),Ee?Ee.progress(1):dx(n,D===`reverse`?1:!u,1))):T&&i&&!vb&&i(P)}if(Se){var ne=x?o/x.duration()*(x._caScrollDist||0):o;be(ne+ +!!le._isFlipped),Se(ne)}at&&at(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,f5(E,`resize`,e7),O||f5(E,`scroll`,T5),F&&f5(e,`refreshInit`,F),t!==!1&&(P.progress=ie=0,ae=oe=ne=I()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&L?L.tween:Ee},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:y8(e,n&&!!P._startClamp),end:y8(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(K&&e){var t=K.indexOf(w.d)+1;K[t]=parseFloat(K[t])+e+t5,K[1]=parseFloat(K[1])+e+t5,E7(K)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Ee&&Ee.pause(),rt=0,R&&(R.uncache=1),F&&p5(e,`refreshInit`,F),nt&&(nt.pause(),L.tween&&L.tween.kill()&&(L.tween=0)),!O)){for(var r=x5.length;r--;)if(x5[r].scroller===E&&x5[r]!==P)return;p5(E,`resize`,e7),O||p5(E,`scroll`,T5)}},P.kill=function(e,r){P.disable(e,r),Ee&&!r&&Ee.kill(),o&&delete S5[o];var i=x5.indexOf(P);i>=0&&x5.splice(i,1),i===xb&&v7>0&&xb--,i=0,x5.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||u7||u8||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ce&&[ce,V,le,ue].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),y7===P&&(y7=0),d&&(R&&(R.uncache=1),i=0,x5.forEach(function(e){return e.pin===d&&i++}),i||(R.spacer=0)),t.onKill&&t.onKill(P)},x5.push(P),P.enable(!1,!1),ot&&ot(P),n&&n.add&&!pe){var ut=P.update;P.update=function(){P.update=ut,u6.cache++,B||se||P.refresh()},Y.delayedCall(.01,P.update),pe=.01,B=se=0}else P.refresh();d&&p7()}},e.register=function(t){return sb||=(Y=t||E8(),T8()&&window.document&&e.enable(),_8)},e.defaults=function(e){if(e)for(var t in e)g5[t]=e[t];return g5},e.disable=function(e,t){_8=0,x5.forEach(function(n){return n[t?`kill`:`disable`](e)}),p5(cb,`wheel`,T5),p5(lb,`scroll`,T5),clearInterval(_b),p5(lb,`touchcancel`,C8),p5(db,`touchstart`,C8),d5(p5,lb,`pointerdown,touchstart,mousedown`,x8),d5(p5,lb,`pointerup,touchend,mouseup`,S8),pb.kill(),ox(p5);for(var n=0;n<u6.length;n+=3)m5(p5,u6[n],u6[n+1]),m5(p5,u6[n],u6[n+2])},e.enable=function(){if(cb=window,lb=document,ub=lb.documentElement,db=lb.body,Y){if(mb=Y.utils.toArray,hb=Y.utils.clamp,o8=Y.core.context||C8,Eb=Y.core.suppressOverwrites||C8,s8=cb.history.scrollRestoration||`auto`,_7=cb.pageYOffset||0,Y.core.globals(`ScrollTrigger`,e),db){_8=1,c8=document.createElement(`div`),c8.style.height=`100vh`,c8.style.position=`absolute`,m7(),b8(),ob.register(Y),e.isTouch=ob.isTouch,a8=ob.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),n8=ob.isTouch===1,f5(cb,`wheel`,T5),fb=[cb,lb,ub,db],Y.matchMedia?(e.matchMedia=function(e){var t=Y.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Y.addEventListener(`matchMediaInit`,function(){s7(),c7()}),Y.addEventListener(`matchMediaRevert`,function(){return o7()}),Y.addEventListener(`matchMedia`,function(){g7(0,1),i7(`matchMedia`)}),Y.matchMedia().add(`(orientation: portrait)`,function(){return E5(),E5})):console.warn(`Requires GSAP 3.11.0 or later`),E5(),f5(lb,`scroll`,T5);var t=db.hasAttribute(`style`),n=db.style,r=n.borderTopStyle,i=Y.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=a5(db),w6.m=Math.round(a.top+w6.sc())||0,C6.m=Math.round(a.left+C6.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(db.setAttribute(`style`,``),db.removeAttribute(`style`)),_b=setInterval(w5,250),Y.delayedCall(.5,function(){return p8=0}),f5(lb,`touchcancel`,C8),f5(db,`touchstart`,C8),d5(f5,lb,`pointerdown,touchstart,mousedown`,x8),d5(f5,lb,`pointerup,touchend,mouseup`,S8),bb=Y.utils.checkPrefix(`transform`),S7.push(bb),sb=m8(),pb=Y.delayedCall(.2,g7).pause(),wb=[lb,`visibilitychange`,function(){var e=cb.innerWidth,t=cb.innerHeight;lb.hidden?(Sb=e,Cb=t):(Sb!==e||Cb!==t)&&e7()},lb,`DOMContentLoaded`,g7,cb,`load`,g7,cb,`resize`,e7],ox(f5),x5.forEach(function(e){return e.enable(0,1)}),o=0;o<u6.length;o+=3)m5(p5,u6[o],u6[o+1]),m5(p5,u6[o],u6[o+2])}else lb&&lb.addEventListener(`DOMContentLoaded`,function t(){e.enable(),lb.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(f8=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(_b)||(_b=n)&&setInterval(w5,n),`ignoreMobileResize`in t&&(n8=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(ox(p5)||ox(f5,t.autoRefreshEvents||`none`),e8=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=T6(e),r=u6.indexOf(n),i=ex(n);~r&&u6.splice(r,i?6:2),t&&(i?d6.unshift(cb,t,db,t,ub,t):d6.unshift(n,t))},e.clearMatchMedia=function(e){x5.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(sx(e)?T6(e):e).getBoundingClientRect(),i=r[n?vx:yx]*t||0;return n?r.right-i>0&&r.left+i<cb.innerWidth:r.bottom-i>0&&r.top+i<cb.innerHeight},e.positionInViewport=function(e,t,n){sx(e)&&(e=T6(e));var r=e.getBoundingClientRect(),i=r[n?vx:yx],a=t==null?i/2:t in _5?_5[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/cb.innerWidth:(r.top+a)/cb.innerHeight},e.killAll=function(e){if(x5.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=t7.killAll||[];t7={},t.forEach(function(e){return e()})}},e}();l9.version=`3.15.1`,l9.saveStyles=function(e){return e?mb(e).forEach(function(e){if(e&&e.style){var t=a7.indexOf(e);t>=0&&a7.splice(t,5),a7.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Y.core.getCache(e),o8())}}):a7},l9.revert=function(e,t){return c7(!e,t)},l9.create=function(e,t){return new l9(e,t)},l9.refresh=function(e){return e?e7(!0):(sb||l9.register())&&g7(!0)},l9.update=function(e){return++u6.cache&&b7(e===!0?2:0)},l9.clearScrollMemory=l7,l9.maxScroll=function(e,t){return ax(e,t?C6:w6)},l9.getScrollFunc=function(e,t){return eb(T6(e),t?C6:w6)},l9.getById=function(e){return S5[e]},l9.getAll=function(){return x5.filter(function(e){return e.vars.id!==`ScrollSmoother`})},l9.isScrolling=function(){return!!g8},l9.snapDirectional=l5,l9.addEventListener=function(e,t){var n=t7[e]||(t7[e]=[]);~n.indexOf(t)||n.push(t)},l9.removeEventListener=function(e,t){var n=t7[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},l9.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Y.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&cx(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return cx(a)&&(a=a(),f5(l9,`refresh`,function(){return a=t.batchMax()})),mb(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(l9.create(t))}),n};var u9=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},d9=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(ob.isTouch?` pinch-zoom`:``):`none`,t===ub&&e(db,n)},f9={auto:1,scroll:1},p9=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Y.core.getCache(i),o=m8(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==db&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(f9[(s=n5(i)).overflowY]||f9[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!ex(i)&&(f9[(s=n5(i)).overflowY]||f9[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},m9=function(e,t,n,r){return ob.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=p9,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&f5(lb,ob.eventTypes[0],_9,!1,!0)},onDisable:function(){return p5(lb,ob.eventTypes[0],_9,!0)}})},h9=/(input|label|select|textarea)/i,g9,_9=function(e){var t=h9.test(e.target.tagName);(t||g9)&&(e._gsapAllow=!0,g9=t)},v9=function(e){ux(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=T6(e.target)||ub,l=Y.core.globals().ScrollSmoother,u=l&&l.get(),d=a8&&(e.content&&T6(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=eb(c,w6),p=eb(c,C6),m=1,h=(ob.isTouch&&cb.visualViewport?cb.visualViewport.scale*cb.visualViewport.width:cb.outerWidth)/cb.innerWidth,g=0,_=cx(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=m9(c,e.type,!0,i),x=function(){return y=!1},S=C8,C=C8,w=function(){s=ax(c,w6),C=hb(+!!a8,s),n&&(S=hb(0,ax(c,C6))),v=d7},T=function(){d._gsap.y=w8(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=w8(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=w8((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=u6.cache,b7()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Y.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return a8&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=w8((cb.visualViewport&&cb.visualViewport.scale||1)/h),D.pause(),e!==m&&d9(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=d7},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{u6.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=u9(p,i,o,ax(c,C6)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=u9(f,i,o,ax(c,w6)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(a8&&D.vars.scrollY>=s||i>=s-1)&&Y.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),m8()-g>1e3&&(v=0,g=m8())},e.onChange=function(e,t,r,i,a){if(d7!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&b7()},e.onEnable=function(){d9(c,!n&&`x`),l9.addEventListener(`refresh`,j),f5(cb,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){d9(c,!0),p5(cb,`resize`,j),l9.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new ob(e),o.iOS=a8,a8&&!f()&&f(1),a8&&Y.ticker.add(C8),A=o._dc,D=Y.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:o9(f,f(),function(){return D.pause()})},onUpdate:b7,onComplete:A.vars.onComplete}),o};l9.sort=function(e){if(cx(e))return x5.sort(e);var t=cb.pageYOffset||0;return l9.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+cb.innerHeight}),x5.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},l9.observe=function(e){return new ob(e)},l9.normalizeScroll=function(e){if(e===void 0)return t8;if(e===!0&&t8)return t8.enable();if(e===!1)t8&&t8.kill(),t8=e;else{var t=e instanceof ob?e:v9(e);return t8&&t8.target===t.target&&t8.kill(),ex(t.target)&&(t8=t),t}},l9.core={_getVelocityProp:tb,_inputObserver:m9,_scrollers:u6,_proxies:d6,bridge:{ss:function(){g8||i7(`scrollStart`),g8=m8()},ref:function(){return vb}}},E8()&&Y.registerPlugin(l9);var y9=`1.3.32`;function b9(e,t,n){return Math.max(e,Math.min(t,n))}function x9(e,t){return(e%t+t)%t}var S9=.05,C9=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=b9(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=function(e,t,n,r){return function(e,t,n){return(1-n)*e+n*t}(e,t,1-Math.exp(-n*r))}(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<S9&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}},w9=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=function(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},T9=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},E9=40,eS=.875,tS=new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function nS({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*eS;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:E9};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:E9,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}var rS=100/6,iS={passive:!1};function aS(e,t){return e===1?rS:e===2?t:1}var oS=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new T9;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,iS),this.element.addEventListener(`touchstart`,this.onTouchStart,iS),this.element.addEventListener(`touchmove`,this.onTouchMove,iS),this.element.addEventListener(`touchend`,this.onTouchEnd,iS)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,iS),this.element.removeEventListener(`touchstart`,this.onTouchStart,iS),this.element.removeEventListener(`touchmove`,this.onTouchMove,iS),this.element.removeEventListener(`touchend`,this.onTouchEnd,iS)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=aS(t,this.window.width),a=aS(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},sS=e=>Math.min(1,1.001-2**(-10*e)),cS=new WeakMap,lS=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new C9;emitter=new T9;dimensions;virtualScroll;static get(e){return cS.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:f=d===`horizontal`?`both`:`vertical`,touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:h=!0,prevent:g,virtualScroll:_,overscroll:v=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:x=!1,allowNestedScroll:S=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:w=C,stopInertiaOnNavigate:T=!1,respectReducedMotion:E=!0,smoothKeyboard:D=!1}={}){window.lenisVersion=y9,window.lenis||(window.lenis={}),window.lenis.version=y9,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof s==`number`&&typeof c!=`function`?c=sS:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:h,prevent:g,virtualScroll:_,overscroll:v,autoRaf:y,anchors:b,autoToggle:x,allowNestedScroll:S,naiveDimensions:w,stopInertiaOnNavigate:T,respectReducedMotion:E,smoothKeyboard:D},this.dimensions=new w9(e,t,{autoResize:h}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new oS(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),cS.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),cS.get(this.rootElement)===this&&cS.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(function(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&tS.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=nS(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?x9(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,s=o=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f))||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f)):f instanceof Element&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=b9(0,f,this.limit);f===this.targetScroll?(c?.(this),l?.(this)):(this.userData=d??{},n?(this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=sS:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(cS.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?x9(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function uS(e){let t=J.useRef(null);return t.current===null&&(t.current=e()),t.current}var dS=typeof window<`u`?J.useLayoutEffect:J.useEffect,fS=!1;function pS(e){return!!this[e]}function mS(){if(fS)return pp;let e={animation:[`variants`,...gp],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},t={};for(let n in e){let r=e[n];t[n]={isEnabled:e=>r.some(pS,e)}}return function(e){pp=e}(t),fS=!0,t}function hS(e){let t=mS();for(let n in e)t[n]={...t[n],...e[n]}}var gS=0,_S=class extends Cp{constructor(){super(...arguments),this.id=gS++}update(){let{presenceContext:e,animationState:t}=this.node;if(!e||!t)return;this.stop||=e.register?.(this.id,this.node);let{isPresent:n,onExitComplete:r}=e;if(n===!this.exit)return;if(n){if(this.exit===!0){let{initial:e}=this.node.getProps();if(e&&!Array.isArray(e)){let{transition:t,transitionEnd:n,...r}=mu(this.node,e)||{};for(let e in r)this.node.getValue(e)?.jump(r[e])}this.node.blockInitialAnimation=!1,t.reset(),t.animateChanges()}else t.setActive(`exit`,!1);this.exit=void 0;return}let i=this.exit=t.setActive(`exit`,!0);r&&i.then(()=>{this.exit===i&&(this.exit=!0,r(this.id))})}mount(){this.update()}unmount(){this.stop?.(),this.stop=void 0}},vS=J.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`}),yS=J.createContext({strict:!1}),X=n();function bS({children:e,features:t,strict:n=!1}){let[,r]=J.useState(!xS(t)),i=J.useRef(void 0);if(!xS(t)){let{renderer:e,...n}=t;i.current=e,hS(n)}return J.useEffect(()=>{xS(t)&&t().then(({renderer:e,...t})=>{hS(t),i.current=e,J.startTransition(()=>r(!0))},u)},[]),X.jsx(yS.Provider,{value:{renderer:i.current,strict:n},children:e})}function xS(e){return typeof e==`function`}var SS=J.createContext({});function CS(e){return Array.isArray(e)?e.join(` `):e}function wS(e,t,n){for(let r in t)!bu(t[r])&&!wp(r,n)&&(e[r]=t[r])}var TS=new Set(`animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch`.split(`.`));function ES(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||TS.has(e)}function eC(e,t){return e.startsWith(`on`)?!ES(e):t?.(e)??!ES(e)}var tC=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function nC(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(tC.indexOf(e)>-1||/[A-Z]/u.test(e))}function rC(e,t,n,{latestValues:r},i,a=!1,o,s){let c=(o??nC(e)?function(e,t,n,r){let i=J.useMemo(()=>{let{attrs:n,style:i}=cm(lm,t,e,r);return{...n,style:{...i}}},[t]);if(e.style){let t={};return wS(t,e.style,e),{...i,style:{...t,...i.style}}}return i}:function(e,t){let n={},r=function(e,t){let n=e.style||{},r={};return wS(r,n,e),Object.assign(r,function(e,t){return J.useMemo(()=>({...cm(Sd,t,e).style}),[t])}(e,t)),r}(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n})(t,r,i,e),l=function(e,t,n,r){let i={};for(let a in e)a===`values`&&typeof e.values==`object`||bu(e[a])||(a===`fx`?e.fx&&(i.fx=``):(eC(a,r)||n===!0&&ES(a)||!t&&!ES(a)||e.draggable&&a.startsWith(`onDrag`))&&(i[a]=e[a]));return i}(t,typeof e==`string`,a,s),{children:u}=t,d=J.useMemo(()=>bu(u)?u.get():u,[u]);return J.createElement(e,e===J.Fragment?{children:d}:{...l,...c,ref:n,children:d})}function iC({scrapeMotionValuesFromProps:e},t,n,r){let i={};return{latestValues:function(e,t,n,r,i){let a={},o=r(e,{});for(let e in o)a[e]=i[e]=df(o[e]);let{initial:s,animate:c}=e,l=vp(e),u=yp(e);t&&u&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),c===void 0&&(c=t.animate));let d=n?n.initial===!1:!1;d||=s===!1;let f=d?c:s;if(f&&typeof f!=`boolean`&&!mp(f)){let t=Array.isArray(f)?f:[f];for(let n=0;n<t.length;n++){let r=pu(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=d?t.length-1:0;t=t[e]}t!==null&&(a[e]=e===`opacity`&&t===0&&!d&&!o.opacity?.001:t)}for(let t in e)a[t]=e[t]}}}return a}(t,n,r,e,i),motionValues:i}}var aC=e=>(t,n)=>{let r=J.useContext(SS),i=J.useContext(um),a=()=>iC(e,t,r,i);return n?a():uS(a)},oC=aC({scrapeMotionValuesFromProps:Tp}),sC=aC({scrapeMotionValuesFromProps:em});function cC(e,t,n=(e,t)=>e===t){if(e===t)return!0;let r=e?.constructor;if(!t||r!==t.constructor||r!==Object&&r!==Array)return!1;let i=0;for(let r in t)if(i++,!n(e[r],t[r]))return!1;for(let t in e)i--;return!i}var lC=Symbol.for(`motionComponentSymbol`);function uC(e,{forwardMotionProps:t=!1,type:n}={},r,i,a){r&&hS(r);let o=n?n===`svg`:nC(e),s=o?sC:oC;function c(n,r){let c,l=fC(n);uS(()=>!!mf.current?.sharedNodes.get(l)?.lead&&n.initial)&&(n={...n,initial:!1});let u={...J.useContext(vS),...n,layoutId:l},{isStatic:d,isValidProp:f}=u,p=function(e){let{initial:t,animate:n}=function(e,t){if(vp(e)){let{initial:t,animate:n}=e;return{initial:t===!1||hp(t)?t:void 0,animate:hp(n)?n:void 0}}return e.inherit===!1?{}:t}(e,J.useContext(SS));return J.useMemo(()=>({initial:t,animate:n}),[CS(t),CS(n)])}(n),m=s(n,d);if(d&&function(e){let[,t]=J.useReducer(e=>e+1,0);J.useEffect(()=>{let n=[],r=()=>queueMicrotask(t),i=(e={})=>{for(let t in e){let i=e[t];bu(i)&&n.push(i.on(`change`,r))}};return i(e),i(e.style),()=>n.forEach(e=>e())})}(n),!d&&typeof window<`u`){let t=a?.(u,p),n=J.useRef(void 0),r=function(e){let{drag:t,layout:n}=mS();return{...t,...n,isEnabled:t?.isEnabled(e)||n?.isEnabled(e)}}(u);p.visualElement=function(e,t,n,r,i,a){let{visualElement:o,project:s}=J.useContext(SS),c=J.useContext(yS),l=J.useContext(um),u=J.useContext(vS),d=u.reducedMotion,f=u.skipAnimations,p=J.useRef(null),m=J.useRef(!1);r||=c.renderer,!p.current&&r&&(p.current=r(e,{visualState:t,parent:o,props:n,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:d,skipAnimations:f,isSVG:a}),m.current&&p.current&&(p.current.manuallyAnimateOnMount=!0));let h=p.current,g=J.useContext(fm);h&&i&&(h.type===`html`||h.type===`svg`)&&(s?.(),i.create(h,n,g)),J.useInsertionEffect(()=>{h&&h.props!==n&&h.update(n,l)});let _=n[Su],v=J.useRef(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return dS(()=>{m.current&&h&&(h.animationState?.animateChanges(),h.enteringChildren=void 0)},[]),dS(()=>{m.current=!0,h&&(window.MotionIsMounted=!0,h.updateFeatures(),h.scheduleRenderMicrotask(),v.current&&h.animationState?.animateChanges())}),J.useEffect(()=>{h&&(v.current||h.animationState?.animateChanges(),v.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),h.enteringChildren=void 0)}),h}(e,m,u,i,r.ProjectionNode,o),(r.isEnabled||p.visualElement?.projection?.options.layoutId)&&(c=n.current||=t||r.MeasureLayout)}return X.jsxs(SS.Provider,{value:p,children:[c&&p.visualElement?X.jsx(c,{visualElement:p.visualElement,...u}):null,rC(e,n,function(e,t,n){let r=J.useRef(n);J.useInsertionEffect(()=>{r.current=n});let i=J.useRef(null);return J.useCallback(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`){if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n)}else a&&(a.current=n)},[t])}(m,p.visualElement,r),m,d,t,o,f)]})}c.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let l=J.forwardRef(c),u=typeof e==`string`?J.memo(l,dC):l;return u[lC]=e,u}var dC=(e,t)=>!t.layout&&t.layoutId===void 0&&!t.drag&&cC(e,t,cC);function fC({layoutId:e}){let t=J.useContext(dm).id;return t&&e!==void 0?t+`-`+e:e}var pC=function(e,t,n){if(typeof Proxy>`u`)return uC;let r=new Map,i=(r,i)=>uC(r,i,e,t,n);return new Proxy(i,{get:(e,t)=>t===`create`?i:(r.has(t)||r.set(t,i(t)),r.get(t))})}(),mC=(e,t)=>t.isSVG??nC(e)?new tm(t):new Ep(t,{allowProjection:e!==J.Fragment}),hC={animation:{Feature:class extends Cp{constructor(e){super(e),e.animationState||=function(e){let t=t=>Promise.all(t.map(({animation:t,options:n})=>td(e,t,n))),n=om(),r=!0,i=!1;function a(a){let{props:o,parent:s,manuallyAnimateOnMount:c}=e,{initial:l}=o,u=r||i,d=[],f=(t=l)=>typeof t!=`boolean`&&mu(e,Array.isArray(t)?t[0]:t,e.presenceContext?.custom)||void 0,p,m={},h=1/0,g=e;do g=g.props.inherit!==!1&&g.parent;while(g&&!g.isControllingVariants);let _=u&&am(f(l??(g&&g.props.initial))?.transition);if(rm.forEach((t,r)=>{let i=n[t],l=o[t],f=g&&g.props[t],v=l===void 0?hp(f)||f===!1?f:void 0:l,y=hp(v),b=t===a?i.isActive:null,x=y&&l===void 0&&!(u&&c);if(i.protectedKeys=m,!i.isActive&&b===null||!v&&!i.prevProp||mp(v)||typeof v==`boolean`)return;if(b===!1&&(h=r),t===`exit`&&i.isActive&&b!==!0){m={...m,...i.prevResolvedValues};return}let S=function(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!nm(t,e):!1}(i.prevProp,v),C=S||y&&(b&&!x||r>h),w=!1,T=Array.isArray(v)?v:[v],E={},D;if(b!==!1)for(let n of T){let{transition:r,transitionEnd:i,...a}=mu(e,n,hu(e,t))||{};Object.assign(E,a,i),D=am(r)||D}let{prevResolvedValues:O}=i;i.protectedKeys={...m};for(let t in{...O,...E}){if(t in m)continue;let n=E[t],r=O[t],a=Array.isArray(n)&&Array.isArray(r)?!nm(n,r)||S:n!==r,o;if(a&&n==null)(p||=new Map).has(t)||p.set(t,i.prevOut);else if(a||n!==void 0&&p?.has(t)){C=!0,o=p?.get(t)||_,p?.delete(t)&&(w=!0),i.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)}else i.protectedKeys[t]=!0;i.out[t]=o}if(i.prevProp=v,i.prevResolvedValues=E,i.prevOut=D,i.isActive&&(m={...m,...E}),C&&(!(x&&S)||w))for(let n of T){let r={type:t};if(typeof n==`string`&&u&&c&&s?.enteringChildren){let t=mu(s,n)?.transition?.delayChildren;r.delay=_l(s.enteringChildren,e,t)}d.push({animation:n,options:r})}}),p?.size){let t={},n=f(),r=n?.transition;p.forEach((i,a)=>{i&&(r={...r||e.getDefaultTransition(),[a]:i});let s=e.getValue(a);s&&(s.liveStyle=!0);let c=n&&!Array.isArray(l)?n[a]:void 0,u=e.getBaseTargetFromProps(o,a);t[a]=(c===void 0?u!==void 0&&!bu(u)?u:e.initialValues[a]===void 0?e.baseTarget[a]:void 0:c)??null}),r&&(t.transition=r),d.push({animation:t})}let v=u&&e.blockInitialAnimation||r&&!c&&(o.initial===!1||o.initial===o.animate);return r=i=!1,!v&&d.length?t(d):Promise.resolve()}return{animateVisualElement:td,setTarget:yu,animateChanges:a,setActive:function(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=a(t);for(let e in n)n[e].protectedKeys=im;return i},setAnimateFunction:n=>{t=n(e)},getState:()=>n,reset:()=>{n=om(),i=!0}}}(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();mp(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){this.node.getProps().animate!==this.node.prevProps?.animate&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}},exit:{Feature:_S}};function gC(e,t,n,r,i){let{props:a}=e,o=`while`+n;!i&&e.animationState&&a[o]&&e.animationState.setActive(o,r===`Start`);let s=a[`on`+n+r];s&&ot.postRender(()=>s(t,function(e){return{point:{x:e.pageX,y:e.pageY}}}(t)))}var _C=class extends Cp{mount(){let{current:e}=this.node;e&&(this.unmount=Tf(e,(e,t)=>(gC(this.node,t,`Hover`,`Start`),e=>gC(this.node,e,`Hover`,`End`))))}unmount(){}},vC=class extends Cp{onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}e&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=d(pf(this.node.current,`focus`,()=>this.onFocus()),pf(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function yC(e,t,n,r){e.current instanceof HTMLButtonElement&&e.current.disabled||gC(e,t,`Tap`,n,r)}var bC=class extends Cp{constructor(){super(...arguments),this.options={}}mount(){let{current:e}=this.node;e&&(this.update(),this.unmount=up(e,(e,t)=>(yC(this.node,t,`Start`),{onComplete:(e,{success:t})=>yC(this.node,e,t?``:`Cancel`),onRepeat:()=>yC(this.node,t,``,!0)}),this.options))}update(){let{options:e,node:t}=this,{globalTapTarget:n,propagate:r,tap:i}=t.props;for(let t in e)delete e[t];Object.assign(e,i,{useGlobalTarget:n,stopPropagation:r?.tap===!1})}unmount(){}},xC=new WeakMap;function SC({root:e,...t}){let n=e||document,r=xC.get(n);r||xC.set(n,r={});let i=JSON.stringify(t);if(!r[i]){let n=new WeakMap;r[i]={handlers:n,observer:new IntersectionObserver(e=>{for(let t=0;t<e.length;t++){let r=e[t],i=n.get(r.target);typeof i==`function`?i(r):i?.forEach(e=>e(r))}},{root:e,...t})}}return r[i]}function CC({observer:e,handlers:t},n,r){let i=t.get(n);i?(e.unobserve(n),typeof i==`function`?t.set(n,new Set([i,r])):i.add(r)):t.set(n,r),e.observe(n)}function wC({observer:e,handlers:t},n,r){let i=t.get(n);if(i){if(typeof i==`function`){if(i!==r)return}else if(!i.delete(r)||i.size)return;t.delete(n),e.unobserve(n)}}var TC={some:0,all:1};function EC({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var ew=Object.assign({renderer:mC},hC,{inView:{Feature:class extends Cp{startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e;if(i&&this.hasEnteredView)return;let a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:TC[r]},o=e=>{let{isIntersecting:t}=e;if(!this.isInView==!t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0,i&&this.stopObserver?.()),this.node.animationState?.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps();(t?n:r)?.(e)};this.stopObserver=function(e,t,n){let r=SC(t);return CC(r,e,n),()=>wC(r,e,n)}(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(EC(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}}},tap:{Feature:bC},focus:{Feature:vC},hover:{Feature:_C}});function tw(e){let t=uS(()=>Sl(e)),{isStatic:n}=J.useContext(vS);if(n){let[,n]=J.useState(e);J.useEffect(()=>t.on(`change`,n),[])}return t}function nw(e,t={}){return function(e,t,n){let{isStatic:r}=J.useContext(vS),i=()=>bu(e)?e.get():e;if(r)return function(e){bl.current=[],e();let t=function(e,t){let n=tw(t()),r=()=>n.set(t());return r(),dS(()=>{let t=()=>ot.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return r(),()=>{n.forEach(e=>e()),st(r)}}),n}(bl.current,e);return bl.current=void 0,t}(i);let a=tw(i());return J.useInsertionEffect(()=>n(a,e,t),[a,JSON.stringify(t)]),a}(e,t,fp)}var rw=pC,iw={en:{menu:`Menu`,close:`Close`,preview:`Not part of this preview`,previewBody:`This preview covers the homepage only. Nothing is sent from this page.`,booking:`Booking is off in this preview`,email:`Email us`,privateNote:`Private preview`},fr:{menu:`Menu`,close:`Fermer`,preview:`Pas inclus dans cet aperçu`,previewBody:`Cet aperçu couvre seulement la page d’accueil. Rien n’est envoyé depuis cette page.`,booking:`La réservation est désactivée dans cet aperçu`,email:`Nous écrire`,privateNote:`Aperçu privé`}};function aw({path:e,open:t,className:n,children:r,onNavigate:i}){let a=function(e){return e.includes(`get-started`)||e.includes(`commencer`)?{href:`#contact`,modal:`booking`}:/privacy-policy|politique-de-confidentialite/.test(e)?{href:`https://www.stratexintelligence.com`+e,external:!0}:/workshops|ateliers/.test(e)?{href:`#workshops`}:/solutions/.test(e)?{href:`#capabilities`}:/\/(work|realisations)$/.test(e)?{href:`#work`}:/vision|propos/.test(e)?{href:`#why`}:{href:`#top`,modal:`preview`}}(e);return X.jsx(`a`,{className:n,href:a.href,...a.external?{target:`_blank`,rel:`noreferrer`}:{},onClick:e=>{i?.(),a.modal&&(e.preventDefault(),t(a.modal))},children:r})}function ow({copy:e,locale:t,open:n}){let[r,a]=J.useState(!1),o=()=>a(!1);J.useEffect(()=>{let e=e=>e.key===`Escape`&&a(!1);return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]);let{nav:s}=e;return X.jsxs(`header`,{className:`header`,children:[X.jsxs(`a`,{className:`brand`,href:i(t),"aria-label":`Stratex Intelligence`,children:[X.jsx(`img`,{src:y(`mark.png`),alt:``,width:56,height:30}),X.jsxs(`span`,{className:`wordmark`,children:[`STRATEX `,X.jsx(`em`,{children:`INTELLIGENCE`})]})]}),X.jsx(`nav`,{className:`nav`,"aria-label":`Primary`,children:s.links.slice(0,3).map(e=>X.jsx(aw,{path:e.href,open:n,children:e.label},e.href))}),X.jsxs(`div`,{className:`header-actions`,children:[X.jsx(`div`,{className:`lang`,children:[`en`,`fr`].map(e=>X.jsx(`a`,{href:i(e),hrefLang:e,lang:e,"aria-current":e===t?`page`:void 0,children:e.toUpperCase()},e))}),X.jsx(aw,{className:`btn btn-ghost header-book`,path:s.cta.href,open:n,children:s.cta.label}),X.jsxs(`button`,{type:`button`,className:`burger`,"aria-expanded":r,"aria-controls":`drawer`,"aria-label":r?iw[t].close:iw[t].menu,onClick:()=>a(!r),children:[X.jsx(`span`,{}),X.jsx(`span`,{})]})]}),X.jsxs(`div`,{id:`drawer`,className:`drawer`,hidden:!r,"data-lenis-prevent":!0,children:[s.links.map(e=>X.jsx(aw,{path:e.href,open:n,onNavigate:o,children:e.label},e.href)),X.jsx(aw,{className:`btn btn-primary`,path:s.cta.href,open:n,onNavigate:o,children:s.cta.label})]})]})}var sw={primary:`btn btn-primary`,secondary:`btn btn-ghost`,inline:`link-cta`};function cw({cta:e,open:t}){let n=/get-started|commencer/.test(e.href)?`booking`:`preview`;return X.jsx(`a`,{className:sw[e.variant]??sw.secondary,href:e.href.includes(`#`)?`#contact`:`#top`,"data-cta":e.variant,onClick:e=>{e.preventDefault(),t(n)},children:e.label})}function lw(){return X.jsx(`span`,{className:`beam`,"aria-hidden":`true`,children:X.jsx(`span`,{})})}function uw({text:e,reduced:t}){if(t)return X.jsx(X.Fragment,{children:e});let n=e.split(` `);return X.jsx(rw.span,{className:`blur-in`,initial:`hide`,whileInView:`show`,viewport:{once:!0},transition:{staggerChildren:.055},children:n.map((e,t)=>X.jsxs(J.Fragment,{children:[X.jsx(rw.span,{className:`word`,variants:{hide:{opacity:0,y:14,filter:`blur(10px)`},show:{opacity:1,y:0,filter:`blur(0px)`}},transition:{duration:.8,ease:[.22,1,.36,1]},children:e}),t<n.length-1?` `:``]},t+e))})}var dw=320;function fw(){let e=J.useRef(null),t=nw(-320,{bounce:0,duration:300}),n=nw(-320,{bounce:0,duration:300});return J.useEffect(()=>{let r=e.current?.parentElement;if(!r)return;let i=e=>{let i=r.getBoundingClientRect();t.set(e.clientX-i.left-dw/2),n.set(e.clientY-i.top-dw/2)};return r.addEventListener(`pointermove`,i),()=>r.removeEventListener(`pointermove`,i)},[t,n]),X.jsx(`span`,{ref:e,className:`spotlight-anchor`,"aria-hidden":`true`,children:X.jsx(rw.span,{className:`spotlight`,style:{x:t,y:n,width:dw,height:dw}})})}var pw=1e3,mw=1001,hw=1002,gw=1003,_w=1004,vw=1005,yw=1006,bw=1007,xw=1008,Sw=1009,Cw=1010,ww=1011,Tw=1012,Ew=1013,eT=1014,tT=1015,nT=1016,rT=1017,iT=1018,aT=1020,oT=35902,sT=35899,cT=1021,lT=1022,uT=1023,dT=1026,fT=1027,pT=1028,mT=1029,hT=1030,gT=1031,_T=1033,vT=33776,yT=33777,bT=33778,xT=33779,ST=35840,CT=35841,wT=35842,TT=35843,ET=36196,eE=37492,tE=37496,nE=37488,rE=37489,iE=37490,aE=37491,oE=37808,sE=37809,cE=37810,lE=37811,uE=37812,dE=37813,fE=37814,pE=37815,mE=37816,hE=37817,gE=37818,_E=37819,vE=37820,yE=37821,bE=36492,xE=36494,SE=36495,CE=36283,wE=36284,TE=36285,EE=36286,eD=2300,tD=2301,nD=2302,rD=2303,iD=2400,aD=2401,oD=2402,sD=3200,cD=`srgb`,lD=`srgb-linear`,uD=`linear`,dD=`srgb`,fD=7680,pD=35044,mD=2e3;function hD(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gD={};function _D(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vD(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function yD(...e){e=vD(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Z(...e){e=vD(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bD(...e){let t=e.join(` `);t in gD||(gD[t]=!0,yD(...e))}var xD={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},SD=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},CD=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wD=Math.PI/180,TD=180/Math.PI;function ED(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(CD[e&255]+CD[e>>8&255]+CD[e>>16&255]+CD[e>>24&255]+`-`+CD[t&255]+CD[t>>8&255]+`-`+CD[t>>16&15|64]+CD[t>>24&255]+`-`+CD[n&63|128]+CD[n>>8&255]+`-`+CD[n>>16&255]+CD[n>>24&255]+CD[r&255]+CD[r>>8&255]+CD[r>>16&255]+CD[r>>24&255]).toLowerCase()}function eO(e,t,n){return Math.max(t,Math.min(n,e))}function tO(e,t,n){return(1-n)*e+n*t}function nO(e){return 2**Math.floor(Math.log2(e))}function rO(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var iO=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=eO(this.x,e.x,t.x),this.y=eO(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=eO(this.x,e,t),this.y=eO(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eO(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eO(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},aO=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:yD(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(eO(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sO.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sO.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=eO(this.x,e.x,t.x),this.y=eO(this.y,e.y,t.y),this.z=eO(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=eO(this.x,e,t),this.y=eO(this.y,e,t),this.z=eO(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eO(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oO.copy(this).projectOnVector(e),this.sub(oO)}reflect(e){return this.sub(oO.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eO(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oO=new Q,sO=new aO,cO=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bD(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lO.makeScale(e,t)),this}rotate(e){return bD(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lO.makeRotation(-e)),this}translate(e,t){return bD(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lO.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lO=new cO,uO=new cO().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dO=new cO().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fO=function(){let e={enabled:!0,workingColorSpace:lD,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pO(e.r),e.g=pO(e.g),e.b=pO(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mO(e.r),e.g=mO(e.g),e.b=mO(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?uD:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[lD]:{primaries:t,whitePoint:r,transfer:uD,toXYZ:uO,fromXYZ:dO,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cD},outputColorSpaceConfig:{drawingBufferColorSpace:cD}},[cD]:{primaries:t,whitePoint:r,transfer:dD,toXYZ:uO,fromXYZ:dO,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cD}}}),e}();function pO(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mO(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hO,gO=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hO===void 0&&(hO=hD(`canvas`)),hO.width=e.width,hO.height=e.height;let t=hO.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hO}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=hD(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pO(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pO(t[e]/255)*255):t[e]=pO(t[e]);return{data:t,width:e.width,height:e.height}}return yD(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_O=0,vO=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_O++}),this.uuid=ED(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yO(r[t].image)):e.push(yO(r[t]))}else e=yO(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yO(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gO.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(yD(`Texture: Unable to serialize Texture.`),{})}var bO=0,xO=new Q,SO=class e extends SD{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=mw,i=mw,a=yw,o=xw,s=uT,c=Sw,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bO++}),this.uuid=ED(),this.name=``,this.source=new vO(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new iO(0,0),this.repeat=new iO(1,1),this.center=new iO(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cO,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xO).x}get height(){return this.source.getSize(xO).y}get depth(){return this.source.getSize(xO).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yD(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yD(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pw:e.x-=Math.floor(e.x);break;case mw:e.x=e.x<0?0:1;break;case hw:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pw:e.y-=Math.floor(e.y);break;case mw:e.y=e.y<0?0:1;break;case hw:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};SO.DEFAULT_IMAGE=null,SO.DEFAULT_MAPPING=300,SO.DEFAULT_ANISOTROPY=1;var CO=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=eO(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=eO(this.x,e.x,t.x),this.y=eO(this.y,e.y,t.y),this.z=eO(this.z,e.z,t.z),this.w=eO(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=eO(this.x,e,t),this.y=eO(this.y,e,t),this.z=eO(this.z,e,t),this.w=eO(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eO(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wO=class extends SD{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yw,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new CO(0,0,e,t),this.scissorTest=!1,this.viewport=new CO(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new SO({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yw,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vO(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},TO=class extends wO{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},EO=class extends SO{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gw,this.minFilter=gw,this.wrapR=mw,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ek=class extends SO{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gw,this.minFilter=gw,this.wrapR=mw,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tk=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nk.setFromMatrixColumn(e,0).length(),i=1/nk.setFromMatrixColumn(e,1).length(),a=1/nk.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ik,e,ak)}lookAt(e,t,n){let r=this.elements;return ck.subVectors(e,t),ck.lengthSq()===0&&(ck.z=1),ck.normalize(),ok.crossVectors(n,ck),ok.lengthSq()===0&&(Math.abs(n.z)===1?ck.x+=1e-4:ck.z+=1e-4,ck.normalize(),ok.crossVectors(n,ck)),ok.normalize(),sk.crossVectors(ck,ok),r[0]=ok.x,r[4]=sk.x,r[8]=ck.x,r[1]=ok.y,r[5]=sk.y,r[9]=ck.y,r[2]=ok.z,r[6]=sk.z,r[10]=ck.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nk.set(r[0],r[1],r[2]).length(),o=nk.set(r[4],r[5],r[6]).length(),s=nk.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rk.copy(this);let c=1/a,l=1/o,u=1/s;return rk.elements[0]*=c,rk.elements[1]*=c,rk.elements[2]*=c,rk.elements[4]*=l,rk.elements[5]*=l,rk.elements[6]*=l,rk.elements[8]*=u,rk.elements[9]*=u,rk.elements[10]*=u,t.setFromRotationMatrix(rk),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mD,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mD,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nk=new Q,rk=new tk,ik=new Q(0,0,0),ak=new Q(1,1,1),ok=new Q,sk=new Q,ck=new Q,lk=new tk,uk=new aO,dk=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(eO(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-eO(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(eO(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-eO(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(eO(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-eO(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:yD(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lk.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lk,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uk.setFromEuler(this),this.setFromQuaternion(uk,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dk.DEFAULT_ORDER=`XYZ`;var fk=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pk=0,mk=new Q,hk=new aO,gk=new tk,_k=new Q,vk=new Q,yk=new Q,bk=new aO,xk=new Q(1,0,0),Sk=new Q(0,1,0),Ck=new Q(0,0,1),wk={type:`added`},Tk={type:`removed`},Ek={type:`childadded`,child:null},eA={type:`childremoved`,child:null},tA=!0,nA=!0,rA=class e extends SD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pk++}),this.uuid=ED(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new dk,r=new aO,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tk},normalMatrix:{value:new cO}}),this.matrix=new tk,this.matrixWorld=new tk,this.matrixAutoUpdate=tA,this.matrixWorldAutoUpdate=nA,this.matrixWorldNeedsUpdate=!1,this.layers=new fk,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hk.setFromAxisAngle(e,t),this.quaternion.multiply(hk),this}rotateOnWorldAxis(e,t){return hk.setFromAxisAngle(e,t),this.quaternion.premultiply(hk),this}rotateX(e){return this.rotateOnAxis(xk,e)}rotateY(e){return this.rotateOnAxis(Sk,e)}rotateZ(e){return this.rotateOnAxis(Ck,e)}translateOnAxis(e,t){return mk.copy(e).applyQuaternion(this.quaternion),this.position.add(mk.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xk,e)}translateY(e){return this.translateOnAxis(Sk,e)}translateZ(e){return this.translateOnAxis(Ck,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gk.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_k.copy(e):_k.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vk.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gk.lookAt(vk,_k,this.up):gk.lookAt(_k,vk,this.up),this.quaternion.setFromRotationMatrix(gk),r&&(gk.extractRotation(r.matrixWorld),hk.setFromRotationMatrix(gk),this.quaternion.premultiply(hk.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wk),Ek.child=e,this.dispatchEvent(Ek),Ek.child=null):Z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tk),eA.child=e,this.dispatchEvent(eA),eA.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gk.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gk.multiply(e.parent.matrixWorld)),e.applyMatrix4(gk),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wk),Ek.child=e,this.dispatchEvent(Ek),Ek.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vk,e,yk),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vk,bk,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bD(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),tA}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bD(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),tA=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bD(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),nA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bD(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),nA=e}};rA.DEFAULT_UP=new Q(0,1,0);var iA=class extends rA{constructor(){super(),this.isGroup=!0,this.type=`Group`}},aA={type:`move`},oA=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new iA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new iA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new iA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aA)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new iA;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sA={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},cA={h:0,s:0,l:0},lA={h:0,s:0,l:0};function uA(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var dA=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cD){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fO.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fO.workingColorSpace){return this.r=e,this.g=t,this.b=n,fO.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fO.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=eO(t,0,1),n=eO(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=uA(i,r,e+1/3),this.g=uA(i,r,e),this.b=uA(i,r,e-1/3)}return fO.colorSpaceToWorking(this,r),this}setStyle(e,t=cD){function n(t){t!==void 0&&parseFloat(t)<1&&yD(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:yD(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);yD(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cD){let n=sA[e.toLowerCase()];return n===void 0?yD(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pO(e.r),this.g=pO(e.g),this.b=pO(e.b),this}copyLinearToSRGB(e){return this.r=mO(e.r),this.g=mO(e.g),this.b=mO(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cD){return fO.workingToColorSpace(fA.copy(this),e),Math.round(eO(fA.r*255,0,255))*65536+Math.round(eO(fA.g*255,0,255))*256+Math.round(eO(fA.b*255,0,255))}getHexString(e=cD){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fO.workingColorSpace){fO.workingToColorSpace(fA.copy(this),t);let n=fA.r,r=fA.g,i=fA.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fO.workingColorSpace){return fO.workingToColorSpace(fA.copy(this),t),e.r=fA.r,e.g=fA.g,e.b=fA.b,e}getStyle(e=cD){fO.workingToColorSpace(fA.copy(this),e);let t=fA.r,n=fA.g,r=fA.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(cA),this.setHSL(cA.h+e,cA.s+t,cA.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cA),e.getHSL(lA),cA.s===0&&(cA.h=lA.h),lA.s===0&&(lA.h=cA.h);let n=tO(cA.h,lA.h,t),r=tO(cA.s,lA.s,t),i=tO(cA.l,lA.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fA=new dA;dA.NAMES=sA;var pA=class extends rA{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dk,this.environmentIntensity=1,this.environmentRotation=new dk,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mA=new Q,hA=new Q,gA=new Q,_A=new Q,vA=new Q,yA=new Q,bA=new Q,xA=new Q,SA=new Q,CA=new Q,wA=new CO,TA=new CO,EA=new CO,ej=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mA.subVectors(e,t),r.cross(mA);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mA.subVectors(r,t),hA.subVectors(n,t),gA.subVectors(e,t);let a=mA.dot(mA),o=mA.dot(hA),s=mA.dot(gA),c=hA.dot(hA),l=hA.dot(gA),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_A)!==null&&_A.x>=0&&_A.y>=0&&_A.x+_A.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_A)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_A.x),s.addScaledVector(a,_A.y),s.addScaledVector(o,_A.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wA.setScalar(0),TA.setScalar(0),EA.setScalar(0),wA.fromBufferAttribute(e,t),TA.fromBufferAttribute(e,n),EA.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wA,i.x),a.addScaledVector(TA,i.y),a.addScaledVector(EA,i.z),a}static isFrontFacing(e,t,n,r){return mA.subVectors(n,t),hA.subVectors(e,t),mA.cross(hA).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mA.subVectors(this.c,this.b),hA.subVectors(this.a,this.b),mA.cross(hA).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vA.subVectors(r,n),yA.subVectors(i,n),xA.subVectors(e,n);let s=vA.dot(xA),c=yA.dot(xA);if(s<=0&&c<=0)return t.copy(n);SA.subVectors(e,r);let l=vA.dot(SA),u=yA.dot(SA);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vA,a);CA.subVectors(e,i);let f=vA.dot(CA),p=yA.dot(CA);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yA,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bA.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bA,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vA,a).addScaledVector(yA,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tj=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rj.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rj.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rj.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rj):rj.fromBufferAttribute(r,t),rj.applyMatrix4(e.matrixWorld),this.expandByPoint(rj);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ij.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ij.copy(e.boundingBox)),ij.applyMatrix4(e.matrixWorld),this.union(ij)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,rj),rj.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dj),fj.subVectors(this.max,dj),aj.subVectors(e.a,dj),oj.subVectors(e.b,dj),sj.subVectors(e.c,dj),!gj(hj,aj,oj,sj,fj)))return!1;cj.subVectors(oj,aj),lj.subVectors(sj,oj),uj.subVectors(aj,sj);let t=[0,-cj.z,cj.y,0,-lj.z,lj.y,0,-uj.z,uj.y,cj.z,0,-cj.x,lj.z,0,-lj.x,uj.z,0,-uj.x,-cj.y,cj.x,0,-lj.y,lj.x,0,-uj.y,uj.x,0];return gj(t,aj,oj,sj,fj)?(pj.crossVectors(cj,lj),t=[pj.x,pj.y,pj.z],gj(t,aj,oj,sj,fj)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rj).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rj).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nj[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nj[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nj[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nj[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nj[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nj[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nj[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nj[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nj)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nj=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],rj=new Q,ij=new tj,aj=new Q,oj=new Q,sj=new Q,cj=new Q,lj=new Q,uj=new Q,dj=new Q,fj=new Q,pj=new Q,mj=new Q,hj=[1,0,0,0,1,0,0,0,1];function gj(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mj.fromArray(e,a);let o=i.x*Math.abs(mj.x)+i.y*Math.abs(mj.y)+i.z*Math.abs(mj.z),s=t.dot(mj),c=n.dot(mj),l=r.dot(mj);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _j=new Q,vj=new iO,yj=0,bj=class extends SD{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yj++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pD,this.updateRanges=[],this.gpuType=tT,this.version=0,this._normalizationScale=e===void 0?void 0:rO(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vj.fromBufferAttribute(this,t),vj.applyMatrix3(e),this.setXY(t,vj.x,vj.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_j.fromBufferAttribute(this,t),_j.applyMatrix3(e),this.setXYZ(t,_j.x,_j.y,_j.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_j.fromBufferAttribute(this,t),_j.applyMatrix4(e),this.setXYZ(t,_j.x,_j.y,_j.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_j.fromBufferAttribute(this,t),_j.applyNormalMatrix(e),this.setXYZ(t,_j.x,_j.y,_j.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_j.fromBufferAttribute(this,t),_j.transformDirection(e),this.setXYZ(t,_j.x,_j.y,_j.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rO(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rO(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},xj=class extends bj{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sj=class extends bj{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cj=class extends bj{constructor(e,t,n){super(new Float32Array(e),t,n)}},wj=new tj,Tj=new Q,Ej=new Q,eM=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wj.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tj.subVectors(e,this.center);let t=Tj.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tj,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ej.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tj.copy(e.center).add(Ej)),this.expandByPoint(Tj.copy(e.center).sub(Ej)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tM=0,nM=new tk,rM=new rA,iM=new Q,aM=new tj,oM=new tj,sM=new Q,cM=new Q,lM=new Q,uM=class e extends SD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=ED(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sj:xj)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cO().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nM.makeRotationFromQuaternion(e),this.applyMatrix4(nM),this}rotateX(e){return nM.makeRotationX(e),this.applyMatrix4(nM),this}rotateY(e){return nM.makeRotationY(e),this.applyMatrix4(nM),this}rotateZ(e){return nM.makeRotationZ(e),this.applyMatrix4(nM),this}translate(e,t,n){return nM.makeTranslation(e,t,n),this.applyMatrix4(nM),this}scale(e,t,n){return nM.makeScale(e,t,n),this.applyMatrix4(nM),this}lookAt(e){return rM.lookAt(e),rM.updateMatrix(),this.applyMatrix4(rM.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(iM).negate(),this.translate(iM.x,iM.y,iM.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cj(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&yD(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tj);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];aM.setFromBufferAttribute(n),this.morphTargetsRelative?(cM.addVectors(this.boundingBox.min,aM.min),lM.addVectors(this.boundingBox.max,aM.max),this.boundingBox.expandByPoint(cM),this.boundingBox.expandByPoint(lM)):(this.boundingBox.expandByPoint(aM.min),this.boundingBox.expandByPoint(aM.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eM);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(aM.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oM.setFromBufferAttribute(n),this.morphTargetsRelative?(cM.addVectors(aM.min,oM.min),lM.addVectors(aM.max,oM.max),aM.expandByPoint(cM),aM.expandByPoint(lM)):(aM.expandByPoint(oM.min),aM.expandByPoint(oM.max))}aM.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sM.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sM));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sM.fromBufferAttribute(a,t),o&&(iM.fromBufferAttribute(e,t),sM.add(iM)),r=Math.max(r,n.distanceToSquared(sM))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bj(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new iO,p=new iO,m=new iO,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bj(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sM.fromBufferAttribute(e,t),sM.normalize(),e.setXYZ(t,sM.x,sM.y,sM.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bj(a,r,i)}if(this.index===null)return yD(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dM=new Q,fM=new Q,pM=new cO,mM=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dM.subVectors(n,t).cross(fM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(dM),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pM.getNormalMatrix(e),r=this.coplanarPoint(dM).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hM=0,gM=class extends SD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=ED(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dA(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fD,this.stencilZFail=fD,this.stencilZPass=fD,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yD(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?yD(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dA().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mM().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new iO().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new iO().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_M=new Q,vM=new Q,yM=new Q,bM=new Q,xM=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_M)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_M.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_M.copy(this.origin).addScaledVector(this.direction,t),_M.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vM.copy(e).add(t).multiplyScalar(.5),yM.copy(t).sub(e).normalize(),bM.copy(this.origin).sub(vM);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yM),o=bM.dot(this.direction),s=-bM.dot(yM),c=bM.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vM).addScaledVector(yM,d),f}intersectSphere(e,t){if(e.radius<0)return null;_M.subVectors(e.center,this.origin);let n=_M.dot(this.direction),r=_M.dot(_M)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_M)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,I=j-P*N,L=M-F*N,R=I*ie-L*re,z=te*L-ne*I,ae=re*ne-ie*te;if(r){if(R<0||z<0||ae<0)return null}else if((R<0||z<0||ae<0)&&(R>0||z>0||ae>0))return null;let oe=R+z+ae;if(oe===0)return null;let B=ee*(R*D+z*A+ae*N);return(oe>0?B<0:B>0)?null:this.at(B/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},SM=class extends gM{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new dA(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dk,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},CM=new tk,wM=new xM,TM=new eM,EM=new Q,eN=new Q,tN=new Q,nN=new Q,rN=new Q,iN=new Q,aN=new Q,oN=new iO,sN=new iO,cN=new iO,lN=new CO,uN=new CO,dN=new Q,fN=new Q,pN=class extends rA{constructor(e=new uM,t=new SM){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uN.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lN.fromBufferAttribute(a[e],t),o?uN.addScaledVector(lN,r):uN.addScaledVector(lN.sub(n),r))}n.add(uN)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),TM.copy(n.boundingSphere),TM.applyMatrix4(i),wM.copy(e.ray).recast(e.near),TM.containsPoint(wM.origin)===!1&&(wM.intersectSphere(TM,EM)===null||wM.origin.distanceToSquared(EM)>(e.far-e.near)**2)||(CM.copy(i).invert(),wM.copy(e.ray).applyMatrix4(CM),(n.boundingBox===null||wM.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wM)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mN(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mN(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mN(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mN(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mN(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,eN),e.getVertexAttribute(`position`,c,tN),e.getVertexAttribute(`position`,l,nN);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fN.copy(s),fN.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fN);return c<n.near||c>n.far?null:{distance:c,point:fN.clone(),object:e}}(e,t,n,r,eN,tN,nN,dN);if(u){let t=new Q;ej.getBarycoord(dN,eN,tN,nN,t),i&&(e.getVertexAttribute(`uv`,s,oN),e.getVertexAttribute(`uv`,c,sN),e.getVertexAttribute(`uv`,l,cN),u.uv=new iO().addScaledVector(oN,t.x).addScaledVector(sN,t.y).addScaledVector(cN,t.z)),a&&(e.getVertexAttribute(`uv1`,s,oN),e.getVertexAttribute(`uv1`,c,sN),e.getVertexAttribute(`uv1`,l,cN),u.uv1=new iO().addScaledVector(oN,t.x).addScaledVector(sN,t.y).addScaledVector(cN,t.z)),o&&(e.getVertexAttribute(`normal`,s,rN),e.getVertexAttribute(`normal`,c,iN),e.getVertexAttribute(`normal`,l,aN),u.normal=new Q().addScaledVector(rN,t.x).addScaledVector(iN,t.y).addScaledVector(aN,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Q,materialIndex:0};ej.getNormal(eN,tN,nN,n.normal),u.face=n,u.barycoord=t}return u}var hN=class extends SO{constructor(e=null,t=1,n=1,r,i,a,o,s,c=gw,l=gw,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gN=new eM,_N=new iO(.5,.5),vN=new Q,yN=class{constructor(e=new mM,t=new mM,n=new mM,r=new mM,i=new mM,a=new mM){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mD,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gN.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gN.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gN)}intersectsSprite(e){return gN.center.set(0,0,0),gN.radius=.7071067811865476+_N.distanceTo(e.center),gN.applyMatrix4(e.matrixWorld),this.intersectsSphere(gN)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vN.x=r.normal.x>0?e.max.x:e.min.x,vN.y=r.normal.y>0?e.max.y:e.min.y,vN.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vN)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bN=new tk,xN=class e{constructor(){this.coordinateSystem=mD,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bN.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yN),n[e].setFromProjectionMatrix(bN,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yN),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},SN=class extends gM{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new dA(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},CN=new tk,wN=new xM,TN=new eM,EN=new Q,eP=class extends rA{constructor(e=new uM,t=new SN){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),TN.copy(n.boundingSphere),TN.applyMatrix4(r),TN.radius+=i,e.ray.intersectsSphere(TN)===!1)return;CN.copy(r).invert(),wN.copy(e.ray).applyMatrix4(CN);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);EN.fromBufferAttribute(l,n),tP(EN,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)EN.fromBufferAttribute(l,a),tP(EN,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tP(e,t,n,r,i,a,o){let s=wN.distanceSqToPoint(e);if(s<n){let n=new Q;wN.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nP=class extends SO{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rP=class extends SO{constructor(e,t,n=eT,r,i,a,o=gw,s=gw,c,l=dT,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vO(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iP=class extends rP{constructor(e,t=eT,n=301,r,i,a=gw,o=gw,s,c=dT){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aP=class extends SO{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oP=class e extends uM{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cj(c,3)),this.setAttribute(`normal`,new Cj(l,3)),this.setAttribute(`uv`,new Cj(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sP=class e extends uM{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cj(p,3)),this.setAttribute(`normal`,new Cj(m,3)),this.setAttribute(`uv`,new Cj(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cP=class e extends uM{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Q,d=new Q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cj(p,3)),this.setAttribute(`normal`,new Cj(m,3)),this.setAttribute(`uv`,new Cj(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function lP(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dP(i))i.isRenderTargetTexture?(yD(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dP(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uP(e){let t={};for(let n=0;n<e.length;n++){let r=lP(e[n]);for(let e in r)t[e]=r[e]}return t}function dP(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fP(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fO.workingColorSpace}var pP={clone:lP,merge:uP},mP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gP=class extends gM{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mP,this.fragmentShader=hP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lP(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new dA().setHex(r.value);break;case`v2`:this.uniforms[n].value=new iO().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new CO().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cO().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tk().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_P=class extends gP{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vP=class extends gM{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new dA(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new iO(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dk,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yP=class extends vP{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new iO(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new dA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return eO(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bD(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bD(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bP=class extends gM{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=sD,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xP=class extends gM{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function SP(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function CP(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wP=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},TP=class extends wP{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iD,endingEnd:iD}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case aD:i=e,o=2*t-n;break;case oD:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case aD:a=e,s=2*n-t;break;case oD:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},EP=class extends wP{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},eF=class extends wP{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tF=class extends wP{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=iF(n,t,g,y,r);i[p]=nF(x,o,_,b,m)}return i}};function nF(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rF(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function iF(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nF(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rF(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var aF=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=SP(t,this.TimeBufferType),this.values=SP(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:SP(e.times,Array),values:SP(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),CP(e.settings)&&(n.settings={inTangents:SP(e.settings.inTangents,Array),outTangents:SP(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eF(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new EP(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new TP(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tF(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eD:t=this.InterpolantFactoryMethodDiscrete;break;case tD:t=this.InterpolantFactoryMethodLinear;break;case nD:t=this.InterpolantFactoryMethodSmooth;break;case rD:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return yD(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eD;case this.InterpolantFactoryMethodLinear:return tD;case this.InterpolantFactoryMethodSmooth:return nD;case this.InterpolantFactoryMethodBezier:return rD}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;CP(this.settings)&&(oF(this.settings.inTangents,e),oF(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;CP(this.settings)&&(sF(this.settings.inTangents,e),sF(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&function(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nD,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,CP(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function oF(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sF(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}aF.prototype.ValueTypeName=``,aF.prototype.TimeBufferType=Float32Array,aF.prototype.ValueBufferType=Float32Array,aF.prototype.DefaultInterpolation=tD;var cF=class extends aF{constructor(e,t,n){super(e,t,n)}};cF.prototype.ValueTypeName=`bool`,cF.prototype.ValueBufferType=Array,cF.prototype.DefaultInterpolation=eD,cF.prototype.InterpolantFactoryMethodLinear=void 0,cF.prototype.InterpolantFactoryMethodSmooth=void 0;var lF=class extends aF{constructor(e,t,n,r){super(e,t,n,r)}};lF.prototype.ValueTypeName=`color`;var uF=class extends aF{constructor(e,t,n,r){super(e,t,n,r)}};uF.prototype.ValueTypeName=`number`;var dF=class extends wP{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)aO.slerpFlat(i,0,a,c-o,a,c,s);return i}},fF=class extends aF{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dF(this.times,this.values,this.getValueSize(),e)}};fF.prototype.ValueTypeName=`quaternion`,fF.prototype.InterpolantFactoryMethodSmooth=void 0;var pF=class extends aF{constructor(e,t,n){super(e,t,n)}};pF.prototype.ValueTypeName=`string`,pF.prototype.ValueBufferType=Array,pF.prototype.DefaultInterpolation=eD,pF.prototype.InterpolantFactoryMethodLinear=void 0,pF.prototype.InterpolantFactoryMethodSmooth=void 0;var mF=class extends aF{constructor(e,t,n,r){super(e,t,n,r)}};mF.prototype.ValueTypeName=`vector`;var hF=new Q,gF=new aO,_F=new Q,vF=class extends rA{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tk,this.projectionMatrix=new tk,this.projectionMatrixInverse=new tk,this.coordinateSystem=mD,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hF,gF,_F),_F.x===1&&_F.y===1&&_F.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hF,gF,_F.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hF,gF,_F),_F.x===1&&_F.y===1&&_F.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hF,gF,_F.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yF=new Q,bF=new iO,xF=new iO,SF=class extends vF{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=TD*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wD*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return TD*2*Math.atan(Math.tan(wD*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yF.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yF.x,yF.y).multiplyScalar(-e/yF.z),yF.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yF.x,yF.y).multiplyScalar(-e/yF.z)}getViewSize(e,t){return this.getViewBounds(e,bF,xF),t.subVectors(xF,bF)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wD*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},CF=class extends vF{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wF=-90,TF=1,EF=class extends rA{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new SF(wF,TF,e,t);r.layers=this.layers,this.add(r);let i=new SF(wF,TF,e,t);i.layers=this.layers,this.add(i);let a=new SF(wF,TF,e,t);a.layers=this.layers,this.add(a);let o=new SF(wF,TF,e,t);o.layers=this.layers,this.add(o);let s=new SF(wF,TF,e,t);s.layers=this.layers,this.add(s);let c=new SF(wF,TF,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eI=class extends SF{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tI=RegExp(`[\\[\\]\\.:\\/]`,`g`),nI=`[^\\[\\]\\.:\\/]`,rI=`((?:WC+[\\/:])*)`.replace(`WC`,nI),iI=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nI),aI=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nI),oI=RegExp(`^`+rI+`([^\\[\\]:\\/]+)?`+iI+aI+`$`),sI=[`material`,`materials`,`bones`,`map`],cI=[`__proto__`,`constructor`,`prototype`],lI=class{constructor(e,t,n){let r=n||uI.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uI=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tI,``)}static parseTrackName(e){let t=oI.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sI.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){yD(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cI.includes(r)||cI.includes(n.objectIndex)||cI.includes(i)||cI.includes(a)){Z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uI.Composite=lI,uI.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uI.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uI.prototype.GetterByBindingType=[uI.prototype._getValue_direct,uI.prototype._getValue_array,uI.prototype._getValue_arrayElement,uI.prototype._getValue_toArray],uI.prototype.SetterByBindingTypeAndVersioning=[[uI.prototype._setValue_direct,uI.prototype._setValue_direct_setNeedsUpdate,uI.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uI.prototype._setValue_array,uI.prototype._setValue_array_setNeedsUpdate,uI.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uI.prototype._setValue_arrayElement,uI.prototype._setValue_arrayElement_setNeedsUpdate,uI.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uI.prototype._setValue_fromArray,uI.prototype._setValue_fromArray_setNeedsUpdate,uI.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dI=new tk,fI=class{constructor(e,t,n=0,r=1/0){this.ray=new xM(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fk,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dI.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dI),this}intersectObject(e,t=!0,n=[]){return mI(e,this,n,t),n.sort(pI),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mI(e[r],this,n,t);return n.sort(pI),n}};function pI(e,t){return e.distance-t.distance}function mI(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mI(r[e],t,n,!0)}}function hI(e,t,n,r){let i=function(e){switch(e){case Sw:case Cw:return{byteLength:1,components:1};case Tw:case ww:case nT:return{byteLength:2,components:1};case rT:case iT:return{byteLength:2,components:4};case eT:case Ew:case tT:return{byteLength:4,components:1};case oT:case sT:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case cT:return e*t;case pT:case mT:return e*t/i.components*i.byteLength;case hT:case gT:return e*t*2/i.components*i.byteLength;case lT:return e*t*3/i.components*i.byteLength;case uT:case _T:return e*t*4/i.components*i.byteLength;case vT:case yT:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bT:case xT:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case CT:case TT:return Math.max(e,16)*Math.max(t,8)/4;case ST:case wT:return Math.max(e,8)*Math.max(t,8)/2;case ET:case eE:case nE:case rE:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tE:case iE:case aE:case oE:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sE:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cE:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lE:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case uE:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dE:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fE:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pE:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mE:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hE:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gE:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _E:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vE:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yE:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bE:case xE:case SE:return Math.ceil(e/4)*Math.ceil(t/4)*16;case CE:case wE:return Math.ceil(e/4)*Math.ceil(t/4)*8;case TE:case EE:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?yD(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gI(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _I(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var vI={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yI=class extends TO{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nP(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new oP(5,5,5),i=new gP({name:`CubemapFromEquirect`,uniforms:lP(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pN(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=yw),new EF(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bI=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new EF(1,10,null),this._boxMesh=new pN(new oP(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wI(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=CI(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wI(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=CI(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xI(e,t,n){return new yI(e,{minFilter:xw,generateMipmaps:t,type:nT,colorSpace:lD,depthBuffer:n})}function SI(e,t,n){return new gP({name:e,uniforms:t,vertexShader:vI.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function CI(e){return SI(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wI(e){return SI(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var TI=256,EI=256,eL=512,tL=class{constructor(e){this._cubeMapGenerator=new bI(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nO(6/i),16),TI),o=Math.min(2*a,EI),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xI(a,!1,!1),n.texture.minFilter=yw);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=SI(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nO(n),EI),eL);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xI(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new dA(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cO},alphaMap:{value:null},alphaMapTransform:{value:new cO},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cO}},envmap:{envMap:{value:null},envMapRotation:{value:new cO},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cO}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cO}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cO},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cO},normalScale:{value:new iO(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cO},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cO}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cO}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cO}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dA(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dA(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cO},alphaTest:{value:0},uvTransform:{value:new cO}},sprite:{diffuse:{value:new dA(0xffffff)},opacity:{value:1},center:{value:new iO(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cO},alphaMap:{value:null},alphaMapTransform:{value:new cO},alphaTest:{value:0}}},nL={basic:{uniforms:uP([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:vI.meshbasic_vert,fragmentShader:vI.meshbasic_frag},lambert:{uniforms:uP([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new dA(0)},envMapIntensity:{value:1}}]),vertexShader:vI.meshlambert_vert,fragmentShader:vI.meshlambert_frag},phong:{uniforms:uP([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new dA(0)},specular:{value:new dA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vI.meshphong_vert,fragmentShader:vI.meshphong_frag},standard:{uniforms:uP([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new dA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vI.meshphysical_vert,fragmentShader:vI.meshphysical_frag},toon:{uniforms:uP([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new dA(0)}}]),vertexShader:vI.meshtoon_vert,fragmentShader:vI.meshtoon_frag},matcap:{uniforms:uP([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:vI.meshmatcap_vert,fragmentShader:vI.meshmatcap_frag},points:{uniforms:uP([$.points,$.fog]),vertexShader:vI.points_vert,fragmentShader:vI.points_frag},dashed:{uniforms:uP([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vI.linedashed_vert,fragmentShader:vI.linedashed_frag},depth:{uniforms:uP([$.common,$.displacementmap]),vertexShader:vI.depth_vert,fragmentShader:vI.depth_frag},normal:{uniforms:uP([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:vI.meshnormal_vert,fragmentShader:vI.meshnormal_frag},sprite:{uniforms:uP([$.sprite,$.fog]),vertexShader:vI.sprite_vert,fragmentShader:vI.sprite_frag},background:{uniforms:{uvTransform:{value:new cO},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vI.background_vert,fragmentShader:vI.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cO}},vertexShader:vI.backgroundCube_vert,fragmentShader:vI.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vI.cube_vert,fragmentShader:vI.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vI.equirect_vert,fragmentShader:vI.equirect_frag},distance:{uniforms:uP([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vI.distance_vert,fragmentShader:vI.distance_frag},shadow:{uniforms:uP([$.lights,$.fog,{color:{value:new dA(0)},opacity:{value:1}}]),vertexShader:vI.shadow_vert,fragmentShader:vI.shadow_frag}};nL.physical={uniforms:uP([nL.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cO},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cO},clearcoatNormalScale:{value:new iO(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cO},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cO},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cO},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cO},sheen:{value:0},sheenColor:{value:new dA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cO},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cO},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cO},transmissionSamplerSize:{value:new iO},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cO},attenuationDistance:{value:0},attenuationColor:{value:new dA(0)},specularColor:{value:new dA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cO},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cO},anisotropyVector:{value:new iO},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cO}}]),vertexShader:vI.meshphysical_vert,fragmentShader:vI.meshphysical_frag};var rL={r:0,b:0,g:0},iL=new tk,aL=new cO;aL.set(-1,0,0,0,1,0,0,0,1);function oL(e,t,n,r,i,a){let o=new dA(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tL(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rL,fP(e)),n.buffers.color.setClear(rL.r,rL.g,rL.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new pN(new oP(1,1,1),new gP({name:`BackgroundCubeMaterial`,uniforms:lP(nL.backgroundCube.uniforms),vertexShader:nL.backgroundCube.vertexShader,fragmentShader:nL.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(iL.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(aL),l.material.toneMapped=fO.getTransfer(i.colorSpace)!==dD,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pN(new sP(2,2),new gP({name:`BackgroundMaterial`,uniforms:lP(nL.background.uniforms),vertexShader:nL.background.vertexShader,fragmentShader:nL.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fO.getTransfer(i.colorSpace)!==dD,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sL(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cL(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lL(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(yD(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&yD(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&yD(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uL(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mM,s=new cO,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dL=256,fL=3,pL=20,mL=256,hL=16,gL=3,_L=new Q,vL=new dA,yL=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bI(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_L}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vL));let h=new EF(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dL,nO(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dL:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xI(e,!1,!1),n=Math.log2(e)-fL;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xI(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=SI(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mL}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=SI(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hL}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hL);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gL)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mL*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SI(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pL}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bL(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yL(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new yL(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yI(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xL(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bD(`WebGLRenderer: `+e+` extension not supported.`),t}}}function SL(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sj:xj)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function CL(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wL(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Z(`WebGLInfo: Unknown draw mode:`,r)}}}}function TL(e,t,n){let r=new WeakMap,i=new CO;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new EO(h,p,m,u);g.type=tT,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new iO(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function EL(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eR={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tR(e,t,n,r,i,a){let o=new TO(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uM;u.setAttribute(`position`,new Cj([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cj([0,2,0,0,2,0],2));let d=new _P({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new pN(u,d),p=new CF(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new TO(t,n,{type:nT,depthBuffer:!1,stencilBuffer:!1}),c=new TO(t,n,{type:nT,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rP(t,n),a===!0&&(l.format=fT,l.type=aT)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fO.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eR[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nR=new SO,rR=new rP(1,1),iR=new iP(1),aR=new EO,oR=new ek,sR=new nP,cR=[],lR=[],uR=new Float32Array(16),dR=new Float32Array(9),fR=new Float32Array(4);function pR(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cR[i];if(a===void 0&&(a=new Float32Array(i),cR[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mR(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hR(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gR(e,t){let n=lR[t];n===void 0&&(n=new Int32Array(t),lR[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _R(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mR(n,t))return;e.uniform2fv(this.addr,t),hR(n,t)}}function yR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mR(n,t))return;e.uniform3fv(this.addr,t),hR(n,t)}}function bR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mR(n,t))return;e.uniform4fv(this.addr,t),hR(n,t)}}function xR(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mR(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hR(n,t)}else{if(mR(n,r))return;fR.set(r),e.uniformMatrix2fv(this.addr,!1,fR),hR(n,r)}}function SR(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mR(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hR(n,t)}else{if(mR(n,r))return;dR.set(r),e.uniformMatrix3fv(this.addr,!1,dR),hR(n,r)}}function CR(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mR(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hR(n,t)}else{if(mR(n,r))return;uR.set(r),e.uniformMatrix4fv(this.addr,!1,uR),hR(n,r)}}function wR(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function TR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mR(n,t))return;e.uniform2iv(this.addr,t),hR(n,t)}}function ER(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mR(n,t))return;e.uniform3iv(this.addr,t),hR(n,t)}}function ez(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mR(n,t))return;e.uniform4iv(this.addr,t),hR(n,t)}}function tz(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nz(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mR(n,t))return;e.uniform2uiv(this.addr,t),hR(n,t)}}function rz(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mR(n,t))return;e.uniform3uiv(this.addr,t),hR(n,t)}}function iz(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mR(n,t))return;e.uniform4uiv(this.addr,t),hR(n,t)}}function az(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oz(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?az(rR):nR,n.setTexture2D(t||a,i)}function sz(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oR,i)}function cz(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?az(iR):sR,n.setTextureCube(t||a,i)}function lz(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||aR,i)}function uz(e,t){e.uniform1fv(this.addr,t)}function dz(e,t){let n=pR(t,this.size,2);e.uniform2fv(this.addr,n)}function fz(e,t){let n=pR(t,this.size,3);e.uniform3fv(this.addr,n)}function pz(e,t){let n=pR(t,this.size,4);e.uniform4fv(this.addr,n)}function mz(e,t){let n=pR(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hz(e,t){let n=pR(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gz(e,t){let n=pR(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _z(e,t){e.uniform1iv(this.addr,t)}function vz(e,t){e.uniform2iv(this.addr,t)}function yz(e,t){e.uniform3iv(this.addr,t)}function bz(e,t){e.uniform4iv(this.addr,t)}function xz(e,t){e.uniform1uiv(this.addr,t)}function Sz(e,t){e.uniform2uiv(this.addr,t)}function Cz(e,t){e.uniform3uiv(this.addr,t)}function wz(e,t){e.uniform4uiv(this.addr,t)}function Tz(e,t,n){let r=this.cache,i=t.length,a=gR(n,i),o;mR(r,a)||(e.uniform1iv(this.addr,a),hR(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?az(rR):nR;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ez(e,t,n){let r=this.cache,i=t.length,a=gR(n,i);mR(r,a)||(e.uniform1iv(this.addr,a),hR(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oR,a[e])}function eB(e,t,n){let r=this.cache,i=t.length,a=gR(n,i),o;mR(r,a)||(e.uniform1iv(this.addr,a),hR(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?az(iR):sR;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tB(e,t,n){let r=this.cache,i=t.length,a=gR(n,i);mR(r,a)||(e.uniform1iv(this.addr,a),hR(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||aR,a[e])}var nB=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _R;case 35664:return vR;case 35665:return yR;case 35666:return bR;case 35674:return xR;case 35675:return SR;case 35676:return CR;case 5124:case 35670:return wR;case 35667:case 35671:return TR;case 35668:case 35672:return ER;case 35669:case 35673:return ez;case 5125:return tz;case 36294:return nz;case 36295:return rz;case 36296:return iz;case 35678:case 36198:case 36298:case 36306:case 35682:return oz;case 35679:case 36299:case 36307:return sz;case 35680:case 36300:case 36308:case 36293:return cz;case 36289:case 36303:case 36311:case 36292:return lz}}(t.type)}},rB=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return uz;case 35664:return dz;case 35665:return fz;case 35666:return pz;case 35674:return mz;case 35675:return hz;case 35676:return gz;case 5124:case 35670:return _z;case 35667:case 35671:return vz;case 35668:case 35672:return yz;case 35669:case 35673:return bz;case 5125:return xz;case 36294:return Sz;case 36295:return Cz;case 36296:return wz;case 35678:case 36198:case 36298:case 36306:case 35682:return Tz;case 35679:case 36299:case 36307:return Ez;case 35680:case 36300:case 36308:case 36293:return eB;case 36289:case 36303:case 36311:case 36292:return tB}}(t.type)}},iB=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},aB=/(\w+)(\])?(\[|\.)?/g;function oB(e,t){e.seq.push(t),e.map[t.id]=t}function sB(e,t,n){let r=e.name,i=r.length;for(aB.lastIndex=0;;){let a=aB.exec(r),o=aB.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){oB(n,l===void 0?new nB(s,e,t):new rB(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new iB(s),oB(n,e)),n=e}}}var cB=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);sB(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lB(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var uB=37297,dB=0,fB=new cO;function pB(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var mB={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hB=new Q;function gB(e){return e!==``}function _B(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vB(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yB=/^[ \t]*#include +<([\w\d./]+)>/gm;function bB(e){return e.replace(yB,xB)}function xB(e,t){let n=vI[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bB(n)}var SB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function CB(e){return e.replace(SB,wB)}function wB(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function TB(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var EB={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},eV={302:`ENVMAP_MODE_REFRACTION`},tV={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nV(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return EB[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:eV[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:tV[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gB).join(`
`)}(n),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gB).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gB).join(`
`)).length>0&&(g+=`
`)):(h=[TB(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gB).join(`
`),g=[TB(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vI.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mB[t];return n===void 0?(yD(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vI.colorspace_pars_fragment,function(e,t){let n=function(e){fO._getMatrix(fB,fO.workingColorSpace,e);let t=`mat3( ${fB.elements.map(e=>e.toFixed(4))} )`;switch(fO.getTransfer(e)){case uD:return[t,`LinearTransferOETF`];case dD:return[t,`sRGBTransferOETF`];default:return yD(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fO.getLuminanceCoefficients(hB),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hB.x.toFixed(4)}, ${hB.y.toFixed(4)}, ${hB.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gB).join(`
`)),o=bB(o),o=_B(o,n),o=vB(o,n),s=bB(s),s=_B(s,n),s=vB(s,n),o=CB(o),s=CB(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lB(i,i.VERTEX_SHADER,v),x=lB(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pB(i,b,`vertex`),n=pB(i,x,`fragment`);Z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):yD(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new cB(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,uB)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dB++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rV=0,iV=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new aV(e),t.set(e,n)),n}},aV=class{constructor(e){this.id=rV++,this.code=e,this.usedTimes=0}};function oV(e,t,n,r,i,a){let o=new fk,s=new iV,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&yD(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=nL[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,R=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,B=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,V=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=oe&&!!i.anisotropyMap,pe=B&&!!i.clearcoatMap,me=B&&!!i.clearcoatNormalMap,he=B&&!!i.clearcoatRoughnessMap,ge=se&&!!i.diffuseRoughnessMap,H=le&&!!i.iridescenceMap,U=le&&!!i.iridescenceThicknessMap,_e=ue&&!!i.sheenColorMap,ve=ue&&!!i.sheenRoughnessMap,W=!!i.specularMap,ye=!!i.specularColorMap,G=!!i.specularIntensityMap,K=de&&!!i.transmissionMap,be=de&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,Ee=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let et=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,tt={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fO.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?et.length-1:null,envMapSize:te?et[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:L,emissiveMap:R,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:fe,clearcoat:B,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:se,diffuseRoughnessMap:ge,dispersion:ce,retroreflection:V,iridescence:le,iridescenceMap:H,iridescenceThicknessMap:U,sheen:ue,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:W,specularColorMap:ye,specularIntensityMap:G,transmission:de,transmissionMap:K,thicknessMap:be,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:H&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(i.sheenRoughnessMap.channel),specularMapUv:W&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:G&&p(i.specularIntensityMap.channel),transmissionMapUv:K&&p(i.transmissionMap.channel),thicknessMapUv:be&&p(i.thicknessMap.channel),alphaMapUv:Se&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Se),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&fO.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&fO.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(function(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}(t,e),function(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nL[t];n=pP.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new nV(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sV(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cV(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lV(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uV(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cV),r.length>1&&r.sort(t||lV),i.length>1&&i.sort(t||lV)}}}function dV(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uV,e.set(t,[i])):n>=r.length?(i=new uV,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fV(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new dA};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new dA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new dA,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new dA,groundColor:new dA};break;case`RectAreaLight`:n={color:new dA,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}var pV=0;function mV(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hV(e){let t=new fV,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new iO};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new iO,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Q,a=new tk,o=new tk;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(mV);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pV++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gV(e){let t=new hV(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _V(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gV(e),t.set(n,[a])):r>=i.length?(a=new gV(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var vV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yV=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bV=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],xV=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],SV=new tk,CV=new Q,wV=new Q;function TV(e,t,n){let r=new yN,i=new iO,a=new iO,o=new CO,s=new bP,c=new xP,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gP({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new iO},radius:{value:4}},vertexShader:vV,fragmentShader:yV}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new uM;m.setAttribute(`position`,new bj(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new pN(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(yD(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){yD(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){yD(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new TO(i.x,i.y,{format:hT,type:nT,minFilter:yw,magFilter:yw,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rP(i.x,i.y,tT),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=dT,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=gw,d.map.depthTexture.magFilter=gw}else l.isPointLight?(d.map=new yI(i.x),d.map.depthTexture=new iP(i.x,eT)):(d.map=new TO(i.x,i.y),d.map.depthTexture=new rP(i.x,i.y,eT)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=dT,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=yw,d.map.depthTexture.magFilter=yw):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=gw,d.map.depthTexture.magFilter=gw);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),CV.setFromMatrixPosition(l.matrixWorld),e.position.copy(CV),wV.copy(e.position),wV.add(bV[t]),e.up.copy(xV[t]),e.lookAt(wV),e.updateMatrixWorld(),n.makeTranslation(-CV.x,-CV.y,-CV.z),SV.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(SV,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new TO(i.x,i.y,{format:hT,type:nT}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function EV(e,t){let n=new function(){let t=!1,n=new CO,r=null,i=new CO(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xD[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new dA(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new CO().fromArray(F),ne=new CO().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),oe(!1),B(1),I(e.CULL_FACE),ae(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(R[n],R[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function B(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:B,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Z(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new dA(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function eH(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new iO,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):hD(`canvas`)}function v(e,t,n){let r=1,i=V(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),yD(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&yD(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];yD(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||yD(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?uD:fO.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,yD(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)yD(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)yD(`WebGLRenderer: Texture marked for update but image is incomplete`);else{I(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fO.getPrimaries(fO.workingColorSpace),r=o.colorSpace===``?null:fO.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===fT,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?yD(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=V(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[pw]:e.REPEAT,[mw]:e.CLAMP_TO_EDGE,[hw]:e.MIRRORED_REPEAT},ee={[gw]:e.NEAREST,[_w]:e.NEAREST_MIPMAP_NEAREST,[vw]:e.NEAREST_MIPMAP_LINEAR,[yw]:e.LINEAR,[bw]:e.LINEAR_MIPMAP_NEAREST,[xw]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bD(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=gw,s=s!==1003&&s!==1006&&a.mipmaps.length>0?_w:gw),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fO.getPrimaries(fO.workingColorSpace),r=o.colorSpace===``?null:fO.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===fT,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hI(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else yD(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?yD(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hI(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=V(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=V(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function L(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,B(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function z(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=B(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)z(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?z(i.__webglFramebuffer[0],t,0):z(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),R(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),R(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let oe=[];function B(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fO.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&yD(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Z(`WebGLTextures: Unsupported texture color space:`,n)),t}function V(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&yD(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&L(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=B(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),R(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)L(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else L(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),L(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)L(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else L(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=L,this.useMultisampledRTT=se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function tH(e,t){return{convert:function(n,r=``){let i,a=fO.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var nH=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rH=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,iH=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aP(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gP({vertexShader:nH,fragmentShader:rH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pN(new sP(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},aH=class extends SD{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new iH,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new iO,C=null,w=null,T=new SF;T.viewport=new CO;let E=new SF;E.viewport=new CO;let D=[T,E],O=new eI,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new oA,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new oA,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new oA,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&yD(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&yD(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?fT:dT,a=_.stencil?aT:eT);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new TO(d.textureWidth,d.textureHeight,{format:uT,type:Sw,depthTexture:new rP(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new TO(f.framebufferWidth,f.framebufferHeight,{format:uT,type:Sw,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=TD*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new gI;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new SF,o.layers.enable(n),o.viewport=new CO,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new aP,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},oH=new tk,sH=new cO;sH.set(-1,0,0,0,1,0,0,0,1);function cH(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(oH.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sH),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fP(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function lH(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?yD(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):yD(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var uH=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dH=null,fH=class{constructor(e={}){let{canvas:t=function(){let e=hD(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sw}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([_T,gT,mT]),g=new Set([Sw,eT,Tw,aT,rT,iT]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=cD;let j=0,M=0,N=null,P=-1,F=null,ee=new CO,te=new CO,ne=null,re=new dA(0),ie=0,I=t.width,L=t.height,R=1,z=null,ae=null,oe=new CO(0,0,I,L),B=new CO(0,0,I,L),se=!1,ce=new yN,V=new xN,le=!1,ue=!1,de=new tk,fe=new Q,pe=new CO,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?R:1}let H=n;function U(e,n){return t.getContext(e,n)}let _e,ve,W,ye,G,K,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),H===null){let t=`webgl2`;if((H=U(t,e))===null)throw U(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),Z(`WebGLRenderer: `+e.message),e}function ut(){_e=new xL(H),_e.init(),st=new tH(H,_e),ve=new lL(H,_e,e,st),W=new EV(H,_e),ve.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),ye=new wL(H),G=new sV,K=new eH(H,_e,W,G,ve,st,ye),be=new bL(T),xe=new _I(H),ct=new sL(H,xe),Se=new SL(H,xe,ye,ct),Ce=new EL(H,Se,xe,ct,ye),it=new TL(H,ve,K),tt=new uL(G),we=new oV(T,be,_e,ve,ct,tt),Te=new cH(T,G),Ee=new dV,et=new _V(_e),rt=new oL(T,be,W,Ce,p,s),nt=new TV(T,Ce,ve),lt=new lH(H,ye,ve,W),at=new cL(H,_e,ye),ot=new CL(H,_e,ye),ye.programs=we.programs,T.capabilities=ve,T.extensions=_e,T.properties=G,T.renderLists=Ee,T.shadowMap=nt,T.state=W,T.info=ye}m!==1009&&(w=new tR(m,t.width,t.height,o,r,i));let dt=new aH(T,H);function ft(e){e.preventDefault(),_D(`WebGLRenderer: Context Lost.`),E=!0}function pt(){_D(`WebGLRenderer: Context Restored.`),E=!1;let e=ye.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;ut(),ye.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function mt(e){Z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){we.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&we.releaseShaderCache(e)})(e),G.remove(e)}(t)}function gt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),le===!0&&tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,en(e,t,r),e.side=0,e.needsUpdate=!0,en(e,t,r),e.side=2):en(e,t,r)}this.xr=dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&e!==R&&(R=e,this.setSize(I,L,!1))},this.getSize=function(e){return e.set(I,L)},this.setSize=function(e,n,r=!0){dt.isPresenting?yD(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*R,L*R).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,L=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){yD(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),W.viewport(ee.copy(oe).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(B)},this.setScissor=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),W.scissor(te.copy(B).multiplyScalar(ge()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){W.setScissorTest(se=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),w!==null&&w.dispose(),rt.dispose(),Ee.dispose(),et.dispose(),K.dispose(),G.dispose(),be.dispose(),Ce.dispose(),Se.dispose(),ct.dispose(),lt.dispose(),we.dispose(),dt.dispose(),dt.removeEventListener(`sessionstart`,vt),dt.removeEventListener(`sessionend`,yt),bt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=me),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:fO.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),b=x.state.lights;if(le===!0&&(ue===!0||e!==F)){let t=e===F&&r.id===P;tt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=en(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):en(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,fe.setFromMatrixPosition(e.matrixWorld)),ve.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,K),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,K),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,K),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,K)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,K),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,K),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&it.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(dH===null&&(dH=new hN(uH,16,16,hT,nT),dH.name=`DFG_LUT`,dH.minFilter=yw,dH.magFilter=yw,dH.wrapS=mw,dH.wrapT=mw,dH.generateMipmaps=!1,dH.needsUpdate=!0),dH)),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&Te.refreshFogUniforms(j,a),Te.refreshMaterialUniforms(j,r,R,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}cB.upload(H,tn(v),j,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cB.upload(H,tn(v),j,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,w),lt.bind(n,w)}}return w}(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Se.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=xe.get(c),(g=ot).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ge()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(_e.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xe.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=et.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ue=this.localClippingEnabled,(le=tt.init(this.clippingPlanes,ue))===!0&&tt.setGlobalState(this.clippingPlanes,t),D!==null&&nt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_e.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(){bt.stop()}function yt(){bt.start()}let bt=new gI;function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?V:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let i=Ce.update(e),a=e.material;a.visible&&b.push(e,i,a,n,pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?V:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ce.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),le===!0&&tt.setGlobalState(T.clippingPlanes,n),r&&W.viewport(ee.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=_e.has(`EXT_color_buffer_half_float`)||_e.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new TO(1,1,{generateMipmaps:!0,type:e?nT:Sw,minFilter:xw,samples:Math.max(4,ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fO.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&rt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),le===!0&&tt.setGlobalState(T.clippingPlanes,r),wt(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),_e.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function en(e,t,n){t.isScene!==!0&&(t=me);let r=G.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=we.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=we.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nn(e,s),d}else s.uniforms=we.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=we.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),nn(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cB.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nn(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rn(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ve.textureFormatReadable(e.format),t.__typeReadable=ve.textureTypeReadable(e.type)),t}bt.setAnimationLoop(function(e){_t&&_t(e)}),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){_t=e,dt.setAnimationLoop(e),e===null?bt.stop():bt.start()},dt.addEventListener(`sessionstart`,vt),dt.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=dt.enabled===!0&&dt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(t),t=dt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=et.get(e,C.length),x.init(t),x.state.textureUnits=K.getTextureUnits(),C.push(x),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?V.setFromArrayCamera(t):ce.setFromProjectionMatrix(de,mD,t.reversedDepth),ue=this.localClippingEnabled,le=tt.init(this.clippingPlanes,ue),b=Ee.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,T.sortObjects)}xt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(z,ae),(he=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1)&&rt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),le===!0&&tt.beginShadows();let i=x.state.shadowsArray;if(nt.render(i,e,t),le===!0&&tt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);he&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(b,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),he&&rt.render(e),St(b,e,t)}N!==null&&M===0&&(K.updateMultisampleRenderTarget(N),K.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ct.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],K.setTextureUnits(x.state.textureUnits),le===!0&&tt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,W.viewport(ee),W.scissor(te),W.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(oe).multiplyScalar(R).round(),te.copy(B).multiplyScalar(R).round(),ne=se;if(n!==0&&(r=O),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ee),W.scissor(te),W.setScissorTest(ne),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(H.READ_FRAMEBUFFER);W.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=rn(o);if(u.__formatReadable===!1){Z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{W.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(H.READ_FRAMEBUFFER);W.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=rn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,st.convert(u),st.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),W.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=H.TEXTURE_2D),W.activeTexture(H.TEXTURE0),W.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(H.UNPACK_ROW_LENGTH),b=W.getParameter(H.UNPACK_IMAGE_HEIGHT),x=W.getParameter(H.UNPACK_SKIP_PIXELS),S=W.getParameter(H.UNPACK_SKIP_ROWS),C=W.getParameter(H.UNPACK_SKIP_IMAGES);W.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(H.UNPACK_SKIP_PIXELS,l),W.pixelStorei(H.UNPACK_SKIP_ROWS,u),W.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(H.READ_FRAMEBUFFER,k),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(H.UNPACK_ROW_LENGTH,y),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(H.UNPACK_SKIP_PIXELS,x),W.pixelStorei(H.UNPACK_SKIP_ROWS,S),W.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,W.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mD}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fO._getDrawingBufferColorSpace(e),t.unpackColorSpace=fO._getUnpackColorSpace()}},pH=[{index:0,id:`intro`,title:`Intro`,range:[0,.03]},{index:1,id:`hero`,title:`Hero: cursor magnet`,range:[.03,.15]},{index:2,id:`credibility`,title:`Credibility strip: calm ridge`,range:[.15,.22]},{index:3,id:`value`,title:`Value prop: droplets merge`,range:[.22,.31]},{index:4,id:`capabilities`,title:`Capabilities: 6 clusters`,range:[.31,.44]},{index:5,id:`builds`,title:`Anonymized builds: spike lattice`,range:[.44,.55]},{index:6,id:`how`,title:`How we work: stream through 3 stations`,range:[.55,.66]},{index:7,id:`workshops`,title:`Workshops: ripples`,range:[.66,.75]},{index:8,id:`why`,title:`Why Stratex: single sharp spike`,range:[.75,.85]},{index:9,id:`cta`,title:`Final CTA: gathers toward button`,range:[.85,.95]},{index:10,id:`footer`,title:`Footer: flat pool`,range:[.95,1]}],mH=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},hH=(e,t,n,r,i,a)=>({shape:e,params:t,elevation:n,targetY:r,half:i,halfPortrait:a}),gH=[hH(0,[.3,1.05,2.1,1],22,.32,[2.45,1.35],[1.8,1.4]),hH(0,[.3,1.05,2.1,1],22,.32,[2.45,1.35],[1.8,1.4]),hH(1,[.2,1,1.9,.8],20,.12,[2.6,.9],[2.05,1]),hH(2,[.27,.46,2,.9],4,0,[1.75,1.6],[1.95,1.95]),hH(3,[.21,.68,2,.8],54,.05,[2.4,1.45],[1.55,2.15]),hH(4,[.25,.46,2,.65],47,.05,[2.35,1.6],[2,1.7]),hH(5,[.19,.3,1.8,1],8,0,[3.3,1.1],[2.1,3.5]),hH(6,[.26,.95,2,.9],36,0,[2.5,1.6],[2.05,1.7]),hH(7,[.24,1,2.2,1],13,.7,[2.2,1.45],[2.05,1.6]),hH(8,[.27,.95,2.1,1.15],22,.32,[2.35,1.3],[1.95,1.4]),hH(9,[.3,1,1.8,.55],17,-.05,[2.6,.9],[2.1,.95])];function _H(e){let t=new pA,n=[],r=(e,r,i,a,o)=>{let s=new sP(e,r),c=new SM({color:new dA(i).multiplyScalar(a),side:2}),l=new pN(s,c);l.position.set(...o),l.lookAt(0,0,0),t.add(l),n.push(s,c)},i=new cP(20,32,16),a=new gP({side:1,vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = mix(vec3(0.004,0.004,0.006), vec3(0.05,0.052,0.065), smoothstep(-0.2,0.9,y)); c += vec3(0.11,0.115,0.135) * exp(-pow((y-0.1)*11.0, 2.0)); gl_FragColor = vec4(c, 1.0); }`});t.add(new pN(i,a)),n.push(i,a),r(7,3.2,`#e8eaee`,4,[-2,8,3]),r(1.1,9,`#dfe4f2`,6,[-8,2.2,1.5]),r(.7,8,`#eef0fa`,4.2,[8,2.5,-1]),r(9,.45,`#c9cede`,2.6,[0,2.2,-8]),r(3.5,.8,`#ffffff`,1.4,[2.5,4.5,7]),r(12,5,`#f02814`,.22,[0,-5.5,2]),r(1.2,3,`#f02814`,1.1,[6,-.6,-6]);let o=new yL(e),s=o.fromScene(t,.015);o.dispose();for(let e of n)e.dispose();return s}var vH={base:`#121316`,surface:`#2A2C32`,accent:`#F02814`,accentText:`#FF6352`,type:`#F5F3EF`},yH=(e=0)=>({x:e,v:0});function bH(e,t,n,r,i){let a=2*Math.sqrt(n)*r,o=Math.max(1,Math.ceil(i/.008)),s=i/o;for(let r=0;r<o;r++)e.v+=(n*(t-e.x)-a*e.v)*s,e.x+=e.v*s;return e.x}var xH=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),SH=()=>Array.from({length:6},()=>({x:0,y:0,z:0,age:10,amp:0}));function CH(e,t,n,r,i){let a=e[0];for(let t of e)t.age>a.age&&(a=t);a.x=t,a.y=n,a.z=r,a.age=0,a.amp=i}var wH=2.3,TH=`
uniform float uTime, uBlend, uPortrait, uReveal, uMagStr, uHitT;
uniform float uShapeA, uShapeB;
uniform vec4 uPA, uPB;
uniform vec3 uMagPos, uMagAxis, uRayO, uRayD;
uniform vec4 uRip[6];
uniform float uRipAmp[6];
varying float vRise, vCore, vMag, vAlpha;

#define R_DOM 2.3

float hsh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/* shape ids: 0 crown, 1 ridge, 2 orb, 3 six clusters, 4 lattice,
   5 conduit, 6 ripples, 7 spire, 8 gather, 9 flat */

float clusterDist(vec2 p) {
  float d = 9.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(mod(fi, 3.0) - 1.0, floor(fi / 3.0) * 2.0 - 1.0);
    c = uPortrait > 0.5 ? vec2(c.y * 0.66, c.x * 1.24) : vec2(c.x * 1.34, c.y * 0.66);
    d = min(d, length(p - c));
  }
  return d;
}
float waves(vec2 p) {
  float a = length(p - vec2(-0.75, 0.0)), b = length(p - vec2(0.75, 0.0));
  return 0.5 * (sin(a * 9.0 - uTime * 4.0) + sin(b * 9.0 - uTime * 4.0));
}
float stations(float x) {
  return exp(-(x + 2.0) * (x + 2.0) * 6.0) + exp(-x * x * 6.0) + exp(-(x - 2.0) * (x - 2.0) * 6.0);
}

float mound(float id, vec2 q) {
  float r2 = dot(q, q);
  if (id < 0.5) return 0.32 * exp(-r2 * 0.55);
  if (id < 1.5) return 0.2 * exp(-q.y * q.y * 4.0 - q.x * q.x * 0.22);
  if (id > 2.5 && id < 3.5) return 0.1 * smoothstep(0.66, 0.3, clusterDist(q));
  if (id > 5.5 && id < 6.5) return 0.07 * waves(q) * exp(-r2 * 0.25);
  if (id > 6.5 && id < 7.5) return 0.2 * exp(-r2 * 1.6) - 0.025 * sin(sqrt(r2) * 11.0 - uTime * 2.0) * exp(-r2 * 0.7);
  if (id > 7.5 && id < 8.5) return 0.34 * exp(-r2 * 0.9);
  if (id > 8.5) return 0.05 * exp(-r2 * 0.3) * (1.0 + 0.3 * sin(uTime * 1.2 - sqrt(r2) * 3.0));
  return 0.02;
}

/* Base surface point and outward normal for domain coordinate q. */
vec3 basePoint(float id, vec2 q, out vec3 n) {
  if (id > 1.5 && id < 2.5) {                       // orb with twin rotating poles
    float r = max(length(q), 1e-4), th = min(r / R_DOM, 1.0) * PI;
    n = vec3(sin(th) * q / r, cos(th));
    vec3 a = normalize(vec3(cos(uTime * 0.35), 0.75 * sin(uTime * 0.35), 0.3));
    float k = dot(n, a);
    return n * 0.95 * (1.0 + 0.4 * pow(abs(k), 6.0) - 0.13 * exp(-k * k * 10.0));
  }
  if (id > 4.5 && id < 5.5) {                       // conduit through three stations
    float x = q.x * 1.5;
    float chord = sqrt(max(R_DOM * R_DOM - q.x * q.x, 0.05));
    float phi = clamp(q.y / chord, -1.0, 1.0) * PI;
    float taper = sqrt(max(1.0 - q.x * q.x / (R_DOM * R_DOM), 0.0));
    float rt = (0.17 + 0.24 * stations(x)) * smoothstep(0.02, 0.45, taper);
    n = vec3(0.0, sin(phi), cos(phi));
    vec3 p = vec3(x, 0.2 * sin(x * 1.5 - uTime * 1.2), 0.18 * cos(x * 1.1 - uTime * 0.8)) + n * rt;
    if (uPortrait > 0.5) { p.xy = rot2(1.08) * p.xy; n.xy = rot2(1.08) * n.xy; }
    return p;
  }
  n = vec3(0.0, 1.0, 0.0);
  float r = length(q);
  return vec3(q.x, mound(id, q) - 0.04 * smoothstep(1.7, R_DOM, r), -q.y);
}

/* Lattice coordinates and their inverse (cell centre back to the domain). */
vec2 toLattice(float id, vec2 q) {
  if (id > 1.5 && id < 2.5) return rot2(uTime * 0.12) * q * (0.95 * PI / R_DOM);
  if (id > 4.5 && id < 5.5) {
    float chord = sqrt(max(R_DOM * R_DOM - q.x * q.x, 0.05));
    return vec2(q.x * 1.5 - uTime * 0.4, clamp(q.y / chord, -1.0, 1.0) * PI * 0.33);
  }
  return q;
}
vec2 fromLattice(float id, vec2 c) {
  if (id > 1.5 && id < 2.5) return rot2(-uTime * 0.12) * c / (0.95 * PI / R_DOM);
  if (id > 4.5 && id < 5.5) {
    float qx = clamp((c.x + uTime * 0.4) / 1.5, -R_DOM, R_DOM);
    return vec2(qx, c.y / (PI * 0.33) * sqrt(max(R_DOM * R_DOM - qx * qx, 0.05)));
  }
  return c;
}

/* Spike height envelope, evaluated once per cone (at its centre). */
float envelope(float id, vec2 q, vec3 n) {
  float r = length(q);
  if (id < 0.5) return exp(-r * r * 0.55) * smoothstep(1.95, 1.0, r) + 0.08 * smoothstep(2.15, 1.5, r);
  if (id < 1.5) return 0.42 * exp(-q.y * q.y * 6.0 - q.x * q.x * 0.3) * (0.8 + 0.2 * sin(q.x * 3.0 - uTime * 1.6));
  if (id < 2.5) {
    vec3 a = normalize(vec3(cos(uTime * 0.35), 0.75 * sin(uTime * 0.35), 0.3));
    float k = dot(n, a);
    return 0.4 + 0.85 * k * k;
  }
  if (id < 3.5) {
    float d = clusterDist(q);
    return smoothstep(0.56, 0.4, d) * (0.6 + 0.55 * exp(-d * d * 9.0));
  }
  if (id < 4.5) {
    float hexd = max(abs(q.x) * 0.866 + abs(q.y) * 0.5, abs(q.y));
    return smoothstep(1.68, 1.45, hexd) * (0.8 + 0.28 * sin(q.x * 2.2 + q.y * 1.3 - uTime * 2.2));
  }
  if (id < 5.5) return (0.5 + 0.85 * stations(q.x * 1.5)) * smoothstep(R_DOM, R_DOM * 0.82, abs(q.x));
  if (id < 6.5) return (0.07 + 0.34 * max(0.0, waves(q))) * smoothstep(2.05, 1.1, r);
  if (id < 7.5) return 0.17 * exp(-(r - 1.05) * (r - 1.05) * 9.0);
  if (id < 8.5) return 0.85 * exp(-r * r * 0.9) * smoothstep(1.8, 1.0, r);
  return 0.045 * exp(-r * r * 0.4);
}

/* Magnet influence: distance to the cursor ray, weighted around the hit depth. */
float magnetAt(vec3 p) {
  vec3 rel = p - uRayO;
  float t = dot(rel, uRayD);
  vec3 perp = rel - uRayD * t;
  float dz = t - uHitT;
  return uMagStr * exp(-(dot(perp, perp) * 3.4 + dz * dz * 0.7));
}

float cone(float d, float sharp) {
  float dd = sqrt(d * d + 0.0016) - 0.04;           // tiny rounding at the apex
  return pow(max(1.0 - dd, 0.0), sharp) + 0.045 * exp(-d * d * 5.0);
}

float spikes(float id, vec2 q, vec4 prm) {
  float s = prm.x;
  vec2 p = toLattice(id, q) / s;
  const vec2 k = vec2(1.0, 1.7320508);
  vec2 a = mod(p, k) - k * 0.5, b = mod(p - k * 0.5, k) - k * 0.5;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;
  vec2 cell = p - g;
  float h = 0.0;
  for (int i = 0; i < 7; i++) {
    vec2 o = i == 0 ? vec2(0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(-1.0, 0.0)
      : i == 3 ? vec2(0.5, 0.866) : i == 4 ? vec2(-0.5, 0.866) : i == 5 ? vec2(0.5, -0.866) : vec2(-0.5, -0.866);
    vec2 c = cell + o;
    float d = length(p - c) / 0.64;
    if (d > 1.6) continue;
    vec2 cq = fromLattice(id, c * s);
    vec3 cn;
    vec3 cp = basePoint(id, cq, cn);
    float m = magnetAt(cp);
    float grow = smoothstep(0.0, 1.0, uReveal * 2.2 - length(cp.xz) * 0.55);
    float breathe = 1.0 + 0.06 * sin(uTime * 1.9 + hsh(floor(c * 7.0 + 0.5)) * 6.283);
    float H = prm.y * envelope(id, cq, cn) * breathe * grow;
    H = H * (1.0 + 0.22 * m) + 0.85 * m * m * grow * (1.0 - min(H, 0.8));    // the magnet raises its own cluster
    float y = H * cone(d, prm.z);
    float k2 = max(0.028 - abs(h - y), 0.0) / 0.028;   // smooth union: liquid fillets, no creases
    h = max(h, y) + k2 * k2 * 0.007;
  }
  if (id > 6.5 && id < 7.5) {                       // one tall Rosensweig spire
    float d = length(q) / 0.82;
    h = max(h, prm.y * 2.0 * cone(d, 2.7) * smoothstep(0.0, 1.0, uReveal));
  }
  return h;
}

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

vec3 surfaceAt(float id, vec2 q, vec4 prm, out float rise, out float mag) {
  vec3 n;
  vec3 p = basePoint(id, q, n);
  rise = spikes(id, q, prm);
  mag = magnetAt(p);
  // point-dipole field: B = 3 (m . r) r - m
  vec3 r = normalize(p - uMagPos);
  vec3 B = normalize(3.0 * dot(uMagAxis, r) * r - uMagAxis);
  if (dot(B, n) < 0.0) B = n;
  vec3 dir = normalize(mix(n, B, clamp(mag * 0.62, 0.0, 0.55)));
  return p + dir * (rise + 0.4 * mag * mag) + n * ripples(p);
}

vec3 ferroPoint(vec2 q, out float rise, out float mag) {
  vec3 p = surfaceAt(uShapeA, q, uPA, rise, mag);
  if (uBlend > 0.001) {
    float r2, m2;
    vec3 p2 = surfaceAt(uShapeB, q, uPB, r2, m2);
    p = mix(p, p2, uBlend);
    rise = mix(rise, r2, uBlend);
    mag = mix(mag, m2, uBlend);
  }
  return p;
}

/* radial falloff of the molten core, and rim fade of the pool */
vec2 coreAndAlpha(float id, vec2 q) {
  float r = length(q);
  if (id > 1.5 && id < 2.5) return vec2(0.56, 1.0);
  if (id > 4.5 && id < 5.5) {
    float x = q.x * 1.5;
    return vec2(0.12 + 0.8 * pow(max(sin(x * 2.3 - uTime * 4.0), 0.0), 8.0) + 0.42 * stations(x), 1.0);
  }
  float core = exp(-r * r * 0.75);
  if (id > 2.5 && id < 3.5) core = smoothstep(0.62, 0.0, clusterDist(q)) * 0.7;
  if (id > 3.5 && id < 4.5) core = exp(-r * r * 0.45) * 0.8;
  if (id > 5.5 && id < 6.5) core = exp(-r * r * 0.5) * (0.45 + 0.75 * max(0.0, waves(q)));
  float alpha = 1.0 - smoothstep(1.35, 2.2, r);
  if (id > 2.5 && id < 3.5) alpha = smoothstep(0.66, 0.5, clusterDist(q));   // six separate puddles
  return vec2(core, alpha);
}
`,EH=`
vec2 q = position.xy;
float rise0, mag0, ra, ma;
vec3 fP = ferroPoint(q, rise0, mag0);
const float EPS = 0.012;
vec3 fU = ferroPoint(q + vec2(EPS, 0.0), ra, ma);
vec3 fV = ferroPoint(q + vec2(0.0, EPS), ra, ma);
vec3 objectNormal = cross(fU - fP, fV - fP);
objectNormal = dot(objectNormal, objectNormal) > 1e-14 ? normalize(objectNormal) : vec3(0.0, 1.0, 0.0);
vec2 ca = mix(coreAndAlpha(uShapeA, q), coreAndAlpha(uShapeB, q), uBlend);
vRise = rise0; vMag = mag0; vCore = ca.x; vAlpha = ca.y;
`,eU=`
uniform float uGlow, uTime;
uniform vec3 uAccent, uAccentText;
varying float vRise, vCore, vMag, vAlpha;
`,tU=`
{
  float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float valley = exp(-vRise * 9.0);
  float flank = exp(-vRise * 2.3) * (1.0 - ndv);
  float ember = 0.9 + 0.1 * sin(uTime * 2.4 + vRise * 9.0);
  vec3 glow = uAccent * (valley * 0.95 + flank * 0.26) * vCore * vCore * uGlow * ember;
  glow += vec3(1.0, 0.14, 0.04) * valley * valley * valley * vCore * vCore * 0.28 * uGlow;
  glow += uAccent * vMag * vMag * (valley * 0.7 + flank * 0.6 + 0.04);
  glow += uAccentText * vMag * pow(1.0 - ndv, 3.0) * 0.5;
  glow += uAccent * pow(1.0 - ndv, 4.0) * 0.07;       // thin molten rim everywhere
  totalEmissiveRadiance += glow;
}
`,nU=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,rU=`
uniform vec2 uRes, uCenter, uSize;
uniform float uGlow;
uniform vec3 uBase, uSurface, uAccent;
varying vec2 vUv;
void main() {
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 d = (px - uCenter) / uSize;
  vec3 col = mix(uBase, uSurface, 0.5 * exp(-dot(d, d) * 1.1));
  vec2 f = d - vec2(0.0, 0.3);
  col += uAccent * 0.17 * uGlow * exp(-(f.x * f.x * 2.2 + f.y * f.y * 7.0));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 128.0;
  gl_FragColor = vec4(col, 1.0);
}
`,iU=`
attribute vec4 seed;
uniform float uTime, uGather, uMagStr, uScale, uReveal, uSpread;
uniform vec3 uMagPos, uRayO, uRayD, uCenter;
varying float vHot, vFade;
void main() {
  float a = seed.x * 6.2831 + uTime * (0.08 + 0.22 * seed.y) * (seed.w > 0.5 ? 1.0 : -1.0);
  float r = (1.35 + seed.z * 1.25) * uSpread;
  vec3 p = uCenter + vec3(cos(a) * r, sin(a * 2.0 + seed.w * 6.28) * 0.28 + (seed.y - 0.25) * 1.3, sin(a) * r * 0.65);
  // beat 3 and beat 9: droplets stream inward and merge
  float fall = fract(seed.z + uTime * (0.22 + 0.2 * seed.y));
  vec3 target = mix(uCenter, uMagPos, step(0.5, uMagStr));
  p = mix(p, mix(p, target, fall * fall), uGather);
  vec3 rel = p - uRayO;
  vec3 perp = rel - uRayD * dot(rel, uRayD);
  float m = uMagStr * exp(-dot(perp, perp) * 1.1);
  p = mix(p, uMagPos + (seed.xyz - 0.5) * 0.5, m * 0.75);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = (0.012 + 0.05 * pow(seed.y, 4.0) + 0.012 * m) * (1.0 - 0.5 * uGather * fall);
  gl_PointSize = clamp(size * uScale / -mv.z, 1.0, 26.0);
  vHot = m;
  vFade = uReveal;
}
`,aU=`
uniform vec3 uAccent;
varying float vHot, vFade;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(c, c);
  if (r2 > 1.0) discard;
  vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
  vec3 col = vec3(0.055, 0.056, 0.068);
  col += vec3(0.92, 0.93, 0.95) * pow(max(dot(n, normalize(vec3(-0.5, 0.65, 0.55))), 0.0), 28.0);
  col += uAccent * (pow(max(-n.y, 0.0), 1.5) * 0.85 + pow(1.0 - n.z, 3.0) * 0.5 + vHot * 0.45);
  gl_FragColor = vec4(col, (1.0 - smoothstep(0.7, 1.0, r2)) * vFade);
}
`,oU=32,sU=gH.length-1,cU=(e,t,n)=>Math.min(n,Math.max(t,e)),lU=(e,t,n)=>e+(t-e)*n,uU=e=>+(e.shape===2||e.shape===5);function dU(e,t,n){let r=document.createElement(`canvas`);r.style.cssText=`display:block;width:100%;height:100%`,r.setAttribute(`aria-hidden`,`true`);let i=t().quality??`auto`,a=window.matchMedia(`(max-width: 767px)`).matches,o=i===`low`||i===`auto`&&a,s=new fH({canvas:r,antialias:!0,powerPreference:`high-performance`});e.appendChild(r),s.toneMapping=7,s.debug.onShaderError=(e,t,r,i)=>{console.error(`Ferrofluid shader error`,e.getShaderInfoLog(r),e.getShaderInfoLog(i)),n(!0)};let c=Math.min(window.devicePixelRatio||1,1.5),l=new pA,u=new SF(oU,1,.1,60),d=_H(s);l.environment=d.texture;let f=e=>new dA(e),p={uTime:{value:0},uBlend:{value:0},uPortrait:{value:0},uReveal:{value:1},uMagStr:{value:0},uHitT:{value:5},uShapeA:{value:0},uShapeB:{value:0},uPA:{value:new CO},uPB:{value:new CO},uMagPos:{value:new Q(0,3,0)},uMagAxis:{value:new Q(0,1,0)},uRayO:{value:new Q},uRayD:{value:new Q(0,0,-1)},uRip:{value:Array.from({length:6},()=>new CO(0,0,0,10))},uRipAmp:{value:[,,,,,,].fill(0)},uGlow:{value:1},uAccent:{value:f(vH.accent)},uAccentText:{value:f(vH.accentText)}},m=new yP({color:f(`#676c79`),metalness:1,roughness:.23,clearcoat:1,clearcoatRoughness:.035,transparent:!0});m.onBeforeCompile=e=>{Object.assign(e.uniforms,p),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+TH).replace(`#include <beginnormal_vertex>`,EH).replace(`#include <begin_vertex>`,`vec3 transformed = fP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+eU).replace(`#include <lights_physical_fragment>`,vI.lights_physical_fragment.replace(/float geometryRoughness = [^;]*;/,`float geometryRoughness = 0.0;`)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+tU).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
gl_FragColor.a *= vAlpha;`)};let h=function(e,t){let n=Math.ceil(t/e)+2,r=Math.ceil(n*1.2),i=2*(n+r)+1,a=new Int32Array(i*(2*r+1)).fill(-1),o=[],s=[],c=(e,t)=>(t+r)*i+(e+n+r);for(let i=-r;i<=r;i++)for(let l=-n-r;l<=n+r;l++){let n=e*(l+i/2),r=e*i*.8660254,u=Math.hypot(n,r);u>t+e*1.01||(u>t&&(n*=t/u,r*=t/u),a[c(l,i)]=s.length/3,o.push(u<t),s.push(n,r,0))}let l=[],u=(e,t,n)=>{e>=0&&t>=0&&n>=0&&(o[e]||o[t]||o[n])&&l.push(e,t,n)},d=(e,t)=>t<-r||t>r||e<-n-r||e>n+r?-1:a[c(e,t)];for(let e=-r;e<r;e++)for(let t=-n-r;t<n+r;t++)u(d(t,e),d(t+1,e),d(t,e+1)),u(d(t+1,e),d(t+1,e+1),d(t,e+1));let f=new uM;return f.setAttribute(`position`,new Cj(s,3)),f.setAttribute(`normal`,new Cj(new Float32Array(s.length),3)),f.setIndex(l),f.boundingSphere=new eM(new Q,8),f}(.3/(o?10:14),wH),g=new pN(h,m);g.frustumCulled=!1,l.add(g);let _=e=>new dA().setStyle(e,lD),v={uRes:{value:new iO(1,1)},uCenter:{value:new iO},uSize:{value:new iO(1,1)},uGlow:{value:1},uBase:{value:_(vH.base)},uSurface:{value:_(vH.surface)},uAccent:{value:_(vH.accent)}},y=new uM;y.setAttribute(`position`,new Cj([-1,-1,0,3,-1,0,-1,3,0],3));let b=new gP({uniforms:v,vertexShader:nU,fragmentShader:rU,depthTest:!1,depthWrite:!1}),x=new pN(y,b);x.frustumCulled=!1,x.renderOrder=-1,l.add(x);let S={uTime:p.uTime,uMagStr:p.uMagStr,uMagPos:p.uMagPos,uRayO:p.uRayO,uRayD:p.uRayD,uReveal:p.uReveal,uAccent:{value:_(vH.accent)},uGather:{value:0},uScale:{value:500},uSpread:{value:1},uCenter:{value:new Q}},C=function(e){let t=new Float32Array(e*4),n=7;for(let e=0;e<t.length;e++)n=n*16807%0x7fffffff,t[e]=n/0x7fffffff;let r=new uM;return r.setAttribute(`position`,new Cj(new Float32Array(e*3),3)),r.setAttribute(`seed`,new bj(t,4)),r.boundingSphere=new eM(new Q,8),r}(o?110:220),w=new gP({uniforms:S,vertexShader:iU,fragmentShader:aU,transparent:!0,depthWrite:!1}),T=new eP(C,w);T.frustumCulled=!1,T.renderOrder=1,l.add(T);let E=1,D=1,O=()=>{E=Math.max(1,e.clientWidth),D=Math.max(1,e.clientHeight),s.setPixelRatio(c),s.setSize(E,D,!1),u.aspect=E/D,v.uRes.value.set(E,D)},k=new ResizeObserver(O);k.observe(e),O();let A={x:0,y:0,last:-1e9,touching:!1,tapped:!1},j=(e,t)=>{let n=r.getBoundingClientRect();A.x=(e-n.left)/n.width*2-1,A.y=1-(t-n.top)/n.height*2,A.last=performance.now()},M=e=>{e.pointerType!==`touch`&&j(e.clientX,e.clientY)},N=e=>{j(e.clientX,e.clientY),A.tapped=!0},P=e=>{let t=e.touches[0];t&&(j(t.clientX,t.clientY),A.touching=!0)},F=()=>{A.touching=!1},ee=()=>{A.last=-1e9},te={passive:!0};window.addEventListener(`pointermove`,M,te),window.addEventListener(`pointerdown`,N,te),window.addEventListener(`touchstart`,P,te),window.addEventListener(`touchmove`,P,te),window.addEventListener(`touchend`,F,te),window.addEventListener(`touchcancel`,F,te),document.documentElement.addEventListener(`pointerleave`,ee);let ne=yH(0),re=yH(0),ie=yH(0),I=SH(),L=new fI,R=new iO,z=new Q,ae=new Q,oe=new Q,B=new Q,se=new mM(new Q(0,1,0),-.4),ce=new mM(new Q(0,0,1),-.3),V=new Q,le={top:0,right:0,bottom:0,left:0},ue=!1,de=NaN,fe=t().revealRef?.current??1,pe=0,me=0,he=0,ge=e=>{let t=e.beatRef?.current??e.beat;if(t!==void 0)return cU(t,0,sU);if(e.signals){let t=e.signals.current,n=e.sectionBeats??[1,4,5,6,9],r=e=>n[cU(e,0,n.length-1)],i=t.sectionProgress,a=r(t.section);return i>.7&&t.section<n.length-1?lU(a,r(t.section+1),(i-.7)/.6):i<.3&&t.section>0?lU(r(t.section-1),a,.5+i/.6):a}return function(e){let t=0;for(let n=0;n<pH.length-1;n++){let[r,i]=pH[n].range,[a,o]=pH[n+1].range,s=.4*Math.min(i-r,o-a);t+=mH(i-s,i+s,e)}return t}(cU(e.scrollProgressRef?.current??e.scrollProgress??0,0,1))},H=e=>{let n=t();p.uTime.value+=e;let r=p.uTime.value,i=performance.now(),a=E/D<.9,o=E<768,d=ge(n);de=Number.isNaN(de)?d:xH(de,d,6,e);let f=Math.min(sU,Math.floor(de+1e-4)),m=Math.min(sU,f+1),h=cU(de-f,0,1),g=h*h*(3-2*h),_=gH[f],y=gH[m],b=1-.28*Math.sin(Math.PI*g);p.uShapeA.value=_.shape,p.uShapeB.value=y.shape,p.uBlend.value=_.shape===y.shape||g<.002?0:g,p.uPA.value.set(_.params[0],_.params[1]*b,_.params[2],_.params[3]),p.uPB.value.set(y.params[0],y.params[1]*b,y.params[2],y.params[3]),p.uPortrait.value=+!!a,p.uGlow.value=lU(_.params[3],y.params[3],g),v.uGlow.value=p.uGlow.value*fe,fe=xH(fe,cU(n.revealRef?.current??1,0,1),9,e),p.uReveal.value=fe;let x=n.safeInsetsRef?.current??n.safeInsets??(o?{top:72,bottom:140}:{top:80,bottom:80});for(let t of[`top`,`right`,`bottom`,`left`]){let n=x[t]??0;le[t]=ue?xH(le[t],n,8,e):n}ue=!0;let C=Math.max(80,E-le.left-le.right),w=Math.max(80,D-le.top-le.bottom),T=le.left+C/2,O=le.top+w/2,k=a?_.halfPortrait:_.half,j=a?y.halfPortrait:y.half,M=lU(k[0],j[0],g),N=lU(k[1],j[1],g),P=Math.tan(oU*Math.PI/360),F=Math.max(N*D/(P*w*.94),M*D/(P*C*.94)),ee=lU(_.elevation,y.elevation,g)*Math.PI/180;z.set(0,lU(_.targetY,y.targetY,g),0),u.position.set(Math.sin(r*.11)*.05*F,z.y+Math.sin(ee)*F,Math.cos(ee)*F),u.lookAt(z),u.setViewOffset(E,D,E/2-T,D/2-O,E,D),u.updateMatrixWorld();let te=D/(2*P*F);v.uCenter.value.set(T,O),v.uSize.value.set(M*te,N*te),S.uScale.value=D*c/(2*P),S.uSpread.value=a?.62:1,S.uCenter.value.copy(z);let H=e=>Math.max(0,1-Math.abs(de-e));S.uGather.value=Math.min(1,H(3)+H(9))*.9;let U=e=>e/E*2-1,_e=e=>1-e/D*2,ve=o?1500:6e3,W=A.touching||i-A.last<ve,ye,G,K;if(W)ye=A.x,G=A.y,K=1;else if(H(9)>.4){let e=n.ctaTargetRef?.current;ye=e?.x??U(T),G=e?.y??_e(O-w*.3),K=.95}else ye=U(T+Math.sin(r*.62)*C*.2),G=_e(O+Math.sin(r*1.24)*Math.min(w*.2,C*.3)),K=(o?.8:.4)*(H(8)>0?1-.7*H(8):1)*(1-.8*H(10));let be=bH(ne,ye,90,.6,e),xe=bH(re,G,90,.6,e);p.uMagStr.value=cU(bH(ie,K*fe,40,.85,e),0,1.1),L.setFromCamera(R.set(be,xe),u);let Se=L.ray,Ce=u.position.distanceTo(z);(!Se.intersectPlane(se,oe)||oe.length()>6)&&Se.at(Ce,oe),Se.intersectPlane(ce,B)||Se.at(Ce,B);let we=lU(uU(_),uU(y),g);ae.lerpVectors(oe,B,we),V.set(0,lU(.95,.05,we),lU(.15,.9,we)),p.uMagPos.value.copy(ae).add(V),p.uMagAxis.value.copy(V).normalize(),p.uRayO.value.copy(Se.origin),p.uRayD.value.copy(Se.direction),p.uHitT.value=ae.distanceTo(Se.origin),pe-=e,me-=e;let Te=W?Math.hypot(ne.v,re.v):0;A.tapped?(CH(I,ae.x,ae.y,ae.z,.11),A.tapped=!1):Te>1.6&&pe<=0&&(CH(I,ae.x,ae.y,ae.z,Math.min(.08,Te*.018)),pe=.2),H(7)>.5&&me<=0&&(he+=2.39996,CH(I,Math.cos(he)*.9,.2,Math.sin(he)*.9,.075),me=.65),I.forEach((t,n)=>{t.age+=e,p.uRip.value[n].set(t.x,t.y,t.z,t.age),p.uRipAmp.value[n]=t.amp}),s.render(l,u)},U=0,_e=0,ve=!0,W=!1,ye=!1,G=16,K=0,be=``,xe=e=>{let n=_e?e-_e:16;_e=e,H(cU(n/1e3,.001,.05)),G=xH(G,Math.min(n,100),4,n/1e3),i===`auto`&&(K=G>23?K+1:0)>90&&c>.75&&(c=Math.max(.75,c-.25),K=0,O());let{calls:a,triangles:o}=s.info.render,l=a+`/`+o+`/`+c;l!==be&&(be=l,r.dataset.drawCalls=String(a),r.dataset.triangles=String(o),t().onStats?.({drawCalls:a,triangles:o,dpr:c})),U=requestAnimationFrame(xe)},Se=()=>{cancelAnimationFrame(U),_e=0,ve&&!W&&!ye&&!document.hidden&&(U=requestAnimationFrame(xe))},Ce=new IntersectionObserver(([e])=>{ve=e?.isIntersecting??!0,Se()});Ce.observe(e),document.addEventListener(`visibilitychange`,Se);let we=e=>{e.preventDefault(),W=!0,n(!0),Se()},Te=()=>{d.dispose(),d=_H(s),l.environment=d.texture,W=!1,n(!1),Se()};return r.addEventListener(`webglcontextlost`,we),r.addEventListener(`webglcontextrestored`,Te),Se(),{dispose(){ye=!0,cancelAnimationFrame(U),Ce.disconnect(),k.disconnect(),document.removeEventListener(`visibilitychange`,Se),r.removeEventListener(`webglcontextlost`,we),r.removeEventListener(`webglcontextrestored`,Te),window.removeEventListener(`pointermove`,M),window.removeEventListener(`pointerdown`,N),window.removeEventListener(`touchstart`,P),window.removeEventListener(`touchmove`,P),window.removeEventListener(`touchend`,F),window.removeEventListener(`touchcancel`,F),document.documentElement.removeEventListener(`pointerleave`,ee);for(let e of[h,m,y,b,C,w,d])e.dispose();s.dispose(),s.forceContextLoss(),r.remove()}}}var fU=[[60,262,40],[110,236,70],[160,196,116],[208,140,170],[256,74,236],[306,126,186],[354,188,126],[404,230,80],[452,260,42],[184,268,76],[232,232,112],[282,240,104],[330,270,74]];function pU({src:e}){let t={position:`absolute`,inset:0,width:`100%`,height:`100%`};return e?X.jsx(`img`,{src:e,alt:``,style:{...t,objectFit:`cover`,background:vH.base}}):X.jsx(`div`,{style:{...t,background:`radial-gradient(ellipse 60% 45% at 50% 66%, ${vH.surface}, ${vH.base})`},children:X.jsxs(`svg`,{viewBox:`0 0 512 360`,preserveAspectRatio:`xMidYMid meet`,style:{...t,top:`12%`,height:`88%`},"aria-hidden":`true`,children:[X.jsxs(`defs`,{children:[X.jsxs(`radialGradient`,{id:`ferro-ember`,children:[X.jsx(`stop`,{offset:`0`,stopColor:vH.accent,stopOpacity:`0.75`}),X.jsx(`stop`,{offset:`1`,stopColor:vH.accent,stopOpacity:`0`})]}),X.jsxs(`linearGradient`,{id:`ferro-iron`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[X.jsx(`stop`,{offset:`0`,stopColor:`#5b5e68`}),X.jsx(`stop`,{offset:`0.45`,stopColor:`#17181d`}),X.jsx(`stop`,{offset:`1`,stopColor:`#7a1d12`})]})]}),X.jsx(`ellipse`,{cx:`256`,cy:`292`,rx:`236`,ry:`54`,fill:`url(#ferro-ember)`}),fU.map(([e,t,n],r)=>X.jsx(`path`,{fill:`url(#ferro-iron)`,d:`M${e-34} ${t+34}Q${e-6} ${t+22} ${e} ${t+34-n}Q${e+6} ${t+22} ${e+34} ${t+34}Q${e} ${t+46} ${e-34} ${t+34}Z`},r))]})})}var mU=`(prefers-reduced-motion: reduce)`;function hU(e){let t=J.useRef(null),n=J.useRef(e);n.current=e;let[r,i]=J.useState(!1),a=function(){let[e,t]=J.useState(()=>typeof window<`u`&&window.matchMedia(mU).matches);return J.useEffect(()=>{let e=window.matchMedia(mU),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}(),o=e.reducedMotion??a,s=e.quality;return J.useEffect(()=>{if(o||!t.current)return;let e;try{e=dU(t.current,()=>n.current,i)}catch(e){console.warn(`Ferrofluid: WebGL2 unavailable, showing static art.`,e),t.current.replaceChildren(),i(!0)}return()=>e?.dispose()},[o,s]),X.jsxs(`div`,{className:e.className,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,...e.style},children:[X.jsx(`div`,{ref:t,style:{position:`absolute`,inset:0}}),(o||r)&&X.jsx(pU,{src:e.fallbackImageSrc})]})}function gU(e,t,n,r,i){let a=0;n[0]=0,r[0]=-1e20,r[1]=1e20;for(let i=1;i<t;i++){let t=0;for(;;){let o=n[a];if((t=(e[i]+i*i-(e[o]+o*o))/(2*i-2*o))>r[a])break;a--}n[++a]=i,r[a]=t,r[a+1]=1e20}a=0;for(let o=0;o<t;o++){for(;r[a+1]<o;)a++;let t=n[a];i[o]=(o-t)*(o-t)+e[t]}}function _U(e,t,n){let r=Math.max(t,n),i=new Float64Array(r),a=new Float64Array(r),o=new Int32Array(r),s=new Float64Array(r+1);for(let r=0;r<t;r++){for(let a=0;a<n;a++)i[a]=e[a*t+r];gU(i,n,o,s,a);for(let i=0;i<n;i++)e[i*t+r]=a[i]}for(let r=0;r<n;r++){for(let n=0;n<t;n++)i[n]=e[r*t+n];gU(i,t,o,s,a);for(let n=0;n<t;n++)e[r*t+n]=a[n]}}function vU(e,t,n){let r=new Float64Array(t*n),i=new Float64Array(t*n);for(let a=0;a<t*n;a++){let t=e[a*4+3]>127;r[a]=t?0:1e12,i[a]=t?1e12:0}_U(r,t,n),_U(i,t,n);let a=new Uint8Array(t*n*4);for(let e=0;e<t*n;e++){let t=Math.sqrt(r[e])-Math.sqrt(i[e]);a[e*4]=Math.round(Math.min(1,Math.max(0,t/128+.5))*255),a[e*4+3]=255}return a}var yU=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,bU=`
uniform sampler2D uSdf, uMark;
uniform vec2 uRes;          // drawing buffer size
uniform float uT, uScale;   // seconds, drawing-buffer pixels per mark-space unit

const vec2 SDF = vec2(512.0, 320.0);
const vec3 ACC = vec3(0.941, 0.157, 0.078);
const vec3 BASE = vec3(0.0706, 0.0745, 0.0863);

float hsh(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hsh(dot(i, vec2(1.0, 57.0))), b = hsh(dot(i + vec2(1.0, 0.0), vec2(1.0, 57.0)));
  float c = hsh(dot(i + vec2(0.0, 1.0), vec2(1.0, 57.0))), d = hsh(dot(i + 1.0, vec2(1.0, 57.0)));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float sat(float x) { return clamp(x, 0.0, 1.0); }

vec2 sdfUv(vec2 p) { return (p + SDF * 0.5) / SDF; }
float markDist(vec2 p) {
  vec2 uv = sdfUv(p);
  float d = (texture2D(uSdf, clamp(uv, 0.0, 1.0)).r - 0.5) * 128.0;
  vec2 o = max(abs(p) - SDF * 0.5, 0.0);
  return d + length(o);
}

/* p is in mark-space units, centred, y down */
float field(vec2 p) {
  float len = length(p), ang = atan(p.y, p.x);
  float blob = 1e4;
  float gather = smoothstep(0.02, 0.62, uT);
  for (int i = 0; i < 18; i++) {
    float fi = float(i);
    float k = sat((uT - hsh(fi) * 0.14) / 0.52);
    k = k * k;
    float a = fi * 2.39996 + (1.0 - k) * 1.7;
    float dist = (190.0 + 210.0 * hsh(fi + 3.0)) * (1.0 - k);
    vec2 c = vec2(cos(a), sin(a) * 0.72) * dist;
    vec2 q = p - c;
    vec2 dir = normalize(c + 0.001);
    float stretch = 1.0 + 1.6 * k * (1.0 - k) * 2.0;      // teardrop along the field line
    q -= dir * dot(q, dir) * (1.0 - 1.0 / stretch);
    blob = smin(blob, length(q) - (6.0 + 11.0 * hsh(fi + 7.0)), 30.0);
  }
  // central mass bristling with Rosensweig spikes
  float grow = smoothstep(0.08, 0.6, uT);
  float crown = pow(abs(cos(ang * 11.0 + uT * 2.5)), 22.0) * (0.7 + 0.45 * hsh(floor((ang * 11.0 + uT * 2.5) / 3.14159 + 0.5)));
  float bristle = sin(sat((uT - 0.2) / 0.6) * 3.14159);
  blob = smin(blob, len - 58.0 * grow * (1.0 + crown * 0.95 * bristle), 26.0);

  float m = smoothstep(0.58, 0.98, uT);
  if (m <= 0.0) return blob;
  vec2 warp = vec2(noise(p * 0.035 + uT * 3.0), noise(p * 0.035 + 19.0 - uT * 3.0)) - 0.5;
  float settle = sat((uT - 0.9) / 0.35);
  vec2 q = p + warp * 46.0 * (1.0 - m);
  if (uT > 0.9 && uT < 1.25) q += p / max(len, 1.0) * sin(len * 0.085 - uT * 30.0) * 3.2 * (1.0 - settle);
  float mark = markDist(q);
  // spikes stand up along the forming edge, then retract into the exact outline
  float teeth = pow(abs(cos(ang * 38.0 + noise(p * 0.02) * 3.0)), 14.0);
  mark -= teeth * 15.0 * sin(sat((uT - 0.6) / 0.48) * 3.14159) * exp(-abs(mark) / 26.0);
  // liquid floods outward from the core into the letterform while the central mass drains
  float flood = max(mark, len - mix(40.0, 330.0, m));
  return smin(flood, blob + m * m * 130.0, 22.0 * (1.0 - m) + 0.001);
}

/* dark studio seen by liquid chrome */
vec3 studio(vec3 r) {
  float y = r.y;
  vec3 c = mix(vec3(0.015, 0.016, 0.02), vec3(0.13, 0.135, 0.16), smoothstep(-0.2, 0.9, y));
  c += vec3(0.92, 0.93, 0.96) * smoothstep(0.55, 0.86, y) * smoothstep(0.75, 0.15, abs(r.x + 0.15));
  c += vec3(0.55, 0.58, 0.68) * exp(-pow((r.x + 0.72) * 9.0, 2.0));
  c += vec3(0.42, 0.4, 0.42) * exp(-pow((r.x - 0.8) * 11.0, 2.0));
  c += ACC * smoothstep(0.05, -0.75, y) * 0.9;
  return c;
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float leave = smoothstep(1.34, 1.79, uT);
  float shrink = 1.0 - 0.07 * leave;                         // uniform, never stretched
  vec2 p = (frag - uRes * 0.5) / (uScale * shrink);
  float d = field(p);
  float px = 1.0 / (uScale * shrink);
  float cover = smoothstep(px, -px, d);

  float e = 2.5;
  vec2 g = vec2(field(p + vec2(e, 0.0)) - d, field(p + vec2(0.0, e)) - d) / e;
  float depth = sat(-d / 13.0);
  float tilt = sqrt(1.0 - depth) * 0.98;
  vec3 n = normalize(vec3(g.x * tilt, -g.y * tilt, 0.18 + depth));
  n.xy += (vec2(noise(p * 0.03 + uT * 4.0), noise(p * 0.03 - uT * 4.0 + 7.0)) - 0.5) * 0.55 * (1.0 - smoothstep(0.9, 1.15, uT));
  n = normalize(n);
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 chrome = studio(r) + ACC * pow(1.0 - n.z, 2.0) * 0.55;

  // molten rim flash and sweep
  float flash = exp(-pow((uT - 1.0) / 0.12, 2.0));
  float along = p.x * 0.85 - p.y * 0.5;
  float sweep = exp(-pow((along - mix(-320.0, 320.0, sat((uT - 0.82) / 0.5))) / 42.0, 2.0)) * step(0.82, uT);
  float rim = exp(-abs(d) / 3.2);
  float halo = max(exp(-max(d, 0.0) / 18.0) - exp(-60.0 / 18.0), 0.0) * (1.0 - cover);

  float k = smoothstep(0.98, 1.16, uT);                      // chrome becomes the true logo
  vec4 logo = texture2D(uMark, clamp(sdfUv(p), 0.0, 1.0));
  float alpha = mix(cover, logo.a, k);
  vec3 body = mix(chrome, logo.rgb, k);
  body += vec3(1.0, 0.55, 0.45) * sweep * 0.45 * (1.0 - smoothstep(1.2, 1.3, uT));

  float vignette = exp(-dot(p, p) / 90000.0);
  vec3 bg = BASE + vec3(0.045, 0.046, 0.053) * vignette
    + ACC * vignette * (0.06 + 0.16 * flash) * smoothstep(0.1, 0.7, uT);
  vec3 light = ACC * (halo * (0.32 + 0.9 * flash) + rim * (flash * 0.95 + sweep * 1.5)) + vec3(1.0, 0.5, 0.35) * rim * sweep * 0.55;

  float bgA = 1.0 - leave;
  float markA = 1.0 - smoothstep(1.47, 1.8, uT);
  float a = alpha * markA;
  vec3 col = bg * bgA * (1.0 - a) + body * a + light * markA;
  float outA = sat(bgA * (1.0 - a) + a);
  gl_FragColor = vec4(min(col, vec3(1.0)), max(outA, max(light.r, light.g) * markA * 0.6));
}
`,xU=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAtAAAAGECAMAAAAofufSAAADAFBMVEUAAAD+/v7+/v7wN0ryV2TqSWLsQlr8Zmf+dmz+/v7+/v7+/v7+/f3+/f3+/v7yKjr8xsn+p639trj9h5D0MD76eYb81df+lZj86Oj95ebxLUH/2dn82Nn8vML+m6T2VV385OX+4+X/AAD/f3/83eH/y8v72Nr6ycr96en/qqr/vb3+hHv9YV7+3OH0bYH7ysv/VVX/opza2trS///6tLf+wr383uD/mZn/Var82tn/3f/75OPatrb/f//4t7n6vsF/AAC/f3+/v7//v//83uEA//9/f39///+qAFWqVVWq///MmZnUqqrzHy7/f7//qv//v3//ttr6yMj9ycn/zP/819n94N3/4d7/4N3/7vP//38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADJ64uhAAABAHRSTlMA/gf+/v7+/v4uTm6Qr8/99/78/v7+7f6xzf0G0/z+/QnoAQLOBbLVkwMF/vzq/rID/wcG1fy5BQOPB3IHArTUAgQEBHgBAgIDAwMFBvwEAwQHcIoFdJ+24y0CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyi1/2QAALcNJREFUeNrtnYeW48iRrsEECDAdCNO0RbJcd1Wb0RiNZiStpNX6vd7793+QmwlDC0sigQQYcY6mR93Fmmrkx+AfJiMMAwxMQ0ORwXMAGw7OBhANNhSYBc2EUfFPeB5g/YdZ0Mzd0WjkYiAarNc0R79QzkexUQAarM88I+GaI9+cGAOgwXoMND1iGYAG6znQBhuNAGiwofCMyAXPoKHB+sszcgFosOHwnCE4RiMCQIP1FGicwfMI8tBgPeUZ8UygofgN1kueDZLFswvdHGD9BDorIhyNOAAN1kuejUzBAWlosH4CnS04AGiwfvKcIzgAaLCe8pwtOKCuAtZLnvMEB2TtwHoJNM4RHJC1A+sjz7mCY+SC4gDrHc8GzeN5xAFosN7xjHN5hiQHWP+AzsvYRUkOkNBgfeOZ5fM8IgA0WL94zs/YQZIDrH9AFwloSHKA9Y3nQgENSQ6w3vHMi3iGJAdYv3guyEDDhUKw/vGMi3l2oZMDrE9Al/AMSQ6wXvFcHBBCTAjWM55ZCc8QE4L1iOeygBBiQrBe8UxKeXZhfD/YgHjOBzqeI/0EO4XAtAEal/OcERNGID8I+/SS/AY8SzAdeC5NcGT0jkqYX9J/x4Qyxsj+N8DAuuSZV+D5/IKs8M2CY8b52w8/vG89f7FYeAxEB5gGPLMqPI9OJTJCXzCb+7tFOHMcy/4wFWZ5EDeCdc6zUY3n0zqhLJSvFrYZgZya/VcAGqxjnKskoFMJjU54fp7sSf7wwTQF25M39Ht4pmCdAl0lYZdKaHR42Y9oNZtOTWkfYjOn0wXUEsH6wvPohOc/o2X44YRnAbTpQS0RrGOecVWejydDoye0XJgxz3ugP0wf5+gVgAbrDucaPB+NaZQJaOanPO+Bnk5nS/QAQIN1CHR1nkd7//yCHgwW2CnPB6DNHYXiN1hPeN4n7ZDgmR7xfADa9tALAA3WHdDYrQ70XkKf83wAerJCX4FnsF7wvO+FRk8G3R7znAI9/bBgoDjAOsO5Hs9pI8clz3ug7QBDjgOsJzwnikPyHJzyvAfaWUHSDqwzoOvxnCTtsng206TdDhQHWFc41+U5VhzoawbP5kFxGAA0WD94jhQHenph2wuezYPi+APwDNYLnqNOO/RJ1lNMMxNo2ZgEZUKwTnA2avMcddo9IMHzOg9oUyoOeLxgveBZlglf0dLP8M8x0NOps0E/AtBg7QNdox/pWHG84uXCNPOBForjtwA0WPs8k/o8C8Vh4FVoFgBte6A4wNrH+TqeXXnfamYWAe2s0BcAGqwXPI+oQbxcns24j4NCjgOsfaDpNTyPMPEcsxBoUBxg/eGZ4bllFgM94+CgwVqmueJ8pIzO0c/hughoc2r6BMreYC0DXT/9nISEpNBBCw89tebQOQrWLs/GtTyPKPHNQqBlEvoLOGiwfvA8IptZIdCmCAlhHgdYX3hmeGuXeOjJG/oEQIO1x/OV6Y00JCxx0B8CCiEhWIs4VxyXm1Ml9KwSoK0NLOQEa49n49p0XRISLkp4ni7+yYAkNFhrPF8vn6WDxr9xICQE04dnREa3GCvJ2ZlrOdEOQkKwtnimN/Hs4k2ZgzYDcNBgLeFs3BIOxg56a5YA7aygjQOsJZ4xH93ooFelOTv/PGcXrS5EB4OTAGsE5yubn0+LKoFd5qDf8acznj8ZKeKvCD09wVmANcLzjfI5aoReljnoqc+M0+VYD69yeyElWBh4aLDmeOaj2x20Py4rqpw5aPQJYe754SLwhG1clzM4DbDbcb4t+5w6aF7qoBfM+HS87O0Vse3MjtdV2JYzmcxmcB5gN/PcgNwYjTjellW9bQ8f78Z6ekE8sKenBgcCdjPPrAGeqzjocHmoestdFWSzMKeH6y1raXAiYLfhfHO2LlXQXpmCto+KKjLrTeeT6cUwRzgTsJt4RsRtgucReit10LNlulVFyA0jkhuXtw/hUMBu4NlAjbhnWST0bNMuc9AvKc+/N8g8NDN4BskBdj3OzWQ39g7aLm5LCtPVWNI9s62zzrocDkCD3QA0bYpnSrbjUgeNX6PB/uiTgd/8LLkheAbJAXYtzQ1Fg7GD/igctF3ioI2n6L/7iqgXmtPsL7PgaMCu4xmRxnAeUerbxUDLHLRU0OjBwCv/cZo9i2Zt+nA2YNfwbDSTfE7b7DYzwbNdUiR8iFavMG+S455l89IzHA5YbZpla53bHM8jEjvoIqDtOf4RoS8GWfnWOm9UmHDQFM4HrD7PTbrn5KKKXQS0XIRsPPzewMybmfmT79azFXTbgdXDOZpbx5vkeUT+5Nt2MdDWM374hOhqYU8LAkc7IH+AIwKrBXTT7ll2JW0ssxBoeZPwBeFVYJlFg0nX4VImQsDA6uDcsHsejTBLHHQ+0JMVQjyYFeIsHTRMJQWriXPT7jnqSrKKgZ7aW4KfFyXXsyIH/QCnBFaDZ4M07Z7lxaudWQL0QqiSSbF7lg7agxlhYHV4Nhpp5L8oegsHPS4CWg44Z7sSnIXtmLwwCwZWDeeGc897B83DlGc7J7kcEFJ2HVwYrHoDq4MzwkwBzlFXUjHQ09kSb2alDtr2yQsoDrCqOBtUhXseufjj9/a4CGjZxEF3pf7ZnMmRSgA0WCWeDTXueTQixB+PC4E2fZkGKeXZkqsLgWewKjg32lh3VlOZO3Yh0FNng8rmz8TYw5AZsGo8qwkGYwfNfLvQQ8tx0CQo59nZ4H8BnsGq4KxKbSQ1lXGx5KgmOOwtMZ4AaLBynBFV5p5HrhAT40Kgp7NqgiOEKehglXhWUBk8StnhrVUI9PrRw7JVujQinMMye7BynJFCtRE56NVsXOyhfYo9p0JESNFvAWiwEpxVFLpPIkLqW4VAr4WSWM0qCI6PIDjASng2FOY2kpQdmjvjIqCnjodZhZIKpKDBSmhudkRBjuHPO7sI6LXM2JXNu4sTIcAzWCHOisVzkrLbOuNCybFjaFNBQM/eQECDFfNMleMsU3aLsVUA9DpcIV5BcIzlIk4AGiwPZwOpFs9xREi2llUA9NqaV8jY2XHNGw4OLJvmtnAWEeEmLARaCuitVUFwrNA/ANBg2TwbSH0smESEzLcKgfYZnpdm7GzTAsEBlodzK7FgGhHOnUKgw2VU8rZLeLZ9Bj0cYHk401FbJiJCqwjoyTOKpoOZ6fXZTDPN3RIWJYNl8my05p2jiNBzioC24gy0XWKyafTvQXCAXdDcLs77iDAPaNujQpKU8ywFNAgOsI5xFhEhDawioBcMrcJynm24pQKWwbPSlucsE+53YhVIjtlHxP1Snm0zXKVLscDAjnDmreIsa4S+4+QD7cwx3VYR0HP8d+CgwY5plmKjXe+cRIQpzxlAW1sidySXC+gthQw02AnPBmKj1o3hVVgAtB1QVCEgtG3osQM7hjnC2W2f5xFigZMHdNya8WtpQDi2ZeXlHwFosD3OCHeCcxQROvkeerZCclr0uMjEn4qvg1HQYEc8YzbqxFz0v35y8oGWAaE3LuZZmGn9Blo4wI5w5qOOTESEk1wPbVpzGRCW8myLgBAy0GBpgyh2u8J5xNB8kQu0aQUUPzvlPI+3zACggWbURRXlVHBgFkzygI4qf6uwlOexveMwaBRwjp1zlzgLwYHn3/KBFpwud+NynsMV+gPgDDgbnUWCqXG0EoIjB+gowRGU82zOPmKYbH73NGuAc9SUNMkEOmkFJVUCwtkzTOG4e54No1BrcErakCIsFhyZHjpuga4QEH4vE3ZwqPftnAvbQ12KJSC4hRQ0/2mSA3SU4Jh/X86z40EHx53zbCDCirwmUrVQ8zIF/cskB2h7XC3BYVsRzwD0/dJs4IKBuDylWf5T9YVChv5PmAN0lOD47Nv7QUoFBRW4onLfzpkWSw2EUp6R4uKhi1gwyQHaDOWfWmOr2GwrYAj8873SXFxDYXKLMNrjgZBqDR3VvLOBtmcbTLfVeP4EPN+pcy5q3XfJCc3R9FyilmeOnhdONtAi0MMywVGFZygQ3q1zZvlSYy+cj1+kWHEg5jvZHloEegS9z6rwbADPd+mcEcl3ziIORJc6VLmDptib5AA99ihahVYpz1sGM2Xu0TmjgnsonKIsnA3lSTtZ8z7wfAq0AHXll/nnR0foDZgCfW84i3/mJ+k4w3vmL16q2EFjGjiZQI9lApr7j2X+eeJRA9ao3J13zo8DXU72zGe82FCbhKZ4IyHOANreyStXpXpjJngG/XxvQNMiqWGg/Ayu+AOlnRxyEMd3mUDbsxWm6Zi7fL0RwoWr++M518e6qdQoeLFaxREJjiyghefFZO48lvG8IlDvvjOe8zSDS0mhc455VhsSynve32UB/Sh4Fn9WJqAXK+gXvQeXfBTf5WkGlpFyzvxOigXHwrn00I716HgEbULgGWDed2DEGzKzNQOnxChzzsl3U6o4MIkFxwXQjkeRu7OsQgntBEvg+T5oxoQyimOgL+sirFxqHL6hypCQ4c3EcrI0dMCQ61vJn2WbgJ4juG81dJrFrzi9YkJiN306mYATXC419t9SaW+/i5j/mOGhLctfRgm7Ip6FKGHoFXgeNszCNR9XT+I+I+MQ1rkEV3XOybdVGRJKwWFlAS14poFTaI+TgEK76MBdMzmf5sxP25ml1DDqUKC2cZTi+Sx10CdA+ytEvWKencWc/iuUU4bsminjGZ/pCdFCg/DzttBK311hldBFfHcQFQegv1usEImHNhbwDOnngbIc64ychtA90On/6jGgNmcn+5yzgP42x2T+7btCnoUmgfTGMD2z0Bn5ZW1moGP26xKgtHGUoefJUdS35zmUBZWwmOdgiV4A5yHCzIrnOOOUYXRV/KQyZ+ditrMygA5lQWVRRPN3E4+hL+CfB8RyBLPQzG4ZMzdNXUFKQ0JCPCsD6G+C52Uxz4uoWxR4HgDHNWAeuXEX3W3/VXU5O4Y2E+uY6JRnivhJe/SxOTIHsniGcLDvLB8DjSkvhVl2OCPj1iytypDQRVJwXHroueR5km/OxIfujeE4Z1LumEfx7ROEbi46KG3jSPd5nwEdMMR/KeQ5gPRG/1E2YsdcJUATQgMjAzVRQlPZxsHQfGJdAi1oZUU8i4jxM3Rv9Ngjx/8XV93myvcdoaiRH0SZg5ZNo9Yl0P4SHQ2cybDFhqL/Ajz3kOSES0yqb1fjjBhGE1Lj8OMom8Zx2E9/xLMT8fytgGd/g7u9PIigeaQuyElLPsakmsRIaaa4SZiTH0IVzxTPnXOgHecnwfPzIh/nbwHvOhw8O6d7obM+xQenjIWReksvXdo8zcZpj17DguMfljv7HGjZwIELefZY5+HgQQbGoc3dONqqDKOjQh4WMNdf38pI2kDX8FkrDAkPguMA9HfhM0YFPDsLj6LXrt0zja764P3U7EE660s8j/6OqIjiWFoIY9y9Cp4oo6FI2Klz0BQfzV488Ezwc+jk4ez8tCHoa+d6w92nkgjByBgW1hnSV+JJIwFw+iWnr4ohJpQxzm9wgoxgZCh7luocNJfD+M899Lc5kfPA8mwSuDIc7PzAT6JkRhNnXf7h3B+OT0jeCwaSSi0j0sQRwDQ2xpvgxKUYG4bKJ6guZ3c6CykBtpDn7yYB16GakjUOwhW++sJZ9wLrM4yPSCaXQRxOQjyiIvHFiTqhcfjbGopydkQIjvEp0I8TjyDu596FlfVwHaqD+XkfV3hrGnOd9dGtrTfeh3CxtMhPrMUD8FUwwQ40o07O7nbBMTsZxp9cDszl2bIWQj5rUR0szcy7nEc6JIceXSA+xHCYRKKhNIRjcU6n6ajKZannV/101OXshOCwT3m2nJhny7kcwSF+x5HNSJqMfq44tlJwLcBO9HU2VV0hHPsqElFcI4JLeoOapZlihIyW3urKHLRsgj510Jac7cyDvMl1iXzWBOizgRClYDNpUougQtoOQtaoeUGu0E4hllkIaVdkImgsshv0cRwj1GLdFamaoEvRZmaPT3n2mMFyeZ7NqaHR6I1rP7giny3ZjtJ98fSfSkzWstO3XiwnYoRvy0S4Mc9N+Tg33RPR3rnW9EQ1ngzf2ePTfVbCA+fybC3mRKvNg83csZR4R4BHfGN86Hgwym5/njZIpL+TZNJoQu+tAGcIDvnfaSQijGRz6xGFKgcdrWc7BdoXPG9zFwG5mvXyK2rYco+Mp8ayLP1D98RGSi3aNt3IWzmSzR2EyKr67Cj2os2DZ/45ewfh2J5p0LzR1ltdY2NJQ/7tSLg1pxzpfmocLeN93QeJvFuiaKfmxZpj8TtyMP9X3SoU6leQ6mZukoJuAAncUe5SVdVbCI6E1pTnxUdEtlb23m6ZrdNwcbe6FhdNLRJ9zSCBO0pXKXLQJBEcB6B3gmfPyeTZ2WpR7M56t5PRPRlLRo038Tbm3dSXFClohlYz+xjox8Wb4Pl7O4vncE7R32vZEaF+q65WxpM+/WaEFsetVVJOTkyFTEwydgeg7cVG+ucMnu3xbqVXtu708+ueXDQ+nV57O9KkdaYVTYTGZHuI+CTP4UeMs3m2pNzQlWflW+60sihj17DM2rc9t3VeSkb2y4ydfQR0xPM8g2fbnm3pzzrP5b+jsDAVHE2rrP29lHYcEFXxZPYCOsrJCZ4Rnn9v2gLgIxvb5nj3rE0v0r276HQWs4IkQc1FEjcdF1bxZD7741OeMX6embZ9zrOQG9oP+robF00SwaGoD4K2wrQSBU1wYNnHSYwNwt4Fz7ZpzzyisXxW+Z7X0FjqoJW9fw/DNxR+nGIVT+YkOxfrDSeD5128ZkJ7oO8ic8fTe4RK376UKr19pSTF4SIemkc8z+ZCb1zwbJrWVqPWZ3DROG3+UxwxVNnPrZeDRtQf22c8zy55nnl63BwEFx27TiNdN6X+v+UyosZNK3HQsuRtHvH8GzmAwzzHOZIbWmc3VL/v9bJ2BMcx0wrktJJF9QxtZHruwHOGfzZNJ/jcD7mRPKihJzrc/cyz9v6inDZ9YVbFjy8n9Ut8Y57NRG8cm3TP4Zwa/7Y/WzTR4EUHToFutc4vt6g0OTZQxecLJv54D7SZ+Oczs30N5iKBjD4yuhccbdeQ5C6VBidCN35INM3PxTw/Z/Esd9D/oW8jtNqJljoynt5X7ERZyWuHjWRvFXRxCAGd6OVc/5xEgz0E2sADddIu3g937uonYIdFWTp9ispLV+a+rJ3Js+WL8LaXSwflIx9maEiN9D55h00rLrl1DI2CAADRYGwW8jzzqNHbHcdyeOEA+5TYfj5Cx+9XTm6ZRiNe1fThCAFt7XmW/Ui/mZxHg1Enf29HKw8y28H3Yz80uMnArp9J0/zPz/cC2o55FvHhaTQYMNmK9NJXnmOih+akcRoQ6tElG0mPa2LExgUTlxloc88zuuA53BDjS98H3w8uNqR7B63NX+uaRlMFXdxCQNspz7ONvG91Gg0GS9zD7EbWkxtSAm8vOPS6Oll7nWzzRe+ohSNpC5X++YznMB5iPoCFO1ECbyiywz0MztMtg8MIrrVkruGfn6GVEwsOU+oNcsqz7Q/DPQ/OSZPDWFT9hJRb/S5i4yl0jj6He55/RWTrnNYGqZzJP5h9aIOJDelhSYWeQ/xcWqnRtPHsk4ulgJZEx/45sA40r+3Fivz8dVDr/dAwqiz8eOOgrleBeYVG08bfjoRsx3Ennb17O+XZdLYMDUduDEpJ45MNm/r+dRgtlh6N/+wU7SWzzxENrHVK89QOV8Tox8WUK5R0v500Nc42auoro1xWcG+r8XVdHC1nafAnebb3PK8tP3LPw8NZewQq+L3TJuS4QHfFtu7OmW46InTR550d8yznmft7nqdRsq6XnUh3oKTdczT2s/YJ1xRql+IMpBuX/5huE56FWmaBvZcbls8HlKzLQbq3TpoYKOuvkzhqyvWk2r2Q043XCKOKStIZirhvH9zz+7CSdcNS0tQo2lMU/QvTkml5x+U47dF0jZOijZPUthla+gLkmOdH6Z5/P3Ccjd6mO3hxGizhBRGmY+OKlNOHneXNPn1uLMOEZyp5Tt3zbE712G/cju7oXeGw/JNzDzXVEWqX7uVRox+QLqK7mGdP8LxIchtTeyCdSDWcdL9a8Eg1KZh+sGOmYfIjbjRtWEBj4tlxcZugVRjrjemH0GP6z2BsWknTHukOWrkysO+2F+pDP6g5Jc06kjQgFDzjhOepUM9LuaDtjng2etYnzetVuvZQY6ptlroZY+hjFBAm4wqmcXJDzqy7J/d8OPW+KGlc39scwkQ63AElHPFINYcred1q+iFxz9j4cmfu+eCke5HBI1fOKUqZxqRP8qq6uYj5Mc/yutWRe75LnOMDN3pQZqE3HNDBUZPhjXT4vySqEMr258Ca7t3zvannM6K1L7PwG4cUoaE6akLmlhm1i9LgcSpwjt3zUDuRqiN9ZXDoUkIZ59x11WKCG5i5dYB6OIqaInmrO2pHCuypMEeWBr+i/3zPPCdnfU0tlqMjVBBOTHyyM94o4aSpuYh7pvsROJQZky2j66QdaSrd85zcr3q+OOv6Z4zRiZ2Rgw+E0wjxEsZdTkmmnGdNntGh+tz7C2myTdRcW9uo3C14lo0cw7jU3ZSTrnvCZ0Bn2LFnPIFcYI5PLfkCnnFuDZ/REdO9Fh+YBeba2RJZ7p5O7cWc/PwXwPnklGtGTPjMHyBUjfAizC7y4i5W4HT24gOR3tZdMBE8zzyCN7I8OAlY1LkBQB+fcc18h4uNklH2qLaRrHeNqjdwMjK9l0wTPLfW4TPGm8l0+rhYEeNHoPnykGu2lbIGZ9nHP8G5hyZqg5xUffQu80HxxpLlQSLLKbPt3fSJXnG+9Yrh6coRRUAT9UF7+tlAdb3FlelJ0GZiLpaIeo8iGFzhO2zcqHy8dZPSLkON7dY9vztKWkpC6X4z8cKNoGVo+8toNuNic/ellNKjrRv9c4waWnZ24qI5biupuv/xNb3vcu5DENtFtwd3tgPBYAWkDaNuhdglqCmiEzfpum232ByuBujupzHz5ai6zcKKgkGQGxWQrl1nkWMKm0BavB4TSinuZNZP8jfAWvtpQoNQpusW0a0UcM4Vka5fHk6WM9yO1PGvnSCNdG6iJmTub7D4RxC1PQOtFc/VQPULaRw1UHxFqNlc4LV+WjCtY8sHwc/zJSaj5zgYBKBrOOkrLh26FHfnXRtmWsuZCCIUlH6Dj6Jdg8BpbaRHVyCNhoD0gWmdYkQuPjcpesEED3OeqPoTvabTMlkcPIgHEDOtD88IJw/3/wHP1znpq5CmA0F676f16KB2054qwwCab3BS11xo4WRISCNDiwZq3HW4PBQvja7pHI4rI0OSHl2XXKgBQDeH9BVn6TI8iPDwmOkusx4YDSPc1uQ4r0I6c953j5+C0eUANQwsN4z0NacwHC9t7K9LduSmGfjnpo/yKu/EiTGYy5uo070ug3IOmhzl3SO9fxCduGmOB/QktTjL+q2l8UHQQcUzcZ9pN0gTSHU07J6uQ9qlgzoI1N3M+MMqAOCxoZO8Ki+dHsSQnkNXw1sZgpkyzfqm6/obXDKsRGqHSHMEYrpZ32Rc17LDBvVpmXjpTlIefGDeQYOTvG7bHhtUR0KHWjr6wAM33eBBXrvft5G7WoN4ErcjPaBKrAYHebVjokPz0mTUlZFBeYcundJtfmlgFXE86s6G1C/TIc3GrasshtSKZ3Tb/8+GcZGzO5qjXWm3x/YMD+WmFhl1bAxSHjfAjGlTjQx0AEjLLEfXPAPSV9OMm51W4fYeaXRLcKwCaWC1MsyGktErtN/HoA3Po31XIzBdhWZEVQ1dcfuMtE48jwbWqKvQNWOmdHSy29vmUs14Hh0adQHqPJxbmYfF++ml9eN5tN+qAABn0NziVPtkxHTfHpKWKzz7+CzV0yxlc6vuh/et0lJ7I02bSEN0eOyZo+UQ7W8c6RfSGvM8Gl7v+S2uGSFM3W76x3h/Wm2u7p8FpFt1zhHNHR5DX3pLUbcdSYB0VZy7n0nYiyC9Dzz36xOveZy7Ht12cCw9GMYrfsJ+LDXk93efVotBhJmflVo/s94snuWDGdZdwzdjfabUJ6egNdJaFlTybSgrFao6547DwPxT0FX+9Yzn0WBazys6Z10PR9fW0v7x3AMR1xDOGi3EyURax7STrgXvcqQHnPBInLOOUuP0FPRrWur8BuGNumOASCfKWctFqXlIa3MMehe8y5Aeou5InXNvZCAjGi2Z7DXPyTDeATpnvZVzBtK6+Oie8zxKdMewvLP+yjnDs+iR8NC+IamK0aHIjkRr8P7hvPcsqOsnqIJn3vaJ8CE46TQQ7F0CdW/p1kPU4TNUwTMW3xm3i/QQRs93uLtpKOeghGc3eZe2HNT0vAuv0+16Q0FaScOoi1Ey47nt46H9BXowOEcEdFXvUjLxiyd/les35t342dBPmA0NuvYbdWodhIeKeDbQ4aDad9L9KxwmkeCAcE68dNtHIZfZKfPPh7Nq+aQ0SYbW1Bo9LwTknES7XlrJxFx29jfoYqeWNhWrqjj3va5VhHR7Z6GE54z6Rgd3OntTOExqggPFuV2klegNkglSF066D0p6+DgnSLdxGEo+50iOY+zCSSPdnXSXS3vbtRZmfKupeuR/0Hdwdi7Rmuj78M57pBWHh0oG9BemgG/YaXq16VxliRN1d4JzjLRC3aGEZ1by40ZH2K6T1rZfaZB55+6Q7oTn5L/bspMmOqak7xLnA9IKnqeCPrhKH+8dFA71iw3jIvdAejZqH0fz+3KQsvQGqvYfN9r1TdrJDhlL3CnOCdKNEq0kvVGnI0j6p3bPU6vY8F4ydUUuplGkO5LPyj8iin8+XZw0UlLN6h/SjYWHyuRznZ/BaL3vV5Oe0ihzeYexYNaJNLKoT00quH79ArXvqGjnRKMuWml1RpoidFuXh5o8sHR+V35UtLu7qWvZMeSeuivRSQaXousfKO5YPnepJl3c7c1N8fRBbVzgc30rnhoHccsnebQuss2n12G2o/0iaV/sylY8pCRZ5t5Wh2v9Q7ijbAeCYLCQIorqrr1W1AjDkIFuPel2D7qTbEc8agPALSKJ1EE62QXd+E/RQOKg/X6lDmRH+w0sPTROqkoPpMhBuA21/bR93G3LDl3Vs+u6TBglhFBp8lf5G25n0ohiZJT66WTcg8aervUBS7xNH62VenZ5xG8McMwwIUdAH/0/ae0PJHMpLkZa3aWIBj+527/03N6UAy1yz67E+IApX/7w/u55XuAntogt/b+B+LP39xVnBGPxurYnbu6ZzrpqrWo9R8ODL1ofgUVbArrb0iBPQWaU/vcf3iXCu8UinM0cx3q0bTO1D7HJf5kK+2A/OpPQ98QpP4i/wwPCpF1fLX5sdFgBfWSGqgnwjW+AaD02bEdIdzV22xVuTnhXgfJ/kxz7guPQeZQES2L/4zTfTNtxZqF00u+raBx//G2ocNatvjEF03jvlVNvjYiaIcNqUl9KLtGUfMaolxstR4OuywnCAsA//XEzlw45nEiOT5j9YB7b/ndtywkXW8/byHeDcMrCrf/pj2+b+TyQ0sTb/FEg1rajjjx1/CyxOknPFF4La/P8Vd/NUtLXWICykLzCmbLPy41AcDGRHvkI47V5YXunLFD2g+Cvq6V0xOJ7fP7860oqbOHWI2kicRdf4sk/b1tSiziWMZWj8111edy2R3cwpUC3JjeEV6aSZYHyu0A5nFjHJJuZdhAYMxEL/i5FmS3jbyFEth2pkxM18jjxgw2TTA+o5slVDldALd9lUdd/11Lixo3EMmH87W9/F+xOUDZzLdEdguWd/75ZMiEwku8QhLPTd0P6XT6kL7Md/1lqtaHc73Wp8o/pVh+Wq0p2tCCfxGdxxPIP79udcKmpR12bZgnL0i+Hvj8XLEu9zZY//HXrh+GJTz5KgMh/rvevWwTP5Iv0O33fmqHYo5066RYflZr8nepPGi4dM+UbT7hlJ/WpZokdWPZ+eItyzGz57om40Xnca5APee8C8cKFiAxlbvppP5y953cV3JZG1LZbilAR4ioNB7nUCHS52fqLhMS1WWrSxZqW0Mve336ONcbbxtstZmUaJclLT8QLf4izw69Hqxn6tOU2xz23MxO11fRA84VwdT+/y4RKIPyjiNuEQlhP1xVYljSvJczB794kk5gtNzILcmC5UKBIlx6IF0ZZ4f9wqN+lyWHSU+nRzJXGGrKjvQSe23jVU016w2VSZ2x+F3nmdTWWBc2maU12wfuSylcvxcujN0OVyFHqkyDYJDB/uixG93ilYssdai139DSaiVS0xFTwSJZCM08ssyLKkQnpG3hLWemjq3fp2B/tcsE9jQWK7338HMuMJ/SE8qckSzfdN/fcdg8xarduyJrstGr+oqSsA5OVF0jXataieedt/km+mM89X4iMDxWCx9g1+978jxHML09PVfo5e6WmKerolkd7fRC8uV7YpnlmJKLZn1lmPZqFh337E8GYxS9erytEj2tZPwn9+RuV7fbGw1PljntVbUMKvFdHG6XaHWLRkJBumueoBrja7urSLPXCm+xw5vMgjh+rvEp8kVDN873OqP4u74/yiDfNGZ1Yu7FhAzWWhuNBLps/N9K9RkrDtu1ixZF+gaT5V/naN88PxWvXlRVKGJW2xVP4Wnu2gMJe5UbdMzK6HWXRYmxIGwC6OZ5d4ZpFFOjPximrFUx85Xjmz7l8raB5ZpvTyk5d6O1VdAfq5em6SRlJw7LOo6G631/ZqpO+tVmpwaW8NKI5iGi27co4j0Uwt5I0/xrRXEOihNtnKtezf3l6QDcNWpFVcU3HQ8Wrmo1urdXY8MYeaYSa4VmEgYLmrVQatj2uZgLnsbPbCh9L6LI2zf78MxF/84oxYBWkNVQeFGmxy6HV2PCmqwviJ23gGKXUYBsvdMaVYZY4jyWVDGPKauZD7FRqfGlqO2ay51kzpJk227LbvUJ79aiRRhLnLhMO9m27m1Wn2ZI4izBwviSC5vcgjGku9dBJ/BgGH+W+tbgO2OSJ6SWmW9r8WeNTrLXmjmtrLA30i3JZm/YEkoLQ6mZbkY8VPvGH7c6pHEHGmeq5XFv88o8q+rMkQZqk8VxtvPMx0205aX5liH9jAtqlSEqNhWM91qD58VEmjpey/S4RzpXTIYlzfv2i8EadFjcBXC2XVbYYG8qpu1fwfMuP56bO2Xl0api8Cyids3gnSL9eI7sna9tcxIFfIk+qUCu2vg87G2cNd1W2GRtes5HgBk3EYyQXE8HopKrJr10E78LHUu7tvh8LSKvnQ2b+RgRJxu/VHjXq/iKAyzTSzhmqrC3ZUTc0vCEglEPs6fIXgXNN+xZ4/1soZ7aR1cA6CREr3C4pMozWrmsYRlf3tZgemboiJ+229SRqDiu+kmeXRp1wtWmeLH6ZM4Ko7Duqld8biwiSk7i23aYr6kJMa46z0erkjjpF0qs/OiIkf/G/1ZEaUmxMfopSx+yjFzp1MiK2NdtuGPl3xlPL59zFPQB9Es8l7LQUZNSosVxXIZTziZjshatrk8D7TBDmc39WLyMitMZG3j55QJ10A7d5XUtOfNRVO1/KjpacdMXQ8LqKChOBIPf8Sb20hhNl6eS9QtfbTSTOjlOFZfFFj84ikNL59W86OuYWxbSrv9ho4gNekZC+RgZJrbEJFo4EskaWznIW3ia6WBinROq49Z+8JUHG16cOz7mlG4gu1Tez0bHsqER07Qw0J9ggz37sYOtIBoHzUt5AETplUkd1i6/1pVvvRGtkIK30I5aTnuFstBkbVqga1m1Jim6DkOeJXUf+SgHs+PPPGOHlPPhWO8E3l91HD0+6LIc2sKrUNNWpZ0NHJ83LHk6995YbPfAHtArtWjjb1iyQvXRk5f1UN8EnRTfWwDufuWkF17X2+yz6hnObe9Ki7bOFPwiu/cAN5o9r0Dy2rVD6WEznUjrXgdmR3plp57WUNE33UWucPZNWYkO38CHVcNA8XbNgEM+SXZ8VWkMt2RxqhVt5C+WzF3yrm+GLeqTr7rRs6/iadNNuX7VGB7KDF+5kqnrpKt2VaqB/g+eOXadQ7S0xEjj7k+++q5uwfpYl7gdtWxmiK4gNMK3fZ9DVT6QN2cEKl4xViW7Sji95gJ/Qclf9XpWzk9k2IZ0XNRPW1uPEl6HgF43PGTXSj8cJ0rSf7qoH0kZPKc1tsKzkoN2jJy6T6NtxJaCjS4JRAz73QuexVsb60ZpI7fzlRxGA6n6CkZu+lmmXYNTXQDDngbQRG5K8B1ZBx5/GKuLnnTtmNZy/jwTwC+L+Y70UX+SdZe9+Dw46fa+j+osu5H4kZAzFOx8/D8oVL/3g+ZMK3TJ1d/LExa98Z9rj4v572bJsf+9vmHjV0wsNauIsr2RxbLz05aD3TCNSfTfQIGlOnkbiqFVSnZO7K8nZXdZgxZkFY7PChZLZdiVe/J8efjbI3KkFtB3j/KPeWiMbayP2TpVgHoxwLniDRx9cEuzGyc5x0YUSOn3qpz/pamaWDz8Ktx+TNqIv9WowY9uKcP73f9PX6kJUYSCM8xyUORs0zOePAh2eiSBbWENsu3WBdllG7C0jwsAumDCQ4Bx1xcVDXxDz7XENnBfypuDLk7J7gi2doxFRHZ2gOMP4F7nnGaGcNeDDI/qS6uR3JNrpk2ncQ+dIDs6wkVHNQJ/QyikZl5Hg/Bqfao0ajLyNIl5LDI2K3NcQfUHs8d8G3YN3Pn1/G5f7zvd/fGC7ruPOa43OTIRzmrO9Qzro0hFzMiuSCAb0Ba9mlXPW41mwijvqhnKWKHN9/V1b3uOIV7InoqQc7txE9GVhhec3yKBXqaCLcF54ssnzKd0z9SAEh1kZ5yiM1KKhTs3x3TnK5e/3w58JugXewhiL9kofaRO5aVre5in4vvuGdSnysJGf5v+tQbYFE7qsnZyY+LL3sH+RgqNqDcYKPlJdGkTBuqf74s9xbPvyXsH3iqQMJVHJqrANCBlsV4Dz9jP+5yMPG93sCqvVYCxZ5e61dgZTB3dN5Xa2uC//a4WCeJutszevWbKydx7/xEXyshqMFN7e+YvBwK6OQ6p+KXrF704m0E6M88Mpz39Bz06FGsw49JLqOpwgWKvvFwN71jnQ67XEWTZ5nslf9FtEd6ZZoaTI8c8DiwXB+gH0V/TuTE9pXgsgN0nj/wX+c8ssqyk6wUfwzmAdAf0ggsJk7aVAOVpvuYhmC2QQiX5GBRFkMs/cinz7V8AZrBuiX/EmlKstJdW2NdsFubMF5E0Yb1xWhJGx4EDqKGB9BBq9YNcPw9ksDBfBfMUwyrs5JGsqu+KNEqFsQvoEFQewLol+RZi5rivH2kkQPz3lVdRf0NwqXHssYkH0dwAzWMdEx7dIhH15LVihJnPQftGOTF9Ekj9CagNMA6KjttCH4qw1+jNazdb5OH+k6BXEM5gmSFcoPn7BnpXbwSSvZv0ZtDNYf6B/QCQ7JFzb4ZYj478CzWD9ApotMns+wu0SQ+IZrG9AGwYP15c4z7bLqF0anhBY34FeT00neKPI+B/gnsF6B/QDouF6fYB5OrUn/kZ28APNYD0EGn3FW2u6jjo+op4PP7pfBZk6sL4SjWgQ3w+35fbjpRz7r/PYRTCwMqLJyguEeav/GV3ueoBYEKzXRBuIRCZofomqi/BQwHpN9Nfo15fXB+ioA2vH/j9/BPWOnRMeHAAAAABJRU5ErkJggg==`,SU=1.8,CU=1.3;function wU(e,t){return typeof window>`u`||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?!1:e||!function(e){try{return window.sessionStorage.getItem(e)===`1`}catch{return!1}}(t)}function TU({logoSrc:e=xU,skipLabel:t=`Skip intro`,forcePlay:n=!1,replayKey:r,storageKey:i=`stratex_ferro_intro_seen`,revealRef:a,onRevealStart:o,onComplete:s}){let c=J.useRef(null),l=J.useRef(()=>{}),u=J.useRef({onRevealStart:o,onComplete:s});u.current={onRevealStart:o,onComplete:s};let[d,f]=J.useState(()=>wU(n,i));return J.useEffect(()=>{let t=!1,r=!1,o=()=>{t||(t=!0,u.current.onRevealStart?.())};if(!wU(n,i)){a&&(a.current=1),o(),u.current.onComplete?.(),f(!1);return}f(!0),a&&(a.current=0);let s=0,d=!1,p=[],m,h=()=>{r||d||(r=!0,cancelAnimationFrame(s),a&&(a.current=1),o(),function(e){try{window.sessionStorage.setItem(e,`1`)}catch{}}(i),f(!1),u.current.onComplete?.())};l.current=h;let g=new Image;g.crossOrigin=`anonymous`,g.onerror=h,g.onload=()=>{if(!(d||r||!c.current))try{let t=document.createElement(`canvas`);t.width=512,t.height=320;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)return h();let r=g.naturalWidth||720,i=g.naturalHeight||388,l=Math.min(432/r,250/i);n.drawImage(g,(512-r*l)/2,(320-i*l)/2,r*l,i*l);let u=n.getImageData(0,0,512,320),d=new hN(vU(u.data,512,320),512,320);d.magFilter=d.minFilter=yw,d.needsUpdate=!0;let f=new hN(new Uint8Array(u.data.buffer.slice(0)),512,320);f.magFilter=f.minFilter=yw,f.needsUpdate=!0,m=new fH({alpha:!0,premultipliedAlpha:!0,antialias:!1}),m.debug.onShaderError=(e,t,n,r)=>{console.error(`Intro shader error`,e.getShaderInfoLog(n),e.getShaderInfoLog(r)),queueMicrotask(h)};let _=m.domElement;_.style.cssText=`display:block;width:100%;height:100%`,_.setAttribute(`role`,`img`),_.setAttribute(`aria-label`,`Stratex Intelligence`),c.current.appendChild(_);let v=document.createElement(`img`);v.src=e,v.alt=``,c.current.appendChild(v);let y={uSdf:{value:d},uMark:{value:f},uT:{value:0},uRes:{value:new iO},uScale:{value:1}},b=new uM;b.setAttribute(`position`,new Cj([-1,-1,0,3,-1,0,-1,3,0],3));let x=new gP({uniforms:y,vertexShader:yU,fragmentShader:bU,blending:0}),S=new pA,C=new pN(b,x);C.frustumCulled=!1,S.add(C);let w=new vF;p.push(d,f,b,x);let T=0,E=e=>{T||=e;let t=(e-T)/1e3,n=c.current?.clientWidth||window.innerWidth,u=c.current?.clientHeight||window.innerHeight,d=Math.min(window.devicePixelRatio||1,1.5);m.setPixelRatio(d),m.setSize(n,u,!1);let f=Math.min(n*.78,u*.8,600)/432;y.uScale.value=f*d,y.uRes.value.set(n*d,u*d),y.uT.value=Math.min(t,SU),m.render(S,w),c.current&&(c.current.style.background=`transparent`);let p=Math.min(1,Math.max(0,(t-1.18)/.1)),g=Math.min(1,Math.max(0,(t-1.47)/.33)),_=1-.07*Math.min(1,Math.max(0,(t-1.34)/.45)),b=r*l*f*_,x=i*l*f*_;v.style.cssText=`position:absolute;pointer-events:none;left:`+(n-b)/2+`px;top:`+(u-x)/2+`px;width:`+b+`px;height:`+x+`px;opacity:`+p*(1-g),t>=CU&&(o(),a&&(a.current=Math.min(1,(t-CU)/.5))),t>=SU?h():s=requestAnimationFrame(E)};s=requestAnimationFrame(E)}catch(e){console.warn(`Ferro intro unavailable, skipping.`,e),h()}},g.src=e;let _=e=>{e.key===`Escape`&&h()},v=null,y=e=>{v=e.touches[0]?.clientY??null},b=e=>{let t=e.touches[0]?.clientY;v!==null&&t!==void 0&&Math.abs(t-v)>24&&h()};return window.addEventListener(`keydown`,_),window.addEventListener(`wheel`,h,{passive:!0}),window.addEventListener(`touchstart`,y,{passive:!0}),window.addEventListener(`touchmove`,b,{passive:!0}),()=>{d=!0,cancelAnimationFrame(s),window.removeEventListener(`keydown`,_),window.removeEventListener(`wheel`,h),window.removeEventListener(`touchstart`,y),window.removeEventListener(`touchmove`,b);for(let e of p)e.dispose();m?.dispose(),m?.forceContextLoss(),c.current?.replaceChildren()}},[e,n,r,i,a]),d?X.jsxs(`div`,{onClick:()=>l.current(),style:{position:`fixed`,inset:0,zIndex:1e3,cursor:`pointer`},children:[X.jsx(`div`,{ref:c,style:{position:`absolute`,inset:0,background:vH.base}}),X.jsx(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),l.current()},"aria-label":t,style:{position:`absolute`,right:`max(20px, env(safe-area-inset-right))`,bottom:`max(20px, env(safe-area-inset-bottom))`,minHeight:40,padding:`8px 20px`,borderRadius:99,border:`1px solid rgb(245 243 239 / 0.4)`,background:`rgb(18 19 22 / 0.6)`,color:vH.type,font:`600 13px system-ui, sans-serif`,cursor:`pointer`},children:t})]}):null}b3.registerPlugin(l9);function EU(e){let[t,n]=J.useState(()=>window.matchMedia(e).matches);return J.useEffect(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)},[e]),t}function eW({locale:e,copy:t}){let n=iw[e],r=EU(`(prefers-reduced-motion: reduce)`),i=EU(`(pointer: coarse)`),a=J.useRef(null),o=J.useRef(null),s=J.useRef(null),c=J.useRef(1),l=J.useRef(0),u=J.useRef({top:72,bottom:60,left:0,right:0}),d=J.useRef(null),[f,p]=J.useState(1),[m,h]=J.useState(0),[g,_]=J.useState(null),v=e=>{_(e),s.current?.stop(),o.current?.showModal()};J.useEffect(()=>{if(r)return;let e=new lS({anchors:!0});s.current=e,e.on(`scroll`,l9.update);let t=t=>e.raf(t*1e3);return b3.ticker.add(t),b3.ticker.lagSmoothing(0),()=>{b3.ticker.remove(t),e.destroy(),s.current=null}},[r]),J.useEffect(()=>{let e=a.current,t=t=>e.querySelector(t)?.getBoundingClientRect(),n=()=>{let n=window.innerWidth,r=window.innerHeight,i=c.current,a=e.querySelector(`.header`)?.offsetHeight??72,o={top:a,bottom:32,left:0,right:0},s=e=>{let n=t(e);n&&(o.top=Math.min(r*.74,Math.max(a,n.bottom+16)))};if(i===1)s(`.hero-head`),o.bottom=Math.round(r*(n>=900?-.11:-.01));else if(i===2)s(`.strip`);else if(i===9)s(`.finale .ctas`),o.bottom=Math.round(r*-.06);else if(n>=900){let e=t(`[data-section='${i}'] .column`);e&&e.right<n*.58?o.left=e.right+12:e&&e.left>n*.42&&(o.right=n-e.left+12)}u.current=o;let l=t(`.finale .btn-primary`);d.current=i===9&&l?{x:(l.left+l.width/2)/n*2-1,y:1-(l.top+l.height/2)/r*2}:null,e.style.setProperty(`--band-top`,o.top+`px`),e.style.setProperty(`--band-bottom`,o.bottom+`px`),e.style.setProperty(`--band-left`,o.left+`px`),e.style.setProperty(`--band-right`,o.right+`px`)},r=0,i=()=>{cancelAnimationFrame(r),r=requestAnimationFrame(n)};window.addEventListener(`scroll`,i,{passive:!0}),window.addEventListener(`resize`,i);let o=new ResizeObserver(i);e.querySelectorAll(`.hero-head, .strip, .column`).forEach(e=>o.observe(e));let s=b3.context(()=>{b3.utils.toArray(`[data-section]:not([data-section='0'])`).forEach(e=>{let t=Number(e.dataset.section);l9.create({trigger:e,start:t===10?`top 85%`:`top 50%`,end:t===10?`+=100000`:`bottom 50%`,onToggle:e=>{e.isActive&&(c.current=t,p(t),i())},onUpdate:e=>{t===3&&h(Math.min(1,Math.floor(e.progress*2)))}})})},a);return document.fonts.ready.then(()=>{l9.refresh(),i()}),n(),()=>{s.revert(),o.disconnect(),cancelAnimationFrame(r),window.removeEventListener(`scroll`,i),window.removeEventListener(`resize`,i)}},[r,e]);let{hero:b,value_prop:x,core_capabilities:S,anonymized_proof:C,how_we_work:w,workshops:T,why_stratex:E,final_cta:D,footer:O}=t,k=e=>X.jsx(uw,{text:e,reduced:r});return X.jsx(bS,{features:ew,strict:!0,children:X.jsxs(`div`,{ref:a,className:`page`,"data-active":f,children:[X.jsx(`div`,{className:`ferro`,"aria-hidden":`true`,children:X.jsx(`div`,{className:`ferro-engine`,children:X.jsx(hU,{beatRef:c,revealRef:l,safeInsetsRef:u,ctaTargetRef:d,reducedMotion:r})})}),X.jsx(`div`,{"data-section":`0`,"data-intro":!0,children:X.jsx(TU,{revealRef:l,skipLabel:t.intro.skip_label,onComplete:()=>{a.current&&(a.current.dataset.reveal=String(l.current))}})}),X.jsx(ow,{copy:t,locale:e,open:v}),X.jsxs(`main`,{id:`top`,children:[X.jsxs(`section`,{className:`hero`,"data-section":`1`,children:[X.jsxs(`div`,{className:`hero-head`,children:[X.jsx(`p`,{className:`eyebrow`,children:b.eyebrow}),X.jsx(`h1`,{children:k(b.h1)}),X.jsx(`p`,{className:`lede`,children:b.subhead}),X.jsxs(`div`,{className:`ctas`,children:[X.jsxs(`span`,{className:`beamed`,children:[X.jsx(cw,{cta:b.primary_cta,open:v}),X.jsx(lw,{})]}),X.jsx(cw,{cta:b.secondary_cta,open:v})]})]}),!r&&X.jsx(`p`,{className:`hint`,children:i?b.touch_hint:b.cursor_hint})]}),X.jsx(`ul`,{className:`strip`,"data-section":`2`,children:t.credibility_strip.items.map((e,t)=>X.jsxs(`li`,{children:[X.jsxs(`span`,{className:`num`,children:[`0`,t+1]}),e]},e))}),X.jsx(`section`,{className:`value`,id:`value`,"data-section":`3`,children:X.jsx(`div`,{className:`value-stage`,children:X.jsxs(`div`,{className:`column`,children:[X.jsx(`p`,{className:`eyebrow`,children:x.eyebrow}),X.jsx(`h2`,{children:k(x.heading)}),X.jsx(`div`,{className:`beats`,children:x.body.map((e,t)=>X.jsx(`p`,{className:t===m?`on`:``,children:e},e))})]})})}),X.jsxs(`section`,{className:`block`,id:`capabilities`,"data-section":`4`,children:[X.jsx(`p`,{className:`eyebrow`,children:S.eyebrow}),X.jsx(`h2`,{children:k(S.heading)}),X.jsx(`div`,{className:`cards`,children:S.items.map((e,t)=>X.jsxs(`article`,{className:`card`,children:[X.jsx(fw,{}),X.jsxs(`span`,{className:`num`,children:[`0`,t+1]}),X.jsx(`h3`,{children:e.title}),X.jsx(`p`,{children:e.body})]},e.id))}),X.jsxs(`div`,{className:`section-cta`,children:[X.jsx(`p`,{className:`cta-note`,children:S.cta_note}),X.jsxs(`div`,{className:`cta-row`,children:[X.jsx(cw,{cta:S.cta,open:v}),X.jsx(cw,{cta:S.secondary_cta,open:v})]})]})]}),X.jsxs(`section`,{className:`block`,id:`work`,"data-section":`5`,children:[X.jsx(`p`,{className:`eyebrow`,children:C.eyebrow}),X.jsx(`h2`,{children:k(C.heading)}),X.jsx(`ol`,{className:`builds`,children:C.items.map(e=>X.jsxs(`li`,{children:[X.jsx(`p`,{className:`sector`,children:e.sector}),X.jsx(`h3`,{children:e.title}),X.jsx(`p`,{children:e.body})]},e.title))}),X.jsxs(`div`,{className:`cta-row section-cta`,children:[X.jsx(cw,{cta:C.cta,open:v}),X.jsx(cw,{cta:C.secondary_cta,open:v})]})]}),X.jsx(`section`,{className:`block`,id:`method`,"data-section":`6`,children:X.jsxs(`div`,{className:`column right panel`,children:[X.jsx(`p`,{className:`eyebrow`,children:w.eyebrow}),X.jsx(`h2`,{children:k(w.heading)}),X.jsx(`ol`,{className:`timeline`,children:w.steps.map(e=>X.jsxs(`li`,{children:[X.jsx(`span`,{className:`num`,children:e.n}),X.jsx(`h3`,{children:e.title}),X.jsx(`p`,{children:e.body})]},e.n))}),X.jsxs(`div`,{className:`section-cta`,children:[X.jsx(`p`,{className:`cta-note`,children:w.cta_note}),X.jsx(`div`,{className:`cta-row`,children:X.jsx(cw,{cta:w.cta,open:v})})]})]})}),X.jsx(`section`,{className:`block`,id:`workshops`,"data-section":`7`,children:X.jsxs(`div`,{className:`column panel`,children:[X.jsx(`p`,{className:`eyebrow`,children:T.eyebrow}),X.jsx(`h2`,{children:k(T.heading)}),X.jsx(`p`,{className:`lede`,children:T.body}),X.jsx(`ul`,{className:`bullets`,children:T.bullets.map(e=>X.jsx(`li`,{children:e},e))}),X.jsx(`button`,{type:`button`,className:T.cta.variant===`primary`?`btn btn-primary`:`btn btn-ghost`,"data-cta":T.cta.variant,onClick:()=>v(`booking`),children:T.cta.label})]})}),X.jsx(`section`,{className:`block`,id:`why`,"data-section":`8`,children:X.jsxs(`div`,{className:`column right panel`,children:[X.jsx(`p`,{className:`eyebrow`,children:E.eyebrow}),X.jsx(`h2`,{children:k(E.heading)}),X.jsx(`p`,{className:`lede`,children:E.body}),X.jsx(`dl`,{children:E.points.map(e=>X.jsxs(`div`,{children:[X.jsx(`dt`,{children:e.title}),X.jsx(`dd`,{children:e.body})]},e.title))}),X.jsx(`div`,{className:`cta-row`,children:X.jsx(cw,{cta:E.cta,open:v})})]})}),X.jsxs(`section`,{className:`block finale`,id:`contact`,"data-section":`9`,children:[X.jsx(`h2`,{children:k(D.heading)}),X.jsx(`p`,{className:`lede`,children:D.body}),X.jsxs(`div`,{className:`ctas`,children:[X.jsx(cw,{cta:D.primary_cta,open:v}),X.jsx(cw,{cta:D.secondary_cta,open:v})]})]})]}),X.jsxs(`footer`,{className:`footer`,"data-section":`10`,children:[X.jsxs(`div`,{children:[X.jsx(`p`,{className:`wordmark`,children:`STRATEX INTELLIGENCE`}),X.jsx(`p`,{children:O.positioning}),X.jsx(`a`,{href:`mailto:`+O.email,children:O.email})]}),X.jsxs(`div`,{children:[X.jsx(`h2`,{children:O.newsletter.heading}),X.jsx(`input`,{type:`email`,className:`field`,"aria-label":O.newsletter.field,placeholder:O.newsletter.field,autoComplete:`off`}),X.jsxs(`label`,{className:`consent`,children:[X.jsx(`input`,{type:`checkbox`}),` `,O.newsletter.consent]}),X.jsx(`button`,{type:`button`,className:`btn btn-ghost`,onClick:()=>v(`preview`),children:O.newsletter.button})]}),X.jsx(`nav`,{"aria-label":`Footer`,children:O.links.map(e=>X.jsx(aw,{path:e.href,open:v,children:e.label},e.href))}),X.jsxs(`p`,{className:`legal`,children:[O.legal,` · `,n.privateNote]})]}),X.jsxs(`dialog`,{ref:o,className:`modal`,"aria-labelledby":`modal-title`,onClose:()=>{_(null),s.current?.start()},children:[X.jsx(`img`,{src:y(`mark.png`),alt:``,width:56,height:30}),X.jsx(`h2`,{id:`modal-title`,children:g===`booking`?n.booking:n.preview}),X.jsx(`p`,{children:n.previewBody}),X.jsxs(`div`,{className:`ctas`,children:[X.jsx(`a`,{className:`btn btn-primary`,href:`mailto:`+O.email,children:n.email}),X.jsx(`button`,{type:`button`,className:`btn btn-ghost`,onClick:()=>o.current?.close(),children:n.close})]})]})]})})}export{eW as default};