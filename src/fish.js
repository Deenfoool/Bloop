// Layered native ASCII, matching the original 3D concept.
const chars=[...'<°))))><'];
let yaw=0,previous=null;
export function drawFish(ctx,x,y,dir,phase,color,eating){
 const dt=previous===null?0:Math.max(0,Math.min(.05,phase-previous));previous=phase;
 const target=(dir>0?Math.PI:0)+Math.sin(phase*.65)*.75;
 yaw+=Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw))*Math.min(1,dt*4);
 const c=Math.cos(yaw),s=Math.sin(yaw),pts=[];
 chars.forEach((ch,i)=>{
 const u=(i-3.5)*15;
 const z=Math.sin(i*.65-phase*4)*Math.max(0,i-2)*1.15;
 for(let j=-1;j<=1;j++){
 const zz=z+j*3.5;
 pts.push({ch,i,x:u*c+zz*s,z:-u*s+zz*c,j,y:Math.sin(i*.8-phase*3)*Math.max(0,i-2)*.7});
 }
 });
 pts.sort((a,b)=>a.z-b.z);
 ctx.save();ctx.translate(x,y);ctx.textAlign='center';ctx.textBaseline='middle';
 const alpha=ctx.globalAlpha;
 for(const p of pts){
 const k=154/(154-p.z);
 let ch=p.ch;
 if(c<0)ch=({'<':'>','>':'<',')':'('})[ch]||ch;
 if(p.i===0&&eating&&Math.sin(phase*12)>0)ch='o';
 ctx.font='bold '+Math.round(22*k)+'px monospace';
 ctx.fillStyle=color;
 ctx.globalAlpha=alpha*(p.j===1?1:p.j===0?.45:.25);
 ctx.fillText(ch,p.x*k,p.y*k+p.j*1.2);
 }
 ctx.restore();
}
