import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {drawFish} from './fish.js?v=0.5.3';
const $=id=>document.getElementById(id), host=$('view');
const scene=new T.Scene();scene.background=new T.Color(0x10191b);
const camera=new T.PerspectiveCamera(36,1,.1,1500);camera.position.set(175,145,220);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=T.SRGBColorSpace;host.prepend(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,51,0);controls.enableDamping=true;controls.minDistance=105;controls.maxDistance=500;
scene.add(new T.HemisphereLight(0xd5f8ff,0x35403c,2));const key=new T.DirectionalLight(0xffffff,3);key.position.set(90,180,120);scene.add(key);
const mat=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const black=mat(0x171d20),edge=mat(0x293438),pcb=mat(0x17674b),metal=mat(0xa6b5b8,.3,.7);
function box(w,h,d,x,y,z,m,parent=scene){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o}
const shell=new T.Group();scene.add(shell);
box(106,3,66,0,1.5,0,black);box(106,29,3,0,17.5,-31.5,black,shell);box(3,29,60,-51.5,17.5,0,black,shell);box(3,29,60,51.5,17.5,0,black,shell);box(106,29,3,0,17.5,31.5,black,shell);
const deck=new T.Group();scene.add(deck);box(106,2,66,0,32,0,edge,deck);
const internals=new T.Group();scene.add(internals);
function board(w,d,x,z){return box(w,1.6,d,x,7,z,pcb,internals)}
board(51,26,-23,-13);box(18,3,17,-32,9,-13,metal,internals);box(10,2,10,-13,9,-13,black,internals);
for(let i=0;i<15;i++)for(const side of [-1,1])box(1.2,2,1.5,-46+i*3,8,-13+side*11,metal,internals);
box(50,10,40,22,10,5,mat(0x9ca6a8,.4,.5),internals);box(47,10.2,37,22,10,5,mat(0x52636b),internals);
board(26,19,-28,17);box(8,3,8,-28,9,17,black,internals);box(9,4,7,-28,9,27,metal,internals);
board(20,15,37,-20);box(5,2,5,37,9,-20,black,internals);
function wire(points,color){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));internals.add(new T.Mesh(new T.TubeGeometry(curve,24,.55,6,false),mat(color)))}
wire([[0,10,12],[-8,16,19],[-20,12,22]],0xd43f43);wire([[0,10,16],[-8,14,24],[-20,10,25]],0x26282a);
for(let i=0;i<5;i++)wire([[-10+i*2,9,-4],[-5+i*2,20,-7],[30+i*1.5,10,-16]], [0xf3bd43,0x43b9ce,0xf5f5f5,0x343b3c,0xd64444][i]);
for(let i=0;i<5;i++)wire([[-45+i*3,9,-2],[-42+i*3,20,4],[-35+i*3,30,8]], [0xd64444,0x343b3c,0xf3bd43,0x43b9ce,0xeeeeee][i]);
box(9,4,1,-28,12,33.2,metal);box(7,2,1,-28,12,33.8,black);box(10,4,1,32,12,33.2,edge);box(4,3,2,34,12,34,metal);
for(const x of [-43,43])for(const z of [-24,24])box(9,2,9,x,-1,z,black);
const glass=new T.MeshPhysicalMaterial({color:0xbce9e7,transparent:true,opacity:.085,roughness:.12,metalness:.1,depthWrite:false,side:T.DoubleSide});
const glassGroup=new T.Group();scene.add(glassGroup);
for(const x of [-49.5,49.5])box(1,80,60,x,73,0,glass,glassGroup);
for(const z of [-29.5,29.5])box(98,80,1,0,73,z,glass,glassGroup);
box(100,1,60,0,113,0,glass,glassGroup);
const outline=new T.LineBasicMaterial({color:0x78a6a6,transparent:true,opacity:.42});const bounds=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(100,80,60)),outline);bounds.position.y=73;glassGroup.add(bounds);
const reflector=new T.Mesh(new T.PlaneGeometry(98,Math.sqrt(2)*58),new T.MeshBasicMaterial({color:0x9bcac8,transparent:true,opacity:.055,side:T.DoubleSide,depthWrite:false}));reflector.rotation.x=Math.PI/4;reflector.position.set(0,63,0);scene.add(reflector);
// Front is +Z. Reflector plane y=z+63; reflection maps (x,33,z) to (x,63+z,-30).
// Display active area is 73.44 x 48.96 mm, centered under the reflector.
const canvas=document.createElement('canvas');canvas.width=480;canvas.height=320;const ctx=canvas.getContext('2d');const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
const screenMat=new T.MeshBasicMaterial({map:tex});const screen=new T.Mesh(new T.PlaneGeometry(73.44,48.96),screenMat);screen.rotation.x=-Math.PI/2;screen.position.set(0,33.15,0);deck.add(screen);
box(98,2,56,0,30.5,0,black,deck);
// The virtual image lies behind the reflector. Black is transparent (additive optical approximation).
const reflected=new T.Mesh(new T.PlaneGeometry(73.44,48.96),new T.MeshBasicMaterial({map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));reflected.position.set(0,63,-29.85);reflected.renderOrder=3;scene.add(reflected);
// Flip the source vertically for the physical screen: reflection maps +Z to +Y.
const sourceCanvas=document.createElement('canvas');sourceCanvas.width=480;sourceCanvas.height=320;const sc=sourceCanvas.getContext('2d');const sourceTex=new T.CanvasTexture(sourceCanvas);sourceTex.colorSpace=T.SRGBColorSpace;screenMat.map=sourceTex;
let inside=false,optics=false,power=true,phase=0,x=240,y=150,z=0,last=0,food=[],speech=0;const vel=[38,0,0];const bubbles=Array.from({length:18},()=>[Math.random()*480,Math.random()*320,8+Math.random()*16]);
$('inside').onclick=()=>{inside=!inside;shell.visible=!inside;deck.position.y=inside?14:0;glassGroup.visible=!inside;reflector.visible=!inside;reflected.visible=!inside;$('inside').setAttribute('aria-pressed',inside)};
$('optics').onclick=()=>{optics=!optics;reflector.material.opacity=optics?.36:.055;$('optics').setAttribute('aria-pressed',optics)};
$('front').onclick=()=>{camera.position.set(0,67,235);controls.target.set(0,62,0);controls.update()};
$('orbit').onclick=()=>{camera.position.set(175,145,220);controls.target.set(0,51,0);controls.update()};
$('feed').onclick=()=>{for(let i=0;i<5;i++)food.push({x:100+Math.random()*280,y:25+Math.random()*15})};
$('talk').onclick=()=>speech=phase+3;
$('power').onclick=()=>{power=!power;$('power').setAttribute('aria-pressed',power)};
let tap=0,timer;renderer.domElement.addEventListener('pointerdown',e=>{tap=performance.now()});renderer.domElement.addEventListener('dblclick',()=>{$('feed').click()});
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;controls.update();
if(power){phase+=dt;for(const f of food)f.y=Math.min(265,f.y+dt*23);let target=food.length?[food[0].x,food[0].y,0]:[240+150*Math.sin(phase*.32),150+65*Math.sin(phase*.544),70*Math.cos(phase*.2656)];let delta=[target[0]-x,target[1]-y,target[2]-z],d=Math.max(1,Math.hypot(...delta));if(food.length&&d<12)food.shift();for(let i=0;i<3;i++)vel[i]+=(delta[i]/d*Math.min(food.length?61:51,d*2)-vel[i])*Math.min(1,dt*4);x=T.MathUtils.clamp(x+vel[0]*dt,75,405);y=T.MathUtils.clamp(y+vel[1]*dt,45,270);z=T.MathUtils.clamp(z+vel[2]*dt,-75,75)}
ctx.fillStyle='#000';ctx.fillRect(0,0,480,320);
if(power){ctx.font='10px monospace';ctx.fillStyle='#285f50';for(const b of bubbles){b[1]-=b[2]*dt;if(b[1]<0)b[1]=320;ctx.fillText('o',b[0],b[1])}ctx.font='13px monospace';ctx.fillStyle='#367b59';for(let i=0;i<9;i++)for(let j=0;j<3+i%4;j++)ctx.fillText(j%2?'/':'\\',15+i*55+Math.sin(phase*1.6+j)*5,310-j*12);ctx.fillStyle='#e5bf74';for(const f of food)ctx.fillText('*',f.x,f.y);drawFish(ctx,x,y,Math.sign(vel[0]),phase,'#7ef5c2',food.length>0,z,vel);if(speech>phase){ctx.fillStyle='#7ef5c2';ctx.font='12px monospace';ctx.fillText('bloop!',Math.min(420,x+12),Math.max(14,y-28))}}
sc.setTransform(1,0,0,-1,0,320);sc.drawImage(canvas,0,0);sourceTex.needsUpdate=true;tex.needsUpdate=true;
// Reflection is visible from the front only, not a free-floating 3D fish.
reflected.visible=!inside&&camera.position.z>0&&power;reflected.material.opacity=T.MathUtils.clamp(camera.position.z/Math.max(1,camera.position.length()),0,.8);renderer.render(scene,camera)}
$('status').textContent='● LIVE / 3D SIMULATION';requestAnimationFrame(frame);
