// Chấm bằng từ khoá, chạy ngay trên máy, không cần mạng.
const VT={cmvs:'cach mang vo san',cmvn:'cach mang viet nam',cmts:'cach mang tu san',cm:'cach mang',xhcn:'xa hoi chu nghia',cnxh:'chu nghia xa hoi',cntb:'chu nghia tu ban',cnde:'chu nghia de quoc',tbcn:'tu ban chu nghia',hcm:'ho chi minh',naq:'nguyen ai quoc',dcsvn:'dang cong san viet nam',csvn:'cong san viet nam',cs:'cong san',cn:'chu nghia',vn:'viet nam',gccn:'giai cap cong nhan',gpdt:'giai phong dan toc',dldt:'doc lap dan toc',tq:'trung quoc',lx:'lien xo',qtcs:'quoc te cong san',ls:'lich su',kc:'khang chien',ktts:'kinh te',nd:'nhan dan',dtdcnd:'dan toc dan chu nhan dan',vndcch:'viet nam dan chu cong hoa',hvncmtn:'hoi viet nam cach mang thanh nien',tg:'the gioi',kt:'kinh te',xh:'xa hoi',dn:'dat nuoc',cnh:'cong nghiep hoa',hdh:'hien dai hoa',tw:'trung uong',tdp:'thuc dan phap',dqm:'de quoc my',ta:'ta'};
const toks=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/(\d)\.(?=\d{3}\b)/g,'$1').split(/[^a-z0-9]+/).filter(Boolean).flatMap(w=>w in VT?VT[w].split(' '):/^0\d$/.test(w)?[w[1]]:[w]);
const kws=t=>[...t.matchAll(/\*\*(.+?)\*\*/g)].map(m=>m[1]);
const plain=t=>t.replace(/\*\*/g,'');
// Vị trí xuất hiện của một từ khoá; cho phép sai khác nhỏ, riêng con số phải đúng.
function hits(kw,T){const K=toks(kw),n=K.length,need=n<3?n:Math.ceil(n*.75),span=n+(n<3?1:3),out=[],set=new Set(K);
  for(let i=0;i<T.length;i++){if(!set.has(T[i]))continue;const left=[...K];let c=0;
    for(let j=i;j<Math.min(T.length,i+span);j++){const x=left.indexOf(T[j]);if(x>=0){left.splice(x,1);c++}}
    if(c>=need&&!left.some(w=>/\d/.test(w)))out.push(i)}
  return out}
function check(p,T){const ks=kws(p.t),H=ks.map(k=>hits(k,T)),W=Math.max(50,toks(plain(p.t)).length*1.8);let best=0,seen=ks.map(()=>false);
  for(const s of H.flat()){const m=H.map(h=>h.some(x=>x>=s&&x<=s+W)),c=m.filter(Boolean).length;if(c>best){best=c;seen=m}}
  return {r:best/ks.length,miss:ks.filter((k,i)=>!seen[i])}}
// st: {mã ý: 1 | .5 | 0} -> điểm 10; nhóm chọn ý chỉ tính các ý viết tốt nhất.
function score(q,st){let got=0,all=0;const G={};const use={};
  for(const p of q.all){const w=Math.min(6,Math.max(2,kws(p.t).length));if(p.g)(G[p.g]??=[]).push([st[p.id]||0,w,p.id,p.opt?1:0]);else if(!p.opt){all+=w;got+=w*(st[p.id]||0);use[p.id]=1}}
  for(const g in G){const a=G[g].sort((x,y)=>y[0]-x[0]||x[3]-y[3]).slice(0,q.pick[g]);const w=a.reduce((s,x)=>s+x[1],0);all+=w;for(const x of a){got+=x[1]*x[0];use[x[2]]=1}}
  return {s:all?got/all*10:0,use}}
function quick(q,text){const T=toks(text),st={},miss={};for(const p of q.all){const c=check(p,T);st[p.id]=c.r>=.7?1:c.r>=.35?.5:0;miss[p.id]=c.miss}
  const r=score(q,st);return {by:'nhanh',st,miss,use:r.use,s:Math.round(r.s*10)/10}}
// So từng chữ với đáp án: trả về các từ của đáp án kèm cờ đã viết / còn thiếu.
function diff(p,text){const W=plain(p.t).split(/\s+/),A=[];W.forEach((w,i)=>toks(w).forEach(x=>A.push([x,i])));const B=toks(text),n=A.length,m=B.length,D=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=A[i][0]===B[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
  const ok=new Set();for(let i=0,j=0;i<n&&j<m;){if(A[i][0]===B[j]){ok.add(A[i][1]);i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}
  const has=new Set(A.map(a=>a[1])),c=check(p,B);
  return {words:W.map((w,i)=>[w,!has.has(i)||ok.has(i)]),pct:Math.round(100*(.3*c.r+.7*(n?D[0][0]/n:0)))}}
for(const q of QS){q.pick??={};q.all=[];q.secs.forEach((s,i)=>s.pts.forEach((p,j)=>{p.id=i+'.'+j;q.all.push(p)}));q.req=q.all.filter(p=>!p.opt)}
