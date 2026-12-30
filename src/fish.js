// Extruded ASCII strokes. Local +X points toward the tail.
const glyphs='<°))))><';
const strokes={
 '<':[[[4,-8],[-4,0],[4,8]]],
 '>':[[[-4,-8],[4,0],[-4,8]]],
 ')':[[[-3,-9],[0,-7],[3,-3],[4,0],[3,3],[0,7],[-3,9]]],
 '°':[[[0,-8],[3,-7],[4,-4],[3,-1],[0,0],[-3,-1],[-4,-4],[-3,-7],[0,-8]]],
 'o':[[[0,-4],[3,-2],[3,2],[0,4],[-3,2],[-3,-2],[0,-4]]]
};
let yaw=Math.PI,pitch=0,previous=null;
export function drawFish(ctx,x,y,dir,phase,color,eating,z=0,velocity=[dir,0,0]){
 const dt=previous===null?0:Math.min(.05,Math.max(0,phase-previous));previous=phase;
 const [vx,vy,vz]=velocity;
 const target=Math.atan2(vz,-vx);
 yaw+=Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw))*Math.min(1,dt*5);
 pitch+=(Math.atan2(-vy,Math.max(1,Math.hypot(vx,vz)))-pitch)*Math.min(1,dt*4);
 const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const faces=[];
 const project=(u,v,w)=>{
 const a=u*cp-v*sp,b=u*sp+v*cp;
 const X=a*c+w*s,Z=-a*s+w*c+z;
 const k=260/(260-Z);
 return [X*k,b*k,Z];
 };
 for(let i=0;i<glyphs.length;i++){
 const ch=i===0&&eating&&Math.sin(phase*12)>0?'o':glyphs[i];
 const u=(i-3.5)*13, bend=Math.max(0,i-2);
 const wave=Math.sin(phase*7-i*.7)*bend*1.6;
 const width=i===1?4:i>5?3:6;
 for(const stroke of strokes[ch])for(let n=1;n<stroke.length;n++){
 const [ax,ay]=stroke[n-1],[bx,by]=stroke[n];
 const p=[project(u+ax,ay,wave-width),project(u+bx,by,wave-width),project(u+bx,by,wave+width),project(u+ax,ay,wave+width)];
 faces.push({p,z:p.reduce((a,b)=>a+b[2],0)/4,side:true});
 for(const j of [-1,1]){
 const q=[project(u+ax,ay,wave+j*width),project(u+bx,by,wave+j*width)];
 faces.push({p:q,z:(q[0][2]+q[1][2])/2,side:false});
 }
 }
 }
 faces.sort((a,b)=>a.z-b.z);
 ctx.save();ctx.translate(x,y);ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.fillStyle=color;
 const alpha=ctx.globalAlpha,light=.72+.28*Math.max(0,Math.min(1,(z+75)/150));
 for(const f of faces){
 ctx.beginPath();ctx.moveTo(f.p[0][0],f.p[0][1]);for(const p of f.p.slice(1))ctx.lineTo(p[0],p[1]);
 ctx.globalAlpha=alpha*light*(f.side?.32:.94);
 if(f.side){ctx.closePath();ctx.fill();}else{ctx.lineWidth=1.65*260/(260-f.z);ctx.stroke();}
 }
 ctx.restore();
}
