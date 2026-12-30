// Reference silhouette traced in source-image coordinates (head left).
const head=[[43,160],[55,146],[76,130],[98,118],[134,109],[136,213],[109,211],[83,201],[61,183]];
const body=[[134,105],[160,99],[207,98],[247,105],[278,119],[299,139],[311,151],[311,165],[296,181],[270,201],[236,216],[198,224],[164,221],[134,213]];
const dorsal=[[136,101],[151,87],[173,70],[194,59],[205,58],[207,83],[214,98]];
const ventral=[[139,215],[154,237],[174,257],[198,269],[194,244],[194,222]];
const tail=[[307,153],[327,130],[348,112],[366,103],[357,125],[345,146],[340,158],[347,179],[357,198],[366,213],[350,205],[330,185],[307,165]];
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
const dots=[],scales=[];
for(let y=58;y<=270;y+=4)for(let x=43;x<=366;x+=4){
 const h=inside(x,y,head),fin=inside(x,y,dorsal)||inside(x,y,ventral),t=inside(x,y,tail);
 if(!(h||fin||t)||h&&((x-83)**2+(y-150)**2<105))continue;
 const set=h?'#:+.o':'::.+;';dots.push([x,y,set[Math.abs((x*13+y*7)|0)%set.length],t,h?.9:.75]);
}
for(let r=0;r<12;r++)for(let c=0;c<12;c++){
 const x=143+c*15+(r%2)*6,y=106+r*10;
 if(inside(x,y,body)&&inside(x-5,y,body)&&inside(x+5,y,body))scales.push([x,y,['<=>','<o>','<:>','<+>'][(r+c)%4]]);
}
export function drawFish(ctx,x,y,dir,phase,color,eating){
 ctx.save();ctx.translate(x,y);ctx.scale(-dir*.48,.48);ctx.rotate(Math.sin(phase*2)*.018);ctx.translate(-205,-163);
 const a=ctx.globalAlpha;ctx.textAlign='center';ctx.textBaseline='middle';const rgb=/^#([0-9a-f]{6})$/i.exec(color);const bright=rgb?'#'+rgb[1].match(/../g).map(v=>Math.round(parseInt(v,16)*.72+255*.28).toString(16).padStart(2,'0')).join(''):color;ctx.fillStyle=bright;
 function ink(ch,x,y,size,opacity){ctx.font='bold '+size+'px monospace';ctx.globalAlpha=a*Math.min(1,opacity*1.35);ctx.fillText(ch,x,y);}
 for(const [x,y,ch,t,o] of dots){const w=t?Math.sin(phase*8)*(x-307)/59:0;ink(ch,x+w*5,y+w*8,7.5,o);}
 for(const [x,y,ch] of scales)ink(ch,x,y+Math.sin(phase*4+x*.03)*.65,9,1);
 ink(phase%7>6.86?'-':'O',83,150,24,1);
 if(phase%7<=6.86){ctx.fillStyle='#eafff5';ink('.',81,146,10,1);ctx.fillStyle=bright;}
 ink(eating&&Math.sin(phase*10)>.5?'o':'-',48,163,8,.9);
 ctx.restore();
}
