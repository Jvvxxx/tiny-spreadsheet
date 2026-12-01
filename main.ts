import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const er=v=>v&&typeof v==='object';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},Rf={e:'#REF!'},Nm={e:'#NAME?'},Na={e:'#N/A'},Nu={e:'#NUM!'},Ci={e:'#CIRC!'};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){let t=[],m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,bn=(x,y)=>()=>{let a=x();while(t[i]&&y.includes(t[i][5]))a=['b',t[i++][5],a,x()];return a;},pr=()=>{const q=t[i++];
if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replace(/""/g,'"')];
if(q[3]){const[p,r=p]=q[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',[p[0],p[1],r[0],r[1]],p===r];}
if(q[4]){const w=q[4].toUpperCase(),a=[];if(!o('('))return{TRUE:['l',true],FALSE:['l',false]}[w]??['w',w];for(i++;!o(')');o(',')&&i++)a.push(cp());i++;return['f',w,a];}
const e=cp();i++;return e;},un=()=>o('-')||o('+')?['u',t[i++][5],un()]:pr(),pc=()=>{let a=un();for(;o('%');i++)a=['u','%',a];return a;},cp=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cp();}
const fi=x=>isFinite(x)?x:Nu,wh=v=>er(v)?v:v-v%1;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!=='string')return v===null?0:er(v)?v:typeof v==='number'?v:v?1:0;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):V;};
const T=v=>{if(typeof v!=='number')return typeof v==='string'?v:v===null?'':er(v)?v:v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
const B=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:er(v)?v:v===null?false:v!==0;const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const zb=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const O=(a,b)=>{if(a===null)a=zb(b);if(b===null)b=zb(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a<b?-1:a>b?1:0;};
function wb(t){const C=[];for(const l of t.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,rf};if(s[0]==='=')x.a=ps(s.slice(1));else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C[r*32+c]=x;}
const fs=C.filter(x=>x&&x.a),wk=(n,o)=>{const k=n[0];if(k==='g'){const q=n[1];if(n[2]){const g=C[q[1]*32+q[0]];if(g&&g.a)o.push(g);}else for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.push(g);}else if(k==='b'){wk(n[2],o);wk(n[3],o);}else if(k==='u')wk(n[2],o);else if(k==='f')for(const a of n[2])wk(a,o);};
const cc=new Set(),cy=f=>{const s=new Set([f]),st=[];wk(f.a,st);while(st.length){const w=st.pop();if(w===f)return 1;if(!s.has(w)){s.add(w);wk(w.a,st);}}return 0;};
for(const f of fs)if(cy(f))cc.add(f);
const gt=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(cc.has(x))return Ci;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const R=n=>n&&n[0]==='g'?n[1]:null,L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||er(x)||er(v)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const G=a=>wh(N(ev(a))),sd=(a,lf)=>{const t=T(ev(a[0]));if(er(t))return t;const n=a.length===2?G(a[1]):1;if(er(n))return n;if(n<0)return V;return lf?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=N(ev(a[0]));if(er(n))return n;n=Math.floor(n);const d=new Date((n-25569)*864e5);return n<61||n>2958465?Nu:d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1);};
const ag=(a,f)=>{const o=[];for(const n of a){const q=R(n);if(q)for(const v of L(q)){if(er(v))return v;if(typeof v==='number')o.push(v);}else{const v=N(ev(n));if(er(v))return v;o.push(v);}}return f(o);};
const F={SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of L(q))if(typeof v==='number')n++;}else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!er(N(v))))n++;}}return n;},
IF:a=>{const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return Na;const q=R(a[1]);if(!q)return V;const c=G(a[2]);if(er(c))return c;const p=a.length===4?B(ev(a[3])):true;if(er(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return Rf;const k=lk(v,L([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?Na:gt(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=R(a[0]);if(!q)return V;let r=G(a[1]);if(er(r))return r;let c=1;if(a.length===3){c=G(a[2]);if(er(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Rf;return gt(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(er(v))return v;if(v===null)return Na;const q=R(a[1]);if(!q)return V;let t=1;if(a.length===3){t=G(a[2]);if(er(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return Na;const k=lk(v,L(q),t);return k<0?Na:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?L(q):[ev(x)]){const t=T(v);if(er(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const t=T(ev(a[0]));return er(t)?t:t.length;},
DATE:a=>{const p=a.map(G);for(const v of p)if(er(v))return v;if(p[0]<1900||p[0]>9999)return Nu;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return p.length!==3?V:s<61||s>2958465?Nu:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bi=(op,a,b)=>{if(op==='&'){const s=T(a);if(er(s))return s;const t=T(b);return er(t)?t:s+t;}
if('<=>'.includes(op[0])){if(er(a))return a;if(er(b))return b;const o=O(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a);if(er(x))return x;const y=N(b);if(er(y))return y;
if(op==='/')return y===0?D:fi(x/y);
if(op==='^'){if(x===0&&y===0)return Nu;if(x===0&&y<0)return D;const p=Math.pow(x,y);return isNaN(p)?Nu:fi(p);}
return fi(op==='+'?x+y:op==='-'?x-y:x*y);};
const ev=n=>{if(!n)return V;switch(n[0]){
case'l':return n[1];
case'g':return n[2]?gt(n[1][0],n[1][1]):V;
case'w':return Nm;
case'u':{const v=ev(n[2]),x=N(v);return n[1]==='%'?(er(x)?x:x/100):n[1]==='+'?v:er(x)?x:x===0?0:-x;}
case'f':{const f=F[n[1]];return f?f(n[2]):Nm;}
default:return bi(n[1],ev(n[2]),ev(n[3]));}};
const fm=v=>er(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v===0?0:v);
return fs.map(x=>x.rf+'\t'+fm(gt(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){const o=U+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
