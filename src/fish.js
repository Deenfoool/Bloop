// Procedural typographic fish, inspired by a fish-shaped school of tiny fish.
const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;};
const dorsal=[[-28,-13],[-29,-33],[-23,-31],[-5,-20],[13,-13]];
const ventral=[[-26,13],[-28,32],[-22,30],[-5,19],[10,12]];
const tail=[[-48,0],[-65,-19],[-62,-5],[-58,0],[-62,5],[-65,19]];
export function drawFish(ctx,x,y,dir,phase,color,eating){
 ctx.save();ctx.translate(x,y);ctx.scale(dir,1);ctx.rotate(Math.sin(phase*2)*.025);
 const alpha=ctx.globalAlpha;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
 function ink(ch,x,y,size,a){ctx.font=size+'px monospace';ctx.globalAlpha=alpha*a;ctx.fillText(ch,x,y);}
 const glyph=(set,x,y)=>set[Math.abs(Math.round(x*13+y*7))%set.length];
 // Dense punctuation forms the fins and head, tiny fish form the flank.
 for(let yy=-32;yy<=32;yy+=2.6)for(let xx=-30;xx<=13;xx+=2.7){
 if(inside(xx,yy,dorsal)||inside(xx,yy,ventral))ink(glyph('.,:;+=/\\',xx,yy),xx,yy+Math.sin(phase*5+xx*.1)*.65,4.4,.7);
 }
 for(let yy=-19;yy<=19;yy+=3)for(let xx=17;xx<=49;xx+=2.8){
 if((xx-2)**2/48**2+yy**2/21**2>1)continue;
 if((xx-34)**2+(yy+4)**2<16)continue;
 ink(glyph('.,:;*+ox#',xx,yy),xx,yy,4.7,.88);
 }
 for(let row=-3;row<=3;row++)for(let col=0;col<9;col++){
 const xx=-43+col*7.4+(row%2)*2.5,yy=row*5.2;
 if(xx>19||(xx-2)**2/49**2+yy**2/21**2>1)continue;
 ink(['><>','>=>','>o>','>-<','~<>'][(col+row+9)%5],xx,yy+Math.sin(phase*4+xx*.12)*.55,4.1,.72+.18*Math.cos(col+row));
 }
 for(let yy=-19;yy<=19;yy+=2.7)for(let xx=-65;xx<=-47;xx+=2.7)if(inside(xx,yy,tail)){
 const wave=Math.sin(phase*8)*(-xx-47)/18;
 ink(glyph('.:;+=/\\',xx,yy),xx+wave*2,yy+wave*2.5,4.5,.8);
 }
 ink('(',18,0,31,.65);ink('O',34,-4,11,.98);
 ctx.fillStyle='#eafff5';ink('.',35,-6,5,1);ctx.fillStyle=color;
 ink(eating&&Math.sin(phase*10)>.5?'o':'-',48,3,5,.9);
 ctx.restore();
}
