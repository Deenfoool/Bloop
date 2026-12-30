// Original ><(((o> silhouette, expanded with subtle ASCII detail.
const mirror={"<":">",">":"<","/":"\\","\\":"/","(":")",")":"("};
const tails=[["\\ "," >","/ "],["| "," >","| "],["/ "," >","\\ "],["| "," >","| "]];
export function drawFish(ctx,x,y,dir,phase,color,eating){
 const tail=tails[Math.floor(phase*7)%4];
 const fin=Math.sin(phase*5)>0?"/":"\\";
 const mouth=eating&&Math.sin(phase*9)>0?"o":">";
 const rows=["    .---.       ",""+tail[0]+" /((:((.\\    ",tail[1]+"<((:((: o"+mouth+"   ",tail[2]+" \\((:((./    ","     "+fin+"---'      "];
 const w=16;
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(phase*2)*.025);
 ctx.font='10px monospace';ctx.textAlign='left';ctx.textBaseline='middle';
 const cw=ctx.measureText('M').width,alpha=ctx.globalAlpha;
 for(let r=0;r<rows.length;r++){
  let line=rows[r].padEnd(w,' ');
  if(dir<0)line=[...line].reverse().map(c=>mirror[c]||c).join('');
  for(let c=0;c<w;c++){
   const ch=line[c];if(ch===' ')continue;
   ctx.globalAlpha=alpha*(r===0||r===4?.52:ch===':'||ch==='.'?.65:1);
   ctx.fillStyle=ch==='o'?'#eafff5':color;
   ctx.fillText(ch,(c-w/2)*cw,(r-2)*9);
  }
 }
 ctx.restore();
}
