import fs from'node:fs';
const[DIV,VAL,REF,NAM,NA,NUM,CIRC]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const isE=v=>v?.e!==undefined;
const fin=x=>isFinite(x)?x:NUM,trc=v=>isE(v)?v:Math.trunc(v),ar=(a,lo,hi)=>a.length>=lo&&a.length<=hi,isA=Array.isArray;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function C(v,m){if(isE(v))return v;if(v===null)return DF[m];const tv=typeof(v);if(tv==='number')return[v,''+ +v.toPrecision(15),v!==0][m];if(tv==='boolean')return[v?1:0,v?'TRUE':'FALSE',v][m];if(m===0){const x=NR.exec(v);return x===null?VAL:+x[1]/(x[2]==='%'?100:1);}if(m===1)return v;return{'TRUE':!0,'FALSE':!1}[v.toUpperCase()]??VAL;}
const N=v=>C(v,0),T=v=>C(v,1),B=v=>C(v,2);
const kind=v=>({'number':0,'string':1})[typeof(v)]??2,DF=[0,'',!1];
function cmp(a,b){if(a===null)a=b===null?0:DF[kind(b)];if(b===null)b=DF[kind(a)];const ka=kind(a);if(ka!==kind(b))return ka-kind(b);if(ka===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);}
const DAY0=-22091616e5;
function O(op,a,b){
if(op==='&'){const s=T(a),t=T(b);return isE(s)?s:isE(t)?t:s+t;}
if(PR[op]===1){
if(isE(a)||isE(b))return isE(a)?a:b;
const o=cmp(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=N(a),y=N(b);if(isE(x)||isE(y))return isE(x)?x:y;
if(op==='^'){if(x===0)return y===0?NUM:y<0?DIV:0;const w=Math.pow(x,y);return isNaN(w)?NUM:fin(w);}
return op==='/'?(y===0?DIV:fin(x/y)):fin(op==='+'?x+y:op==='-'?x-y:x*y);
}
const RN=/(?:\d+(?:\.\d+)?|"(?:[^"]|"")*"|[A-Za-z_][\w.]*)/y,RR=/\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?(?![\w.(])/y;
const RP={SUM:7,AVERAGE:7,MIN:7,MAX:7,COUNT:7,CONCAT:7,VLOOKUP:2,INDEX:1,MATCH:2};
function tr(s){
let p=0,rm=0,dp=[];
const cv=(m,i)=>[m[i].charCodeAt(0)-64,+m[i+1]];
const scanRef=()=>{RR.lastIndex=p;const m=RR.exec(s);if(m===null)return null;p+=m[0].length;const A=cv(m,1);if(m[3]===undefined)return[...A,...A];const Z=cv(m,3);return[A[0],A[1],Z[0],Z[1]];};
function prim(){
const m0=rm;rm=0;
const rf=scanRef();
if(rf!==null){dp.push(rf);if(m0&&(s[p]===','||s[p]===')'))return'['+rf+']';return rf[0]===rf[2]&&rf[1]===rf[3]?'V('+(rf[1]*32+rf[0])+')':'O()';}
const t=(RN.lastIndex=p,RN.exec(s))?.[0]??null;
if(t!==null){p+=t.length;if(t[0]==='"')return'"'+t.slice(1,-1).replaceAll('""','\\"')+'"';if(+t[0]>=0)return t;
const nm=t.toUpperCase();
if(s[p]==='('){p++;const as=[];
if(s[p]!==')'){for(let i=0;;i++){rm=(RP[nm]>>i)&1;as.push(nm==='IF'?'()=>'+expr(1):expr(1));if(s[p]===')')break;p++;}}
p++;return'F("'+nm+'",'+as.join(',')+')';}
return{'TRUE':'!0','FALSE':'!1'}[nm]??'F()';}
p++;const e=expr(1);p++;return e;
}
function un(){if('-+'.includes(s[p])){const o=s[p++];rm=0;const x=un();return o==='+'?x:'O("-",0,'+x+')';}let a=prim();while(s[p]==='%'){p++;a='O("/",'+a+',100)';}return a;}
function expr(min){let a=un();for(;;){let op=s.slice(p,p+2),pr=PR[op];if(pr===undefined)pr=PR[op=s[p]];if(pr===undefined||pr<min)return a;p+=op.length;a='O("'+op+'",'+a+','+expr(pr+1)+')';}}
const fn=new Function('V,O,F','return '+expr(1));return fn.g=dp,fn;
}
function bk(text){
const M=[],CY=new Set();
for(const line of text.split('\n'))if(line){
const[ref,body]=line.split('\t');
const cl={ref,k:ref.charCodeAt(0)-64+ref.slice(1)*32};
if(body[0]==='=')cl.t=tr(body);
else cl.v=body[0]==="'"?body.slice(1):{'TRUE':!0,'FALSE':!1}[body]??(/^-?\d+(\.\d+)?$/.test(body)?+body:body);
M[cl.k]=cl;
}
const reach=f=>{const s=new Set(),k=[f];while(k.length)for(const q of k.pop().t.g)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=M[r*32+c];if(y===f)return!0;if(y&&y.t&&!s.has(y)){s.add(y);k.push(y);}}return!1;};
for(const f of M)if(f&&f.t&&reach(f))CY.add(f);
function V(k){
const y=M[k];
if(!y)return null;
if(!y.t)return y.v;
if(CY.has(y))return CIRC;
if(y.v===undefined)y.v=y.t(V,O,F)??0;
return y.v;
}
const F=(nm,...a)=>FN[nm]?.(a)??NAM;
function R(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(r*32+c));return o;}
const EX=a=>a.flatMap(x=>isA(x)?R(x).map(v=>[v,1]):[[x]]);
const ag=(a,f)=>{const o=[];let s=0;for(const[v,q]of EX(a)){const n=q?v:N(v);if(isE(n))return n;if(n===+n){o.push(n);s+=n;}}return f(o,s);};
const lk=(a,lo,hi)=>!ar(a,lo,hi)?VAL:isE(a[0])?a[0]:a[0]===null?NA:isA(a[1])?[a[0],a[1]]:VAL;
function L(v,list,t){const kv=kind(v);let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||isE(x)||kind(x)!==kv)continue;const o=cmp(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;}
let f1,d1,d2,s1,s2,p1,s3,v1,v2,v3,v4,v5,v6,i0,i1,i2,m1,m2,n1;
const FN={
SUM:a=>ag(a,(xs,s)=>fin(s)),
AVERAGE:a=>ag(a,(xs,s)=>xs.length===0?DIV:fin(s/xs.length)),
MIN:a=>ag(a,xs=>xs.length===0?0:Math.min(...xs)),
MAX:a=>ag(a,xs=>xs.length===0?0:Math.max(...xs)),
COUNT:a=>{let n=0;for(const[v,q]of EX(a))if(q?v===+v:v!==null&&!isE(N(v)))n++;return n;},
IF:a=>!ar(a,2,3)?VAL:isE(f1=B(a[0]()))?f1:f1?a[1]():a.length===3?a[2]():!1,
VLOOKUP:a=>isE(v1=lk(a,3,4))?v1:([v5,v6]=v1,isE(v2=trc(N(a[2])))?v2:isE(v3=a.length===4?B(a[3]):!0)?v3:v2<1?VAL:v2>v6[2]-v6[0]+1?REF:(v4=L(v5,R([v6[0],v6[1],v6[0],v6[3]]),v3?1:0))<0?NA:V(v6[0]+v2-1+32*(v6[1]+v4))),
INDEX:a=>!ar(a,2,3)||!isA(a[0])?VAL:(i0=a[0],isE(i1=trc(N(a[1])))?i1:isE(i2=a.length===3?trc(N(a[2])):i0[1]===i0[3]&&i0[2]>i0[0]?(i2=i1,i1=1,i2):1)?i2:i1<1||i2<1?VAL:i1>i0[3]-i0[1]+1||i2>i0[2]-i0[0]+1?REF:V(i0[0]+i2-1+32*(i0[1]+i1-1))),
MATCH:a=>isE(m1=lk(a,2,3))?m1:isE(m2=a.length===3?trc(N(a[2])):1)?m2:(m2=Math.sign(m2),m1[1][1]!==m1[1][3]&&m1[1][0]!==m1[1][2]?NA:(m2=L(m1[0],R(m1[1]),m2))<0?NA:m2+1),
CONCAT:a=>{let s='';for(const[v]of EX(a)){const t=T(v);if(isE(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>!ar(a,1,1)?VAL:isE(n1=T(a[0]))?n1:n1.length,
DATE:a=>!ar(a,3,3)?VAL:isE(d2=(d1=a.map(x=>trc(N(x)))).find(isE))?d2:d1[0]<1900||d1[0]>9999?NUM:isNaN(d2=(Date.UTC(d1[0],d1[1]-1,d1[2])-DAY0)/864e5)||d2<61||d2>2958465?NUM:d2,
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)
};
const sd=(a,l)=>!ar(a,1,2)?VAL:isE(s1=T(a[0]))?s1:isE(s2=a.length===2?trc(N(a[1])):1)?s2:s2<0?VAL:l?s1.slice(0,s2):s2===0?'':s1.slice(-s2);
const pt=(a,k)=>!ar(a,1,1)?VAL:isE(p1=N(a[0]))?p1:(p1=Math.floor(p1))<61||p1>2958465?NUM:(s3=new Date(DAY0+p1*864e5),[s3.getUTCFullYear(),s3.getUTCMonth()+1,s3.getUTCDate()][k]);
let o='';
for(const cl of M)if(cl&&cl.t){const v=V(cl.k);o+=cl.ref+'\t'+(isE(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):v===T(v)?JSON.stringify(v):String(v))+'\n';}
return o;
}
const{MAKEFUN_INPUT_DIR:IN,MAKEFUN_OUTPUT_DIR:OUT}=process.env;
for(const id of fs.readdirSync(IN)){fs.mkdirSync(OUT+'/'+id,{recursive:!0});fs.writeFileSync(OUT+'/'+id+'/values.txt',bk(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}