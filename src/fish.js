// Native ASCII fish: eight glyphs, articulated in 3D, no mesh or frame atlas.
const glyphs = [...'<°))))><'];
let yaw = Math.PI;
let previous = null;
export function drawFish(ctx,x,y,dir,phase,color,eating) {
 const dt = previous === null ? 0 : Math.max(0,Math.min(.05,phase-previous));
 previous = phase;
 const target = (dir>0?Math.PI:0) + Math.sin(phase*.9)*.35;
 const delta = Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw));
 yaw += delta*Math.min(1,dt*6);
 const cy=Math.cos(yaw), sy=Math.sin(yaw);
 const depth=1+Math.sin(phase*.55)*.12;
 const points=[];
 for(let i=0;i<glyphs.length;i++){
   const u=(i-3.5)*12;
   const bend=Math.max(0,i-2);
   const z=Math.sin(phase*7-i*.72)*bend*1.65;
   const v=Math.sin(phase*3-i*.5)*bend*.35;
   const px=u*cy+z*sy, pz=-u*sy+z*cy;
   const scale=depth*220/(220-pz);
   points.push({i,px,pz,v,scale});
 }
 points.sort((a,b)=>a.pz-b.pz);
 ctx.save();
 const alpha=ctx.globalAlpha;
 ctx.translate(x,y);
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(const p of points){
   let ch=glyphs[p.i];
   if(cy<0)ch=({'<':'>','>':'<',')':'('})[ch]||ch;
   if(p.i===0&&eating&&Math.sin(phase*12)>0)ch='o';
   ctx.globalAlpha=alpha*(.78+.22*(p.pz+50)/100);
   ctx.fillStyle=color;
   ctx.font='bold '+Math.round(20*p.scale)+'px monospace';
   ctx.save();
   ctx.translate(Math.round(p.px*p.scale),Math.round(p.v*p.scale));
   ctx.scale(Math.max(.28,Math.abs(cy)),1);
   ctx.fillText(ch,0,0);
   ctx.restore();
 }
 ctx.restore();
}
