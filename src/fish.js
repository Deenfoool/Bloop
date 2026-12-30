// Multiline ASCII sprite. Tail and fins articulate independently.
const rows=[
"              /\\",
"         ____/::\\___",
"  /\\   / .:.:.:.:. \\",
" /::\\_/ .:.:.:.:. (o)\\",
"<::::<  .:.:.:.:.  >   >",
" \\::/ \\ .:.:.:.:. ___/",
"  \\/   \\____  ____/",
"             \\/"
];
export function drawFish(ctx,x,y,dir,phase,color,eating){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
 const sway=Math.sin(phase*8),fin=Math.sin(phase*5);
 ctx.rotate(Math.sin(phase*2)*.045);
 ctx.font='9px monospace';ctx.textAlign='left';ctx.textBaseline='middle';
 const cw=ctx.measureText('M').width;
 for(let r=0;r<rows.length;r++){
  for(let c=0;c<rows[r].length;c++){
   let ch=rows[r][c];if(ch===' ')continue;
   let dx=(c-12)*cw,dy=(r-3.5)*9;
   if(c<7){dx+=sway*(7-c)*.48;dy+=sway*(7-c)*.45;}
   if(r===0||r===7)dy+=fin*2;
   if(eating&&r===4&&c===23)ch='O';
   ctx.globalAlpha*=ch==='.'?.43:ch===':'?.68:1;
   ctx.fillStyle=ch==='o'?'#ffffff':color;
   ctx.fillText(ch,dx,dy);
   ctx.globalAlpha/=ch==='.'?.43:ch===':'?.68:1;
  }
 }
 ctx.restore();
}
