const art=[
"                       ,'-",
"                    ,''  /",
"                  ,'    (",
"                ,'       `-",
"             --'           ....__,'(",
"    ___,,,__...                 ````-.    ,_,7",
" ,-'                                  `-<",
"<    o                                   <",
" .___    )))                           ,' Y",
"     --...                       ____,,,,  Y",
"          -```7--i-`.    Y__....           `-",
"               `. (   `-.`.",
"                 `'       `'"
];
export function drawShark(ctx,x,y,dir,phase,color){
 ctx.save();ctx.translate(x,y);ctx.scale(-dir,1);ctx.rotate(Math.sin(phase*1.6)*.025);
 ctx.font='bold 8px monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle=color;
 const w=ctx.measureText('M').width;
 for(let r=0;r<art.length;r++)for(let c=0;c<art[r].length;c++){
 const ch=art[r][c];if(ch===' ')continue;
 const tail=Math.max(0,(c-35)/12);ctx.fillText(ch,(c-23)*w,(r-6)*7+Math.sin(phase*6-c*.15)*tail*3);
 }
 ctx.restore();
}
