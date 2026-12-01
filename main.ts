import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor,T=Math.trunc;
const E=x=>({e:x}),e=v=>v!==null&&typeof v=='object',th=v=>{throw v},G=x=>Number.isFinite(x)?x:th(J);
const A=E('#DIV/0!'),B=E('#VALUE!'),C=E('#REF!'),D=E('#NAME?'),H=E('#N/A'),J=E('#NUM!'),L=E('#CIRC!');
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const ac=(a,i,j)=>{if(a.length<i||a.length>j)th(B)};
let DP;
function P(s){DP=[];let z=[],m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))z.push(m);
const o=v=>z[i]&&z[i][5]==v,Q=(n,a)=>()=>{let x=n();while(z[i]&&z[i][5]!==void 0&&a.includes(z[i][5])){let y=z[i++][5];x=[7,y,x,n()]}return x},h=s=>[s.charCodeAt(0)-64,+s.slice(1)],p=()=>{let x=z[i++];if(x[1]!==void 0)return[0,+x[1]];if(x[2]!==void 0)return[0,x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!==void 0){let q=x[3].replaceAll('$','').split(':'),a=h(q[0]),d=q[1]?h(q[1]):a,g=q[1]?[2,Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])]:[1,a[0],a[1]];DP.push(g);return g}if(x[4]!==void 0){let w=x[4].toUpperCase();if(o('(')){i++;let a=[];while(!o(')')){a.push(C());if(o(','))i++;else break}i++;return[4,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}let Y=C();i++;return Y},u=()=>o('-')||o('+')?[5,z[i++][5],u()]:p(),v=()=>{let x=u();while(o('%')){i++;x=[6,x]}return x},w=Q(v,['^']),r=Q(w,['*','/']),y=Q(r,['+','-']),n=Q(y,['&']),C=Q(n,['=','<>','<','>','<=','>=']);return C()}
function U(s){let cl=new Map(),od=[];for(let l of s.split('\n')){if(!l)continue;let[r,x]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),k={ref:r,c,r:n};if(x[0]=='='){k.a=P(x.slice(1));k.dp=DP;k.f=1;od.push(k)}else k.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;cl.set(n*32+c,k)}
const ex=(d,o)=>{if(d[0]==1){let g=cl.get(d[2]*32+d[1]);if(g&&g.f)o.add(d[2]*32+d[1])}else for(let r=d[2];r<=d[4];r++)for(let c=d[1];c<=d[3];c++){let g=cl.get(r*32+c);if(g&&g.f)o.add(r*32+c)}};
const dp=new Map(),ci=new Set();
for(let[k,x]of cl)if(x.f){let d=new Set();for(let q of x.dp)ex(q,d);dp.set(k,d)}
for(let[k,x]of cl)if(x.f){let sn=new Set([k]),st=[k],f=0;while(st.length&&!f){let a=st.pop();for(let q of dp.get(a)){if(q==k){f=1;break}if(!sn.has(q)){sn.add(q);st.push(q)}}}if(f)ci.add(k)}
const cv=(c,r)=>{let k=r*32+c,x=cl.get(k);if(!x)return null;if(!x.f)return x.v;if(ci.has(k))return L;if(x.v==null){try{x.v=ev(x.a)}catch(v){x.v=v}x.v??=0}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let M;
const tn=v=>typeof v=='number'?v:v===null?0:e(v)?th(v):typeof v=='boolean'?(v?1:0):(M=NT.exec(v))?M[2]?+M[1]/100:+M[1]:th(B);
const tt=v=>typeof v=='string'?v:v===null?'':e(v)?th(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:e(v)?th(v):v===null?false:typeof v=='number'?v!==0:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:th(B);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const odr=(a,b)=>{if(e(a))th(a);if(e(b))th(b);if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let c=rk(a),d=rk(b);if(c!=d)return c<d?-1:1;if(c==1){let x=a.toLowerCase(),z=b.toLowerCase();return x<z?-1:x>z?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nm=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of cs(q)){if(e(v))th(v);if(typeof v=='number')o.push(v)}}else o.push(tn(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;let o=odr(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{ac(a,1,2);let t=tt(ev(a[0]));let n=a.length==2?T(tn(ev(a[1]))):1;if(n<0)th(B);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{ac(a,1,1);let n=tn(ev(a[0]));n=F(n);if(!(n>=61&&n<=2958465))th(J);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,f)=>{let x=nm(a);return f(x)};
const fn={
SUM:a=>ag(a,x=>G(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?G(x.reduce((s,y)=>s+y,0)/x.length):th(A)),
MIN:a=>ag(a,x=>x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)),
MAX:a=>ag(a,x=>x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch(_){continue}if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'){try{tn(v);n++}catch(_){}}}return n},
IF:a=>{ac(a,2,3);let c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{ac(a,3,4);let v=ev(a[0]);if(e(v))th(v);if(v===null)th(H);let q=rc(a[1]);if(!q)th(B);let c=T(tn(ev(a[2])));let p=a.length==4?tb(ev(a[3])):true;if(c<1)th(B);if(c>q[3]-q[1]+1)th(C);let k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?th(H):cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{ac(a,2,3);let q=rc(a[0]);if(!q)th(B);let r=T(tn(ev(a[1])));let c=1;if(a.length==3)c=T(tn(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)th(B);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)th(C);return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{ac(a,2,3);let v=ev(a[0]);if(e(v))th(v);if(v===null)th(H);let q=rc(a[1]);if(!q)th(B);let t=1;if(a.length==3)t=Math.sign(T(tn(ev(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])th(H);let k=lk(v,cs(q),t);return k<0?th(H):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)])s+=tt(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{ac(a,1,1);return tt(ev(a[0])).length},
DATE:a=>{ac(a,3,3);let p=[];for(let x of a)p.push(T(tn(ev(x))));let[y,m,d]=p;if(y<1900||y>9999)th(J);let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))th(J);return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bn(op,a,b){if(op=='&')return tt(a)+tt(b);if(['=','<>','<','>','<=','>='].includes(op)){let o=odr(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}let x=tn(a),y=tn(b),r={'+':x+y,'-':x-y,'*':x*y}[op];if(r!==void 0)return G(r);if(op=='/')return y==0?th(A):G(x/y);if(x==0&&y==0)th(J);if(x==0&&y<0)th(A);let p=Math.pow(x,y);return Number.isNaN(p)?th(J):G(p)}
function ev(n){switch(n[0]){case 0:return n[1];case 1:{let v=cv(n[1],n[2]);if(e(v))th(v);return v}case 2:case 3:th(n[0]==2?B:D);case 5:{if(n[1]=='+')return ev(n[2]);let x=tn(ev(n[2]));return x==0?0:-x}case 6:return tn(ev(n[1]))/100;case 4:{let f=Object.hasOwn(fn,n[1])?fn[n[1]]:void 0;return f?f(n[2]):th(D)}default:{let a=ev(n[2]);if(n[1]=='&')tt(a);else if(['=','<>','<','>','<=','>='].includes(n[1])){if(e(a))th(a)}else tn(a);return bn(n[1],a,ev(n[3]))}}}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return od.map(x=>`${x.ref}\t${fm(cv(x.c,x.r))}\n`).join('')}
for(let id of readdirSync(I).sort()){let p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',U(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
