import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const $=s=>document.querySelector(s);
const scene=new T.Scene();scene.fog=new T.FogExp2(0xaac7da,.0018);
const camera=new T.PerspectiveCamera(65,innerWidth/innerHeight,.1,2200);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;$('#game').appendChild(renderer.domElement);
const sky=new T.Mesh(new T.SphereGeometry(1600,32,16),new T.ShaderMaterial({side:T.BackSide,uniforms:{},vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p; void main(){float h=normalize(p).y;vec3 c=mix(vec3(.66,.79,.87),vec3(.09,.32,.59),smoothstep(0.,.8,h));gl_FragColor=vec4(c,1.);}' }));
scene.add(sky);scene.add(new T.HemisphereLight(0xd9ecff,0x77805c,2.1));
const sun=new T.DirectionalLight(0xffe4b8,2.3);sun.position.set(-200,300,130);scene.add(sun);
const mats=new Map();function mat(c,r=.8,m=0){let k=c+':'+r+':'+m;if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}));return mats.get(k)}
const boxGeo=new T.BoxGeometry(1,1,1);
function box(parent,x,y,z,w,h,d,c,r=.8,m=0){const o=new T.Mesh(boxGeo,mat(c,r,m));o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o}
const world=new T.Group();scene.add(world);
let seed=913;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const colliders=[];
function solid(x,z,w,d){colliders.push({x,z,w,d})}
const grass=0x648052,asphalt=0x30383e,curb=0xa9a79b,glass=0x416477;
box(world,0,-.32,0,1000,.6,1000,grass);
box(world,0,-.2,740,2600,.2,500,0x287e9e,.24,.22);
box(world,0,-.02,487,1000,.08,14,0xd3bd89);
box(world,0,.01,468,1000,.12,18,curb);
const water=box(world,0,-.05,770,2600,.03,500,0x3186a2,.18,.25);
const road=(x,z,w,d)=>box(world,x,.025,z,w,.06,d,asphalt);
const roads=[-400,-240,-80,80,240,400];
for(const p of roads){road(p,0,18,940);road(0,p,940,18);
for(let t=-450;t<460;t+=16){box(world,p,.065,t,.18,.015,6,0xd4c79c);box(world,t,.068,p,6,.015,.18,0xd4c79c)}}
// Architectural details are batched with the rest of the city geometry.
function facade(x,z,w,d,h,c){
 const front=z+d/2+.08;
 box(world,x,1.35,front,w*.18,2.6,.14,0x263b48,.35,.3);
 box(world,x,2.8,front+.3,w*.24,.18,.8,0x777b7c);
 for(let a=-w/2+2;a<w/2-1;a+=4){
  box(world,x+a,h/2,front,.18,h,.14,c);
  box(world,x+a,h/2,z-d/2-.06,.18,h,.12,c);
 }
 for(let y=3;y<h-1;y+=3.4){
  box(world,x,y,z-d/2-.06,w*.84,1.2,.1,glass,.3,.35);
  box(world,x-w/2-.06,y,z,.1,1.2,d*.82,glass,.3,.35);
 }
 box(world,x+w*.22,h+.7,z,w*.22,1.2,d*.25,0x737b7e);
}
const colors=[0xb4a38f,0x88969c,0xc5b6a0,0x657c89,0x9b8275,0x8d9992];
function building(x,z,w,d,h,c){box(world,x,h/2,z,w,h,d,c);solid(x,z,w,d);facade(x,z,w,d,h,c);box(world,x,h+.2,z,w+.8,.4,d+.8,0x59616a);
for(let y=3;y<h-1;y+=3.4){box(world,x,y,z+d/2+.04,w*.86,1.25,.09,glass,.3,.35);box(world,x+w/2+.04,y,z,.09,1.25,d*.82,glass,.3,.35)}
}
for(let x=-320;x<=320;x+=160)for(let z=-320;z<=320;z+=160){
box(world,x,.04,z,135,.12,135,curb);
if(x===0&&z===0){ // school campus
box(world,x,.15,z,125,.12,125,0x718d62);
building(x,z-23,82,28,13,0xc6ad8d);box(world,x,1.5,z-8,18,3,1,0x304d61);
box(world,x,.24,z+28,48,.1,28,0x9b755a);box(world,x,.31,z+28,43,.03,.25,0xe7d6ad);
}else{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){let bx=x+i*39,bz=z+j*39;building(bx,bz,24+rand()*6,24+rand()*6,8+rand()*35,colors[Math.floor(rand()*colors.length)])}}
}
function tree(x,z){box(world,x,1,z,.5,2,.5,0x68513a);let o=new T.Mesh(new T.IcosahedronGeometry(2.2,1),mat(0x426b42));o.position.set(x,3.5,z);world.add(o)}
for(let x=-460;x<=460;x+=12){tree(x,452);if(Math.abs(x%160)>25)tree(x,-462)}
// coastal promenade and pier
box(world,0,.12,470,110,.2,16,0xa99982);box(world,0,.13,505,12,.24,70,0x947c60);
// Batch static boxes into instanced meshes to reduce draw calls on phones.
const batches=new Map();
for(const o of [...world.children]){if(o.isMesh&&o.geometry===boxGeo){let a=batches.get(o.material)||[];a.push(o);batches.set(o.material,a)}}
for(const [material,objects] of batches){const inst=new T.InstancedMesh(boxGeo,material,objects.length);objects.forEach((o,i)=>{o.updateMatrix();inst.setMatrixAt(i,o.matrix);world.remove(o)});inst.instanceMatrix.needsUpdate=true;world.add(inst)}
// Campus sign: original in-world lettering.
const signCanvas=document.createElement('canvas');signCanvas.width=512;signCanvas.height=128;const sc=signCanvas.getContext('2d');sc.fillStyle='#183448';sc.fillRect(0,0,512,128);sc.fillStyle='#f1d28b';sc.font='bold 40px sans-serif';sc.textAlign='center';sc.fillText('COASTAL ACADEMY',256,80);
const sign=new T.Mesh(new T.PlaneGeometry(15,3.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(signCanvas),side:T.DoubleSide}));sign.position.set(0,2, -7.45);world.add(sign);
const player=new T.Group();scene.add(player);box(player,0,1.1,0,.65,1,.38,0x28445d);box(player,0,1.85,0,.4,.42,.4,0xb7896b);for(let x of [-.2,.2])box(player,x,.45,0,.25,.8,.3,0x29303a);
player.position.set(15,0,80);
function car(x,z,c,type){let g=new T.Group();world.add(g);let len=type===1?5.2:4.3,ht=type===2?1.5:1.1;box(g,0,.65,0,2,.65,len,c,.3,.45);box(g,0,1.25,0,1.7,ht,2.1,glass,.2,.5);box(g,0,1.25+ht/2,0,1.8,.14,2.2,c,.3,.4);
 // Bumpers, grille, mirrors and wheel hubs.
 for(const end of [-1,1]){
  box(g,0,.42,end*(len/2+.04),1.85,.17,.14,0x30383e,.45,.5);
  box(g,0,.68,end*(len/2+.06),.7,.18,.08,0x252d32,.4,.5);
 }
 for(const side of [-1,1]){
  box(g,side*1.02,1.25,-.75,.3,.17,.35,c,.3,.4);
  box(g,side*.86,1.32,0,.06,.1,2.1,c,.3,.4);
  for(const end of [-1,1]){
   const hub=new T.Mesh(new T.CylinderGeometry(.2,.2,.25,12),mat(0x9da5a8,.3,.7));
   hub.rotation.z=Math.PI/2;hub.position.set(side*1.02,.4,end*len*.31);g.add(hub);
  }
 }
for(let a of [-1,1])for(let b of [-1,1]){let wheel=new T.Mesh(new T.CylinderGeometry(.38,.38,.24,12),mat(0x171a1e));wheel.rotation.z=Math.PI/2;wheel.position.set(a,.4,b*len*.31);g.add(wheel)}
for(let a of [-.65,.65]){box(g,a,.75,-len/2,.4,.22,.1,0xffe7b3);box(g,a,.75,len/2,.4,.2,.1,0xb52d29)}
g.position.set(x,0,z);g.userData.speed=0;return g}
const cars=[car(21,80,0xb72c31,0),car(-80,35,0x2469a1,1),car(80,-35,0xc4a14a,2),car(240,100,0xddddda,0),car(-240,200,0x3b515c,2),car(400,-100,0x54816b,1)];
let active=null,keys={},paused=true,quality=1;const clock=new T.Clock();let elapsed=0;
function blocked(x,z,r){if(x< -485||x>485||z< -485||z>475)return true;return colliders.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)}
function move(o,dx,dz,r){if(!blocked(o.position.x+dx,o.position.z,r))o.position.x+=dx;if(!blocked(o.position.x,o.position.z+dz,r))o.position.z+=dz}
function message(t){$('#msg').textContent=t}
function menu(show){paused=show;$('#menu').style.display=show?'flex':'none';$('#hud').hidden=show;keys={};}
function enter(){if(paused)return;if(active){let x=active.position.x+3,z=active.position.z;if(!blocked(x,z,.4)){player.position.set(x,0,z);player.visible=true;active.userData.speed=0;active=null}return}
let c=cars.reduce((a,b)=>a.position.distanceTo(player.position)<b.position.distanceTo(player.position)?a:b);if(c.position.distanceTo(player.position)<7){active=c;player.visible=false}}
function save(){let o=active||player;try{localStorage.setItem('owl-save',JSON.stringify({x:o.position.x,z:o.position.z,angle:o.rotation.y,vehicle:active?cars.indexOf(active):-1,missionStage,explored}));message('Position saved')}catch{message('Save unavailable')}}
function load(){try{let s=JSON.parse(localStorage.getItem('owl-save'));if(!s||!Number.isFinite(s.x)||!Number.isFinite(s.z)||blocked(s.x,s.z,.5)){message('No valid save found');return}active=null;player.visible=true;player.position.set(s.x,0,s.z);player.rotation.y=Number.isFinite(s.angle)?s.angle:0;explored=!!s.explored;missionStage=Number.isInteger(s.missionStage)?Math.max(0,Math.min(3,s.missionStage)):(explored?1:0);if(Number.isInteger(s.vehicle)&&s.vehicle>=0&&s.vehicle<cars.length){active=cars[s.vehicle];active.position.set(s.x,0,s.z);active.rotation.y=player.rotation.y;active.userData.speed=0;player.visible=false;}menu(false)}catch{message('No valid save found')}}
$('#play').onclick=()=>menu(false);$('#load').onclick=load;$('#save').onclick=save;$('#pause').onclick=()=>menu(true);$('#enter').onclick=enter;
$('#quality').onclick=()=>{quality=(quality+1)%3;renderer.setPixelRatio(quality===0?1:quality===1?Math.min(devicePixelRatio,1.4):Math.min(devicePixelRatio,2));$('#quality').textContent='Graphics: '+['Low','Balanced','High'][quality]};
addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(e.repeat)return;if(k==='escape'){menu(!paused);return}if(k==='e'){enter();return}keys[k]=true});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{keys={};menu(true)});
document.querySelectorAll('[data-key]').forEach(b=>{let k=b.dataset.key;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[k]=true};b.onpointerup=b.onpointercancel=()=>keys[k]=false});
const map=$('#map'),ctx=map.getContext('2d');function minimap(o){let w=180;ctx.clearRect(0,0,w,w);ctx.fillStyle='#203b36';ctx.fillRect(0,0,w,w);ctx.fillStyle='#397e9a';ctx.fillRect(0,165,w,15);ctx.fillStyle='#82919a';for(let p of roads){let v=(p+500)*.18;ctx.fillRect(v-2,0,4,170);ctx.fillRect(0,v-2,w,4)}ctx.fillStyle='#e8b94f';ctx.fillRect((o.position.x+500)*.18-3,(o.position.z+500)*.18-3,6,6)}
// A simple exploration objective: reach the coastal pier entrance.
const beacon=new T.Mesh(new T.TorusGeometry(2,.16,8,32),new T.MeshBasicMaterial({color:0xffcf62}));beacon.rotation.x=Math.PI/2;beacon.position.set(0,.25,458);scene.add(beacon);
let explored=false, missionStage=0;
const missionStops=[{x:0,z:458,name:'Coastal promenade'},{x:80,z:240,name:'Harbor district'},{x:0,z:80,name:'Academy district'}];
const missionRing=new T.Mesh(new T.TorusGeometry(2,.16,8,32),new T.MeshBasicMaterial({color:0x67d9ff}));missionRing.rotation.x=Math.PI/2;missionRing.visible=false;scene.add(missionRing);
function updateObjective(o){
 if(missionStage>=missionStops.length){beacon.visible=false;missionRing.visible=false;$('#objective').textContent='CITY TOUR COMPLETE · Free roam';return;}
 const stop=missionStops[missionStage];let d=Math.hypot(o.position.x-stop.x,o.position.z-stop.z);
 beacon.visible=missionStage===0;missionRing.visible=missionStage>0;missionRing.position.set(stop.x,.28,stop.z);
 if(d<5){missionStage++;explored=true;return;}
 $('#objective').textContent='CITY TOUR '+(missionStage+1)+'/3 · '+stop.name+' · '+Math.round(d)+' m';
}

let last=performance.now();function loop(now){requestAnimationFrame(loop);let dt=Math.min((now-last)/1000,.05);last=now;
if(!paused){elapsed+=dt;updateCityLife(dt);let f=!!(keys.w||keys.arrowup),b=!!(keys.s||keys.arrowdown),l=!!(keys.a||keys.arrowleft),r=!!(keys.d||keys.arrowright);
if(active){let v=active.userData.speed;v+=((f?1:0)-(b?1:0))*dt*13;v*=Math.pow(keys[' ']?.85:.99,dt*60);v=Math.max(-8,Math.min(24,v));active.rotation.y+=((l?1:0)-(r?1:0))*dt*.9*Math.sign(v||1);let a=active.rotation.y;let ox=active.position.x,oz=active.position.z;move(active,-Math.sin(a)*v*dt,-Math.cos(a)*v*dt,1.2);if(ox===active.position.x&&oz===active.position.z&&Math.abs(v)>1)v=0;active.userData.speed=v;
}else{let x=(r?1:0)-(l?1:0),z=(b?1:0)-(f?1:0),n=Math.hypot(x,z);if(n){let speed=keys.shift?8:4.5;move(player,x/n*speed*dt,z/n*speed*dt,.4);player.rotation.y=Math.atan2(-x,-z)}}
let o=active||player,a=o.rotation.y;let target=new T.Vector3(o.position.x,1.5,o.position.z);let dest=target.clone().add(new T.Vector3(Math.sin(a)*10,6,Math.cos(a)*10));camera.position.lerp(dest,1-Math.exp(-5*dt));camera.lookAt(target);sky.position.copy(camera.position);$('#speed').textContent=active?Math.round(Math.abs(active.userData.speed)*3.6)+' km/h':'ON FOOT';let mins=480+Math.floor(elapsed/3);$('#clock').textContent=String(Math.floor(mins/60)%24).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');minimap(o);updateObjective(o)}
renderer.render(scene,camera)}
camera.position.set(25,8,90);camera.lookAt(15,1,80);sky.position.copy(camera.position);requestAnimationFrame(loop);

// City life: lightweight pedestrians and traffic, kept separate from static scenery.
const citizens=[], traffic=[];
const limbGeo=new T.BoxGeometry(1,1,1);
function pedestrian(x,z,i){
 const g=new T.Group(), limbs=[], shirt=[0x487894,0x9b694e,0x627b60,0x8a5362][i%4];
 box(g,0,1.1,0,.48,.65,.3,shirt);box(g,0,1.57,0,.32,.34,.32,0xb48665);
 box(g,0,1.76,0,.34,.1,.34,0x302822);
 for(const s of [-1,1]){const leg=new T.Group(),arm=new T.Group();leg.position.set(s*.14,.79,0);arm.position.set(s*.34,1.34,0);box(leg,0,-.31,0,.18,.62,.23,0x303b49);box(arm,0,-.27,0,.14,.55,.18,shirt);g.add(leg,arm);limbs.push({leg,arm,s});}
 g.position.set(x,0,z);scene.add(g);return {g,x,z,limbs,phase:i*.7};
}
for(let i=0;i<32;i++){
 // Place pedestrians on sidewalks near the starting district and along the coast.
 let x,z;
 if(i<16){x= -62+(i%8)*17;z= i<8?69:91;}
 else{x=-380+(i-16)*48;z=450;}
 if(!blocked(x,z,.5))citizens.push(pedestrian(x,z,i));
}
for(let i=0;i<8;i++){let x=roads[i%roads.length]+(i%2?3:-3),z=-380+i*90;let g=car(x,z,[0x637b90,0xa65d42,0xd1c6ae,0x536c62][i%4],i%3);g.rotation.y=i%2?0:Math.PI;traffic.push({g,x,z,dir:i%2?-1:1,speed:5+i%3});}
function updateCityLife(dt){
 for(const p of citizens){let t=elapsed*.65+p.phase;let nx=p.x+Math.sin(t)*2,nz=p.z+Math.cos(t)*1.5;if(!blocked(nx,nz,.4)){p.g.position.set(nx,0,nz);p.g.rotation.y=Math.atan2(-Math.cos(t)*2,Math.sin(t)*1.5);for(const {leg,arm,s} of p.limbs){let swing=Math.sin(elapsed*5+p.phase)*.35*s;leg.rotation.x=swing;arm.rotation.x=-swing;}}}
 for(const v of traffic){if(v.g===active)continue;let nz=v.g.position.z+v.dir*v.speed*dt;if(nz>430)nz=-430;if(nz< -430)nz=430;if(!blocked(v.x,nz,1.3)&&Math.hypot(v.g.position.x-(active||player).position.x,nz-(active||player).position.z)>4){v.g.position.z=nz;}}
}

// Offline cache is available after the first successful online visit.
if('serviceWorker' in navigator && location.protocol==='https:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>console.info('Offline cache ready')).catch(e=>console.warn('Offline cache unavailable',e));
}
