import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const X=v=>v&&typeof v=='object',f=x=>Number.isFinite(x)?x:{e:5},t=v=>X(v)?v:Math.trunc(v);
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:{e:1};};
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):Number(v.toPrecision(15))+'';
const B=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return v=='TRUE'?true:v=='FALSE'?false:{e:1};};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const p=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}return a<b?-1:a>b?1:0;};
const K=(v,l,z)=>{let n=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||R(x)!==R(v))continue;const o=p(x,v);if(z===0){if(o===0)return k;}else if(z===1?o<=0:o>=0)n=k;else break;}return n;};
const G=n=>n[0]=='g'?n.slice(1):null;
const T=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function J(s){
const t=[];let m,i=0;T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1)];if(x[3]){const w=x[3].replaceAll('$','').split(':'),a=[w[0].charCodeAt(0)-64,+w[0].slice(1)],b=w[1]?[w[1].charCodeAt(0)-64,+w[1].slice(1)]:a;return['g',a[0],a[1],b[0],b[1]];}if(x[4]){const w=x[4].toUpperCase(),g=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];for(i++;!op(')');op(',')&&i++)g.push(cmp());i++;return['f',w,g];}const e=cmp();i++;return e;};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();
}
function L(n,g){const k=n[0];if(k=='g')g.push(n);else if(k=='b'){L(n[2],g);L(n[3],g);}else if(k=='f')for(const a of n[2])L(a,g);}
const fmt=v=>X(v)?E[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function w(text){
const m=new Map(),F=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};if(s[0]=='='){x.a=J(s.slice(1));F.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m.set(r*32+c,x);}
const Y=new Set();
const Rc=(x,s,t)=>{const r=[];L(x.a,r);for(const q of r)for(const y of F)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4]){const d=y;if(d===t)return 1;if(!s.has(d)){s.add(d);if(Rc(d,s,t))return 1;}}return 0;};
for(const x of F)if(Rc(x,new Set([x]),x))Y.add(x);
const g=(c,r)=>{const x=m.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return{e:6};if(x.v===undefined)x.v=V(x.a)??0;return x.v;};
const A=r=>{const o=[];for(let y=r[1];y<=r[3];y++)for(let c=r[0];c<=r[2];c++)o.push(g(c,y));return o;};
function V(n){switch(n[0]){
case'l':return n[1];
case'g':return n[1]==n[3]&&n[2]==n[4]?g(n[1],n[2]):{e:1};
case'n':return{e:3};
case'u':{const y=V(n[2]);if(n[1]=='+')return y;const x=N(y);return X(x)?x:x===0?0:-x;}
case'p':{const x=N(V(n[1]));return X(x)?x:x/100;}
case'f':{const z=M[n[1]];return z?z(n[2]):{e:3};}
default:return W(n[1],V(n[2]),V(n[3]));
}
}
function W(o,a,b){
if(o=='&'){const x=S(a);if(X(x))return x;const y=S(b);return X(y)?y:x+y;}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){
if(X(a))return a;if(X(b))return b;
const r=p(a,b);
return o=='='?r===0:o=='<>'?r!==0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;
}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o==='+')return f(x+y);if(o=='-')return f(x-y);if(o=='*')return f(x*y);if(o=='/')return y===0?{e:0}:f(x/y);
if(x===0&&y===0)return{e:5};if(x===0&&y<0)return{e:0};const z=Math.pow(x,y);return Number.isNaN(z)?{e:5}:f(z);}
const H=(a,l)=>{const s=S(V(a[0]));if(X(s))return s;const n=a.length===2?t(N(V(a[1]))):1;if(X(n))return n;if(n<0)return{e:1};return l?s.slice(0,n):n===0?'':s.slice(-n);};
const d=(a,k)=>{let n=N(V(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return{e:5};const e=new Date((n-25569)*864e5);return[e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate()][k];};
const Q=(a,h)=>{const o=[];for(const n of a){const r=G(n);if(r){for(const y of A(r)){if(X(y))return y;if(typeof y=='number')o.push(y);}}else{const y=N(V(n));if(X(y))return y;o.push(y);}}return h(o);};
const M={
SUM:a=>Q(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>Q(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):{e:0}),
MIN:a=>Q(a,x=>x.length?Math.min(...x):0),
MAX:a=>Q(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const z of a){const r=G(z);if(r){for(const y of A(r))if(typeof y=='number')n++;}else{const y=V(z);if(typeof y=='number'||typeof y=='boolean'||typeof y=='string'&&!X(N(y)))n++;}}return n;},
IF:a=>{const c=B(V(a[0]));if(X(c))return c;return c?V(a[1]):a.length>2?V(a[2]):false;},
VLOOKUP:a=>{const v=V(a[0]);if(X(v))return v;if(v===null)return{e:4};const r=G(a[1]);if(!r)return{e:1};const c=t(N(V(a[2])));if(X(c))return c;const y=a.length===4?B(V(a[3])):true;if(X(y))return y;if(c<1)return{e:1};if(c>r[2]-r[0]+1)return{e:2};const k=K(v,A([r[0],r[1],r[0],r[3]]),y?1:0);return k<0?{e:4}:g(r[0]+c-1,r[1]+k);},
INDEX:a=>{const r=G(a[0]);if(!r)return{e:1};let x=t(N(V(a[1])));if(X(x))return x;let c=1;if(a.length===3){c=t(N(V(a[2])));if(X(c))return c;}if(x<1||c<1)return{e:1};if(x>r[3]-r[1]+1||c>r[2]-r[0]+1)return{e:2};return g(r[0]+c-1,r[1]+x-1);},
MATCH:a=>{const v=V(a[0]);if(X(v))return v;if(v===null)return{e:4};const r=G(a[1]);if(!r)return{e:1};let z=1;if(a.length===3){z=t(N(V(a[2])));if(X(z))return z;z=Math.sign(z);}const k=K(v,A(r),z);return k<0?{e:4}:k+1;},
CONCAT:a=>{let s='';for(const n of a){const r=G(n);for(const y of r?A(r):[V(n)]){const z=S(y);if(X(z))return z;s+=z;}}return s;},
LEFT:a=>H(a,1),
RIGHT:a=>H(a,0),
LEN:a=>{const s=S(V(a[0]));return X(s)?s:s.length;},
DATE:a=>{const q=[];for(const n of a){const x=t(N(V(n)));if(X(x))return x;q.push(x);}const y=q[0],mo=q[1],dy=q[2];if(y<1900||y>9999)return{e:5};const s=Date.UTC(y,mo-1,dy)/864e5+25569;return s<61||s>2958465?{e:5}:s;},
YEAR:a=>d(a,0),
MONTH:a=>d(a,1),
DAY:a=>d(a,2),
};
return F.map(x=>x.f+'\t'+fmt(g(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
