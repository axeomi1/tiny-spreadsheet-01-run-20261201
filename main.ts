import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',D='#DIV/0!',U='#NUM!',A='#N/A',G='#REF!',C='#CIRC!',M='#NAME?';
const E=c=>({e:c}),e=v=>v?.e;
let m,u;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[^\w\s"$]))/y;
function P(s){const t=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,X=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const q=t[i++];
if(q[1])return['l',+q[1]];
if(q[2])return['l',q[2].slice(1,-1).replace(/""/g,'"')];
if(q[3]){const[a,b=a]=q[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],a===b]}
if(q[4]){const w=q[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['l',E(M)];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}
const z=c();i++;return z};
const u2=()=>o('-')||o('+')?['n',t[i++][5],u2()]:p();
const g=()=>{let a=u2();for(;o('%');i++)a=['p',a];return a};
const c=X(X(X(X(X(g,'^'),'*/'),'+-'),'&'),'<=<>=');
return c()}
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>v===+v?v:v==null?0:e(v)?v:v===!0||v===!1?+v:(m=N.exec(v))?m[2]?+m[1]/100:+m[1]:E(V);
const S=v=>''+v===v?v:v==null?'':e(v)?v:v===!0||v===!1?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>v===!0||v===!1?v:e(v)?v:v==null?!1:v===+v?!!v:(u=v.toUpperCase())==='TRUE'?!0:u==='FALSE'?!1:E(V);
const K=v=>v===+v?0:''+v===v?1:2;
const BL=w=>K(w)?K(w)===1?'':!1:0;
const OC=(a,b)=>{if(a==null||b==null)if(a==null)a=BL(b);else b=BL(a);if(K(a)!==K(b))return K(a)<K(b)?-1:1;if(K(a)===1){const l=a.toLowerCase(),w=b.toLowerCase();return l<w?-1:l>w?1:0}return a<b?-1:a>b?1:0};
const J=x=>isFinite(x)?x:E(U);
const L3=(a,x,y)=>a.length<x|a.length>y;
function wb(t){const Z={},O=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),x={};
if(s[0]==='='){x.a=P(s.slice(1));O.push(r)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
Z[+r.slice(1)*32+r.charCodeAt(0)-64]=x}
const F=Object.values(Z).filter(x=>x.a);
const Wk=(q,a)=>{const k=q[0];
if(k==='g'){const z=q[1];for(let r=z[1];r<=z[3];r++)for(let c=z[0];c<=z[2];c++){const g=Z[r*32+c];g&&g.a&&a(g)}}
else if(k==='b'){Wk(q[2],a);Wk(q[3],a)}else if(k==='n')Wk(q[2],a);else if(k==='p')Wk(q[1],a);else if(k==='f')for(const y of q[2])Wk(y,a)};
for(const x of F){const s=new Set;Wk(x.a,y=>s.add(y));x.dp=[...s]}
for(const x of F){if(!x.dp.length)continue;const s=new Set([x]),h=[x];while(h.length){const y=h.pop();for(const d of y.dp){if(d===x){x.cc=1;h.length=0;break}s.has(d)||(s.add(d),h.push(d))}}}
const g=(c,r)=>{const x=Z[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.cc)return E(C);if(x.v==null)x.v=ev(x.a)??0;return x.v};
const rc=q=>q[0]==='g'?q[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const ns=a=>{const o=[];for(const q of a){const z=rc(q);if(z)for(const v of al(z)){if(e(v))return v;v===+v&&o.push(v)}else{const v=n(ev(q));if(e(v))return v;o.push(v)}}return o};
const wh=v=>e(v)?v:Math.trunc(v);
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||K(x)!==K(v))continue;const o=OC(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const pt=(a,k)=>{if(L3(a,1,1))return E(V);let x=n(ev(a[0]));if(e(x))return x;if((x=Math.floor(x))<61||x>2958465)return E(U);const z=new Date((x-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k]};
const sd=(a,l)=>{if(L3(a,1,2))return E(V);const t=S(ev(a[0]));if(e(t))return t;const x=a.length===2?wh(n(ev(a[1]))):1;if(e(x))return x;if(x<0)return E(V);return l?t.slice(0,x):x===0?'':t.slice(-x)};
const Nm=f=>a=>{const x=ns(a);return e(x)?x:f(x)};
const FN={SUM:Nm(x=>J(x.reduce((a,b)=>a+b,0))),
AVERAGE:Nm(x=>x.length?J(x.reduce((a,b)=>a+b,0)/x.length):E(D)),
MIN:Nm(x=>x.length?Math.min(...x):0),
MAX:Nm(x=>x.length?Math.max(...x):0),
COUNT:a=>{let k=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))v===+v&&k++;else{const v=ev(x);v===+v||v===!0||v===!1?k++:''+v===v&&!e(n(v))&&k++}}return k},
IF:a=>{if(L3(a,2,3))return E(V);const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{if(L3(a,3,4))return E(V);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(A);const q=rc(a[1]);if(!q)return E(V);const c=wh(n(ev(a[2])));if(e(c))return c;const p=a.length===4?B(ev(a[3])):!0;if(e(p))return p;if(c<1)return E(V);if(c>q[2]-q[0]+1)return E(G);const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(A):g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(L3(a,2,3))return E(V);const q=rc(a[0]);if(!q)return E(V);let r=wh(n(ev(a[1])));if(e(r))return r;let c=1;if(a.length===3){c=wh(n(ev(a[2])));if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(G);return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(L3(a,2,3))return E(V);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(A);const q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length===3){t=wh(n(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=lk(v,al(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const q of a){const z=rc(q);for(const v of z?al(z):[ev(q)]){const t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(L3(a,1,1))return E(V);const t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(L3(a,3,3))return E(V);const p=a.map(q=>wh(n(ev(q))));for(const x of p)if(e(x))return x;if(p[0]<1900||p[0]>9999)return E(U);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:E(U)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(o,a,b){if(o==='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const x=OC(a,b);return{'=':!x,'<>':!!x,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}
const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;
if(o==='+')return J(x+y);if(o==='-')return J(x-y);if(o==='*')return J(x*y);if(o==='/')return y===0?E(D):J(x/y);
if(!x&&!y)return E(U);if(!x&&y<0)return E(D);const p=Math.pow(x,y);return Number.isNaN(p)?E(U):J(p)}
function ev(q){const k=q[0];
if(k==='l')return q[1];
if(k==='g')return q[2]?g(q[1][0],q[1][1]):E(V);
if(k==='n'){const v=ev(q[2]);if(q[1]==='+')return v;const x=n(v);return e(x)?x:-x||0}
if(k==='p'){const x=n(ev(q[1]));return e(x)?x:x/100}
if(k==='f')return(FN[q[1]]||(()=>E(M)))(q[2]);
return bi(q[1],ev(q[2]),ev(q[3]))}
const fm=v=>e(v)?v.e:v===!0||v===!1?v?'TRUE':'FALSE':''+v===v?JSON.stringify(v):''+v;
return O.map(r=>r+'\t'+fm(g(r.charCodeAt(0)-64,+r.slice(1)))+'\n').join('')}
for(const id of f.readdirSync(I).sort()){f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
