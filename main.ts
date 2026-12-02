const fs=require('fs');
let S='',p=0,C,G;
let{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
const V='#VALUE!',U='#NUM!',A='#N/A',D='#DIV/0!',E='#REF!',H='#CIRC!',Q='#NAME?';
function N(v){if(typeof v=='number')return v;if(v==null)return 0;if(typeof v=='boolean')return v?1:0;let s=v.trim(),q=s.endsWith('%');if(q)s=s.slice(0,-1);if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))throw V;return q?+s/100:+s;}
function T(v){if(v==null)return '';if(typeof v=='number')return ''+ +v.toPrecision(15);if(typeof v=='boolean')return v?'TRUE':'FALSE';return v;}
function B(v){if(typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return v!=0;let u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw V;}
function df(v,o){return v==null?(typeof o=='number'?0:typeof o=='string'?'':false):v;}
function cmp(a,b){a=df(a,b);b=df(b,a);let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function rf(n){if(n[0]==3)return[[n[1]],1,1];if(n[0]!=4)return null;let a=n[1],b=n[2],x=Math.min(a%26,b%26),y=Math.max(a%26,b%26),u=Math.min((a/26)|0,(b/26)|0),v=Math.max((a/26)|0,(b/26)|0),o=[];for(let r=u;r<=v;r++)for(let q=x;q<=y;q++)o.push(r*26+q);return[o,y-x+1,v-u+1];}
function sp(){while(S[p]<=' ')p++;}
function wd(){let a=p;while(S[p]&&/[\w$]/.test(S[p]))p++;return S.slice(a,p);}
function rk(w){let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);if(!m)return -1;return(+m[2])*26+m[1].toUpperCase().charCodeAt(0)-65;}
const P={'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
function ex(m){let l=sg();for(;;){sp();let o=S[p]+S[p+1],q=P[o];if(q===undefined)o=S[p],q=P[o];if(q===undefined||q<m)break;p+=o.length;l=[6,o,l,ex(q+1)];}return l;}
function sg(){sp();if(S[p]=='-'||S[p]=='+'){let o=S[p++];return o=='-'?[7,sg()]:sg();}let n=pr();while(sp(),S[p]=='%'){p++;n=[8,n];}return n;}
function pr(){sp();let c=S[p];if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(S.slice(p));p+=m[0].length;return[0,+m[0]];}if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(S.slice(p));p+=m[0].length;return[1,m[1].replace(/""/g,'"')];}if(c=='('){p++;let x=ex(0);sp();p++;return x;}if(c&&/[A-Za-z$_]/.test(c)){let w=wd(),u=w.toUpperCase();sp();if(S[p]=='('){p++;let g=[];while(sp(),S[p]!=')'){g.push(ex(0));sp();if(S[p]==',')p++;}p++;return[5,u,g];}let k=rk(w);if(k>=0){sp();if(S[p]==':'){p++;return[4,k,rk(wd())];}return[3,k];}if(u=='TRUE'||u=='FALSE')return[2,u=='TRUE'];return[9];}if(!c)return[9];p++;return[9];}
function ev(n){let t=n[0];if(t<3)return n[1];if(t==3)return cv(n[1]);if(t==4||t==9)throw t==4?V:Q;if(t==5){let f=F[n[1]];if(!f)throw Q;return f(n[2]);}if(t==6)return bn(n);if(t==7)return -N(ev(n[1]))||0;return N(ev(n[1]))/100;}
function ck(r){if(!isFinite(r))throw U;return r;}
function bn(n){let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&')return T(a)+T(b);if('=<>'.includes(o[0])){let c=cmp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}a=N(a);b=N(b);if(o=='/'){if(!b)throw D;return ck(a/b);}if(o!='^')return ck({'+':a+b,'-':a-b,'*':a*b}[o]);if(!a){if(!b)throw '#NUM!';if(b<0)throw '#DIV/0!';}return ck(Math.pow(a,b));}
function col(g,m){let a=[];for(let x of g){let R=rf(x);if(R){for(let k of R[0]){try{let v=cv(k);if(m==2)a.push(T(v));else if(typeof v=='number')a.push(v);}catch(e){if(m!=1)throw e;}}continue;}try{let v=ev(x);if(m==0)a.push(N(v));else if(m==1){if(v!=null){try{a.push(N(v));}catch(e){}}}else a.push(T(v));}catch(e){if(m!=1)throw e;}}return a;}
function lk(v,ks,t){let f=-1;for(let i=0;i<ks.length;i++){let c=ks[i];if(c==null||typeof c!=typeof v)continue;let d=cmp(c,v);if(t==0){if(d==0)return i;}else{if(t*d>0)break;f=i;}}return f;}
function gv(ks,w){let o=[];for(let i=0;i<ks.length;i+=w){try{o.push(cv(ks[i]))}catch(e){o.push(null)}}return o;}
function cv(k){let c=C.get(k);if(!c)return null;if(c.cyc)throw H;let v=c.v;if(v!==undefined)return v;v=ev(c.f);c.v=v;return v;}
function wk(n,s){if(!n)return;let t=n[0];if(t==3||t==4){for(let k of rf(n)[0])s.add(k);}else if(t==5)for(let a of n[2])wk(a,s);else if(t==6){wk(n[2],s);wk(n[3],s);}else if(t==7||t==8)wk(n[1],s);}
function rc(k){let s=new Set([k]),st=[...(G.get(k)||[])];while(st.length){let m=st.pop();if(m==k)return true;if(s.has(m))continue;s.add(m);for(let n of G.get(m)||[])st.push(n);}return false;}
function AC(g,a,b){if(g.length<a||b!=null&&g.length>b)throw V;}
function II(x){return Math.trunc(N(ev(x)));}
function sm(g,m){AC(g,1);let a=col(g,0),s=0;for(let v of a)s+=v;if(!isFinite(s))throw U;if(m==1&&!a.length)throw D;return m==1?s/a.length:s;}
function mm(g,m){AC(g,1);let a=col(g,0);if(!a.length)return 0;return Math[m?'max':'min'](...a);}
function lr(g,r){AC(g,1,2);let s=T(ev(g[0])),n=g[1]?II(g[1]):1;if(n<0)throw V;return r?(n?s.slice(-n):''):s.slice(0,n);}
function DD(g){AC(g,1,1);let s=II(g[0]);if(s<61||s>2958465)throw U;return new Date((s-25569)*864e5);}
function RR(x){return rf(x)||(()=>{throw V})();}
const F={SUM:g=>sm(g,0),AVERAGE:g=>sm(g,1),MIN:g=>mm(g,0),MAX:g=>mm(g,1),COUNT:g=>{AC(g,1);return col(g,1).length;},IF:g=>{AC(g,2,3);return B(ev(g[0]))?ev(g[1]):g[2]?ev(g[2]):false;},VLOOKUP:g=>{AC(g,3,4);let v=ev(g[0]);if(v==null)throw A;let R=RR(g[1]);let c=II(g[2]),a=g[3]?B(ev(g[3])):true;if(c<1)throw V;if(c>R[1])throw E;let f=lk(v,gv(R[0],R[1]),a?1:0);if(f<0)throw A;return cv(R[0][f*R[1]+c-1]);},INDEX:g=>{AC(g,2,3);let R=RR(g[0]);let r=II(g[1]),c=g[2]?II(g[2]):1;if(!g[2]&&R[2]==1&&R[1]-1){c=r;r=1;}if(r<1||c<1)throw V;if(r>R[2]||c>R[1])throw E;return cv(R[0][(r-1)*R[1]+c-1]);},MATCH:g=>{AC(g,2,3);let v=ev(g[0]);if(v==null)throw A;let R=RR(g[1]);let t=g[2]?Math.sign(II(g[2])):1;if(R[2]>1&&R[1]>1)throw A;let f=lk(v,gv(R[0],1),t);if(f<0)throw A;return f+1;},CONCAT:g=>{AC(g,1);return col(g,2).join('');},LEFT:g=>lr(g,0),RIGHT:g=>lr(g,1),LEN:g=>{AC(g,1,1);return T(ev(g[0])).length;},DATE:g=>{AC(g,3,3);let y=II(g[0]),m=II(g[1]),d=II(g[2]);if(y<1900||y>9999)throw U;let s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;if(s<61||s>2958465)throw U;return s;},YEAR:g=>DD(g).getUTCFullYear(),MONTH:g=>DD(g).getUTCMonth()+1,DAY:g=>DD(g).getUTCDate()};
for(let id of fs.readdirSync(ID)){
let L=fs.readFileSync(ID+'/'+id+'/workbook.txt','utf8').trim().split('\n');
C=new Map();G=new Map();
for(let l of L){let[ref,v]=l.split('\t'),k=rk(ref);if(v[0]=='='){S=v.slice(1);p=0;try{C.set(k,{f:ex(0),r:ref});}catch(e){C.set(k,{f:[9],r:ref});}}else C.set(k,{v:v[0]=="'"?v.slice(1):v=='TRUE'||v=='FALSE'?v=='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v,r:ref});}
for(let k of C.keys()){let s=new Set();wk(C.get(k).f,s);G.set(k,s);}
for(let k of C.keys())if(C.get(k).f&&rc(k))C.get(k).cyc=true;
let O=[];
for(let k of C.keys()){let c=C.get(k);if(!c.f)continue;if(c.cyc){O.push(c.r+'\t'+H);continue;}let v;try{v=cv(k);}catch(e){O.push(c.r+'\t'+e);continue;}O.push(c.r+'\t'+(v==null?0:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v));}
fs.mkdirSync(OD+'/'+id,{recursive:true});
fs.writeFileSync(OD+'/'+id+'/values.txt',O.join('\n')+'\n');
}
