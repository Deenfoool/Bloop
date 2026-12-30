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
 ink('>',tx+1,ty,10,.55,color,1,1,wave*.12);
 ink('/',tx-3,ty-4,8,.45,color,1,1,wave*.12);
 ink('\\',tx-3,ty+4,8,.45,color,1,1,wave*.12);
 // Body: each original scale is a full-size arc with a smaller inset arc.
 for(let i=0;i<3;i++){
  const px=(i-1)*w,breath=1+.025*Math.sin(phase*4+i);
  ink('(',px,0,23,.94,color,1,breath);
  ink('(',px+3,0,15,.43,color,.85,breath);
  ink('.',px+1,-5,9,.58);
  ink('.',px+2,5,8,.28);
  ink(':',px+5,0,10,.36);
  ink('(',px-2,0,19,.32,color,.8,breath);
  ink('-',px+1,-7,7,.42);
  ink('-',px+2,7,7,.25);
  ink('.',px+5,-3,7,.42,'#eafff5');
 }
 // Small fin overlaps the lower body instead of enlarging its silhouette.
 ink('/',1,5,10,.5,color,1,.75,Math.sin(phase*6)*.22);
 ink('/',-w*.45,-6,9,.48,color,1,.8,Math.sin(phase*5)*.12);
 ink('\\',w*.05,-6,9,.38,color,1,.8);
 // Gill and eye: ring, pupil and tiny highlight.
 ink('(',1.55*w,0,16,.36);
 ink(')',1.45*w,0,12,.28);
 ink(':',1.72*w,3,8,.35);
 ink(blink?'-':'o',2*w,0,23,.95,color);
 if(!blink){ink('.',2*w,0,14,.95,'#eafff5');ink('.',2*w-2,-3,8,.8,'#eafff5');}
 ink('.',2.65*w,-4,8,.55);
 ink('-',2.7*w,4,8,.4);
 ink(eating&&Math.sin(phase*10)>.55?'o':'>',3*w,0,23,.95);
 ctx.restore();
}
