'use strict';
let TL,SC,DUR;
function setTL(tl){TL=tl;DUR=tl.duration;SC=Object.fromEntries(tl.scenes.map(s=>[s.name,s]))}
// cue: start of the k-th spoken phrase in line i of a scene (phrases split at the narrator's own pauses)
const K=(s,i,k=0)=>{const l=SC[s].lines[i];return k&&l.gaps[k-1]?l.gaps[k-1][1]:l.t0};
// a point f of the way through line i
const Lt=(s,i,f=0)=>{const l=SC[s].lines[i];return l.t0+f*(l.t1-l.t0)};
const TITLE='The Great Flourishing',URL_='github.com/rdleonhard/great-flourishing',BY='Robert Donald Leonhard, J.D., LL.M.';
const CREWC=[C.gold,C.sky,C.orange,C.mint,C.lilac,'#FF9FC0','#B8F27A'],CREWT=['fork','straw','scissors','drill','sieve','tongs','ladle'];
const WHITE='rgba(235,248,255,.85)';
function bg(t,d=.5,o={}){const a=['#14607A','#0A3450','#04172A'],b=['#0B3B58','#072640','#03101E'];sea(t,{top:mix(a[0],b[0],d),mid:mix(a[1],b[1],d),bot:mix(a[2],b[2],d),rays:.6,...o})}
function water(t,y,a=.5){const p=()=>{for(let x=0;x<=W+30;x+=30)g.lineTo(x,y+10*Math.sin(x/140+t*1.2)+5*Math.sin(x/57-t*1.7))};g.beginPath();g.moveTo(0,H);p();g.lineTo(W,H);g.closePath();g.fillStyle=rgba('#0E5A78',a);g.fill();g.beginPath();p();stroke('rgba(210,240,248,.55)',5)}
function arrow(x0,y0,x1,y1,col,w=8,k=1){if(k<=0)return;const x=lerp(x0,x1,k),y=lerp(y0,y1,k),a=Math.atan2(y1-y0,x1-x0);line([[x0,y0],[x,y]],col,w);line([[x-26*Math.cos(a-.5),y-26*Math.sin(a-.5)],[x,y],[x-26*Math.cos(a+.5),y-26*Math.sin(a+.5)]],col,w)}
const yuke=(t,x,y,r,o={})=>cell(t,x,y,r,{nuc:1,...o});                       // a eukaryotic cell
const RAFT=(()=>{const p=[];for(let j=-1;j<=1;j++){const n=j?4:5;for(let i=0;i<n;i++)p.push([(i-(n-1)/2)*1.8,j*1.56])}return p.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))})();
const LINKS=[];RAFT.forEach((a,i)=>RAFT.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<2)LINKS.push([i,j])}));
function raft(t,x,y,r,o={}){const n=o.n??13,sk=o.skip??-1,pk=i=>back(clamp(n-i)),jit=o.jit||0,P=RAFT.map((p,i)=>[p[0]*r+jit*r*.09*Math.sin(t*13+i*2.1),p[1]*r+jit*r*.09*Math.cos(t*11+i*1.7)]);at(x,y,o.s??1,o.rot||0,()=>{
  for(const[i,j]of LINKS){if(i===sk||j===sk)continue;const k=Math.min(pk(i),pk(j));if(k>0)line([P[i],P[j]],C.pinkDD,r*.6*k)}
  P.forEach((p,i)=>{if(i===sk)return;const k=pk(i);if(k<=0)return;const c=o.col?.(i);cell(t,p[0],p[1],r*.94,{nuc:1,s:k,ph:i*1.3+1,col:c||C.pink,rim:c?(RIM[c]||'#D8922A'):C.pinkD,glow:o.lit===i,closed:o.closed,ly:o.ly})})})}
function egre(t,x,y,rx,ry,a,w=8){alpha(a,()=>at(x,y,1,0,()=>{smooth(blobPts(rx,ry,t,1.4));g.fillStyle='rgba(235,248,255,.07)';g.fill();g.save();g.setLineDash([w*3.2,w*2.5]);g.lineDashOffset=-t*14;stroke(WHITE,w);g.restore();for(const s of[-1,1]){circ(s*rx*.2,-ry*.66,rx*.055);stroke(WHITE,w*.7)}}))}
function mito(x,y,s,rot=0){if(s<=.01)return;at(x,y,s,rot,()=>{rr(-46,-24,92,48,24,C.orange);stroke('#CF5530',5);g.beginPath();for(let i=0;i<=8;i++)g.lineTo(-30+i*7.5,i%2?-9:9);stroke('#FFD9C4',4)})}
// ================= this film's cast =================
const AS='#B8F27A',FREE=[C.sky,C.mint,C.lilac,C.gold,C.orange,'#B8F27A'];
function rock(t){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2A3643');q.addColorStop(1,'#10161D');g.fillStyle=q;g.fillRect(0,0,W,H);const r=rng(4);
  for(let i=0;i<9;i++){const y=60+i*120+r()*40;g.beginPath();for(let x=0;x<=W;x+=60)g.lineTo(x,y+10*Math.sin(x/300+i*2));stroke('rgba(255,255,255,.05)',3+r()*4)}for(let i=0;i<140;i++)circ(r()*W,r()*H,1+r()*2.5,'rgba(255,255,255,.07)')}
function fossil(x,y,s,o={}){if(s<=.01)return;const r=rng((o.seed||1)*13),n=28,P=[],lob=3+Math.floor(r()*4),ph=r()*TAU,el=o.el||1;for(let i=0;i<n;i++){const a=i/n*TAU,k=1+.13*Math.sin(lob*a+ph)+.05*Math.sin(7*a+ph*2);P.push([Math.cos(a)*90*el*k,Math.sin(a)*62*k])}
  at(x,y,s,o.rot||0,()=>{if(o.glow)glow(0,0,170*el,'#E7BE55',o.glow);smooth(P);g.fillStyle=o.col||'#B48E45';g.fill();stroke(o.rim||'#6E5320',7/Math.sqrt(s));
    for(let i=0;i<lob*2;i++){const a=i/(lob*2)*TAU+ph;line([[Math.cos(a)*24*el,Math.sin(a)*16],[Math.cos(a)*70*el,Math.sin(a)*48]],'rgba(110,83,32,.45)',3/Math.sqrt(s))}ell(0,0,26*el,18,'#CDAA5C');o.fn&&o.fn()})}
function asDot(x,y,r,a=1,lab){alpha(a,()=>{glow(x,y,r*3.2,AS,.7);circ(x,y,r,AS);stroke('#5E9E2E',r*.22);if(lab)text('As',x,y+1,r*.95,'#2F5A12',800)})}
function padlock(x,y,s){if(s<=.01)return;at(x,y,s,0,()=>{g.beginPath();g.arc(0,-12,15,Math.PI,TAU);stroke('#F4F8FA',7);rr(-22,-12,44,36,8,C.gold);stroke('#D8922A',4);circ(0,4,5,C.navy)})}
function spike(x,y,ang,L,k=1){if(k<=0)return;at(x,y,1,ang,()=>{g.beginPath();g.moveTo(0,-13);g.lineTo(L*k,0);g.lineTo(0,13);g.closePath();g.fillStyle=AS;g.fill();stroke('#5E9E2E',4)})}
const tumor=(t,x,y,rx,ry,o={})=>mass(t,x,y,rx,ry,o);
const ringB=(t,X,Y,rx,ry,n,k,o={})=>{for(let i=0;i<n;i++){const ki=ease(clamp(k*2-i*(1/n)));if(ki<=0)continue;const a=i/n*TAU+.3,far=1+(1-ki)*.9,x=X+Math.cos(a)*rx*far,y=Y+Math.sin(a)*ry*far;alpha(ki,()=>bact(t,x,y,o.s||.7,CREWC[i%7],{flip:Math.cos(a)>0,ph:i,tool:o.tools?CREWT[i%7]:null,work:o.work||0,hat:o.hat&&i%3===0}))}};

function dna(x0,y,len,t,o={}){const L=len*(o.k??1),n=Math.floor(L/22),amp=o.amp||20,ph=i=>i*.55-t*(o.sp??1.5);if(n<1)return;
  for(let i=0;i<=n;i++){const x=x0+i*22;line([[x,y+amp*Math.sin(ph(i))],[x,y-amp*Math.sin(ph(i))]],'rgba(244,248,250,.45)',3)}
  const run=(a,b,c1,c2,w)=>{for(const s of[1,-1]){g.beginPath();for(let i=a;i<=b;i++)g.lineTo(x0+i*22,y+s*amp*Math.sin(ph(i)));stroke(s>0?c1:c2,w)}};run(0,n,C.sky,C.lilac,7);
  if(o.gold){const a=Math.round(o.gold[0]*len/22),b=Math.min(n,Math.round(o.gold[1]*len/22));if(b>a)run(a,b,C.gold,'#FFE27A',9)}}
const chunk=(t,x,y,r,o={})=>tumor(t,x,y,r,r*.62,{glow:0,rim:6,sp:40,...o});
function shed(t,X,Y,r0,r1,a,n=16,seed=3){const q=rng(seed);for(let i=0;i<n;i++){const an=q()*TAU,f=((t*.3+q())%1),d=lerp(r0,r1,f);crumb(i%4,X+Math.cos(an)*d*1.25,Y+Math.sin(an)*d*.62,.75,an+f*3,a*Math.sin(f*Math.PI))}}
// ================= 1 title =================
function s_title(t){bg(t,.4);tumor(t,960,770,360,160,{});ringB(t,960,770,520,215,10,1,{tools:1,work:1,s:.6});
  const a=pop(t,K('title',0)-.35,.6);at(W/2,240,.7+.3*a,0,()=>label(TITLE,0,0,124,C.ink,a));
  label("Leonhard's conjecture",W/2,372,64,C.gold,ramp(t,K('title',1)-.15,.5));label(BY,W/2,456,36,'#D5E6EE',ramp(t,K('title',1)+.5,.7));
}
// ================= 2 a gift =================
function s_gift(t){const s='gift';bg(t,.4);const pull=ramp(t,Lt(s,2)-.2,1.8),gl=ramp(t,Lt(s,3,.15),1);
  glow(960,540,820,C.gold,.24*gl);tumor(t,960,540,lerp(480,320,pull),lerp(235,160,pull),{});
  label('the Great Tumor',960,150,84,C.pinkL,env(t,Lt(s,0,.72),Lt(s,2)-.2,.35,.4));
  ringB(t,960,540,780,400,10,ramp(t,Lt(s,2),2.4),{s:.75});shed(t,960,540,330,680,gl);
}
// ================= 3 the feast =================
function s_feast(t){const s='feast';bg(t,.35);const inn=ramp(t,SC.feast.t0+.2,1.6),tl=t>Lt(s,0,.45),k2=ramp(t,Lt(s,1)-.2,3);
  glow(960,540,820,C.gold,.2);tumor(t,960,540,320,160,{});shed(t,960,540,330,620,1);
  ringB(t,960,540,lerp(780,480,inn),lerp(400,255,inn),10,1,{s:.75,tools:tl,work:tl?1:0});
  ringB(t,960,540,700,385,14,k2,{s:.62,tools:1,work:1});
  const b=pop(t,Lt(s,2,.4),.5);at(960,95,.8+.2*b,0,()=>label('the Great Flourishing',0,0,96,C.gold,clamp(b)));
}
// ================= 4 something like farms =================
function s_farm(t){const s='farm';bg(t,.3);const z=i=>ramp(t,Lt(s,1,[.2,.42,.58,.74][i])-.15,.5),best=ramp(t,Lt(s,2,.3),1);
  glow(960,520,500,C.gold,.25*best);tumor(t,960,520,300+30*best,160+14*best,{});ringB(t,960,520,410,225,6,ramp(t,SC.farm.t0+.3,1.6),{s:.6,tools:1,work:1});
  // growing
  alpha(z(0),()=>{[[250,330],[410,360]].forEach(([x,y],i)=>chunk(t,x,y,58+10*Math.sin(t*1.5+i),{ph:i}));bact(t,330,250,.7,C.mint,{ph:1,tool:'ladle',work:1});label('growing food',280,455,48,C.ink,1)});
  // gathering
  alpha(z(1),()=>{for(let i=0;i<3;i++){const f=((t*.25+i/3)%1);bact(t,lerp(1250,1620,f),lerp(420,270,f),.62,C.gold,{ph:i,tool:'fork',bob:0});crumb(0,lerp(1250,1620,f)+44,lerp(420,270,f)-22,.7)}[[1650,215],[1700,235],[1672,190]].forEach(([x,y],i)=>crumb(i%2,x,y,1));label('gathering',1620,455,48,C.ink,1)});
  // clearing waste
  alpha(z(2),()=>{for(let i=0;i<3;i++){const f=((t*.22+i/3)%1);circ(lerp(640,170,f),lerp(690,860,f)+28,13,rgba(GREY,.8*Math.sin(f*Math.PI)))}bact(t,430,740,.7,C.lilac,{ph:2,flip:1,tool:'sieve',work:1});label('clearing waste',330,640,48,C.ink,1)});
  // keeping hostile species out
  alpha(z(3),()=>{const f=((t-Lt(s,1,.74))/2.6)%1,x=f<.5?lerp(1980,1700,ease(f*2)):lerp(1700,2050,ease(f*2-1)),y=780-(f>.5?200*(f*2-1):0);bact(t,x,y,.75,RED,{flip:1,ph:7,rot:f>.5?(f*2-1)*2:0});[[1470,730],[1560,830]].forEach(([x,y],i)=>bact(t,x+(f>.4&&f<.6?26:0),y,.75,C.sky,{ph:i,hat:1}));label('security',1580,640,48,C.ink,1)});
}
// ================= 5 crowded =================
function s_crowd(t){const s='crowd';bg(t,.45);const g1=ramp(t,Lt(s,0,.4),SC.crowd.t1-Lt(s,0,.4)-6),g2=ramp(t,Lt(s,1)-.3,3.4),sp=Lt(s,2,.32),X=960,Y=560,q=rng(12),N=Math.floor(8+10*g1+52*g2);
  tumor(t,X,Y,300+50*g1,150+22*g1,{closed:g2>.8});
  for(let i=0;i<70;i++){const a=q()*TAU,d=1.25+q()*1.1,sz=.42+q()*.2,c=CREWC[i%7];if(i>=N)continue;const k=ease(clamp(N-i)),rx=(300+50*g1)*d,ry=(150+22*g1)*d*1.25;bact(t,X+Math.cos(a)*rx+6*Math.sin(t+i),Y+Math.sin(a)*ry*(1+.6*(1-k)),sz*k,c,{ph:i,flip:Math.cos(a)>0,bob:0})}
  // two gauges
  alpha(ramp(t,Lt(s,0,.45),.5),()=>{text('the tumor',110,82,38,C.pinkL,700,'left');rr(330,66,180+60*g1,30,15,C.pink);text('the eaters',110,134,38,C.mint,700,'left');rr(330,118,70+70*g1+560*g2,30,15,C.mint)});
  [[1620,250,0],[300,300,1],[1600,860,2]].forEach(([x1,y1,i])=>{const k=ease(clamp((t-sp-i*.35)/2.2));if(k<=0)return;const a=Math.atan2(y1-Y,x1-X),x=lerp(X+Math.cos(a)*300,x1,k),y=lerp(Y+Math.sin(a)*140,y1,k),gl=ramp(t,Lt(s,3,.2),.8);
    alpha(clamp(k*3),()=>{if(gl>0)glow(x,y,170,C.gold,.4*gl);chunk(t,x,y,92,{ph:i});bact(t,x-34,y-70,.45,CREWC[i+1],{ph:i});bact(t,x+38,y-66,.45,CREWC[i+3],{ph:i+2,flip:1});bact(t,x+4,y-84,.4,CREWC[i+4],{ph:i+4})})});
}
// ================= 6 the record =================
const CVX=x=>x<880?640-26*Math.sin((x-300)/580*Math.PI):lerp(640,820,ease((x-880)/260));
function s_record(t){const s='record';rock(t);const ch=ramp(t,Lt(s,2)-.3,.8),dr=ramp(t,Lt(s,3)-.1,1.4);
  label('about 2.1 billion years ago',860,110,60,C.ink,ramp(t,Lt(s,0,.55),.4));
  const f=ramp(t,Lt(s,1)-.1,.6),fy=lerp(430,300,ch);alpha(f,()=>{g.beginPath();for(let x=260;x<=1560;x+=20)g.lineTo(x,fy+95+8*Math.sin(x/38)+4*Math.sin(x/13));stroke('rgba(62,158,122,.85)',20);
    [[480,1.25,1,1.2],[900,1.0,2,.9],[1300,1.15,3,1.4]].forEach(([x,sc,sd,el])=>fossil(x,fy,sc*lerp(1,.8,ch),{seed:sd,el}));[620,760,1080,1180,1450].forEach((x,i)=>bact(t,x,fy+70,.4,CREWC[i],{ph:i,tool:CREWT[i],work:1,flip:i%2}))});
  if(ch>0)alpha(ch,()=>{line([[300,850],[1640,850]],'rgba(244,248,250,.6)',4);text('time →',1600,884,32,C.muted,700,'right');text('carbon record',300,560,36,C.muted,700,'left');
    const xe=lerp(880,1620,dr);g.beginPath();for(let x=300;x<=xe;x+=10)g.lineTo(x,CVX(x));stroke(C.gold,9);
    glow(820,620,150,C.gold,.35*env(t,Lt(s,2,.4),Lt(s,3),.5,.5));
    if(dr>.6){arrow(1180,650,1180,800,C.orange,7,(dr-.6)/.4);label('more than 80% down',1470,700,46,C.orange,(dr-.6)/.4)}
    label('feast',590,700,60,C.gold,ramp(t,Lt(s,4,.45),.3));label('famine',1420,780,60,C.orange,ramp(t,Lt(s,4,.6),.3));
    const e=ramp(t,Lt(s,5,.2),1.2);if(e>0){chunk(t,1000,560,60*e,{ph:1});for(let i=0;i<9;i++)bact(t,880+i*34,600+((i*37)%50)-70*(i%2),.34*ease(clamp(e*9-i)),CREWC[i%7],{ph:i,bob:0})}});
}
// ================= 7 tests =================
function s_tests(t){const s='tests';bg(t,.55);const A=1-ramp(t,Lt(s,7)-.4,.5),B=ramp(t,Lt(s,7)-.2,.5),TX=[520,1400],TY=800;
  if(A>0)alpha(A,()=>{const tl=ramp(t,Lt(s,0,.2),1.2);line([[200,TY],[200+1520*tl,TY]],'rgba(244,248,250,.7)',6);
    alpha(ramp(t,Lt(s,1,.5),.4),()=>{line([[TX[0],TY-22],[TX[0],TY+22]],C.gold,7);text('2.1 billion years ago',TX[0],TY+60,38,C.gold,700);const st=t>Lt(s,6,.5);dna(TX[0]-88,TY-110,176,t,{amp:14,gold:st?[0,1]:null});label('?',TX[0],TY-185,80,C.gold,.9)});
    alpha(ramp(t,Lt(s,2,.2),.5),()=>{line([[TX[1],TY-22],[TX[1],TY+22]],C.sky,7);text('later: chitin',TX[1],TY+60,38,C.sky,700);sheller(t,TX[1]+150,TY-70,1.1,{ph:1});const k=pop(t,Lt(s,3,.15),.5);if(k>0)at(TX[1],TY-110,k,0,()=>dna(-88,0,176,t,{amp:14,gold:[0,1]}));
      const sp=ramp(t,Lt(s,3,.3),2);[[-160,-230],[-40,-270],[90,-240]].forEach(([dx,dy],i)=>bact(t,TX[1]+dx,TY+dy,.5*ease(clamp(sp*3-i)),CREWC[i+1],{ph:i,tool:'scissors',work:1}))});
    // steroids, and the pathway that eats them
    const stK=pop(t,Lt(s,4)-.1,.5),br=ramp(t,Lt(s,5,.25),1.2),tr=ramp(t,Lt(s,5,.55),1.6),go=ramp(t,Lt(s,6,.35),1.4);
    alpha(clamp(stK),()=>{steroid(700,270,.55*stK,{split:[0,0,br*.5,br*.8]});yuke(t,430,270,70,{ph:2});if(br>0)bact(t,900,235,.7,C.orange,{ph:3,flip:1,tool:'scissors',work:1})});
    if(tr>0){const R=[1180,380],T=[[1080,150],[1160,130],[1240,140],[1320,170],[1380,220]];T.forEach(([x,y],i)=>{const k=ease(clamp(tr*1.6-i*.12));line([[lerp(x,R[0],1-k)*0+lerp(R[0],x,k),lerp(R[1],y,k)],R],C.orange,7);if(k>.9)bact(t,x,y-22,.4,C.orange,{ph:i,bob:0})});circ(R[0],R[1],17,C.orange);stroke('#FFFFFF',4);label('one origin',1360,380,46,C.orange,ramp(t,Lt(s,5,.7),.3));
      if(go>0){g.save();g.setLineDash([16,14]);arrow(R[0]-30,R[1]+30,TX[0]+70,TY-170,C.gold,7,go);g.restore()}}});
  if(B>0)alpha(B,()=>{rock(t);const q=rng(31),k=ramp(t,Lt(s,7,.3),1.6);[[560,480,1.9,3,1.2],[1300,520,1.5,1,1]].forEach(([x,y,sc,sd,el])=>fossil(x,y,sc,{seed:sd,el}));
    for(let i=0;i<150;i++){const x=120+q()*1680,y=200+q()*620,d=Math.min(Math.hypot((x-560)/1.6,y-480),Math.hypot((x-1300)/1.3,y-520)),p=d<210?1:.12;if(q()>p)continue;circ(x,y,7,rgba(C.mint,.85*clamp(k*2-q())))}
    label('richer near the fossils',930,860,54,C.mint,ramp(t,Lt(s,7,.55),.4))});
}
// ================= 8 a snack for later =================
function s_snack(t){const s='snack';bg(t,.4);const A=1-ramp(t,Lt(s,4)-.4,.5),B=ramp(t,Lt(s,4)-.2,.5);
  if(A>0)alpha(A,()=>{const c0=pop(t,SC.snack.t0+.6,.5),sp=ramp(t,Lt(s,2,.05),1.4),eg=ramp(t,Lt(s,2,.42),.8),sm=ramp(t,Lt(s,2,.68),.8),bail=Lt(s,3,.62);
    const ex=lerp(960,640,sp),sx=lerp(960,1340,sp),er=lerp(120,112,sp),sr=lerp(120,56,sp);
    if(sp>0){g.beginPath();for(let i=0;i<=12;i++){const u=i/12;g.lineTo(sx+sr+u*150,520+Math.sin(u*9-t*9)*20*u)}stroke(C.pinkD,7*sp)}
    if(sp>0)yuke(t,sx,520,sr*c0,{ph:3,col:mix(C.pink,'#BFE9F2',sm),rim:mix(C.pinkD,'#6FB6C8',sm)});
    if(eg>0)glow(ex,520,220,C.gold,.3*eg);yuke(t,ex,520,er*c0,{ph:1,col:mix(C.pink,'#FFE3A6',eg),rim:mix(C.pinkD,'#D8A02A',eg)});
    alpha(sp<=0?c0:eg,()=>{mito(ex-44,575,.5,-.3);mito(ex+50,570,.5,.4)});if(sm>0)alpha(sm,()=>dna(sx-30,520,60,t,{amp:9}));
    [0,1,2].forEach(i=>bact(t,[700,960,1220][i],[250,210,250][i],.7*pop(t,Lt(s,1,.1)+i*.15,.4)*(1-ramp(t,bail+i*.2,.7)),CREWC[i+1],{ph:i,tool:CREWT[i+1]}));
    [0,1,2].forEach(i=>{const k=ease(clamp((t-bail-i*.2)/.9));if(k>0&&k<1)bact(t,lerp([700,960,1220][i],ex,k),lerp([250,210,250][i],500,k),lerp(.7,.25,k),CREWC[i+1],{ph:i,bob:0})});
    label('a primitive egg',640,740,52,C.gold,ramp(t,Lt(s,3,.08),.3));label('a primitive sperm',1340,740,52,'#BFE9F2',ramp(t,Lt(s,3,.3),.3))});
  if(B>0)alpha(B,()=>{FREE.forEach((c,i)=>{const k=pop(t,Lt(s,4)+i*.18,.45),x=360+i*240;yuke(t,x,470,82*k,{ph:i,col:c,rim:RIM[c]||'#5E9E2E'});if(k>.9)dna(x-55,640,110,t,{amp:11,gold:[0,1]})})});
}
// ================= 9 close =================
function s_close(t){const s='close';bg(t,.35);glow(960,540,820,C.gold,.2);tumor(t,960,540,320,160,{});shed(t,960,540,330,620,1);
  ringB(t,960,540,480,255,10,1,{s:.75,tools:1,work:1});ringB(t,960,540,700,385,14,1,{s:.62,tools:1,work:1});
  const b=pop(t,Lt(s,1,.3),.5);at(960,95,.8+.2*b,0,()=>label('the Great Flourishing',0,0,96,C.gold,clamp(b)));
}
function s_end(t){const T=t-SC.end.t0;bg(t,.4);tumor(t,960,850,300,130,{});ringB(t,960,850,420,170,8,1,{s:.5,tools:1,work:1});
  const a=pop(T,.45,.6);at(W/2,250,.8+.2*a,0,()=>label('An open call to test it.',0,0,120,C.ink,a));
  const b=pop(T,1.3,.5);alpha(clamp(b),()=>at(W/2,410,.85+.15*b,0,()=>{g.font=F(700,50);const w=g.measureText(URL_).width+110;rr(-w/2,-52,w,104,52,C.gold);text(URL_,0,3,50,C.navy,700)}));
  label(BY,W/2,535,38,'#D5E6EE',ramp(T,2.0,.7));
}
const FN={title:s_title,gift:s_gift,feast:s_feast,farm:s_farm,crowd:s_crowd,record:s_record,tests:s_tests,snack:s_snack,close:s_close,end:s_end};
const WIPE=.95;
function waveClip(f){const y=lerp(H+90,-90,f);return()=>{g.beginPath();g.moveTo(-40,H+10);for(let x=-40;x<=W+40;x+=40)g.lineTo(x,y+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));g.lineTo(W+40,H+10);g.closePath()}}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  const i=TL.scenes.findIndex((s,n)=>t<s.t1||n===TL.scenes.length-1),s=TL.scenes[i],nx=TL.scenes[i+1],pv=TL.scenes[i-1];
  const paint=n=>{g.save();FN[n](t);g.restore()};
  let a=s.name,b=null,f=0;
  if(nx&&t>nx.t0-WIPE/2){a=s.name;b=nx.name;f=ease((t-nx.t0+WIPE/2)/WIPE)}
  else if(pv&&t<s.t0+WIPE/2){a=pv.name;b=s.name;f=ease((t-s.t0+WIPE/2)/WIPE)}
  paint(a);
  if(b){g.save();waveClip(f)();g.clip();paint(b);g.restore();const wy=lerp(H+90,-90,f);g.beginPath();for(let x=-40;x<=W+40;x+=40)g.lineTo(x,wy+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));stroke('rgba(210,240,248,.9)',14);
    const q=rng(7);for(let k=0;k<26;k++){const x=q()*W,yy=lerp(H+90,-90,f)+34*Math.sin(x/170+f*7)-10-q()*120*Math.sin(f*Math.PI);circ(x,yy,5+q()*13);stroke('rgba(220,245,252,.8)',4)}}
  // tag and caption for the line being spoken
  const all=TL.scenes.flatMap(z=>z.lines);
  const runs=[];for(const z of TL.scenes)z.lines.forEach((l,i)=>{const r=runs[runs.length-1];if(r&&r.tag===l.tag&&l.t0-r.t1<2.6){r.t1=l.t1;r.sc=z.t1}else runs.push({tag:l.tag,t0:i?l.t0:z.t0+.42,t1:l.t1,sc:z.t1})})
  runs.forEach((r,n)=>{const nx=runs[n+1],end=Math.min(r.sc-.05,nx&&nx.t0-r.t1<2.6?nx.t0-.08:r.t1+.9);if(r.tag)chip(r.tag,Math.min(ramp(t,r.t0-.1,.28),1-ramp(t,end-.2,.2)))});
  all.forEach((l,n)=>{const e=Math.min(l.t1+.35,(all[n+1]?.t0??1e9)-.02);if(t>=l.t0-.06&&t<e)caption(l.cap,Math.min(ramp(t,l.t0-.06,.12),1-ramp(t,e-.1,.1)))});
  const fi=ramp(t,0,.7),fo=1-ramp(t,DUR-.9,.85),k=Math.min(fi,fo);if(k<1){g.fillStyle=`rgba(2,10,18,${1-k})`;g.fillRect(0,0,W,H)}
}
