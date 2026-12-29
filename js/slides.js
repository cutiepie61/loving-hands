// Microscope slides, drawn in code. Nothing here is a photograph: every slide is a
// hand-made drawing of what the tissue looks like with an H&E stain, so use it to learn
// the pattern, not to diagnose. Each drawing function returns {svg, marks}.
// marks are [x,y,English,Vietnamese] in slide coordinates; the page turns them into numbers.
const TAU=Math.PI*2;
const rnd=s=>{let x=s||7;return()=>{x=(x*16807)%2147483647;return x/2147483647}};
const P=(n,f)=>{let o='';for(let i=0;i<n;i++)o+=f(i);return o};
const f2=n=>Math.round(n*10)/10;
// colours of a usual H&E slide
const C={pink:'#eda7b4',pink2:'#f3c3cc',deep:'#d9798f',nuc:'#5e3287',nuc2:'#7a52a0',line:'#b56a80',
 blue:'#c9cfe8',blue2:'#aeb6d8',bone:'#e3cdac',bone2:'#c9a97c',rbc:'#e07d8c',rbc2:'#f3b9c1',pale:'#fbeef1',white:'#fff'};
const poly=(pts,fill,stroke,w=1.4)=>`<path d="M${pts.map(p=>f2(p[0])+' '+f2(p[1])).join('L')}Z" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const blob=(cx,cy,r,R,n=7,j=.22,fill=C.pink2,stroke=C.line,w=1.4)=>
 poly(Array.from({length:n},(_,i)=>{const a=i/n*TAU+R()*.3,rr=r*(1-j+R()*j*2);return[cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]}),fill,stroke,w);
const nuc=(cx,cy,rx,ry,a=0,fill=C.nuc,op=.9)=>`<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx)}" ry="${f2(ry)}" transform="rotate(${f2(a)} ${f2(cx)} ${f2(cy)})" fill="${fill}" opacity="${op}"/>`;
const wave=(x0,y0,x1,amp,k,R)=>{let d=`M${f2(x0)} ${f2(y0)}`;const n=10,st=(x1-x0)/n;for(let i=1;i<=n;i++)d+=`Q${f2(x0+st*(i-.5))} ${f2(y0+Math.sin((i+k)*1.1)*amp+(R?R()*6-3:0))} ${f2(x0+st*i)} ${f2(y0+Math.sin((i+k)*.9)*amp*.6)}`;return d};
// a strip of cells sitting on a basement membrane, used by the lining tissues
const band=(y0,y1,w,R,f)=>{let o='',x=-10;let i=0;while(x<370){const ww=w*(.8+R()*.45);o+=f(x,x+ww,i++);x+=ww}return o};

const D={};
// ---- epithelium -------------------------------------------------------------
D.squamous=()=>{const R=rnd(11);let o='',m=[];
 for(let gy=-10;gy<370;gy+=78)for(let gx=-180;gx<370;gx+=86){const cx=gx+R()*26,cy=gy+R()*26;
  o+=blob(cx,cy,48,R,8,.26,C.pale,C.line,2)+nuc(cx+R()*8-4,cy+R()*8-4,12,9,R()*60)}
 m=[[150,150,'One flat layer, like floor tiles','Một lớp dẹt, như gạch lát nền'],[232,226,'Nucleus bulges in the middle','Nhân phình lên ở giữa']];
 return{svg:o,marks:m}};
D.cuboid=()=>{const R=rnd(23);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fbeef1"/>`;const tub=(cx,cy,ri,ro)=>{let s='';const n=13;
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(t,r)=>[cx+Math.cos(t)*r,cy+Math.sin(t)*r];
   s+=poly([p(a,ri),p(b,ri),p(b,ro),p(a,ro)],C.pink2,C.line,1.6);
   const mid=(a+b)/2,rr=(ri+ro)/2;s+=nuc(cx+Math.cos(mid)*rr,cy+Math.sin(mid)*rr,9,9)}
  return s+`<circle cx="${cx}" cy="${cy}" r="${ri-1}" fill="${C.pale}"/>`};
 o+=tub(165,150,54,98)+tub(40,320,46,86)+tub(320,300,42,80)+tub(330,40,36,70)+tub(20,30,30,62);
 return{svg:o,marks:[[180,110,'Cells as tall as they are wide','Tế bào cao bằng bề ngang'],[180,170,'Open tube in the middle (lumen)','Lòng ống rỗng ở giữa'],[180,212,'Round nucleus, right in the centre','Nhân tròn, nằm chính giữa']]}};
D.column=()=>{const R=rnd(31);const top=120,bot=252;let o=`<rect x="-10" y="${bot}" width="380" height="200" fill="${C.pale}"/>`;
 o+=band(top,bot,30,R,(x0,x1,i)=>{const gob=i%6===3;
  let s=poly([[x0,top],[x1,top],[x1,bot],[x0,bot]],gob?'#f7fbff':C.pink2,C.line,1.5);
  if(gob)s+=`<path d="M${f2(x0+3)} ${f2(top+6)}Q${f2((x0+x1)/2)} ${f2(top-6)} ${f2(x1-3)} ${f2(top+6)}L${f2(x1-5)} ${f2(bot-34)}Q${f2((x0+x1)/2)} ${f2(bot-22)} ${f2(x0+5)} ${f2(bot-34)}Z" fill="#e8f2fb" stroke="#9fc0da" stroke-width="1.2"/>`;
  s+=nuc((x0+x1)/2,bot-24,9,14);return s});
 o+=`<path d="M-10 ${top}H370" stroke="${C.deep}" stroke-width="7" opacity=".55"/>`;
 o+=P(30,i=>`<path d="M${f2(-10+i*13)} ${top}v-9" stroke="${C.deep}" stroke-width="2" opacity=".5"/>`);
 o+=`<path d="M-10 ${bot}H370" stroke="#8d5a6c" stroke-width="3"/>`;
 return{svg:o,marks:[[200,112,'Brush border: a fuzzy pink line on top','Bờ bàn chải: vệt hồng lờm xờm ở trên'],[285,160,'Goblet cell, pale, makes mucus','Tế bào hình đài, nhạt màu, tiết nhầy'],[160,228,'Tall cells, oval nuclei in one row near the base','Tế bào cao, nhân bầu dục xếp một hàng gần đáy']]}};
D.pseudo=()=>{const R=rnd(41);const top=128,bot=262;let o=`<rect x="-10" y="${bot}" width="380" height="200" fill="${C.pale}"/>`;
 o+=band(top,bot,26,R,(x0,x1,i)=>{const gob=i%7===4,h=[200,228,172][i%3];
  let s=poly([[x0,top],[x1,top],[x1,bot],[x0,bot]],gob?'#f7fbff':C.pink2,C.line,1.3);
  if(gob)s+=`<ellipse cx="${f2((x0+x1)/2)}" cy="${f2(top+34)}" rx="${f2((x1-x0)/2-2)}" ry="26" fill="#e8f2fb" stroke="#9fc0da" stroke-width="1.2"/>`;
  s+=nuc((x0+x1)/2,h,8,12);return s});
 o+=P(40,i=>`<path d="M${f2(-10+i*9.6)} ${top}q2 -12 4 -16" stroke="${C.deep}" stroke-width="1.8" fill="none" opacity=".75"/>`);
 o+=`<path d="M-10 ${bot}H370" stroke="#8d5a6c" stroke-width="4"/>`;
 return{svg:o,marks:[[210,108,'Cilia: fine hairs that sweep mucus','Lông chuyển: sợi mảnh quét chất nhầy'],[150,200,'Nuclei sit at different heights, so it looks layered','Nhân nằm ở nhiều độ cao nên trông như nhiều lớp'],[180,266,'Every cell still touches the bottom line','Mọi tế bào vẫn chạm đường đáy']]}};
const strat=(ker)=>{const R=rnd(ker?53:59);let o=`<rect x="-10" y="-10" width="380" height="380" fill="${C.pale}"/>`;
 const rows=[[348,38,15,11],[310,34,16,10],[276,30,19,8],[246,26,24,7],[220,22,30,6],[198,19,36,5],[179,16,42,4],[163,13,48,3],[150,11,54,2.6]];
 rows.forEach(([y,h,w,ny],r)=>{for(let x=-10;x<370;x+=w+2){const xx=x+R()*4;
  o+=poly([[xx,y],[xx+w,y],[xx+w,y-h],[xx,y-h]],C.pink2,C.line,1.2);
  if(!(ker&&r>=5))o+=nuc(xx+w/2,y-h/2,Math.min(6+r,w/2.6),ny)}});
 if(ker){for(let k=0;k<7;k++){const y=136-k*15;o+=`<path d="${wave(-10,y,370,5,k,R)}" fill="none" stroke="#e7b89b" stroke-width="9" opacity=".75"/>`}}
 o+=`<path d="${wave(-10,360,370,9,2,null)}" fill="none" stroke="#8d5a6c" stroke-width="4"/>`;
 return{svg:o,marks:ker?[[180,112,'Dead flat layer on top, no nuclei: keratin','Lớp dẹt chết ở trên, không có nhân: keratin'],[180,196,'Cells flatten as they move up','Tế bào dẹt dần khi đi lên'],[180,330,'Cube-shaped cells at the bottom keep dividing','Lớp đáy hình khối vẫn phân chia']]
  :[[180,166,'Flat cells at the top, nuclei still there','Tế bào dẹt ở trên, vẫn còn nhân'],[180,250,'Many layers: a wall against rubbing','Nhiều lớp: tường chắn cọ xát'],[180,334,'Cube-shaped cells at the bottom keep dividing','Lớp đáy hình khối vẫn phân chia']]}};
D.stratsq=()=>strat(false);
D.keratin=()=>strat(true);
D.transit=()=>{const R=rnd(67);let o=`<rect x="-10" y="-10" width="380" height="380" fill="${C.pale}"/>`;
 for(let x=-10;x<370;x+=30)o+=poly([[x,348],[x+28,348],[x+28,312],[x,312]],C.pink2,C.line,1.3)+nuc(x+14,330,8,8);
 for(let x=-10;x<370;x+=38)o+=blob(x+19,286,24,R,7,.18)+nuc(x+19,286,8,8);
 for(let x=-10;x<370;x+=40)o+=blob(x+20,240,25,R,7,.18)+nuc(x+20,240,8,8);
 for(let x=-10;x<370;x+=62){const cx=x+31;
  o+=`<path d="M${f2(cx-31)} 212q0 -48 31 -48t31 48Z" fill="${C.pink}" stroke="${C.line}" stroke-width="1.8"/>`+nuc(cx-9,192,9,9)+nuc(cx+11,190,9,9)}
 o+=`<path d="M-10 352H370" stroke="#8d5a6c" stroke-width="4"/>`;
 return{svg:o,marks:[[180,178,'Big dome cells on top when the bladder is empty','Tế bào vòm to ở trên khi bàng quang rỗng'],[180,262,'They flatten out when it fills','Chúng dẹt ra khi bàng quang đầy'],[180,330,'Cube-shaped cells at the bottom','Lớp đáy hình khối']]}};
// ---- connective -------------------------------------------------------------
D.areolar=()=>{const R=rnd(71);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fdf6f8"/>`;
 o+=P(26,i=>`<path d="${wave(-10,-150+i*30+R()*20,370,14,i,R)}" fill="none" stroke="${C.pink}" stroke-width="${f2(3+R()*4)}" opacity=".8" stroke-linecap="round"/>`);
 o+=P(16,i=>{const y=-150+i*48+R()*20;return`<path d="${wave(-10,y,370,22,i*3,R)}" fill="none" stroke="#6d4a6b" stroke-width="1.3" opacity=".6"/>`});
 o+=P(34,()=>nuc(-10+R()*380,-10+R()*380,12,5,R()*180,C.nuc,.85));
 o+=P(8,()=>{const x=-10+R()*380,y=-10+R()*380;return`<circle cx="${f2(x)}" cy="${f2(y)}" r="9" fill="#f3d6dd" stroke="${C.line}"/>`+nuc(x,y,6,6,0,'#4a2c6b')});
 return{svg:o,marks:[[180,150,'Thick pink ropes: collagen, for strength','Dây hồng to: collagen, cho chắc'],[150,230,'Thin dark threads: elastic, for stretch','Sợi mảnh sẫm: sợi đàn hồi, cho co giãn'],[250,190,'Flat nuclei of fibroblasts, loose empty space between','Nhân dẹt của nguyên bào sợi, giữa là khoảng trống lỏng lẻo']]}};
D.adipose=()=>{const R=rnd(83);let o=`<rect x="-10" y="-10" width="380" height="380" fill="${C.white}"/>`;
 for(let gy=-10,r=0;gy<370;gy+=76,r++)for(let gx=-180;gx<370;gx+=84){const cx=gx+(r%2?42:0)+R()*8,cy=gy+R()*8,rr=40+R()*8;
  o+=blob(cx,cy,rr,R,9,.1,C.white,C.deep,3);
  const a=R()*TAU;o+=nuc(cx+Math.cos(a)*(rr-7),cy+Math.sin(a)*(rr-7),9,6,a*57.3)}
 return{svg:o,marks:[[150,196,'Big empty circles: the fat drop washed out','Vòng tròn rỗng to: giọt mỡ đã bị rửa trôi'],[238,130,'Nucleus squashed against the rim, like a ring with a stone','Nhân bị ép sát mép, như chiếc nhẫn có hạt']]}};
D.densereg=()=>{const R=rnd(89);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fdf1f4"/>`;
 for(let i=0;i<18;i++){const y=-170+i*42;
  o+=`<path d="${wave(-10,y,370,7,i,null)}" fill="none" stroke="${C.pink}" stroke-width="22" opacity=".85"/>`;
  o+=`<path d="${wave(-10,y,370,7,i,null)}" fill="none" stroke="${C.pink2}" stroke-width="9" opacity=".7"/>`;
  o+=P(5,k=>nuc(-10+k*84+R()*20,y+21+Math.sin((k+i)*1.1)*5,13,3.6,3))}
 return{svg:o,marks:[[180,120,'Collagen in long parallel bundles, all one way','Collagen thành bó dài song song, cùng một hướng'],[180,183,'Fibroblast nuclei squeezed into rows between them','Nhân nguyên bào sợi bị ép thành hàng giữa các bó']]}};
D.denseirr=()=>{const R=rnd(97);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fdf1f4"/>`;
 o+=P(70,()=>{const x=-10+R()*380,y=-10+R()*380,a=R()*180,L=120+R()*200;
  return`<g transform="rotate(${f2(a)} ${f2(x)} ${f2(y)})"><path d="M${f2(x-L/2)} ${f2(y)}h${f2(L)}" stroke="${R()>.5?C.pink:C.pink2}" stroke-width="${f2(11+R()*14)}" opacity=".85" stroke-linecap="round"/></g>`});
 o+=P(26,()=>nuc(-10+R()*380,-10+R()*380,11,4,R()*180));
 return{svg:o,marks:[[180,150,'Thick collagen bundles running every which way','Bó collagen to chạy đủ mọi hướng'],[180,236,'Strong pull from any direction: dermis, organ capsules','Chịu kéo từ mọi phía: lớp bì, bao cơ quan']]}};
D.reticular=()=>{const R=rnd(101);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#f7f1f6"/>`;
 o+=P(150,()=>{const x=-10+R()*380,y=-10+R()*380,a=R()*TAU,L=30+R()*60;
  return`<path d="M${f2(x)} ${f2(y)}Q${f2(x+Math.cos(a)*L*.6+8)} ${f2(y+Math.sin(a)*L*.6-8)} ${f2(x+Math.cos(a)*L)} ${f2(y+Math.sin(a)*L)}" fill="none" stroke="#6b4a6a" stroke-width="1.4" opacity=".75"/>`});
 o+=P(70,()=>{const x=-10+R()*380,y=-10+R()*380;return`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(6+R()*3)}" fill="${C.nuc}" opacity=".85"/>`});
 return{svg:o,marks:[[180,150,'A fine net of thin fibres','Lưới sợi mảnh đan nhau'],[180,230,'Round dark cells sitting in the holes: lymphocytes','Tế bào tròn sẫm nằm trong mắt lưới: lympho bào']]}};
const cart=(kind)=>{const R=rnd(kind==='hya'?103:kind==='ela'?107:109);
 const bg=kind==='fib'?'#f6d9de':'#d7d3ea';let o=`<rect x="-10" y="-10" width="380" height="380" fill="${bg}"/>`;
 if(kind==='ela')o+=P(120,()=>{const x=-10+R()*380,y=-10+R()*380,a=R()*TAU;
  return`<path d="M${f2(x)} ${f2(y)}q${f2(Math.cos(a)*14)} ${f2(Math.sin(a)*14)} ${f2(Math.cos(a)*26+6)} ${f2(Math.sin(a)*26-6)}" fill="none" stroke="#5a4a74" stroke-width="2" opacity=".65"/>`});
 if(kind==='fib')for(let i=0;i<14;i++)o+=`<path d="${wave(-10,-170+i*54,370,8,i,null)}" fill="none" stroke="${C.pink}" stroke-width="26" opacity=".75"/>`;
 const cell=(cx,cy,n)=>{let s=`<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${n>1?30:19}" ry="16" fill="${C.white}" opacity=".95" stroke="#a9a3c4"/>`;
  for(let i=0;i<n;i++){const dx=n>1?(i?13:-13):0;s+=blob(cx+dx,cy,11,R,8,.14,'#b89ad1','#6b4a90',1.2)+nuc(cx+dx,cy,5,4,0,'#3d2360')}return s};
 if(kind==='fib'){for(let i=0;i<14;i++)for(let k=0;k<7;k++)o+=cell(-170+k*96+(i%2?40:0),-144+i*54,1)}
 else{for(let gy=-10;gy<370;gy+=74)for(let gx=-10;gx<370;gx+=96)o+=cell(gx+R()*30,gy+R()*24,R()>.55?2:1)}
 const m={hya:[[180,150,'Smooth glassy matrix, pale blue, no fibres you can see','Nền trơn như kính, xanh nhạt, không thấy sợi'],[180,232,'Chondrocytes sitting in little caves (lacunae), often in pairs','Tế bào sụn nằm trong hốc nhỏ, thường đi thành cặp']],
  ela:[[180,146,'The matrix is full of dark squiggly elastic fibres','Nền đầy sợi đàn hồi sẫm, ngoằn ngoèo'],[180,236,'Same cells in caves as hyaline, but it springs back','Vẫn tế bào trong hốc như sụn trong, nhưng bật lại được']],
  fib:[[180,140,'Thick pink collagen bundles, like dense tendon','Bó collagen hồng dày, giống gân'],[180,232,'Chondrocytes lined up in rows between the bundles','Tế bào sụn xếp thành hàng giữa các bó']]}[kind];
 return{svg:o,marks:m}};
D.hyaline=()=>cart('hya');D.elastic=()=>cart('ela');D.fibrocart=()=>cart('fib');
D.bone=()=>{const R=rnd(113);let o=`<rect x="-10" y="-10" width="380" height="380" fill="${C.bone}"/>`;
 const ost=(cx,cy,r0)=>{let s='';for(let k=5;k>=1;k--){const r=r0*k/5;
   s+=`<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="none" stroke="${C.bone2}" stroke-width="${f2(3+R()*2)}" opacity=".9"/>`;
   const n=3+k*2;for(let i=0;i<n;i++){const a=i/n*TAU+k;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
    s+=nuc(x,y,5,2.4,a*57.3+90,'#4a3318',.95);
    s+=`<path d="M${f2(x)} ${f2(y)}l${f2(Math.cos(a)*8)} ${f2(Math.sin(a)*8)}M${f2(x)} ${f2(y)}l${f2(-Math.cos(a)*8)} ${f2(-Math.sin(a)*8)}" stroke="#8a6a44" stroke-width=".9" opacity=".55"/>`}}
  return s+`<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r0/6)}" fill="#4a3318"/>`};
 o+=ost(120,130,88)+ost(268,246,78)+ost(60,300,62)+ost(300,70,58)+ost(10,20,46);
 return{svg:o,marks:[[120,54,'Rings around a canal: one osteon','Các vòng quanh một ống: một osteon'],[120,130,'Central canal: the vessel and nerve run here','Ống trung tâm: mạch máu và thần kinh chạy trong đó'],[215,200,'Bone cells in caves, with tiny tunnels joining them','Tế bào xương trong hốc, nối nhau bằng đường hầm nhỏ']]}};
// ---- blood ------------------------------------------------------------------
const rbcAt=(cx,cy,r=20)=>`<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${C.rbc}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r*.55)}" fill="${C.rbc2}"/>`;
D.blood=()=>{const R=rnd(127);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fdf3f5"/>`;
 const taken=[[120,150],[280,250],[70,330]];
 for(let gy=-10;gy<370;gy+=52)for(let gx=-10;gx<370;gx+=56){const cx=gx+(gy/52%2?28:0)+R()*12,cy=gy+R()*12;
  if(taken.some(p=>Math.hypot(p[0]-cx,p[1]-cy)<58))continue;o+=rbcAt(cx,cy,19+R()*3)}
 // a neutrophil, a lymphocyte, a monocyte
 o+=`<circle cx="120" cy="150" r="28" fill="#efdff1" stroke="#c7a9d1"/>`+P(3,i=>nuc(120+[-11,4,13][i],150+[-9,8,-6][i],9,7,i*40))+`<path d="M111 143l10 10 8-8" stroke="${C.nuc}" stroke-width="4" fill="none"/>`;
 o+=`<circle cx="280" cy="250" r="24" fill="#e6f0fb" stroke="#9fc0da"/>`+nuc(280,250,19,18);
 o+=`<circle cx="70" cy="330" r="31" fill="#eae3f4" stroke="#b9a5cf"/>`+`<path d="M70 310q22 2 20 24t-24 18q-24 -4 -22 -24t26 -18Z" fill="${C.nuc}" opacity=".9"/>`;
 o+=P(16,()=>{const x=-10+R()*380,y=-10+R()*380;return`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(3+R()*2)}" fill="#7b4a86"/>`});
 return{svg:o,marks:[[220,180,'Red cells: pink discs, pale in the middle, no nucleus','Hồng cầu: đĩa hồng, nhạt ở giữa, không nhân'],[120,150,'A white cell: it has a nucleus and it is bigger','Bạch cầu: có nhân và to hơn'],[300,214,'Tiny purple specks: platelets','Chấm tím li ti: tiểu cầu']]}};
// ---- muscle -----------------------------------------------------------------
D.skeletal=()=>{const R=rnd(131);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fbe9ee"/>`;
 for(let y=-10;y<370;y+=56){
  o+=`<rect x="-10" y="${f2(y)}" width="380" height="46" rx="10" fill="${C.pink}" stroke="${C.line}" stroke-width="1.6"/>`;
  o+=P(35,i=>`<path d="M${f2(-10+i*11)} ${f2(y+3)}v40" stroke="#c2667e" stroke-width="3" opacity=".5"/>`);
  o+=P(35,i=>`<path d="M${f2(-4+i*11)} ${f2(y+3)}v40" stroke="#f6d3dc" stroke-width="2.4" opacity=".7"/>`);
  for(let k=0;k<4;k++)o+=nuc(-10+k*100+R()*60,y+5,15,4.6,0,C.nuc,.95)}
 return{svg:o,marks:[[180,150,'Long straight fibres, side by side, never branching','Sợi dài thẳng, nằm cạnh nhau, không chia nhánh'],[180,188,'Fine cross stripes along the whole fibre','Vạch ngang mảnh chạy suốt sợi'],[240,222,'Many nuclei, pushed to the edge of the fibre','Nhiều nhân, bị đẩy ra sát rìa sợi']]}};
D.cardiac=()=>{const R=rnd(137);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fbe9ee"/>`;
 for(let y=-10;y<370;y+=52){const h=38+R()*8;
  o+=`<path d="M-10 ${f2(y)}q95 ${f2(R()*20-10)} 190 ${f2(R()*16-8)}t190 ${f2(R()*16-8)}v${f2(h)}q-95 ${f2(R()*12-6)} -190 ${f2(R()*12-6)}t-190 0Z" fill="${C.pink}" stroke="${C.line}" stroke-width="1.6"/>`;
  o+=P(32,i=>`<path d="M${f2(-10+i*12)} ${f2(y+6)}v${f2(h-10)}" stroke="#c2667e" stroke-width="2.6" opacity=".45"/>`);
  // a branch that joins the fibre below
  const bx=20+R()*240;o+=`<path d="M${f2(bx)} ${f2(y+h-4)}q18 14 26 26t6 22" stroke="${C.line}" stroke-width="1.6" fill="${C.pink}"/>`;
  // intercalated discs: dark steps across the fibre
  for(let k=0;k<3;k++){const x=-10+k*130+R()*90;
   o+=`<path d="M${f2(x)} ${f2(y+1)}l9 ${f2(h/4)}l-9 ${f2(h/4)}l9 ${f2(h/4)}l-9 ${f2(h/4)}" fill="none" stroke="#8a2b46" stroke-width="4.5" stroke-linejoin="round"/>`}
  for(let k=0;k<4;k++){const x=-10+k*110+R()*70;o+=`<ellipse cx="${f2(x)}" cy="${f2(y+h/2)}" rx="22" ry="13" fill="#f7dde4"/>`+nuc(x,y+h/2,12,9)}}
 return{svg:o,marks:[[180,140,'Fibres branch and join each other','Sợi chia nhánh rồi nối vào nhau'],[180,186,'Dark step lines where two cells meet: intercalated discs','Vạch sẫm hình bậc thang nơi hai tế bào gặp nhau'],[240,214,'One nucleus, in the middle of the cell','Một nhân, nằm giữa tế bào']]}};
D.smooth=()=>{const R=rnd(139);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#fbe9ee"/>`;
 for(let y=-10,r=0;y<370;y+=40,r++)for(let x=-10;x<370;x+=96){const cx=x+(r%2?48:0)+R()*14,cy=y+R()*8,a=r%2?6:-6;
  o+=`<g transform="rotate(${a} ${f2(cx)} ${f2(cy)})"><path d="M${f2(cx-56)} ${f2(cy)}q28 -17 56 -17t56 17q-28 17 -56 17t-56 -17Z" fill="${C.pink2}" stroke="${C.line}" stroke-width="1.4"/></g>`+nuc(cx,cy,15,5.5,a)}
 return{svg:o,marks:[[180,150,'Pointed cells, fat in the middle, thin at both ends','Tế bào hình thoi, phình giữa, nhọn hai đầu'],[180,196,'One cigar nucleus in the centre','Một nhân hình điếu xì gà ở giữa'],[250,232,'No stripes anywhere: that is the giveaway','Không có vạch ngang: đó là dấu hiệu nhận ra']]}};
// ---- nervous ----------------------------------------------------------------
D.nervous=()=>{const R=rnd(149);let o=`<rect x="-10" y="-10" width="380" height="380" fill="#f7eff7"/>`;
 o+=P(70,()=>{const x=-10+R()*380,y=-10+R()*380;return`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(4+R()*3)}" fill="#7b4a86" opacity=".8"/>`});
 o+=P(40,()=>{const x=-10+R()*380,y=-10+R()*380,a=R()*TAU;
  return`<path d="M${f2(x)} ${f2(y)}q${f2(Math.cos(a)*40)} ${f2(Math.sin(a)*40)} ${f2(Math.cos(a)*76+10)} ${f2(Math.sin(a)*76)}" fill="none" stroke="#c6a6d2" stroke-width="2" opacity=".6"/>`});
 const neuron=(cx,cy,s)=>{let g=`<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${s})">`;
  const arms=7;for(let i=0;i<arms;i++){const a=i/arms*TAU+.4;
   g+=`<path d="M0 0L${f2(Math.cos(a)*120)} ${f2(Math.sin(a)*120)}" stroke="#b483c6" stroke-width="${i===2?9:6}" stroke-linecap="round" fill="none" opacity=".85"/>`;
   g+=`<path d="M${f2(Math.cos(a)*110)} ${f2(Math.sin(a)*110)}l${f2(Math.cos(a+.6)*40)} ${f2(Math.sin(a+.6)*40)}M${f2(Math.cos(a)*110)} ${f2(Math.sin(a)*110)}l${f2(Math.cos(a-.6)*36)} ${f2(Math.sin(a-.6)*36)}" stroke="#b483c6" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>`}
  g+=poly(Array.from({length:7},(_,i)=>{const a=i/7*TAU+.4;return[Math.cos(a)*44,Math.sin(a)*44]}),'#d4aee0','#9a68ad',2);
  g+=`<circle r="19" fill="#efdff5" stroke="#9a68ad" stroke-width="1.5"/><circle r="7" fill="#4a2c6b"/>`;
  for(let i=0;i<12;i++){const a=R()*TAU,d=24+R()*16;g+=`<ellipse cx="${f2(Math.cos(a)*d)}" cy="${f2(Math.sin(a)*d)}" rx="5" ry="3.4" fill="#8e5aa6" opacity=".7" transform="rotate(${f2(a*57)} ${f2(Math.cos(a)*d)} ${f2(Math.sin(a)*d)})"/>`}
  return g+'</g>'};
 o+=neuron(160,165,1.25)+neuron(330,330,.9)+neuron(20,340,.75);
 return{svg:o,marks:[[160,105,'One big cell body with many arms (dendrites)','Một thân tế bào to với nhiều nhánh'],[160,165,'Large pale nucleus with one dark dot: the nucleolus','Nhân to nhạt màu, có một chấm sẫm: hạch nhân'],[262,230,'Small dots all around: glial cells, the support staff','Nhiều chấm nhỏ xung quanh: tế bào thần kinh đệm']]}};

// a round microscope field with the drawing inside, zoom 1 = low power, 2 = high power
export function slide(id,{zoom=1,marks=true,size=360}={}){
 const d=(D[id]||D.squamous)();const z=zoom,c=180;
 const vis=[],seen=[];
 if(marks)d.marks.forEach(([x,y],i)=>{const sx=c+(x-c)*z,sy=c+(y-c)*z;
  if(Math.hypot(sx-c,sy-c)>142)return;
  if(seen.some(p=>Math.hypot(p[0]-sx,p[1]-sy)<36))return;seen.push([sx,sy]);vis.push([sx,sy,i])});
 return`<svg class="sld" viewBox="0 0 360 360" width="${size}" height="${size}" role="img" aria-label="${id}">
 <defs><clipPath id="fld"><circle cx="180" cy="180" r="170"/></clipPath></defs>
 <circle cx="180" cy="180" r="174" fill="#2a2430"/>
 <g clip-path="url(#fld)"><rect x="10" y="10" width="340" height="340" fill="#fff"/>
  <g transform="translate(${f2(180-180*z)} ${f2(180-180*z)}) scale(${z})">${d.svg}</g>
  <circle cx="180" cy="180" r="170" fill="none" stroke="#000" stroke-width="18" opacity=".10"/></g>
 ${vis.map(([x,y,i])=>`<g><circle cx="${f2(x)}" cy="${f2(y)}" r="15" fill="#fff" stroke="#2a2430" stroke-width="2.5"/><text x="${f2(x)}" y="${f2(y+6)}" text-anchor="middle" font-size="17" font-weight="800" fill="#2a2430">${i+1}</text></g>`).join('')}
 </svg>`}
export const marksOf=id=>(D[id]||D.squamous)().marks;
export const hasSlide=id=>!!D[id];

// ---- blood cells, one portrait each, as they look on a stained smear ---------
const BC={};
const grains=(n,r,col,seed,sz=3)=>{const R=rnd(seed);return P(n,()=>{const a=R()*TAU,d=Math.sqrt(R())*r;
 return `<circle cx="${f2(60+Math.cos(a)*d)}" cy="${f2(60+Math.sin(a)*d)}" r="${f2(sz*(.7+R()*.6))}" fill="${col}" opacity=".85"/>`})};
BC.rbc=()=>`<circle cx="60" cy="60" r="38" fill="#e07d8c"/><circle cx="60" cy="60" r="21" fill="#f6cdd3"/>`;
BC.neut=()=>`<circle cx="60" cy="60" r="43" fill="#f7eaf3" stroke="#c9a9cf" stroke-width="1.5"/>${grains(80,36,'#c9a0c4',3,2.2)}
 <path d="M40 44L58 38L74 50L66 74" fill="none" stroke="#5e3287" stroke-width="6"/>
 <circle cx="38" cy="43" r="11" fill="#5e3287"/><circle cx="59" cy="35" r="10" fill="#5e3287"/><circle cx="78" cy="52" r="11" fill="#5e3287"/><circle cx="64" cy="79" r="12" fill="#5e3287"/>`;
BC.eos=()=>`<circle cx="60" cy="60" r="43" fill="#fdeee6" stroke="#dcb69c" stroke-width="1.5"/>
 ${grains(58,37,'#e8743f',5,3.8)}
 <path d="M42 45L80 73" stroke="#5e3287" stroke-width="7"/><circle cx="42" cy="45" r="17" fill="#5e3287"/><circle cx="80" cy="73" r="17" fill="#5e3287"/>`;
BC.baso=()=>`<circle cx="60" cy="60" r="42" fill="#f0e8f6" stroke="#c8b5d8"/>
 <path d="M44 46a17 17 0 1 0 .1 0M78 72a17 17 0 1 0 .1 0" fill="#6b3f8f" opacity=".85"/>${grains(55,37,'#3b2152',7,4.4)}`;
BC.lymph=()=>`<circle cx="60" cy="60" r="38" fill="#dbe8f7" stroke="#9fc0da"/><circle cx="60" cy="59" r="31" fill="#4a2c6b"/><circle cx="52" cy="50" r="8" fill="#6b3f8f" opacity=".6"/>`;
BC.mono=()=>`<circle cx="60" cy="60" r="47" fill="#e4e8f2" stroke="#9fb0cc" stroke-width="1.5"/>
 <circle cx="56" cy="58" r="34" fill="#6b3f8f" opacity=".92"/><circle cx="80" cy="42" r="18" fill="#e4e8f2"/><circle cx="60" cy="60" r="47" fill="none" stroke="#9fb0cc" stroke-width="1.5"/>
 <circle cx="40" cy="92" r="6" fill="#fff" opacity=".65"/><circle cx="56" cy="97" r="4.5" fill="#fff" opacity=".55"/>`;
BC.plate=()=>{const R=rnd(13);return P(7,()=>{const a=R()*TAU,d=R()*26;const x=60+Math.cos(a)*d,y=60+Math.sin(a)*d;
 return blob(x,y,6+R()*4,R,6,.3,'#9a68ad','#5e3287',1.2)})};
export const cellPic=(id,size=120)=>`<svg class="bcl" viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="${id}"><circle cx="60" cy="60" r="59" fill="#fdf3f5"/>${(BC[id]||BC.rbc)()}</svg>`;
