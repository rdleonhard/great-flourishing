// Sound cues, taken from the same narration cues that drive the pictures. -> sfx.json
import fs from'fs';import vm from'vm';const D=new URL('.',import.meta.url).pathname;
const src=['lib.js','cast.js','scenes.js'].map(f=>fs.readFileSync(D+f,'utf8').replace("'use strict';",'')).join('\n');
const ctx={Math,console,out:null,tl:JSON.parse(fs.readFileSync(D+'timeline.json'))};vm.createContext(ctx);
vm.runInContext(src+`
setTL(tl);const E=[],a=(t,k,v=1,p=0,n=0)=>E.push({t:+t.toFixed(3),k,v,p,n});            // time, kind, volume, pan, pitch step
TL.scenes.slice(1).forEach(s=>a(s.t0-.5,'wave',1));
const big=(t,p=0)=>{a(t,'pop',1,p,3);a(t+.08,'bloom',.6,p)},many=(t0,n,dt,k,v=.4)=>{for(let i=0;i<n;i++)a(t0+i*dt,k,v,Math.sin(i*2.3)*.7,i%6)};
{a(K('title',0)-.35,'pop',1);a(K('title',1)-.1,'plink',.6,0,2);[.8,1.4,2.0].forEach((t,i)=>a(t,'bubble',.5,.6,i))}
{const s='gift';a(Lt(s,0,.72),'plink',.6,0,2);a(Lt(s,1,.5),'thud',.4);a(Lt(s,2)-.2,'swish',.7);many(Lt(s,2)+.3,10,.22,'squeak',.3);a(Lt(s,3,.15),'bloom',.9);many(Lt(s,3,.3),8,.45,'drip',.4)}
{const s='feast';a(SC.feast.t0+.2,'swish',.6);many(SC.feast.t0+1.2,10,.3,'knock',.35);many(Lt(s,0,.45),7,.1,'tink',.5);many(Lt(s,1)-.2,14,.2,'pop',.4);many(Lt(s,1)+1,10,.33,'knock',.3);big(Lt(s,2,.4))}
{const s='farm';many(SC.farm.t0+.3,6,.25,'pop',.45);[.2,.42,.58,.74].forEach((f,i)=>{a(Lt(s,1,f)-.15,'pop',.7,[-.6,.6,-.6,.6][i],i*2);a(Lt(s,1,f)+.1,'plink',.5,[-.6,.6,-.6,.6][i],i)});a(Lt(s,1,.74)+1.3,'thud',.8,.7);a(Lt(s,1,.74)+1.5,'fall',.6,.8,4);many(Lt(s,1,.45),8,.6,'paper',.25);a(Lt(s,2,.3),'bloom',.9);a(Lt(s,2,.3)+.3,'ding',.6)}
{const s='crowd';a(Lt(s,0,.45),'plink',.5,-.6,2);a(Lt(s,0,.6),'plink',.5,-.6,4);a(Lt(s,0,.4),'grow',.6);many(Lt(s,1)-.3,24,.14,'squeak',.28);a(Lt(s,1),'sub',.7);many(Lt(s,2),8,.22,'knock',.35);[0,1,2].forEach(i=>{a(Lt(s,2,.32)+i*.35,'pop',.8,[.6,-.6,.6][i],i);a(Lt(s,2,.32)+.2+i*.35,'swish',.5,[.6,-.6,.6][i],i)});a(Lt(s,3,.2),'bloom',.8);a(Lt(s,3,.2)+.2,'ding',.6)}
{const s='record';a(SC.record.t0+.2,'rumble',.6);a(Lt(s,0,.55),'thud',.7);many(Lt(s,1)-.1,3,.2,'knock',.7);many(Lt(s,1)+1.5,6,.6,'tick',.35);a(Lt(s,2)-.3,'swish',.6);a(Lt(s,2,.4),'bloom',.6);a(Lt(s,3)-.1,'fall',.9,.3,2);a(Lt(s,3)+1.3,'thud',.9,.3);a(Lt(s,3)+1.5,'plink',.5,.4,0);a(Lt(s,4,.45),'plink',.6,-.4,4);a(Lt(s,4,.6),'plink',.6,.4,0);a(Lt(s,5,.2),'pop',.7);many(Lt(s,5,.2)+.2,9,.12,'squeak',.3)}
{const s='tests';a(Lt(s,0,.2),'grow',.6);a(Lt(s,1,.5),'tick',.9,-.5);a(Lt(s,1,.5)+.3,'wobble',.5,-.5);a(Lt(s,2,.2),'tick',.9,.5);a(Lt(s,2,.2)+.3,'pop',.6,.6,2);a(Lt(s,3,.15),'ding',.8,.5);many(Lt(s,3,.3),3,.25,'pop',.5);many(Lt(s,3,.5),6,.4,'tick',.5);a(Lt(s,4)-.1,'pop',.9,-.3,2);a(Lt(s,4)+.1,'bloom',.5,-.3);a(Lt(s,5,.25),'paper',.8,-.2);many(Lt(s,5,.25)+.2,4,.25,'tick',.7);many(Lt(s,5,.55),5,.2,'plink',.45);a(Lt(s,5,.55)+1.5,'ding',.6,.2);a(Lt(s,6,.35),'swish',.7);a(Lt(s,6,.35)+1.4,'wobble',.5,-.5);a(Lt(s,7)-.4,'rumble',.5);a(Lt(s,7)-.2,'knock',.7,-.3);a(Lt(s,7),'knock',.6,.3,1);many(Lt(s,7,.3),16,.09,'tick',.3);a(Lt(s,7,.55),'plink',.6,0,3)}
{const s='snack';a(SC.snack.t0+.6,'pop',.9);many(Lt(s,1,.1),3,.15,'pop',.6);a(Lt(s,1,.6),'tink',.6);a(Lt(s,2,.05),'paper',.7);a(Lt(s,2,.05)+.3,'plop',.9);a(Lt(s,2,.42),'bloom',.7,-.4);a(Lt(s,2,.68),'plink',.6,.4,4);a(Lt(s,3,.08),'plink',.6,-.4,2);a(Lt(s,3,.3),'plink',.6,.4,5);[0,1,2].forEach(i=>{a(Lt(s,3,.62)+i*.2,'swish',.5,-.3,i);a(Lt(s,3,.62)+.9+i*.2,'plop',.6,-.4,i)});many(Lt(s,4),6,.18,'pop',.5);a(Lt(s,4)+1.3,'ding',.6)}
{const s='close';many(SC.close.t0+.5,12,.4,'knock',.3);many(SC.close.t0+.7,8,.6,'drip',.3);big(Lt(s,1,.3))}
{const s=SC.end.t0;a(s+.45,'pop',.8,0,0);a(s+1.3,'plink',.8,0,4);a(s+1.35,'bloom',.6);a(s+.8,'bubble',.5,.6,1)}
out=E.sort((x,y)=>x.t-y.t)`,ctx);
fs.writeFileSync(D+'sfx.json',JSON.stringify({events:ctx.out,scenes:ctx.tl.scenes.map(s=>[s.name,s.t0,s.t1])}));console.log(ctx.out.length,'sound cues');
