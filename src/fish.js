// Layered ASCII: overlapping glyphs, not additional text rows.
export function drawFish(ctx,x,y,dir,phase,color,eating){
 ctx.save();ctx.translate(x,y);ctx.rotate(dir*Math.sin(phase*2)*.035);ctx.scale(dir,1);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='23px monospace';
 const w=ctx.measureText('M').width,alpha=ctx.globalAlpha;
 const wave=Math.sin(phase*9),blink=phase%7>6.86;
 function ink(ch,px,py,size,opacity,tint=color,sx=1,sy=1,angle=0){
  ctx.save();ctx.translate(px,py);ctx.rotate(angle);ctx.scale(sx,sy);
  ctx.font=size+'px monospace';ctx.globalAlpha=alpha*opacity;ctx.fillStyle=tint;ctx.fillText(ch,0,0);ctx.restore();
 }
 // Tail: two nested chevrons with a subdued inner ray.
 const tx=-3*w,ty=wave*2;
 ink('>',tx,ty,23,.85,color,.86+.14*Math.cos(phase*9),1,wave*.12);
 ink('>',tx-3,ty,15,.36,color,.9,1,wave*.12);
 ink('<',-2*w,wave*.7,23,.9);
 // Body: each original scale is a full-size arc with a smaller inset arc.
 for(let i=0;i<3;i++){
  const px=(i-1)*w,breath=1+.025*Math.sin(phase*4+i);
  ink('(',px,0,23,.94,color,1,breath);
  ink('(',px+3,0,15,.43,color,.85,breath);
  ink('.',px+1,-5,9,.58);
  ink('.',px+2,5,8,.28);
 }
 // Small fin overlaps the lower body instead of enlarging its silhouette.
 ink('/',1,5,10,.5,color,1,.75,Math.sin(phase*6)*.22);
 // Gill and eye: ring, pupil and tiny highlight.
 ink('(',1.55*w,0,16,.36);
 ink(blink?'-':'o',2*w,0,23,.95,color);
 if(!blink){ink('.',2*w,0,14,.95,'#eafff5');ink('.',2*w-2,-3,8,.8,'#eafff5');}
 ink(eating&&Math.sin(phase*10)>.55?'o':'>',3*w,0,23,.95);
 ctx.restore();
}
