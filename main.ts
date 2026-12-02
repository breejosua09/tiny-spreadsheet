import fs from"fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const[D,V,R,N,A,U,G]=[0,1,2,3,4,5,6].map(i=>({e:i})),EC=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"];
const E=v=>v?.e!=null,NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,TR=/^\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|((?:\$?[A-Z]\$?[1-9]\d{0,2}:?){1,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/;
const E0=-2209161600000,cl=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const yn=v=>v===+v,ys=v=>typeof v==="string",yb=v=>typeof v==="boolean";
function ps(s){let a=0,cur;
const nx=()=>{const m=TR.exec(s.slice(a));if(!m)return cur="z";a+=m[0].length;cur=m[1]?"n"+m[1]:m[2]?"s"+m[2].slice(1,-1).replaceAll('""','"'):m[3]?"r"+m[3].replaceAll("$",""):m[4]?"w"+m[4].toUpperCase():"o"+m[5]};
const bi=(x,o)=>()=>{let v=x(),c;while(cur[0]==="o"&&o.includes(c=cur.slice(1)))v=[6,c,v,(nx(),x())];return v};
const pr=()=>{const x=cur;nx();const k=x[0],s=x.slice(1);if(k==="n"||k==="s")return[0,k==="n"?+s:s];if(k==="r"){const p=s.split(":"),u=cl(p[0]),v=cl(p[1]||p[0]);return[1,Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]}if(k==="w"){if(cur==="o("){nx();const A=[];for(;cur!=="o)";A.push(cp()))if(cur==="o,")nx();if(cur!=="o)")throw 0;nx();return[5,s,A]}return s==="TRUE"||s==="FALSE"?[0,s==="TRUE"]:[2,s]}if(x==="o("){const e=cp();if(cur!=="o)")throw 0;nx();return e}throw 0};
const un=()=>{if(cur==="o-"||cur==="o+")return[3,cur[1],(nx(),un())];return pr()};
const pc=()=>{let x=un();for(;cur==="o%";)nx(),x=[4,x];return x};
const cp=["^","*/","+-","&","=|<>|<|>|<=|>="].reduce(bi,pc);
nx();const q=cp();if(cur!=="z")throw 0;return q}
function sh(T){const at=[];for(const L of T.split("\n")){if(!L)continue;const p=L.split("\t"),u=cl(p[0]),c={k:p[0],c:u[0],r:u[1],t:p[1]};c.f=c.t[0]=="=";if(c.f)c.a=ps(c.t.slice(1));else c.v=(s=>s[0]==="'"?s.slice(1):s==="TRUE"?!0:s==="FALSE"?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s)(c.t);at[c.r*32+c.c]=c}
const fi=x=>x*0===0?x:U;
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.w)return G;if(x.v!==undefined)return x.v;x.w=1;x.v=ev(x.a)??0;x.w=0;return x.v};
const tn=v=>yn(v)?v:v===null?0:E(v)?v:yb(v)?v?1:0:(m=>m?+m[1]/(m[2]?100:1):V)(NT.exec(v));
const tt=v=>ys(v)?v:v===null?"":E(v)?v:yb(v)?v?"TRUE":"FALSE":v?""+ +v.toPrecision(15):"0";
const tb=v=>yb(v)?v:E(v)?v:v===null?!1:yn(v)?v!==0:(t=>t==="true"?!0:t==="false"?!1:V)(v.toLowerCase());
const rk=v=>yn(v)?0:ys(v)?1:2;
const nz=(v,o)=>v===null?(yn(o)?0:ys(o)?"":!1):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(ys(a)){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const rc=n=>n[0]===1?n:null;
const co=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nm=a=>{const o=[];for(const x of a){for(const v of rc(x)?co(x):[tn(ev(x))]){if(E(v))return v;if(yn(v))o.push(v)}}return o};
const lk=(v,ls,t)=>{let f=-1,k=0;for(const x of ls){if(x==null||E(x)||rk(x)!==rk(v)){k++;continue}const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break;k++}return f};
const wn=x=>(v=>E(v)?v:Math.trunc(v))(tn(ev(x)));
const sd=l=>a=>{const t=tt(ev(a[0]));if(E(t))return t;const n=a.length===2?wn(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1/0)};
const pt=k=>a=>{let n=tn(ev(a[0]));if(E(n))return n;n-=n%1;if(n<61||n>2958465)return U;const z=new Date(E0+n*864e5);return k?k-1?z.getUTCDate():z.getUTCMonth()+1:z.getUTCFullYear()};
const su=d=>a=>{const x=nm(a);if(E(x))return x;let s=0;for(const v of x)s+=v;return d?x.length?fi(s/x.length):D:fi(s)};
const mm=g=>a=>{const x=nm(a);if(E(x))return x;return x.length?(g?Math.max(...x):Math.min(...x)):0};
const FN={SUM:su(0),AVERAGE:su(1),MIN:mm(0),MAX:mm(1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)n+=co(q).filter(yn).length;else{const v=ev(x);if(v!=null&&!E(v)&&(!ys(v)||!E(tn(v))))n++}}return n},
IF:a=>{const c=tb(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(E(c))return c;const p=a.length===4?tb(ev(a[3])):!0;if(E(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,co([1,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wn(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s="";for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tt(v);if(E(t))return t;s+=t}}return s},
LEFT:sd(1),RIGHT:sd(0),
LEN:a=>{const t=tt(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{const p=a.map(wn);for(const v of p)if(E(v))return v;const s=(Date.UTC(p[0],p[1]-1,p[2])-E0)/864e5;return s<61||s>2958465?U:s},
YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return n[1]===n[3]&&n[2]===n[4]?cv(n[1],n[2]):V;case 2:return N;case 3:return n[1]==="+"?ev(n[2]):(x=>E(x)?x:-x||0)(tn(ev(n[2])));case 4:return(x=>E(x)?x:x/100)(tn(ev(n[1])));case 5:{const f=FN[n[1]];if(!f)return N;return f(n[2])}case 6:{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o==="&"){const s=tt(a),t=tt(b);return E(s)?s:E(t)?t:s+t}if("=<>".includes(o[0])){if(E(a)||E(b))return E(a)?a:b;const q=od(a,b);return{"=":q===0,"<>":q!==0,"<":q<0,">":q>0,"<=":q<=0,">=":q>=0}[o]}const x=tn(a),y=tn(b);if(E(x))return x;if(E(y))return y;return o==="+"?fi(x+y):o==="-"?fi(x-y):o==="*"?fi(x*y):o==="/"?y===0?D:fi(x/y):x===0?y===0?U:y<0?D:0:fi(x**y)}}}
const fm=v=>E(v)?EC[v.e]:yb(v)?v?"TRUE":"FALSE":ys(v)?'"'+v+'"':""+v;
let o="";for(const x of at)if(x&&x.f)o+=x.k+"\t"+fm(cv(x.c,x.r))+"\n";return o}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+"/"+id,{recursive:!0}),fs.writeFileSync(O+"/"+id+"/values.txt",sh(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8")));
