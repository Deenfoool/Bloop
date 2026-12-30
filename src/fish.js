// Compact, coherent ASCII silhouettes; tail changes as a complete shape.
const frames=[
["       _","   ___/ \\__","\\ /        o\\"," >    )      >","/ \\_________/","      \\_/"],
["       _","   ___/ \\__","  /        o\\","<>    )      >","  \\_________/","      \\_/"],
["       _","   ___/ \\__","/ /        o\\"," >    )      >","\\ \\_________/","      \\_/"]
];
const mirror={"<":">",">":"<","/":"\\","\\":"/","(":")",")":"("};
export function drawFish(ctx,x,y,dir,phase,color,eating){
 const rows=frames[Math.floor(phase*5)%3];
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(phase*2)*.025);
 ctx.font='12px monospace';ctx.textAlign='left';ctx.textBaseline='middle';
 const cw=ctx.measureText('M').width,w=15;
 for(let r=0;r<rows.length;r++){
  let line=rows[r].padEnd(w,' ');
  if(eating&&r===3&&Math.sin(phase*8)>0)line=line.replace(/>(\s*)$/,'o$1');
  if(dir<0)line=[...line].reverse().map(c=>mirror[c]||c).join('');
  for(let c=0;c<w;c++){
   const ch=line[c];if(ch===' ')continue;
   ctx.fillStyle=ch==='o'?'#eafff5':color;
   ctx.fillText(ch,(c-w/2)*cw,(r-2.5)*12);
  }
 }
 ctx.restore();
}
