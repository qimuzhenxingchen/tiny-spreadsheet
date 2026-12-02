import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
let m,u;
const E=c=>({e:c}),fin=x=>isFinite(x)?x:E('#NUM!'),T=e=>{throw e};
const V=E('#VALUE!'),U=E('#N/A'),G=E('#NUM!'),D=E('#DIV/0!'),Q=E('#REF!'),N=E('#NAME?');
const cv=s=>new Date((s-25569)*864e5).toJSON().slice(0,10);
const R=/\s*(?:(\d+(\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
function tok(s){const o=[];let x;while(x=R.exec(s))o.push(x[1]?[0,+x[1]]:x[3]?[0,x[3].slice(1,-1).replaceAll('""','"')]:x[4]?[1,x[4].replaceAll('$','')]:x[5]?[2,x[5].toUpperCase()]:[3,x[6]]);return o;}
function parse(s){
const t=tok(s);let i=0;
const is=v=>t[i]?.[0]===3&&t[i][1]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]?.[0]===3&&o.includes(t[i][1]))a=[4,t[i++][1],a,n()];return a;};
const prim=()=>{
const x=t[i++];
if(x[0]===0)return x;
if(x[0]===1){const q=x[1].split(':'),g=v=>[v.charCodeAt(0)-64,+v.slice(1)],[a,b]=g(q[0]),[c,d]=g(q[1]||q[0]);return q[1]?[2,Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]:[1,a,b];}
if(x[0]===2){if(is('(')){i++;const a=[];for(;!is(')');){a.push(cmp());if(!is(','))break;i++;}i++;return[3,x[1],a];}return x[1]==='TRUE'?[0,true]:x[1]==='FALSE'?[0,false]:[5,x[1]];}
const e=cmp();i++;return e;};
const un=()=>is('-')||is('+')?[6,t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=[7,a];}return a;};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');
const r=cmp();
if(t[i])throw 0;
return r;
}
function wb(text){
const cells=new Map(),ord=[];
for(const l of text.split('\n')){
const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),s=l.slice(b+1),f=s[0]==='=';
const x={c,r,f,k:l.slice(0,b),a:f?parse(s.slice(1)):null,v:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
cells.set(r*32+c,x);if(f)ord.push(x);}
const fs=[...cells.values()].filter(x=>x.f);
const walk=(n,o)=>{
if(n[0]===1){const g=cells.get(n[2]*32+n[1]);if(g&&g.f)o.push(g);}
else if(n[0]===2){for(const g of fs)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])o.push(g);}
else if(n[0]===4)walk(n[2],o),walk(n[3],o);
else if(n[0]>5)walk(n[8-n[0]],o);
else if(n[0]===3)for(const a of n[2])walk(a,o);};
for(const f of fs){const o=[];walk(f.a,o);f.d=o;}
const circ=new Set();
for(const f of fs){const s=new Set([f]),q=[...f.d];let x;while(x=q.pop()){if(x===f){circ.add(f);break;}s.has(x)||(s.add(x),q.push(...x.d));}}
const val=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return E('#CIRC!');if(x.a){try{x.v=ev(x.a)}catch(e){x.v=e}x.a=null}return x.v;};
const sv=x=>{try{return ev(x)}catch(e){return e}};
const toN=v=>typeof v==='number'?v:v===null?0:typeof v==='boolean'?+v:(m=NR.exec(v))?m[5]?+m[1]/100:+m[1]:T(V);
const toT=v=>typeof v==='string'?v:v===null?'':v?.e?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v==='boolean'?v:v===null?false:typeof v==='number'?!!v:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:T(V);
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>[0,'',false][rk(v)];
const od=(a,b)=>{
a??=z(b);b??=z(a);
const x=rk(a),y=rk(b);
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}
return x!==y?x<y?-1:1:(a>b)-(a<b);};
const st=(a,b)=>a!=null&&b!=null&&!a?.e&&!b?.e&&rk(a)===rk(b);
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const nums=a=>{
const o=[];
for(const x of a){const q=rc(x);for(const v of q?co(q):[toN(ev(x))]){if(v?.e)T(v);if(typeof v==='number')o.push(v);}}
return o;};
const look=(v,l,t)=>{
let f=-1,k=0;
for(const x of l){if(st(x,v)){const o=od(x,v);if(o===0&&t===0)return k;if(t&&o*t<=0)f=k;else if(t)break;}k++;}
return f;};
const na=x=>Math.trunc(toN(ev(x)));
const S=(a,f)=>f(nums(a));
const side=(a,l)=>{
if(a.length<1||a.length>2)return V;
const t=toT(ev(a[0]));
const n=a.length===2?na(a[1]):1;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>{
if(a.length!==1)return V;
let n=Math.floor(na(a[0]));
return n<61||n>2958465?G:+cv(n).split('-')[k];};
const F={
SUM:a=>fin(nums(a).reduce((p,q)=>p+q,0)),
AVERAGE:a=>S(a,x=>x.length?fin(x.reduce((p,q)=>p+q,0)/x.length):D),
MIN:a=>S(a,x=>x.length?x.reduce((p,q)=>p<q?p:q):0),
MAX:a=>S(a,x=>x.length?x.reduce((p,q)=>p>q?p:q):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?co(q):[sv(x)])if(typeof v==='number')n++;else if(!q&&(typeof v==='boolean'||(typeof v==='string'&&NR.test(v))))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return V;const c=toB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{
if(a.length<3||a.length>4)return V;
const v=ev(a[0]);if(v===null)return U;
const q=rc(a[1]);if(!q)return V;
const c=na(a[2]);
const p=a.length===4?toB(ev(a[3])):true;
if(c<1)return V;
if(c>q[3]-q[1]+1)return Q;
q[3]=q[1];const k=look(v,co(q),p?1:0);
return k<0?U:val(q[1]+c-1,q[2]+k);},
INDEX:a=>{
if(a.length<2||a.length>3)return V;
const q=rc(a[0]);if(!q)return V;
let r=na(a[1]);
let c=1;
if(a.length===3)c=na(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Q;
return val(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{
if(a.length<2||a.length>3)return V;
const v=ev(a[0]);if(v===null)return U;
const q=rc(a[1]);if(!q)return V;
let t=1;
if(a.length===3){t=na(a[2]);t=Math.sign(t);}
if(q[2]!==q[4]&&q[1]!==q[3])return U;
const k=look(v,co(q),t);
return k<0?U:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=toT(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>a.length===1?toT(ev(a[0])).length:V,
DATE:a=>{
if(a.length!==3)return V;
const[y,m,d]=a.map(na);
if(y<1900||y>9999)return G;
const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?G:s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const H=[n=>n[1],n=>val(n[1],n[2]),n=>V,n=>{const f=Object.hasOwn(F,n[1])?F[n[1]]:0;return f?f(n[2]):N;},n=>bn(n[1],ev(n[2]),ev(n[3])),n=>N,n=>{const v=ev(n[2]);return n[1]==='+'?v:-toN(v);},n=>toN(ev(n[1]))/100];
const ev=n=>{const v=H[n[0]](n);if(v?.e)T(v);return v;};
function bn(o,a,b){
if(o==='&')return toT(a)+toT(b);
if('<=>'.includes(o[0])){
const r=od(a,b);
return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}
const x=toN(a),y=toN(b);
if('+-*'.includes(o))return fin(o==='+'?x+y:o==='-'?x-y:x*y);
if(o==='/')return y===0?D:fin(x/y);
if(x===0)return y===0?G:y<0?D:0;
return(x**y)!==(x**y)?G:fin(x**y);}
const fmt=v=>v?.e?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return ord.map(x=>x.k+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I))mkdirSync(O+'/'+id,{recursive:true}),writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
