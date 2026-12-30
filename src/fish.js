// Bloop's original single-line silhouette. No extra rows.
export function drawFish(ctx,x,y,dir,phase,color,eating){
 ctx.save();
 ctx.translate(x,y);
 ctx.rotate(dir*Math.sin(phase*2)*.035);
 ctx.font='23px monospace';
 ctx.textAlign='center';
 ctx.textBaseline='middle';
 const w=ctx.measureText('M').width,alpha=ctx.globalAlpha;
 const turn=dir<0?-1:1;
 const blink=phase%7>6.86;
 const mouth=eating&&Math.sin(phase*10)>.55?'o':'>';
 const chars=['>','<','(','(','(',blink?'-':'o',mouth];
 const mirror={'>':'<','<':'>','(':')'};
 for(let i=0;i<chars.length;i++){
  const tail=i<2;
  const wave=Math.sin(phase*9-i*.7);
  const px=(i-3)*w*turn;
  const py=tail?wave*(2-i)*1.25:0;
  ctx.save();ctx.translate(px,py);
  if(tail){ctx.rotate(turn*wave*.14);ctx.scale(.85+.15*Math.cos(phase*9),1);}
  if(i===4)ctx.scale(1+.045*Math.sin(phase*4),1);
  ctx.globalAlpha=alpha*(i===5?1:tail?.78:i===2?.86:.98);
  ctx.fillStyle=i===5?'#eafff5':color;
  ctx.fillText(turn<0?(mirror[chars[i]]||chars[i]):chars[i],0,0);
  ctx.restore();
 }
 ctx.restore();
}
