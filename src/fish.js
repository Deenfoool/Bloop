// Rounded ASCII stroke volumes. Local +X points toward the tail.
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
 const profile=[.76,.85,1.08,1.15,1,.76,.58,.65];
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
 const width=[3,3,5,6,5,3.5,2,2][i];
 const size=profile[i];
 for(const stroke of strokes[ch]){
 const points=[];
 for(let n=1;n<stroke.length;n++){
 const a=stroke[n-1],b=stroke[n];
 const steps=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.0));
 for(let k=0;k<steps;k++){
 const t=k/steps;points.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
 }
 }
 points.push(stroke[stroke.length-1]);
 for(const [ax,ay] of points){
 const taper=Math.sqrt(Math.max(.12,1-(ay/11)**2));
 const span=width*taper;
 for(let j=-2;j<=2;j++){
 const t=j/2;
 const p=project(u+ax*size,ay*size,wave+t*span);
 const radius=(.55+.40*Math.sqrt(Math.max(0,1-t*t)))*260/(260-p[2]);
 faces.push({p,z:p[2],radius,shade:.38+.62*Math.sqrt(Math.max(0,1-t*t))});
 }
 }
 }
 }
 faces.sort((a,b)=>a.z-b.z);
 ctx.save();ctx.translate(x,y);ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.fillStyle=color;
 const alpha=ctx.globalAlpha,light=.72+.28*Math.max(0,Math.min(1,(z+75)/150));
 for(const f of faces){
 ctx.beginPath();ctx.arc(f.p[0],f.p[1],f.radius,0,Math.PI*2);
 ctx.globalAlpha=alpha*light*f.shade;ctx.fill();
 }
 ctx.restore();
}
