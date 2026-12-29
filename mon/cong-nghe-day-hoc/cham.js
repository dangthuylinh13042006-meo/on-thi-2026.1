// Chấm nhanh trên máy: mỗi ý có vài nhóm từ khóa, gặp một cách nói trong nhóm là tính nhóm đó. Chỉ là ước lượng, người học chỉnh lại được.
const VT={ptdh:'phuong tien day hoc',pt:'phuong tien',gv:'giao vien',hs:'hoc sinh',sv:'sinh vien',nh:'nguoi hoc',nd:'noi dung',dh:'day hoc',ccdh:'cong cu day hoc',std:'su trinh dien',cntt:'cong nghe thong tin',mt:'may tinh',vd:'vi du',pp:'phuong phap',ppdh:'phuong phap day hoc',qt:'qua trinh',kn:'khai niem',mp:'mo phong',ht:'hoc tap',ko:'khong',k:'khong',dc:'duoc',đc:'duoc'};
const chuan=s=>' '+String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').split(/[^a-z0-9]+/).filter(Boolean).map(w=>Object.hasOwn(VT,w)?VT[w]:w).join(' ')+' ';
function chamNhanh(q,bai){const T=chuan(bai),n=T.trim().split(' ').length;
  return q.y.map(y=>{const co=y.k.map(g=>g.some(x=>T.includes(chuan(x)))),r=co.filter(Boolean).length/co.length;return n<15?0:r>=.75?1:r>=.45?.5:0})}
const lam=x=>Math.round(x*100)/100;
const diem=(q,st)=>lam(q.y.reduce((a,y,i)=>a+y.d*(st[i]||0),0));
