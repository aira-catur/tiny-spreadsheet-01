import{mkdirSync as m,readdirSync as e,readFileSync as f,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[_V,_N,_D,_A,_R,_M,_C]='#VALUE! #NUM! #DIV/0! #N/A #REF! #NAME? #CIRC!'.split(' ').map(e=>({e}));
const X=v=>typeof v?.e==='string';
const Z=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const J=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s,dp){let t=[],mm,i=0;Z.lastIndex=0;while(Z.lastIndex<s.length&&(mm=Z.exec(s)))t.push(mm);
const o=v=>t[i]?.[5]===v,b=(n,q)=>()=>{let a=n();while(q.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},p=()=>{let u=t[i++];
if(u[1]||u[2])return['l',u[1]?+u[1]:u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){let[a,c]=u[3].replaceAll('$','').split(':').map(A),n=c?['R',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:['r',a[0],a[1],a[0],a[1]];dp.push(n.slice(1));return n}
if(u[4]){let w=u[4].toUpperCase(),a=[];if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:_M];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
let v=C();i++;return v},y=()=>{let a=o('-')||o('+')?['n',t[i++][5],y()]:p();for(;o('%');i++)a=['p',a];return a},C=b(b(b(b(b(y,'^'),'*/'),'+-'),'&'),'=<><=>=');
return C()}
function W(s){let M=[],H=[];
for(let l of s.split('\n'))if(l){let[r,t]=l.split('\t'),[c,d]=A(r),x={c,r:d,f:r};if(t[0]==='='){x.a=P(t.slice(1),x.dp=[]);H.push(x)}else x.v=t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;M[d*32+c]=x}
for(let f of H){let u=new Set();for(let[a,b,c,d]of f.dp)for(let g of H)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d)u.add(g);f.ds=u}
let K=0;
for(let f of H){K++;let w=[...f.ds];f.k=K;for(let z;z=w.pop();){if(z===f){f.cc=1;break}if(z.k!==K)z.k=K,w.push(...z.ds)}}
const j=x=>X(x)?x:isFinite(x)?x:_N;
const g=(c,r)=>{let y=M[r*32+c];if(!y)return null;if(y.a){if(y.cc)return _C;y.v??=ev(y.a)??0}return y.v};
const N=v=>{if(typeof v==='string'){let mm=J.exec(v);return mm===null?_V:mm[2]?+mm[1]/100:+mm[1]}return v===null?0:typeof v==='number'||X(v)?v:v?1:0};
const T=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)||0);
const B=v=>typeof v==='boolean'?v:X(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??_V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const zz=(a,b)=>a===null?({number:0,string:''})[typeof b]??false:a;
const od=(a,b)=>{a=zz(a,b);b=zz(b,a);let x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const rc=n=>'Rr'.includes(n[0])?n.slice(1):null;
const co=(q,wd)=>{let oo=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(wd?q[0]:q[2]);c++)oo.push(g(c,r));return oo};
const nm=AA=>{let oo=[];for(let a of AA){let q=rc(a);if(q!==null){for(let v of co(q))if(X(v))return v;else if(typeof v==='number')oo.push(v)}else{let v=N(ev(a));if(X(v))return v;oo.push(v)}}return oo};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;let oo=od(x,v);if(!oo&&!t)return k;if(t&&oo*t>0)break;if(t)f=k}return f};
const wn=x=>{let v=N(ev(x));return X(v)?v:Math.trunc(v)};
const wc=(fn,l,h)=>a=>a.length>=l&&a.length<=h?fn(a):_V;
const ex=(a,h)=>{let x=nm(a);return X(x)?x:x.length?(h?Math.max(...x):Math.min(...x)):0};
const FN={SUM:a=>{let x=nm(a);return X(x)?x:j(x.reduce((p,n)=>p+n,0))},AVERAGE:a=>{let x=nm(a);if(X(x))return x;if(!x.length)return _D;return j(x.reduce((p,n)=>p+n,0)/x.length)},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q!==null){for(let v of co(q))n+=typeof v==='number';continue}let v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!X(N(v))?1:0}return n},
IF:wc(a=>{let c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:wc(a=>{let v=ev(a[0]);if(X(v))return v;if(v===null)return _A;let q=rc(a[1]);if(q===null)return _V;let c=wn(a[2]);if(X(c))return c;let p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return _V;if(c>q[2]-q[0]+1)return _R;let k=lk(v,co(q,1),p?1:0);if(k<0)return _A;return g(q[0]+c-1,q[1]+k)},3,4),
INDEX:wc(a=>{let q=rc(a[0]);if(q===null)return _V;let r=wn(a[1]);if(X(r))return r;let c=a.length===3?wn(a[2]):1;if(X(c))return c;if(a.length!==3&&q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?_V:_R;return g(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:wc(a=>{let v=ev(a[0]);if(X(v))return v;if(v===null)return _A;let q=rc(a[1]);if(q===null)return _V;let t=a.length===3?wn(a[2]):1;if(X(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return _A;let k=lk(v,co(q),t);return k<0?_A:k+1},2,3),
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q!==null?co(q):[ev(x)]){let t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:wc(a=>sd(a,1),1,2),RIGHT:wc(a=>sd(a,0),1,2),
LEN:wc(a=>{let t=T(ev(a[0]));return X(t)?t:t.length},1,1),
DATE:wc(a=>{let[yy,mo,dd]=a.map(wn);if(X(yy))return yy;if(X(mo))return mo;if(X(dd))return dd;if(yy<1900||yy>9999)return _N;let z=Date.UTC(yy,mo-1,dd)/864e5+25569;return z>=61&&z<=2958465?z:_N},3,3),
YEAR:wc(a=>pt(a,0),1,1),MONTH:wc(a=>pt(a,1),1,1),DAY:wc(a=>pt(a,2),1,1)};
function sd(a,l){let t=T(ev(a[0]));if(X(t))return t;let n=a.length===2?wn(a[1]):1;if(X(n))return n;if(n<0)return _V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return _N;let d=new Date(864e5*(n-25569));return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function bn(op,a,b){if(op==='&'){let s=T(a);if(X(s))return s;let t=T(b);return X(t)?t:s+t}
if('<=>'.includes(op[0])){if(X(a))return a;if(X(b))return b;let oo=od(a,b);return({'=':!oo,'<>':!!oo,'<':oo<0,'>':oo>0,'<=':oo<=0,'>=':oo>=0})[op]}
let x=N(a);if(X(x))return x;let y=N(b);if(X(y))return y;
let r=({'+':x+y,'-':x-y,'*':x*y,'/':y===0?_D:x/y})[op];if(r!==undefined)return j(r);
if(x===0)return y===0?_N:y<0?_D:0;
let p=x**y;return p!==p?_N:j(p)}
function ev(n){let k=n[0];
if('Rlr'.includes(k))return k==='l'?n[1]:k==='r'?g(n[1],n[2]):_V;
if(k==='n'&&n[1]==='+')return ev(n[2]);
if(k==='n'||k==='p'){let x=N(ev(n[k==='n'?2:1]));return X(x)?x:k==='n'?-x||0:x/100}
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):_M;
return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>v.e??(typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v+'');
return H.map(y=>`${y.f}\t${fm(g(y.c,y.r))}\n`).join('')}
for(let d of e(I))m(O+'/'+d,{recursive:true}),w(O+'/'+d+'/values.txt',W(f(I+'/'+d+'/workbook.txt','utf8')));
