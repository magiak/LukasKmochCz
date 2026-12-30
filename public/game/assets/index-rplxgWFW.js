const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./measure-OqLxamHa.js","./measure-D5_8dqlX.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var J={Air:0,Grass:1,Dirt:2,Stone:3,Sand:4,Snow:5,Brick:6,Bedrock:7,Log:8,Leaves:9,Pine:10,Birch:11,BirchLeaves:12,Planks:13,Lantern:14,Flame:15,Shrine:16,ShrineLit:17,Altar:18,Checkpoint:19,CheckpointEnd:20,Door:21,BlackStone:32,Water:33,Fire:34,Rail:35,DiamondOre:36,Lava:37,Cobblestone:40,MossyStone:41,Marble:42,Plaster:43,DarkPlanks:44,RoofRed:45,RoofSlate:46,Thatch:47,Gold:48,Window:49,ClothRed:50,ClothBlue:51},f2={[J.Air]:{color:0,hits:1/0,drops:`soil`},[J.Grass]:{color:7319109,hits:2,drops:`soil`},[J.Dirt]:{color:9068348,hits:2,drops:`soil`},[J.Stone]:{color:9146262,hits:3,drops:`stone`},[J.Sand]:{color:0xe2cf93,hits:1,drops:`soil`},[J.Snow]:{color:0xf2f6fa,hits:1,drops:`soil`},[J.Brick]:{color:0xa79c8b,hits:3,drops:`stone`},[J.Bedrock]:{color:3882308,hits:1/0,drops:`stone`},[J.Log]:{color:7227948,hits:3,drops:`wood`},[J.Leaves]:{color:5083456,hits:1,drops:`wood`},[J.Pine]:{color:3107658,hits:1,drops:`wood`},[J.Birch]:{color:0xd9d4c4,hits:3,drops:`wood`},[J.BirchLeaves]:{color:0xc9a53a,hits:1,drops:`wood`},[J.Planks]:{color:0xb98a52,hits:2,drops:`wood`},[J.Lantern]:{color:0xffd27a,hits:1,drops:`wood`},[J.Flame]:{color:0xff8a3c,hits:4,drops:`wood`},[J.Shrine]:{color:9068496,hits:1/0,drops:`stone`},[J.ShrineLit]:{color:0xffe08a,hits:1/0,drops:`stone`},[J.Altar]:{color:4165514,hits:1/0,drops:`stone`},[J.Checkpoint]:{color:5219327,hits:1/0,drops:`stone`},[J.CheckpointEnd]:{color:8118394,hits:1/0,drops:`stone`},[J.Door]:{color:6112308,hits:1/0,drops:`wood`},[J.BlackStone]:{color:4473679,hits:4,drops:`stone`},[J.Water]:{color:3116984,hits:1/0,drops:`soil`},[J.Fire]:{color:0xff8a2a,hits:1/0,drops:`soil`},[J.Rail]:{color:9277336,hits:1/0,drops:`stone`},[J.DiamondOre]:{color:7332842,hits:5,drops:`diamond`},[J.Lava]:{color:0xff5a14,hits:1/0,drops:`stone`},[J.Cobblestone]:{color:9276036,hits:3,drops:`stone`},[J.MossyStone]:{color:8356728,hits:3,drops:`stone`},[J.Marble]:{color:0xe6e2da,hits:3,drops:`stone`},[J.Plaster]:{color:0xe9dcc0,hits:2,drops:`soil`},[J.DarkPlanks]:{color:7689279,hits:2,drops:`wood`},[J.RoofRed]:{color:0xb86a55,hits:2,drops:`stone`},[J.RoofSlate]:{color:6713738,hits:2,drops:`stone`},[J.Thatch]:{color:0xc4aa6c,hits:1,drops:`wood`},[J.Gold]:{color:0xe3bd58,hits:4,drops:`stone`},[J.Window]:{color:8017462,hits:1,drops:`wood`},[J.ClothRed]:{color:0xb04a48,hits:1,drops:`wood`},[J.ClothBlue]:{color:4877734,hits:1,drops:`wood`}},C3=e=>e===J.Air||e===J.Water||e===J.Lava||e===J.Fire||e===J.Rail,b6=e=>e===J.Water||e===J.Lava,i=6.8,a={full:50,gone:55},o=1/60,s={halfWidth:.3,height:1.75,eyeHeight:1.55,walkSpeed:4.8,sprintSpeed:7.6,swimSpeed:3.2,gravity:28,jumpSpeed:11.2,lavaJumpSpeed:14,maxFallSpeed:40,safeFallSpeed:20,stepHeight:1.02,ledgeSeconds:.1,jumpWaitSeconds:.13},c={shoulder:.6,reach:4.6,minPitch:-1.35,maxPitch:1.1},l={duration:.32,cooldown:.9,speed:11.5,inWater:.75},u={duration:.42,impactAt:.17,pickPace:2.2},d=Math.floor(i),f=class{alongX=new Int32Array(256);alongZ=new Int32Array(256);known;add(e,t,n){this.alongX[e]+=n,this.alongZ[t]+=n,this.known=void 0}get area(){return this.known===void 0&&(this.known=this.measure()),this.known}measure(){let e=e=>e>0,t=this.alongX.findIndex(e);return t<0?null:{minX:t,maxX:this.alongX.findLastIndex(e)+1,minZ:this.alongZ.findIndex(e),maxZ:this.alongZ.findLastIndex(e)+1}}};function p({world:e,spawn:t}){let n=Math.floor(t.x),r=Math.floor(t.z),{minX:i,maxX:a,minZ:o,maxZ:s}=e.builtArea()??{minX:n,maxX:n+1,minZ:r,maxZ:r+1};return{minX:i-25,maxX:a+25,minZ:o-25,maxZ:s+25}}function m(e,t,n,r){let i=p(e),[a,o]=t===`x`?[i.minX,i.maxX]:[i.minZ,i.maxZ];return Math.max(Math.min(n,a),Math.min(Math.max(n,o),r))}var h=class{blocks=new Uint8Array(4194304);built=null;get(e,t,n){return _(e,t,n)?this.blocks[v(e,t,n)]:t<3?J.Bedrock:J.Air}set(e,t,n,r){if(!_(e,t,n))return;let i=v(e,t,n);if(this.built&&t>=d){let t=Number(g(r))-Number(g(this.blocks[i]));t!==0&&this.built.add(e,n,t)}this.blocks[i]=r}blocksReplaced(){this.built=null}builtArea(){if(!this.built){this.built=new f;for(let e=v(0,d,0);e<this.blocks.length;e++)g(this.blocks[e])&&this.built.add(e%256,Math.floor(e/256)%256,1)}return this.built.area}isSolid(e,t,n){return!C3(this.get(e,t,n))}liquidSurface(e,t,n){let r=Math.floor(t);if(b6(this.get(e,r,n))||r++,!b6(this.get(e,r,n)))return i;for(;b6(this.get(e,r+1,n));)r++;return Math.max(i,r+.8)}inLava({x:e,y:t,z:n}){let r=Math.floor(e),i=Math.floor(n);return this.get(r,Math.floor(t+.2),i)===J.Lava||this.get(r,Math.floor(t+1),i)===J.Lava}surfaceHeight(e,t){if(!_(e,0,t))return 3;let n=64;for(let r=v(e,n-1,t);n>0&&C3(this.blocks[r]);r-=65536)n--;return n}},g=e=>e!==J.Air&&e!==J.Water;function _(e,t,n){return e>=0&&t>=0&&n>=0&&e<256&&t<64&&n<256}function v(e,t,n){return e+n*256+t*256*256}function y(e){return{x:e%256,y:Math.floor(e/65536),z:Math.floor(e%65536/256)}}function b(e,t,n,r,i,a,o,s){let c=Math.floor(t),l=Math.floor(n),u=Math.floor(r),d=Math.sign(i),f=Math.sign(a),p=Math.sign(o),m=i===0?1/0:Math.abs(1/i),h=a===0?1/0:Math.abs(1/a),g=o===0?1/0:Math.abs(1/o),_=i===0?1/0:(i>0?c+1-t:t-c)*m,v=a===0?1/0:(a>0?l+1-n:n-l)*h,y=o===0?1/0:(o>0?u+1-r:r-u)*g,b=0;for(;b<=s;){if(e.isSolid(c,l,u))return{x:c,y:l,z:u,distance:b};_<=v&&_<=y?(c+=d,b=_,_+=m):v<=y?(l+=f,b=v,v+=h):(u+=p,b=y,y+=g)}return null}var x=8,S=40,C=5,w=10,T=new Set([`mobHurt`,`playerHurt`,`blocked`]),E=200,D=.25,O=class{sources=new Map;steps=new Map;hear(e,t,n){if(e.playerId===t.id){if(T.has(e.type))for(let[e,{isNear:t}]of this.sources)t&&this.sources.delete(e);return 1}let r=ee(e,t),i=r===`everywhere`?1:r?k(r,t):0;if(i===0)return 0;let a=r!==`everywhere`&&A(r,t)<C;return this.isTired(function(e){let t=j(e)&&`y`in e?`${e.x},${e.y},${e.z}`:`mobId`in e?e.mobId:`treeId`in e?e.treeId:e.playerId;return`${e.type} ${t}`}(e),n,a&&!j(e))?0:i}hearStep(e,t){let n=this.steps.get(e.id);return n&&A(n,e)<D?0:(this.steps.set(e.id,{x:e.x,y:e.y,z:e.z}),e.id===t.id?1:k(e,t))}isTired(e,t,n){let r=this.sources.get(e),i=r&&t-r.last<w?r.count+1:1;if(this.sources.set(e,{count:i,last:t,isNear:n}),this.sources.size>E)for(let[e,{last:n}]of this.sources)t-n>=w&&this.sources.delete(e);return i>(n?S:x)}};function k(e,t){return Math.max(0,1-A(e,t)/28)**2}var A=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),j=({type:e})=>e===`blockHit`||e===`blockBroken`||e===`blockPlaced`;function ee(e,{players:t,trees:n}){return`treeId`in e?n[e.treeId]??null:`y`in e?e:`cells`in e?e.cells.length>0?y(e.cells[0]):null:e.playerId===``?`everywhere`:t.find(({id:t})=>t===e.playerId)??null}var M=.5,te=.01,ne=class{context=null;output;noise;loudness=1;volume=1;setVolume(e){this.volume=e,this.context&&(this.output.gain.value=M*e)}unlock(){if(!this.context){this.context=new AudioContext,this.output=this.context.createGain(),this.output.gain.value=M*this.volume,this.output.connect(this.context.destination),this.noise=this.context.createBuffer(1,this.context.sampleRate*2,this.context.sampleRate);let e=this.noise.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;this.startWaves()}this.context.state!==`running`&&this.context.resume().catch(()=>{})}suspend(){this.context?.suspend().catch(()=>{})}swing(){this.playNoise({filter:`bandpass`,frequency:1400,seconds:.14,volume:.12})}blocked(e){e&&(this.playTone({type:`triangle`,from:2100,to:1900,seconds:.5,volume:.35}),this.playTone({type:`sine`,from:3150,to:3e3,seconds:.35,volume:.15})),this.playTone({type:`triangle`,from:320,to:120,seconds:.12,volume:.6})}cast(e){if(e===`bolt`)return this.playTone({type:`triangle`,from:1100,to:420,seconds:.14,volume:.22});if(e===`frost`)return this.playTone({type:`sine`,from:2400,to:1300,seconds:.3,volume:.2}),this.playNoise({filter:`highpass`,frequency:5e3,seconds:.25,volume:.15});this.playTone({type:`sawtooth`,from:e===`fire`?180:90,to:e===`fire`?60:240,seconds:.4,volume:.25}),this.playNoise({filter:`lowpass`,frequency:1100,seconds:.45,volume:.5})}burst(){this.playTone({type:`sine`,from:130,to:40,seconds:.35,volume:.6}),this.playNoise({filter:`lowpass`,frequency:900,seconds:.4,volume:.6})}draw(e){e&&this.playTone({type:`triangle`,from:1500,to:2600,seconds:.16,volume:.12}),this.playNoise({filter:`bandpass`,frequency:e?4200:900,seconds:.13,volume:.25})}chop(){this.playTone({type:`triangle`,from:260,to:90,seconds:.12,volume:.6}),this.playNoise({filter:`bandpass`,frequency:1900,seconds:.07,volume:.5})}dig(e){e&&this.playTone({type:`square`,from:950,to:420,seconds:.06,volume:.09}),this.playNoise({filter:`lowpass`,frequency:e?2600:900,seconds:.12,volume:.5})}knock(){this.playTone({type:`sine`,from:150,to:95,seconds:.09,volume:.6}),this.playNoise({filter:`lowpass`,frequency:420,seconds:.06,volume:.5})}button(){this.playTone({type:`square`,from:620,to:380,seconds:.05,volume:.12}),this.playTone({type:`sine`,from:160,to:110,seconds:.12,volume:.6},.05)}door(){this.playTone({type:`sine`,from:70,to:48,seconds:.9,volume:.7}),this.playNoise({filter:`lowpass`,frequency:380,seconds:.9,volume:.8}),this.playTone({type:`sine`,from:90,to:35,seconds:.25,volume:.8},.85)}breakBlock(){this.playTone({type:`sine`,from:170,to:55,seconds:.18,volume:.5}),this.playNoise({filter:`lowpass`,frequency:1500,seconds:.25,volume:.6})}treeCrack(){for(let e=0;e<6;e++)this.playNoise({filter:`bandpass`,frequency:700+e*130,seconds:.06,volume:.4},e*.13)}treeLanded(){this.playTone({type:`sine`,from:95,to:32,seconds:.5,volume:.9}),this.playNoise({filter:`lowpass`,frequency:700,seconds:.7,volume:.7})}jump(){this.playTone({type:`sine`,from:210,to:370,seconds:.12,volume:.12})}land(e){this.playNoise({filter:`lowpass`,frequency:420,seconds:.14,volume:Math.min(.7,e/24)})}footstep(){this.playNoise({filter:`lowpass`,frequency:520+Math.random()*260,seconds:.06,volume:.16})}place(){this.playTone({type:`sine`,from:140,to:200,seconds:.09,volume:.45}),this.playNoise({filter:`lowpass`,frequency:1100,seconds:.07,volume:.4})}dodge(){this.playNoise({filter:`bandpass`,frequency:700,seconds:.22,volume:.25})}hitMob(){this.playTone({type:`square`,from:210,to:95,seconds:.09,volume:.16}),this.playNoise({filter:`bandpass`,frequency:1200,seconds:.08,volume:.5})}mobDied(){this.playTone({type:`triangle`,from:420,to:60,seconds:.32,volume:.35}),this.playNoise({filter:`lowpass`,frequency:1800,seconds:.25,volume:.35})}mobAttack(){this.playTone({type:`sawtooth`,from:120,to:70,seconds:.2,volume:.18})}shark(){this.playTone({type:`triangle`,from:82,to:80,seconds:.3,volume:.6}),this.playTone({type:`triangle`,from:88,to:87,seconds:.35,volume:.7},.34)}roar(){this.playTone({type:`sawtooth`,from:90,to:46,seconds:.9,volume:.3}),this.playNoise({filter:`lowpass`,frequency:420,seconds:.9,volume:.5})}hurt(){this.playTone({type:`sawtooth`,from:300,to:110,seconds:.18,volume:.25}),this.playNoise({filter:`lowpass`,frequency:600,seconds:.16,volume:.6})}sizzle(){this.playNoise({filter:`highpass`,frequency:2800,seconds:.5,volume:.35})}shot(){this.playTone({type:`sine`,from:760,to:320,seconds:.25,volume:.2})}slam(){this.playTone({type:`sine`,from:110,to:28,seconds:.6,volume:1}),this.playNoise({filter:`lowpass`,frequency:500,seconds:.6,volume:.8})}chime(e){e.forEach((e,t)=>{this.playTone({type:`triangle`,from:e,to:e*.995,seconds:.45,volume:.28},t*.11)})}gloom(){this.playTone({type:`sawtooth`,from:98,to:73,seconds:1.1,volume:.22}),this.playTone({type:`sine`,from:65,to:49,seconds:1.4,volume:.5},.12)}playTone({type:e,from:t,to:n,seconds:r,volume:i},a=0){if(this.context?.state!==`running`||this.loudness<te)return;let o=this.context.currentTime+a,s=this.context.createOscillator();s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(n,o+r),s.connect(this.envelope(o,r,i)),s.start(o),s.stop(o+r)}playNoise({filter:e,frequency:t,seconds:n,volume:r},i=0){if(this.context?.state!==`running`||this.loudness<te)return;let a=this.context.currentTime+i,o=this.context.createBufferSource();o.buffer=this.noise;let s=this.context.createBiquadFilter();s.type=e,s.frequency.value=t,o.connect(s).connect(this.envelope(a,n,r)),o.start(a,Math.random(),n)}envelope(e,t,n){let r=this.context.createGain();return r.gain.setValueAtTime(Math.max(.002,n*this.loudness),e),r.gain.exponentialRampToValueAtTime(.001,e+t),r.connect(this.output),r}startWaves(){let e=this.context,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=380;let r=e.createGain();r.gain.value=.05;let i=e.createOscillator();i.frequency.value=.13;let a=e.createGain();a.gain.value=.03,i.connect(a).connect(r.gain),t.connect(n).connect(r).connect(this.output),t.start(),i.start()}},re=`voxel-isle.volume`,N=10,ie=class{level=N;muted=!1;constructor(){try{let e=JSON.parse(localStorage.getItem(re)??`null`);Number.isInteger(e?.level)&&(this.level=Math.min(N,Math.max(0,e.level))),this.muted=e?.muted===!0}catch{}}get value(){return this.muted?0:this.level/N}change(e){this.muted&&e>0?this.muted=!1:this.level=Math.min(N,Math.max(0,this.level+e)),e>0&&(this.level||=1),this.save()}toggle(){this.value===0?(this.muted=!1,this.level||=N/2):this.muted=!0,this.save()}save(){try{localStorage.setItem(re,JSON.stringify({level:this.level,muted:this.muted}))}catch{}}};function ae({userAgent:e,touch:t,finePointer:n,xboxInput:r}){return r||/Xbox|Windows/.test(e)?!1:/iPhone|iPod|Android.*Mobile/.test(e)?!0:t&&!n}var oe=25;function P(e,t,n){return{clock:oe,rng:e,nextId:1,spawnTimer:5,mobs:[],designs:[],shots:[],blows:[],shrines:t.map((e,t)=>({id:t,...e,state:`dormant`})),altar:n,checkpoints:[],puzzles:[],bossesDefeated:0,story:null,scars:[]}}function F(e){e.rng=e.rng+0x6d2b79f5>>>0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function se(e,[t,n]){return Math.round(t+(F(e)+F(e))/2*(n-t))}function ce(e,t,n,r,i){let a=Math.floor(t.x),o=Math.floor(t.y),s=Math.floor(t.z),c=null,l=1/0;for(let u=o-r;u<=o+r;u++)for(let r=s-n;r<=s+n;r++)for(let o=a-n;o<=a+n;o++){if(e.get(o,u,r)!==i)continue;let a=Math.hypot(o+.5-t.x,u+.5-t.y,r+.5-t.z);a<=n&&a<l&&(c={x:o,y:u,z:r},l=a)}return c}var le=[10,18,30,36],ue=[`stoneSword`,`runeSword`,`golemBlade`];function de({hand:e,weapon:t,pick:n},r=e){return r===`weapon`&&t>0?ue[t-1]:n>0?`pick`:`axe`}function fe(e){return ue.some(t=>t===e)}function pe(e,t){(t===`tool`||e.weapon>0)&&(e.hand=t)}function me({hand:e,weapon:t}){return le[e===`weapon`?t:0]}var he=[1,.72,.5],ge=[{id:`stoneSword`,gear:`weapon`,level:1,cost:{wood:10,stone:15}},{id:`pick`,gear:`pick`,level:1,cost:{wood:10,stone:5}},{id:`woodArmor`,gear:`armor`,level:1,cost:{wood:25,essence:5}},{id:`runeSword`,gear:`weapon`,level:2,cost:{stone:30,essence:20}},{id:`stoneArmor`,gear:`armor`,level:2,cost:{stone:30,essence:25}}];function _e(e,t){return e[t.gear]>=t.level?`owned`:e[t.gear]<t.level-1?`locked`:ve(e,t.cost)?`ready`:`poor`}function ve(e,t){return Object.entries(t).every(([t,n])=>e.inventory[t]>=n)}function ye(e,t){for(let[n,r]of Object.entries(t))e.inventory[n]-=r}var be=4;function xe(e,t){return ce(e.world,{x:t.x,y:t.y+.5,z:t.z},be,2,J.Flame)!==null}var Se=2.5;function I(e,t){e.energy=Math.min(100,e.energy+t)}var Ce=e=>I(e,Se*o),we=[`health`,`strength`,`fitness`,`gathering`],Te=[10,20,35,55,80];function L(e,t){return Te[e.skills[t]]??null}var Ee=({skills:e})=>1+we.reduce((t,n)=>t+e[n],0),R=({skills:e})=>100+20*e.health,z=({skills:e})=>1+.15*e.strength,et=({skills:e})=>1+.3*e.fitness,tt=({skills:e})=>1-.12*e.fitness,nt=e=>1+.05*(e-1),rt=({skills:e})=>.2*e.gathering;function it(e,t,n,r=``){for(let i of e.players.values())(i.respawnIn<=0&&Math.hypot(i.x-n.x,i.z-n.z)<30||i.id===r)&&(i.inventory.essence+=t)}var at=1.5,ot=2.6,st=30,ct=.4,lt=.5,ut=60;function dt(e,t){if(e.respawnIn>0||e.boat>=0)return null;let n=null,r=ot;for(let i of t){if(!i.down||i.id===e.id||Math.abs(i.y-e.y)>s.height)continue;let t=Math.hypot(i.x-e.x,i.z-e.z);t>=r||(n=i,r=t)}return n}function ft({adventure:e,players:t}){for(let n of e.mobs){if(!oc(n)||n.health>=n.maxHealth||n.health<=0)continue;let e=[...t.values()].filter(e=>Math.hypot(e.x-n.x,e.z-n.z)<ut);e.length===0||e.some(e=>e.respawnIn<=0)||(n.health=n.maxHealth,n.calls=0)}}var pt=.5,mt={oak:{trunkHeight:3.5,health:4,wood:5},pine:{trunkHeight:4.5,health:4,wood:6},birch:{trunkHeight:4,health:3,wood:4}},ht=pt/2;function gt(e,t){let n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}function _t(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=t.y+s.eyeHeight,o=b(e,t.x,a,t.z,r,0,i,c.shoulder+.25),l=o?Math.max(0,o.distance-.25):c.shoulder;return{x:t.x+r*l,y:a,z:t.z+i*l}}function vt(e,t,n,r){let i=_t(e.world,t,n),a=gt(n,r),o=b(e.world,i.x,i.y,i.z,a.x,a.y,a.z,c.reach),s=o?o.distance:c.reach,l=null;for(let n of e.trees){if(n.health<=0||Math.abs(n.x-t.x)>6||Math.abs(n.z-t.z)>6)continue;let e=yt(i,a,n);e!==null&&e<s&&(s=e,l=n)}if(l)return{type:`tree`,tree:l};let u=r>-.6?function(e,t,n,r){let i=null,a=r;for(let r of e.trees){if(r.health<=0||Math.abs(r.y-t.y)>2)continue;let e=r.x-t.x,o=r.z-t.z,s=Math.hypot(e,o);if(s>=a)continue;let c=s<1.4?.3:.8;(e*-Math.sin(n)+o*-Math.cos(n))/s<c||(i=r,a=s)}return i}(e,t,n,Math.min(2.4,s)):null;return u?{type:`tree`,tree:u}:o&&_(o.x,o.y,o.z)?{type:`block`,x:o.x,y:o.y,z:o.z}:null}function yt(e,t,n){let r=-1/0,i=1/0,a=(e,t,n,a)=>{if(t===0){(e<n||e>a)&&(i=-1/0);return}let o=(n-e)/t,s=(a-e)/t;r=Math.max(r,Math.min(o,s)),i=Math.min(i,Math.max(o,s))};return a(e.x,t.x,n.x-.45,n.x+.45),a(e.y,t.y,n.y,n.y+mt[n.kind].trunkHeight),a(e.z,t.z,n.z-.45,n.z+.45),r>i||i<0?null:r>=0?r:(n.x-e.x)*t.x+(n.z-e.z)*t.z>0?0:null}var bt=[{id:`bolt`,energy:0,wait:.55,xp:0,damage:[7,11]},{id:`frost`,energy:25,wait:.7,xp:15,damage:[10,16]},{id:`fire`,energy:40,wait:.9,xp:30,damage:[34,50]},{id:`wave`,energy:50,wait:1,xp:45,damage:[18,28]}],xt=bt.filter(e=>e.xp>0),St=34,Ct={bolt:26,frost:22,fire:19};function wt(e,t){return e.spells.includes(t.id)?`owned`:e.inventory.essence>=t.xp?`ready`:`poor`}var Tt=(e,t)=>e.spells.includes(t.id)&&e.energy>=t.energy;function Et(e,t,n){let r=Math.hypot(n.x,n.y,n.z)||1;return b(e.world,t.x,t.y,t.z,n.x/r,n.y/r,n.z/r,r)===null}var en=.6,tn={share:.4,burns:3,every:1,forgetAfter:5},nn=2.5,rn=6,an=1.5,on=.15,sn=4,cn=[`slime`,`wisp`,`custom`],ln=7.5,un=9.5,dn=16,fn=14,pn=2.4;function mn(e,t,n,r,i){if(e.respawnIn>0||e.risen>0||e.dodge>0||e.hurt>0)return!1;if(hn(e,Math.max(1,Math.round(t*he[e.armor])),n,!1,i))return!0;if(r>0){let t=e.x-n.x,i=e.z-n.z,a=Math.hypot(t,i)||1;e.vx=t/a*r*1.6,e.vz=i/a*r*1.6,e.vy=Math.max(e.vy,r*.8),e.onGround=!1}return!0}function hn(e,t,n,r,i){return e.health=Math.max(0,e.health-t),e.hurt=en,e.calm=0,i.push({type:`playerHurt`,playerId:e.id,amount:t,x:n.x,z:n.z,...r&&{lava:r}}),e.health>0?!1:(e.respawnIn=4,e.helpLeft=12,e.rescue=0,delete e.burns,e.swing=e.guard=-1,e.vx=e.vz=0,i.push({type:`playerDied`,playerId:e.id,...r&&{lava:r}}),!0)}function gn(e,t,n,r,i,a,o=7){if(t.health<=0||t.action===`rise`||t.action===`asleep`)return;let s=t.action===`stunned`?Math.round(n*an):n;t.health=Math.max(0,t.health-s);let{x:c,y:l,z:u}=t;if(a.push({type:`mobHurt`,playerId:r,mobId:t.id,amount:s,x:c,y:l+B(t).height*.6,z:u}),!uc(t)&&s>=t.maxHealth*on){let e=c-i.x,n=u-i.z,r=Math.hypot(e,n)||1;t.vx=e/r*o,t.vz=n/r*o,!cc(t)&&!lc(t)&&(t.vy=Math.max(t.vy,4)),t.action!==`stunned`&&(t.action=t.kind===`husk`?`recover`:`idle`,t.time=t.kind===`husk`?.3:0,t.cooldown=Math.max(t.cooldown,.5))}t.health>0||(a.push({type:`mobDied`,playerId:r,...ol(t)}),it(e,hc(t).essence,t,r))}function _n(e,t){let n=Math.round(me(e)*z(e));return cn.includes(t.kind)||t.level===1?n:Math.min(n,Math.ceil(t.maxHealth/sn))}function vn(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a);return o-n>nn||t.y>e.y+s.height+1.5||t.y+r<e.y-1.2?!1:o<n+.5||(i*-Math.sin(e.yaw)+a*-Math.cos(e.yaw))/o>.5}function yn({adventure:e},t){let n=({x:e,y:n,z:r})=>Math.hypot(e-t.x,n-t.y,r-t.z)<rn;return t.hand===`tool`&&!e.mobs.some(e=>e.health>0&&n(e))&&!e.shots.some(e=>e.returnedBy===null&&n(e))}var bn=(e,t)=>yn(e,t)?nt(Ee(t))*(t.pick>0?u.pickPace:1):1;function xn(e,t,n,r){let i=null,a=24;for(let n of e.adventure.mobs){let e=Math.hypot(n.x-t.x,n.z-t.z);n.health<=0||e>=a||(i=n,a=e)}let o=Math.max(.1,a/dn);t.vx=i?(i.x-t.x)/o+i.vx:-t.vx,t.vy=i?(i.y+B(i).height/2-t.y)/o+i.vy:-t.vy,t.vz=i?(i.z-t.z)/o+i.vz:-t.vz,Object.assign(t,{returnedBy:n.id,damage:Math.max(30,t.damage),life:4}),r.push({type:`shotReturned`,playerId:n.id,kind:t.kind,x:t.x,y:t.y,z:t.z})}function Sn(e,t,n,r,i,a){let o=r.x-n.x,s=r.y-n.y,c=r.z-n.z,l=Math.hypot(o,s,c)||1,u=t===`rock`?Math.min(1.5,Math.max(.55,l/15)):l/(t===`orb`?ln:un);e.adventure.shots.push({id:e.adventure.nextId++,kind:t,...n,vx:o/u,vz:c/u,vy:s/u+(t===`rock`?fn*u/2:0),life:4,damage:i,returnedBy:null}),a.push({type:`shotFired`,playerId:``,kind:t,...n})}var Cn={exact:.2,grace:.2,rest:.45,through:.25,speed:.5},wn=25,Tn=1.8,En=(e,{x:t,z:n})=>Math.hypot(t-e.x,n-e.z)<e.radius;function er(e,t,n,r){if(t.respawnIn>0||t.risen>0||t.hurt>0)return;let i={mobId:null,shot:null,...n,playerId:t.id,wait:Cn.grace},{blows:a}=e.adventure;a.some(e=>e.playerId===t.id&&e.mobId!==null&&e.mobId===i.mobId)||tr(e,t,i,r)||a.push(i)}function tr(e,t,n,r){if(n.counters.includes(`dodge`)&&t.dodge>0||n.area&&!En(n.area,t))return!0;if(t.guard<0||!n.counters.includes(`block`)||!function(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);return i<.5||(-Math.sin(e.yaw)*n-Math.cos(e.yaw)*r)/i>.2}(t,n))return!1;if(t.guard>Cn.exact)return r.push({type:`blocked`,playerId:t.id,exact:!1,x:t.x,y:t.y+1.1,z:t.z}),mn(t,n.amount*Cn.through,n,n.push*.3,r),!0;t.hurt=Math.max(t.hurt,.35),I(t,wn),r.push({type:`blocked`,playerId:t.id,exact:!0,x:t.x,y:t.y+1.1,z:t.z});let i=e.adventure.mobs.find(e=>e.id===n.mobId);return n.shot?(xn(e,n.shot,t,r),e.adventure.shots.includes(n.shot)||e.adventure.shots.push(n.shot)):i&&(V(i,`stunned`),i.cooldown=Tn),!0}var nr=450;function rr(e){return e%nr>=300}function ir(e){return Math.floor(e/nr)+1}function ar(e){let t=e%nr;return t<300?t/300*Math.PI:Math.PI+(t-300)/150*Math.PI}function or(e){return Math.min(1,Math.max(0,(Math.sin(ar(e))+.12)/.4))}var sr={biped:{least:.8,usual:1.8,most:6,halfWidth:.18},quadruped:{least:.6,usual:1.5,most:4,halfWidth:.4},flyer:{least:.5,usual:1.2,most:4,halfWidth:.4},slime:{least:.4,usual:.8,most:4,halfWidth:.55},giant:{least:3,usual:4.4,most:8,halfWidth:.25}},cr={spitter:{name:`spitter`,body:`quadruped`,size:1.6,health:[180,230],damage:[14,20],speed:2.9,essence:6,attacks:[`breath`,`swipe`,`fireball`],colors:{body:9190190,trim:3810850,eyes:0xffc23c},boxes:[{on:`head`,at:[.35,.6,-.3],size:[.16,.5,.16],color:0xe0dcc8,both:!0},{on:`body`,at:[0,.6,.3],size:[.12,.35,.18],color:3810850},{on:`body`,at:[0,.62,0],size:[.12,.45,.18],color:3810850},{on:`body`,at:[0,.6,-.3],size:[.12,.35,.18],color:3810850}]},knight:{name:`knight`,body:`biped`,size:2.1,health:[220,280],damage:[16,22],speed:3.2,essence:6,attacks:[`swipe`,`smash`],colors:{body:7173763,trim:3488582,eyes:0xff5a3c},boxes:[{on:`head`,at:[0,.75,-.05],size:[.2,.5,1],color:0xa8323a},{on:`body`,at:[.62,.42,0],size:[.4,.3,1.3],color:9279397,both:!0},{on:`hand`,at:[0,0,2.6],size:[.35,.8,4.4],color:0xc3ccd6},{on:`hand`,at:[0,0,.5],size:[1.6,.5,.4],color:3488582}]},drake:{name:`drake`,body:`flyer`,size:1.2,health:[150,190],damage:[13,19],speed:4.4,essence:7,attacks:[`dive`,`fireball`],colors:{body:4160860,trim:2379837,eyes:0xffd24a},boxes:[{on:`head`,at:[.3,.6,-.4],size:[.16,.3,.6],color:0xe0dcc8,both:!0}]}},lr=Math.ceil(i);function ur(e,t,n,r){let i=Math.floor(t),a=Math.floor(r);for(let t=Math.floor(n+.1);!e.isSolid(i,t,a);t--)if(t<lr||b6(e.get(i,t,a)))return!0;return!1}function dr(e,t,n,r){let i=n=>e.get(Math.floor(t),n,Math.floor(r)),a=n=>!e.isSolid(Math.floor(t),n,Math.floor(r)),o=Math.max(lr,Math.floor(n));for(;b6(i(o));)o++;for(let e=0;e<4&&!a(o);e++)o++;if(!a(o))return null;for(;o>lr&&a(o-1)&&!b6(i(o-1));)o--;return o}function fr(e,t,n){let r=e.surfaceHeight(Math.floor(t),Math.floor(n));return Math.max(r,e.liquidSurface(Math.floor(t),r,Math.floor(n)))}function pr(e,{x:t,y:n,z:r},i){let a=null,o=null,s=64;for(let c=0;c<=s;c++)for(let[l,u]of mr(c)){let c=Math.hypot(l,u);if(c>=s)continue;let d=Math.floor(t)+l+.5,f=Math.floor(r)+u+.5;if(d<1||f<1||d>255||f>255)continue;let p=dr(e,d,n,f)??e.surfaceHeight(Math.floor(d),Math.floor(f)),m={x:d,y:p,z:f};!ur(e,d,p,f)&&i(m)&&([[2,0],[-2,0],[0,2],[0,-2]].some(([t,n])=>ur(e,d+t,p,f+n))?a??=m:(o=m,s=c))}return o??a}function*mr(e){e===0&&(yield[0,0]);for(let t=-e;t<e;t++)yield[t,-e],yield[e,t],yield[-t,e],yield[-e,-t]}var hr={half:.42,height:.75};function gr(e,t,n,r,i,a){let o=i+hr.half;for(let i of e.objects.values())if(i.kind===`chest`&&Math.abs(i.x-t)<o&&Math.abs(i.z-r)<o&&n<i.y+hr.height&&n+a>i.y)return!0;return!1}var _r=i-.3,vr=.1;function yr(e,t,n,r,i=s){let a=i.halfWidth;if(n<0)return!0;let o=Math.floor(t+a),c=Math.floor(n+i.height),l=Math.floor(r+a);for(let i=Math.floor(n);i<=c;i++)for(let n=Math.floor(r-a);n<=l;n++)for(let r=Math.floor(t-a);r<=o;r++)if(e.world.isSolid(r,i,n))return!0;let u=a+ht;for(let a of e.trees)if(!(a.health<=0)&&Math.abs(a.x-t)<u&&Math.abs(a.z-r)<u&&n<a.y+mt[a.kind].trunkHeight&&n+i.height>a.y)return!0;return gr(e,t,n,r,a,i.height)}function br(e,t,n,r,i){let a=t[r],o=i=>!yr(e,r===`x`?i:t.x,r===`y`?i:t.y,r===`z`?i:t.z,n);if(o(a+i))return t[r]=a+i,!1;let s=0,c=1;for(let e=0;e<8;e++){let e=(s+c)/2;o(a+i*e)?s=e:c=e}return t[r]=a+i*s,!0}function xr(e,t,n,r,i,a){if(i===0)return;let o=t[r],c=m(e,r,o,o+i),l=c===o+i?i:c-o;if(l!==i&&(t[r===`x`?`vx`:`vz`]=0),l===0||!br(e,t,n,r,l))return;let u=r===`x`?o+l:t.x,d=r===`z`?o+l:t.z;if(a&&!yr(e,r===`x`?u:u+t.vx*vr,t.y,r===`z`?d:d+t.vz*vr,n))return;let f=t.y+s.stepHeight;a&&!yr(e,t.x,f,t.z,n)&&!yr(e,u,f,d,n)?(t.x=u,t.z=d,t.y=f,br(e,t,n,`y`,-s.stepHeight)):r===`x`?t.vx=0:t.vz=0}function Sr(e,t,n,r=s){let i=t.onGround||t.inWater;xr(e,t,r,`x`,t.vx*n,i),xr(e,t,r,`z`,t.vz*n,i);let a=t.vy<=0,o=br(e,t,r,`y`,t.vy*n);t.onGround=o&&a,o&&(t.vy=0)}var Cr={shark:{draft:.95,depth:1.5},nessie:{draft:2.2,depth:2.8}},wr=Math.floor(i);function Tr(e,t,n,r){let i=Math.floor(t),a=Math.floor(r),o=t=>{let n=e.get(i,t,a);return n===J.Water||n===J.Air&&t<=wr},s=Math.floor(n);for(e.isSolid(i,s,a)&&(s=e.surfaceHeight(i,a));s>wr&&e.get(i,s,a)===J.Air;)s--;if(!o(s))return null;let c=e.liquidSurface(i,s,a);if(e.get(i,Math.floor(c),a)===J.Lava)return null;let l=s;for(;o(l-1);)l--;return{surface:c,depth:c-l}}function Er(e,t,n,r,i){let a=Tr(e.world,n,r,i),{draft:o,depth:s}=Cr[t];if(!a||a.depth<s)return null;let{surface:c}=a,l=B({kind:t}),{halfWidth:u}=l;for(let t of[-u,0,u])for(let r of[-u,0,u]){let a=Tr(e.world,n+t,c-.1,i+r);if(!a||a.depth<s||Math.abs(a.surface-c)>.5)return null}return yr(e,n,c-o,i,l)?null:{x:n,y:c,z:i}}function ei(e,t,{x:n,y:r,z:i},a=64){let o=Er(e,t,n,r,i);if(o)return o;let s=null,c=a;for(let a=0;a<=c;a++)for(let[o,l]of mr(a)){let a=Math.hypot(o,l);if(a>=c)continue;let u=Er(e,t,Math.floor(n)+o+.5,r,Math.floor(i)+l+.5);u&&(s=u,c=a)}return s}var ti={swipe:{windup:.55,recover:.65,from:0,to:1,power:1,counters:[`block`,`dodge`]},smash:{windup:.95,recover:1.1,from:0,to:1.3,power:1.7,counters:[`dodge`]},slam:{windup:1.35,recover:1.1,from:0,to:2.2,power:1.2,counters:[`dodge`]},charge:{windup:.9,recover:1.4,from:4,to:16,power:1.2,counters:[`dodge`]},dive:{windup:.8,recover:1.7,from:2,to:16,power:1.1,counters:[`block`,`dodge`]},breath:{windup:.85,recover:.9,from:0,to:5,power:.6,counters:[`block`,`dodge`]},orb:{windup:.7,recover:.4,from:3,to:18,power:.8,counters:[`block`,`dodge`],returns:!0},volley:{windup:.95,recover:.8,from:3,to:16,power:.6,counters:[`block`,`dodge`],returns:!0},fireball:{windup:.85,recover:.6,from:4,to:20,power:1.2,counters:[`block`,`dodge`],returns:!0},rock:{windup:.95,recover:.8,from:5,to:24,power:1,counters:[`block`,`dodge`]},summon:{windup:1.4,recover:.6,from:0,to:30,power:0,counters:[]}};Object.keys(ti);var ni=e=>ti[e],ri=.55,ii=.3,ai=.8,oi=3.4,si={reach:3.4,speed:7.5,turnRate:2.4,halfWidth:.95,seatY:_r+.25,passengerAhead:1.25,seats:2};function ci(e,t,n){let r=si.halfWidth;for(let a=Math.floor(n-r);a<=Math.floor(n+r);a++)for(let n=Math.floor(t-r);n<=Math.floor(t+r);n++)for(let t=Math.floor(_r);t<=Math.floor(i+s.height);t++)if(e.world.isSolid(n,t,a))return!1;return!yr(e,t,si.seatY,n)}function li(e){return{x:e.x-Math.sin(e.facing)*si.passengerAhead,z:e.z-Math.cos(e.facing)*si.passengerAhead}}function ui(e,t,n,r){t.seat=pi(e,n.id).length,t.boat=n.id,t.checkpoint=null,t.vx=t.vy=t.vz=0,Object.assign(t,t.seat===0?{x:n.x,z:n.z}:li(n),{y:si.seatY,facing:n.facing}),r.push({type:`boarded`,playerId:t.id,objectId:n.id})}function di(e,t,n){let r=e.objects.get(t.boat);fi(e,t),r&&(Object.assign(t,function(e,t){let n=null,r=4.5;for(let i=-4;i<=4;i++)for(let a=-4;a<=4;a++){let o=Math.floor(t.x)+a+.5,s=Math.floor(t.z)+i+.5,c=Math.hypot(o-t.x,s-t.z),l=e.world.surfaceHeight(Math.floor(o),Math.floor(s))+.01;c>=r||l<6.8||l>9.8||yr(e,o,l,s)||(n={x:o,y:l,z:s},r=c)}if(n)return n;let a=i-1.2;for(let n of[1,-1]){let r=t.x+Math.cos(t.facing)*1.7*n,i=t.z-Math.sin(t.facing)*1.7*n;if(!yr(e,r,a,i))return{x:r,y:a,z:i}}return{x:t.x,y:si.seatY,z:t.z}}(e,r)),t.fallFrom=t.y,n.push({type:`boatLeft`,playerId:t.id,objectId:r.id,x:r.x,z:r.z,facing:r.facing}))}function fi(e,t){let n=pi(e,t.boat).filter(e=>e!==t);t.boat=-1,t.seat=0,t.vx=t.vy=t.vz=0,n.forEach((e,t)=>e.seat=t)}function pi(e,t){return[...e.players.values()].filter(e=>e.boat===t).sort((e,t)=>e.seat-t.seat)}var mi=400,hi=20;function gi(e,{x:t,y:n,z:r,yaw:a,pitch:o}){let s=gt(a,o),c=e=>({x:t+s.x*e,y:n+s.y*e,z:r+s.z*e}),l=0;for(let t=c(0);l<mi&&e.isSolid(Math.floor(t.x),Math.floor(t.y),Math.floor(t.z));t=c(l))l+=.5;let u=c(l),d=b(e,u.x,u.y,u.z,s.x,s.y,s.z,mi),f=u.y>6.8&&s.y<0?(u.y-i)/-s.y:1/0,p=Math.min(d?.distance??1/0,f);return p<mi?l+p:mi}function _i({x:e,y:t,z:n,yaw:r,pitch:i},a){let o=gt(r,i);return{x:e+o.x*a,y:t+o.y*a,z:n+o.z*a}}function vi(e,t){let n=gi(e,t);return n<mi?_i(t,n):{x:t.x-Math.sin(t.yaw)*hi,y:t.y,z:t.z-Math.cos(t.yaw)*hi}}function yi(e,t){let n=gi(e,t);return n<mi?_i(t,n-.05):null}function bi(e,t,n){let r=p(e),i=Math.min(r.maxX,Math.max(r.minX,n.x)),a=Math.min(r.maxZ,Math.max(r.minZ,n.z)),o=n.y-s.eyeHeight;if(yr(e,i,o,a))for(o=e.world.surfaceHeight(Math.floor(i),Math.floor(a))+.01;o<64&&yr(e,i,o,a);)o+=.5;Object.assign(t,{x:i,y:o,z:a,vx:0,vy:0,vz:0,yaw:n.yaw,facing:n.yaw,onGround:!1,inWater:!1,ledge:0,jumpWaits:0,swing:-1,dodge:0,fallFrom:o,softFall:!0,checkpoint:null}),t.respawnIn>0&&Object.assign(t,{respawnIn:0,helpLeft:0,rescue:0,health:R(t)}),e.players.set(t.id,t)}function xi(e,t,n,r,i){let a=e.world.get(t,n,r);if(C3(a)||a===J.Door)return;let o=v(t,n,r);e.adventure.scars.push([o,a]),e.damage.delete(o),e.world.set(t,n,r,J.Air),i.push({type:`blockBroken`,playerId:``,x:t,y:n,z:r,block:a})}var Si=32,Ci=(e,{halfWidth:t,height:n},r,i,a)=>e.x+t>r&&e.x-t<r+1&&e.z+t>a&&e.z-t<a+1&&e.y+n>i&&e.y<i+1;function wi(e,t,n,r){return[...e.players.values()].some(e=>Ci(e,s,t,n,r))||e.adventure.mobs.some(e=>Ci(e,B(e),t,n,r))||gr(e,t+.5,n,r+.5,.5,1)}var Ti={windup:1.45,radius:6},Ei=2.6,ea=11,ta=60;function na({adventure:e},{x:t,z:n}){let r=e=>Math.hypot(e.x-t,e.z-n);return e.mobs.filter(e=>oc(e)&&e.action!==`asleep`&&r(e)<ta).sort((e,t)=>r(e)-r(t))[0]}var ra=45,ia=8,aa=new Set([J.Bedrock,J.Flame,J.Shrine,J.ShrineLit,J.Altar,J.Door]),oa=.6;function sa(e,t,n,r=!1,i=2){let{adventure:a}=e;if(a.mobs.some(e=>e.kind===`golem`))return null;let o=wc(e,`golem`,t.x+.5,t.z+.5,t.y+1,i);return r&&a.bossesDefeated===0&&(o.maxHealth*=oa),o.maxHealth*=(1+.6*(Math.max(1,e.players.size)-1))*(1+.35*a.bossesDefeated),o.health=o.maxHealth=Math.round(o.maxHealth),r&&(o.wokenByPlayers=!0),V(o,`rise`),n.push({type:`bossSpawned`,playerId:``}),o}function ca(e,t,n){let r=Ec(e,t,ra);if(t.stuck=r?0:t.stuck+o,t.wokenByPlayers&&t.stuck>ia){t.health=0,n.push({type:`mobGone`,playerId:``,...ol(t)},{type:`bossGone`,playerId:``});return}let i=t.health<t.maxHealth/2,a=i?.72:1,s=r?hl(t,r):null,c={x:0,z:0};switch(t.action){case`rise`:t.time>Ei&&V(t,`walk`);break;case`slam`:s&&t.time<.6&&ml(t,s.x,s.z,5),t.time>=Ti.windup&&(ua(e,t,n),la(t,i?.8:1.2));break;case`throw`:s&&ml(t,s.x,s.z),r&&t.time>=.95*a&&(Sn(e,`rock`,{x:t.x-Math.sin(t.facing)*1.6,y:t.y+4.6,z:t.z-Math.cos(t.facing)*1.6},{x:r.x+r.vx*.4,y:r.y+.5,z:r.z+r.vz*.4},gc(e,t,.8),n),la(t,i?.5:.9));break;case`aim`:s&&(ml(t,s.x,s.z,8),t.dirX=s.x,t.dirZ=s.z),t.time>=.9*a&&(n.push({type:`mobAttack`,playerId:``,...ol(t)}),V(t,`charge`));break;case`charge`:c={x:t.dirX*ea,z:t.dirZ*ea};for(let r of e.players.values())Math.hypot(r.x-t.x,r.z-t.z)<1.9&&r.y<t.y+4&&r.y>t.y-2&&er(e,r,{amount:gc(e,t,.9),x:t.x,z:t.z,push:9,mobId:t.id,counters:[`dodge`]},n);t.time>1.15&&la(t,i?1:1.5);break;case`recover`:t.cooldown===0&&V(t,`walk`);break;default:if(!s||(ml(t,s.x,s.z,5),c={x:s.x*nc.golem.speed*(i?1.35:1),z:s.z*nc.golem.speed*(i?1.35:1)},t.calls<2&&t.health<t.maxHealth*(t.calls===0?.6:.3)&&(t.calls++,da(e,t)),t.time<.5*a))break;if(s.distance<3.4)V(t,`slam`),n.push({type:`mobAttack`,playerId:``,...ol(t)});else if(t.time>1.1*a&&s.distance<ra){let n=F(e.adventure);s.distance>16||n<.5?V(t,`throw`):n<.85?V(t,`aim`):t.time=.6*a}}pl(t,c.x===0?0:c.x,c.z===0?0:c.z,1,t.action===`charge`?14:6),Math.hypot(c.x,c.z)>.1&&fa(e,t,c,n),dl(e,t)}function la(e,t){V(e,`recover`),e.cooldown=t}function ua(e,t,n){let r={x:t.x,z:t.z,radius:Ti.radius};n.push({type:`slam`,playerId:``,y:t.y,...r});for(let i of e.players.values()){let a=i.y-t.y;En(r,i)&&a>-3&&a<nc.golem.height&&er(e,i,{amount:gc(e,t),x:t.x,z:t.z,push:8,mobId:t.id,counters:[`dodge`],area:r},n)}}function da(e,t){for(let n=0;n<3;n++){let r=n/3*Math.PI*2+t.facing,i=wc(e,`slime`,t.x+Math.cos(r)*4,t.z+Math.sin(r)*4,void 0,t.level);i&&Object.assign(i,{stays:!1,...t.home&&{home:t.home}})}}function fa(e,t,n,r){let{halfWidth:i,height:a}=B(t),o=Math.hypot(n.x,n.z),s=t.x+n.x/o*.5,c=t.z+n.z/o*.5;for(let n=Math.floor(t.y+1.05);n<=Math.floor(t.y+a+1);n++)for(let a=Math.floor(Math.min(c,t.z)-i);a<=Math.floor(Math.max(c,t.z)+i);a++)for(let o=Math.floor(Math.min(s,t.x)-i);o<=Math.floor(Math.max(s,t.x)+i);o++){let t=e.world.get(o,n,a);t!==J.Air&&!aa.has(t)&&xi(e,o,n,a,r)}let l=i+ht+.3;for(let i of e.trees)i.health<=0||Math.abs(i.x-s)>l||Math.abs(i.z-c)>l||i.y>t.y+a||i.y+mt[i.kind].trunkHeight<t.y||(i.health=0,i.felledAt=e.adventure.clock,r.push({type:`treeFelled`,playerId:``,treeId:i.id,dirX:n.x/o,dirZ:n.z/o}))}var pa={forgetAfter:8,shark:{first:[10,20],next:[14,20],most:6,from:12,to:18,leavesAfter:3,circle:6,circling:[2,4],windup:.9,dart:.95,dartSpeed:9.5,retreat:1.6},nessie:{after:60,from:11,to:15,leavesAfter:9,perPlayer:.5,near:7,far:11,throwsTo:22,windup:1.4,throwEvery:.2,rockPower:.8,whipWindup:1.1,whipReach:4.6,whipPower:1.3,rest:2.4,angryRest:1.5}},ma=`Loch Nesska`,ha=1.9,ga=2.9,_a=2.4,va=2.5,ya=2.2,ba=12,xa=(e,t)=>t.inWater&&t.boat<0&&t.respawnIn<=0&&!e.world.inLava(t);function Sa(e,t){let{mobs:n}=e.adventure,r=[...e.players.values()].filter(t=>xa(e,t)).length,i=n.filter(e=>e.kind===`shark`&&!e.stays).length;if(n.length>=40||i>=Math.min(pa.shark.most,r+1)||na(e,t))return!1;let a=Ta(e,t,`shark`,pa.shark.from,pa.shark.to),o=a&&wc(e,`shark`,a.x,a.z,a.y);return o?(o.stays=!1,o.y=Math.max(a.y-Tr(e.world,a.x,a.y,a.z).depth,o.y-1.5),!0):!1}function Ca(e,t,n){if(e.adventure.mobs.length>=40||na(e,t))return!1;let r=Ta(e,t,`nessie`,pa.nessie.from,pa.nessie.to),i=r&&wa(e,r,n);return i&&(i.stays=!1),!!i}function wa(e,t,n,r=2){if(e.adventure.mobs.some(({kind:e})=>e===`nessie`))return null;let i=wc(e,`nessie`,t.x,t.z,t.y,r);return i?(i.health=i.maxHealth=Math.round(i.maxHealth*(1+pa.nessie.perPlayer*(Math.max(1,e.players.size)-1))),V(i,`rise`),n.push({type:`bossSpawned`,playerId:``,name:ma}),i):null}function Ta(e,t,n,r,i){for(let a=0;a<ba;a++){let a=F(e.adventure)*Math.PI*2,o=r+F(e.adventure)*(i-r),s=t.x+Math.cos(a)*o,c=t.z+Math.sin(a)*o;if(m(e,`x`,t.x,s)!==s||m(e,`z`,t.z,c)!==c)continue;let l=Er(e,n,s,t.y+1,c);if(l&&Ea(e,n,l,t))return l}return null}function Ea(e,t,n,r){let i=Math.hypot(r.x-n.x,r.z-n.z),a=t===`nessie`?pa.nessie.near:2;for(let o=1;o<i-a;o++){let a=o/i;if(!Er(e,t,n.x+(r.x-n.x)*a,n.y,n.z+(r.z-n.z)*a))return!1}return!0}function eo(e,t,n){if((e.tick+t.id)%30==0&&!Er(e,t.kind,t.x,t.y+Cr[t.kind].draft,t.z)){let r=ei(e,t.kind,{x:t.x,y:t.y+Cr[t.kind].draft,z:t.z},t.stays?void 0:8);if(!r||!lo(t,r.x,r.z))return sl(t,n);Object.assign(t,{x:r.x,y:r.y-Cr[t.kind].draft,z:r.z,vx:0,vy:0,vz:0})}t.action===`stunned`?(pl(t,0,0,0),uo(e,t),t.cooldown===0&&V(t,`walk`)):t.kind===`shark`?function(e,t,n){let{shark:r}=pa,i=to(e,t);if(t.stuck=i?0:t.stuck+o,t.action===`dive`){let r=Ec(e,t,1/0),i=r?hl(t,r):{x:0,z:1};pl(t,-i.x,-i.z,ic(t).speed,3),ml(t,-i.x,-i.z,5),uo(e,t,t.time*.8),t.time>2.5&&sl(t,n);return}if(!i)return!t.stays&&t.stuck>r.leavesAfter?V(t,`dive`):io(e,t,t.stays?Ec(e,t,1/0)??t.home??null:null,ic(t).speed*.6);let a=hl(t,i);switch(t.action){case`windup`:if(pl(t,0,0,0,5),ml(t,a.x,a.z,9),uo(e,t,-.3),t.time<r.windup)return;V(t,`charge`),t.dirX=a.x,t.dirZ=a.z;return;case`charge`:{pl(t,t.dirX,t.dirZ,r.dartSpeed,16);let i=uo(e,t,-.2),a=[...e.players.values()].find(n=>xa(e,n)&&xl(t,n,.3));a&&er(e,a,{amount:gc(e,t),x:t.x,z:t.z,push:4,mobId:t.id,counters:[`block`,`dodge`]},n),(a||i&&t.time>.2||t.time>r.dart)&&V(t,`recover`);return}case`idle`:case`recover`:if(t.action===`idle`&&t.health===t.maxHealth)return ro(e,t);pl(t,-a.x,-a.z,ic(t).speed,2.5),ml(t,t.vx,t.vz,6),uo(e,t),(t.time>r.retreat||a.distance>r.circle+1)&&ro(e,t);return;default:if(io(e,t,i,ic(t).speed),t.cooldown>0||a.distance>r.circle+1||!Ea(e,t.kind,no(t),i))return;V(t,`windup`),n.push({type:`mobAttack`,playerId:``,...ol(t)})}}(e,t,n):function(e,t,n){let{nessie:r}=pa,i=to(e,t),a=i??Ec(e,t,r.throwsTo),s=a&&hl(t,a);switch(t.stuck=i?0:t.stuck+o,t.action!==`dive`&&t.action!==`rise`&&!t.stays&&t.stuck>r.leavesAfter&&V(t,`dive`),(t.action!==`walk`&&t.action!==`idle`||!s)&&pl(t,0,0,0,3),s&&t.action!==`dive`&&ml(t,s.x,s.z,3),t.action){case`rise`:t.time>2.4&&ao(t,.8);break;case`dive`:if(t.time>2.5)return sl(t,n);break;case`windup`:if(t.time<r.windup)break;V(t,`throw`),t.calls=0;break;case`throw`:for(;t.calls<6&&t.time>=t.calls*r.throwEvery;)a&&co(e,t,a,t.calls,n),t.calls++;t.calls===6&&t.time>6*r.throwEvery+.3&&ao(t,oo(t));break;case`slam`:if(t.time<r.whipWindup)break;for(let i of e.players.values())Math.hypot(i.x-t.x,i.z-t.z)>r.whipReach||er(e,i,{amount:gc(e,t,r.whipPower),x:t.x,z:t.z,push:8,mobId:t.id,counters:[`block`,`dodge`],area:{x:t.x,z:t.z,radius:r.whipReach}},n);V(t,`recover`);break;case`recover`:t.time>.5&&ao(t,oo(t));break;default:{let e=!s&&t.home&&hl(t,t.home);if(e&&e.distance>2&&(pl(t,e.x,e.z,ic(t).speed,2),ml(t,e.x,e.z,3)),!s)break;let i=s.distance>r.far?1:s.distance<r.near?-.5:0,a=(t.id%2==0?1:-1)*(i===0?.6:0);if(pl(t,s.x*i-s.z*a,s.z*i+s.x*a,ic(t).speed,2),t.cooldown>0)break;let o=s.distance<r.whipReach-.4;if(!o&&s.distance>r.throwsTo)break;V(t,o?`slam`:`windup`),n.push({type:`mobAttack`,playerId:``,...ol(t)})}}uo(e,t)}(e,t,n)}var to=(e,t)=>Ec(e,t,ic(t).sight,t=>xa(e,t)),no=e=>({x:e.x,y:e.y+Cr[e.kind].draft,z:e.z});function ro(e,t){V(t,`walk`),t.cooldown=pa.shark.circling[0]+F(e.adventure)*(pa.shark.circling[1]-pa.shark.circling[0])}function io(e,t,n,r){t.action!==`walk`&&ro(e,t),Math.abs(t.dirX)!==1&&(t.dirX=t.id%2==0?1:-1);let i=n?hl(t,n):{x:Math.sin(t.time*.4+t.id),z:Math.cos(t.time*.4+t.id),distance:pa.shark.circle},a=Math.max(-1,Math.min(1,(i.distance-pa.shark.circle)/2)),o=(1-Math.abs(a)*.85)*t.dirX,s=i.x*a-i.z*o,c=i.z*a+i.x*o,l=Math.hypot(s,c)||1;pl(t,s/l,c/l,r,4),ml(t,t.vx,t.vz,8),uo(e,t)&&(t.dirX=-t.dirX)}function ao(e,t){V(e,`walk`),e.cooldown=t}var oo=e=>e.health<e.maxHealth/2?pa.nessie.angryRest:pa.nessie.rest;function so(e){let t=(e+.5)/6*Math.PI*2;return{x:Math.sin(t)*ha,z:Math.cos(t)*ha}}function co(e,t,n,r,i){let{x:a,z:o}=so(r),c=Math.sin(t.facing),l=Math.cos(t.facing),u={x:t.x+a*l+o*c,y:t.y+Cr.nessie.draft+ga,z:t.z-a*c+o*l},d=r%2==0?0:.8,f=()=>(F(e.adventure)-.5)*2.4;Sn(e,`rock`,u,{x:n.x+n.vx*d+f(),y:n.y+s.height/2,z:n.z+n.vz*d+f()},gc(e,t,pa.nessie.rockPower),i)}function lo({home:e,x:t,z:n},r,i){if(!e)return!0;let a=Math.hypot(r-e.x,i-e.z);return a<=e.radius||a<=Math.hypot(t-e.x,n-e.z)}function uo(e,t,n=0){let{draft:r}=Cr[t.kind],i=Tr(e.world,t.x,t.y+r,t.z);if(!i)return!0;let{surface:a}=i;t.inWater=!0;let s=m(e,`x`,t.x,t.x+t.vx*o),c=m(e,`z`,t.z,t.z+t.vz*o),l=Math.abs(t.vx)>Math.abs(t.vz)?[[s,t.z],[t.x,c]]:[[t.x,c],[s,t.z]],u=[[s,c],...l].find(([n,r])=>lo(t,n,r)&&Er(e,t.kind,n,a,r)),d=!u||u[0]!==t.x+t.vx*.016666666666666666||u[1]!==t.z+t.vz*.016666666666666666;u&&u[0]===s||(t.vx=0),u&&u[1]===c||(t.vz=0),u&&([t.x,t.z]=u);let f=a-r-Math.min(n,ya);return t.vy+=((f-t.y)*14-t.vy*7)*o,t.y=Math.max(a-i.depth,Math.min(a-r+.3,t.y+t.vy*o)),d}var fo=90,po=1.1,mo=({x:e,z:t})=>e>=1&&t>=1&&e<=255&&t<=255;function ho(e,{kind:t,design:n,count:r},i){let{adventure:{mobs:a},world:o}=e,s=e=>({spots:[],refused:e});if(!i||!mo(i))return s(`nowhere`);if(t===`golem`&&a.some(e=>e.kind===`golem`))return s(`golem`);if(t===`nessie`&&a.some(e=>e.kind===`nessie`))return s(`nessie`);if(a.length>=40)return s(`full`);let c={kind:t,design:n},l=lc(c)?c.kind:null,u=l?i.y:dr(o,i.x,i.y,i.z);if(u===null)return s(`crowded`);let{halfWidth:d}=B(c),f=Math.max(po,d*2.2),p=e=>!cc(c)&&ur(o,e.x,e.y,e.z),m=({x:t,y:n,z:r})=>dc(c)||!yr(e,t,Sc(c,n),r,B(c)),h={x:i.x,y:u,z:i.z},g=l?ei(e,l,h):p(h)?pr(o,h,m):h;if(!g)return s(l?`dry`:`sea`);let _=[];if(t===`golem`||t===`nessie`)_.push(g);else{let t=Math.min(r,40-a.length);for(let n=0;n<fo&&_.length<t;n++){let t=Math.sqrt(n)*f,r=g.x+Math.cos(n*2.4)*t,i=g.z+Math.sin(n*2.4)*t,s=l?Er(e,l,r,g.y,i)?.y??null:dr(o,r,g.y,i);s===null||Math.abs(s-g.y)>4||!mo({x:r,y:s,z:i})||(l||!p({x:r,y:s,z:i})&&m({x:r,y:s,z:i}))&&(a.some(e=>Math.hypot(e.x-r,e.z-i)<d+B(e).halfWidth&&Math.abs(e.y-Sc(c,s))<2)||_.push({x:r,y:s,z:i}))}}return _.length===0?s(`crowded`):{spots:_,refused:null}}function go(e,t,n,r){let{kind:i,design:a,level:o,staysWithin:s}=t,{spots:c,refused:l}=ho(e,t,n);if(l)return l;let u=s===void 0?void 0:{...c[0],radius:s},d=e=>u?e.map(e=>Object.assign(e,{home:u})):e;if(i===`golem`)return d(c.flatMap(({x:t,y:n,z:i})=>sa(e,{x:t-.5,y:n-1,z:i-.5},r,!1,o)??[]));if(i===`nessie`)return d(c.flatMap(t=>wa(e,t,r,o)??[]));let f=d(c.flatMap(({x:t,y:n,z:r})=>wc(e,i,t,r,n,o,a)??[]));return a?.boss&&f.length>0&&(f.forEach(e=>V(e,`rise`)),r.push({type:`bossSpawned`,playerId:``,name:a.name})),f}var _o=e=>e.shrineId===null,vo=({designs:e},t)=>e.find((e=>t=>t?.name.toLowerCase()===e.toLowerCase())(t)),yo=2.4,bo=13,xo=1.3,So=2.8,Co=.75,wo=34,To=3,Eo=4;function es(e,t,n){let r=ac(t);if(!r)return void dl(e,t);let a=Ec(e,t,t.shrineId===null?ic(t).sight:wo),o=oc(t)&&t.health<t.maxHealth/2?Co:1,c=a&&hl(t,a),l=t.attack&&ni(t.attack);switch(t.action){case`rise`:return t.time>2.4&&V(t,`walk`),ss(e,t);case`windup`:{if(!l)return V(t,`walk`);let r=l.windup*(t.attack===`slam`?1:o);return c&&t.time<r*.8&&ml(t,c.x,c.z,9),t.time>=r&&ts(e,t,t.attack,a,o,n),ss(e,t)}case`breath`:c&&ml(t,c.x,c.z,1.6);for(let r of is(e,t,ti.breath.to+ri,ai))rs(e,t,r,`breath`,1.5,n);return t.time>1.4&&ns(t,l.recover*o),ss(e,t);case`charge`:pl(t,t.dirX,t.dirZ,11,14);for(let r of e.players.values())xl(t,r,.5)&&rs(e,t,r,`charge`,9,n);dc(t)&&fa(e,t,{x:t.dirX,z:t.dirZ},n),cc(t)?fl(e,t):dl(e,t),t.action===`charge`&&t.time>1&&ns(t,l.recover*o);return;case`dive`:{let{x:r,z:a}=t,{vy:s}=t;fl(e,t);let c=t.y<i;c&&(t.vy=0);let u=s!==0&&(t.vy===0||Math.hypot(t.x-r,t.z-a)<bo*.016666666666666666*.1);for(let r of e.players.values())xl(t,r,.4)&&rs(e,t,r,`dive`,7,n);t.action===`dive`&&(u||c||t.time>xo)&&ns(t,l.recover*o);return}case`recover`:return t.cooldown===0&&(V(t,`walk`),t.cooldown=(.3+F(e.adventure)*.8)*o),t.attack===`dive`&&cc(t)?ss(e,t,.2):ss(e,t)}if(!a||!c)return function(e,t){if(t.time>2.8){let n=F(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),V(t,t.action===`walk`?`idle`:`walk`)}let n=t.action===`walk`&&!oc(t)?ic(t).speed*.3:0;n>0&&ml(t,t.dirX,t.dirZ),pl(t,t.dirX,t.dirZ,n),cc(t)?cs(e,t,0):dl(e,t)}(e,t);if(ml(t,c.x,c.z),t.cooldown===0){let n=function(e,t,n,r,i){let{halfWidth:a,height:o}=B(t),c=r-a-s.halfWidth,l=i.y<t.y+o+.6&&i.y+s.height>t.y-.6,u=n.filter(n=>{let{from:r,to:a}=ni(n);return c<r||c>a?!1:n===`summon`?e.adventure.mobs.filter(e=>e.calledBy===t.id).length<Eo:n===`swipe`||n===`smash`||n===`slam`||n===`charge`?l:ru(e,t,i)}),d=u.filter(e=>e!==t.attack),f=d.length>0?d:u;return f[Math.floor(F(e.adventure)*f.length)]??null}(e,t,r.attacks,c.distance,a);if(n)return t.attack=n,V(t,`windup`),ss(e,t)}(function(e,t,n,r,i,a){let{speed:o}=ic(t),{halfWidth:s}=B(t),c=t.id%2==0?.6:-.6,l=r.distance-s;if(cc(t)){let a=i.includes(`breath`)?3:6,s=l>a+4||!ru(e,t,n)?1:l<a?-1:0;return pl(t,r.x*s-r.z*c,r.z*s+r.x*c,o,3),cs(e,t,Math.max(n.y+So,s>0?nu(t):0),2,n)}let u=Math.min(...i.filter(e=>e!==`summon`).map(e=>ni(e).from),4),d=u>=2,f=d&&!ru(e,t,n),p=f?1:d?l>11?1:l<u+2?-1:0:+(l>.9);if(!dc(t)&&(p>0||!d)){f&&(t.detour=!0);let r=bl(e,t,n,!0);if(r.jump>0&&t.onGround&&(t.vy=r.jump),t.detour)return ml(t,r.x,r.z),os(e,t,r.x,r.z,o,a)}os(e,t,r.x*p-(d?r.z*c:0),r.z*p+(d?r.x*c:0),o,a)})(e,t,a,c,r.attacks,n)}function ts(e,t,n,r,i,a){let{recover:o,power:c,to:l}=ni(n),u={x:-Math.sin(t.facing),z:-Math.cos(t.facing)},{halfWidth:d,height:f}=B(t);switch(a.push({type:`mobAttack`,playerId:``,...ol(t)}),n){case`charge`:return t.dirX=u.x,t.dirZ=u.z,V(t,`charge`);case`breath`:return V(t,`breath`);case`dive`:{let e=r?r.y+.4-t.y:-2.8,n=r?Math.max(1,hl(t,r).distance):5,i=Math.hypot(n,e)/bo;return t.vx=u.x*(n/i),t.vz=u.z*(n/i),t.vy=e/i,V(t,`dive`)}case`swipe`:case`smash`:for(let r of is(e,t,l+ri,ii))rs(e,t,r,n,n===`smash`?10:6,a);n===`smash`&&a.push({type:`slam`,playerId:``,x:t.x+u.x*(d+.8),y:t.y,z:t.z+u.z*(d+.8),radius:1.4});break;case`slam`:{let n={x:t.x,z:t.z,radius:d+s.halfWidth+oi};a.push({type:`slam`,playerId:``,y:t.y,...n});for(let r of is(e,t,oi,-1))rs(e,t,r,`slam`,8,a,n);break}case`summon`:as(e,t);break;default:{if(!r)break;let i={x:t.x+u.x*(d+.3),y:t.y+f*.8,z:t.z+u.z*(d+.3)},o={x:r.x,y:r.y+.9,z:r.z};if(n===`volley`)for(let n of[-.28,0,.28]){let r=o.x-i.x,s=o.z-i.z;Sn(e,`orb`,i,{x:i.x+r*Math.cos(n)-s*Math.sin(n),y:o.y,z:i.z+r*Math.sin(n)+s*Math.cos(n)},gc(e,t,c),a)}else n===`rock`&&Object.assign(o,{x:o.x+r.vx*.4,z:o.z+r.vz*.4}),Sn(e,n===`fireball`?`fire`:n===`rock`?`rock`:`orb`,i,o,gc(e,t,c),a)}}t.action===`windup`&&ns(t,o*i)}function ns(e,t){e.action!==`stunned`&&(V(e,`recover`),e.cooldown=t)}function rs(e,t,n,r,i,a,o){let{power:s,counters:c}=ni(r);er(e,n,{amount:gc(e,t,s),x:t.x,z:t.z,push:i,mobId:t.id,counters:c,area:o},a)}function is(e,t,n,r){let{halfWidth:i,height:a}=B(t);return[...e.players.values()].filter(e=>{let o=hl(t,e);if(o.distance>i+s.halfWidth+n||e.respawnIn>0)return!1;let c=cc(t)?4.3:1;return e.y>t.y+a+1||e.y+s.height<t.y-c?!1:o.distance<i||-Math.sin(t.facing)*o.x-Math.cos(t.facing)*o.z>r})}function as(e,t){let n=ac(t)?.summons??`slime`,r=vo(e.adventure,n),i=r?`custom`:Cs.find(e=>e===n)??`slime`,a=B(t).halfWidth+2;for(let n=0;n<To&&e.adventure.mobs.length<40;n++){let o=n/To*Math.PI*2+t.facing,s=wc(e,i,t.x+Math.cos(o)*a,t.z+Math.sin(o)*a,void 0,t.level,r);s&&Object.assign(s,{stays:!1,calledBy:t.id,...t.home&&{home:t.home}})}}function os(e,t,n,r,i,a){let s=n!==0||r!==0;if(ac(t)?.body===`slime`){t.onGround?(pl(t,0,0,0,12),s&&t.time>.5&&(t.vy=8,t.time=0)):s&&pl(t,n,r,i*1.2,14),dl(e,t);return}pl(t,n,r,i),s&&dc(t)&&fa(e,t,{x:n,z:r},a);let{x:c,z:l}=t,u=dl(e,t);t.stuck=s&&Math.hypot(t.x-c,t.z-l)<i*.016666666666666666*.25?t.stuck+o:Math.max(0,t.stuck-o*2),u||(t.stuck>.25&&t.stuck<1.4&&t.onGround&&(t.vy=9),t.stuck>1.6&&(t.stuck=.9,El(e,t,{x:n,z:r},a)))}function ss(e,t,n){pl(t,0,0,0),cc(t)?cs(e,t,n===void 0?t.y:0,n):dl(e,t)}function cs(e,t,n,r=2,i=null){let a=fr(e.world,t.x,t.z),s=a>t.y+2?t.y:a,c=Math.max(s+r,n)+Math.sin(e.adventure.clock*1.7+t.id)*.3;t.vy+=((c-t.y)*6-t.vy*4)*o,tu(e,t,i)}var ls=32,us=65,ds=6,fs=60,ps=256,ms=65536,hs=[1,-1,ps,-ps],gs=[[1,ps],[1,-ps],[-1,ps],[-1,-ps]],_s=[...hs,...gs.map(([e,t])=>e+t)],vs=new Uint8Array(256),ys=new Uint8Array(256);for(let e of Object.keys(f2)){let t=Number(e);vs[t]=C3(t)&&!b6(t)?1:0,ys[t]=+!C3(t)}vs[J.Air]=1;var bs=new WeakMap;function xs(e,t,n,{halfWidth:r,height:i}){let a=Math.max(2,Math.ceil(i)),o=r>.5,s=bs.get(e);s||bs.set(e,s={ways:new Map,countedAt:-1});let c=`${a} ${o} ${n.id}`,l=s.ways.get(c);if(e.tick!==s.countedAt&&(!l||Math.abs(e.tick-l.tick)>=fs)&&(s.countedAt=e.tick,s.ways.set(c,l=function(e,t,n,r){let{blocks:i}=e.world,a=Math.floor(t.x),o=Math.floor(t.z),s=a-ls,c=o-ls,l=new Int32Array(270400),u=new Uint16Array(l.length),d={tick:e.tick,x:s,z:c,next:l,steps:u},f=Math.floor(t.y+.1);for(let t=0;t<ds&&f>1&&!e.world.isSolid(a,f-1,o);t++)f--;if(!e.world.isSolid(a,f-1,o))return d;let p=new Set;for(let{x:t,z:n,health:r}of e.trees)r>0&&p.add(Math.floor(t)+Math.floor(n)*ps);for(let t of e.objects.values())t.kind===`chest`&&p.add(Math.floor(t.x)+Math.floor(t.z)*ps);let m=(e,t)=>{for(let n=0;n<t;n++)if(!vs[i[e+n*ms]])return!1;return!0},h=e=>{for(let t of _s)if(!m(e+t+ms,n-1))return!1;return!0},g=e=>ys[i[e-ms]]===1&&m(e,n)&&!p.has(e%ms)&&(!r||h(e)),_=v(a,f,o),b=[_],x=e=>{let{x:t,y:n,z:r}=y(e);return t-s+(r-c)*us+n*us*us};l[x(_)]=_;for(let e=0;e<b.length;e++){let t=b[e],{x:r,y:d,z:f}=y(t);if(r<=Math.max(1,s)||f<=Math.max(1,c)||r>=Math.min(254,a+ls)||f>=Math.min(254,o+ls)||d<2||d>64-ds-n-2)continue;let p=x(t),m=u[p]+1,h=(e,n)=>{!l[n]&&g(e)&&(l[n]=t,u[n]=m,b.push(e))};for(let e of hs){let r=p+(e===1||e===-1?e:e>0?us:-65);vs[i[t+e+(n-1)*ms]]&&h(t+e-ms,r-4225),h(t+e,r);for(let a=1;a<=ds&&vs[i[t+(n+a-1)*ms]];a++)h(t+e+a*ms,r+a*us*us)}for(let[e,n]of gs)g(t+e)&&g(t+n)&&h(t+e+n,p+e+(n>0?us:-65))}return d}(e,n,a,o))),!l)return null;let u=Math.floor(t.x)-l.x,d=Math.floor(t.z)-l.z;if(u<0||d<0||u>=us||d>=us)return null;let f=Math.floor(t.y+.1),p=(e,t)=>{if(u+e<0||d+t<0||u+e>=us||d+t>=us)return-1;for(let n=f,r=Math.max(1,n-3);n>=r;n--){let r=u+e+(d+t)*us+n*us*us;if(l.next[r])return r}return-1},m=p(0,0);if(m>=0){let e=y(l.next[m]);return{x:e.x+.5,y:e.y,z:e.z+.5,steps:l.steps[m]}}let h=null;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=p(t,e);n<0||h&&h.steps<=l.steps[n]||(h={x:l.x+u+t+.5,y:Math.floor(n/us/us),z:l.z+d+e+.5,steps:l.steps[n]})}return h}function Ss(e){for(let t of bs.get(e)?.ways.values()??[])t.tick=-1/0}var Cs=[`slime`,`husk`,`wisp`,`spitter`,`knight`,`drake`,`golem`,`shark`,`nessie`],ws=[1,2,3],Ts={1:9425258,2:0xe8553f,3:0xb45cff},Es=24,ec=45,tc=({body:e,size:t,health:n,damage:r,speed:i,essence:a,boss:o})=>({halfWidth:t*sr[e].halfWidth,height:t,health:n,damage:r,speed:i,essence:a,sight:o?ec:Es,nocturnal:!1}),nc={slime:{halfWidth:.4,height:.7,health:[24,36],speed:4.2,damage:[6,10],sight:10,essence:1,nocturnal:!1},husk:{halfWidth:.32,height:1.8,health:[90,120],speed:3.5,damage:[12,18],sight:Es,essence:2,nocturnal:!0},wisp:{halfWidth:.3,height:.6,health:[24,34],speed:3,damage:[10,14],sight:22,essence:3,nocturnal:!0},spitter:tc(cr.spitter),knight:tc(cr.knight),drake:tc(cr.drake),golem:{halfWidth:1.1,height:4.4,health:[5e3,5e3],speed:3.1,damage:[34,44],sight:45,essence:50,nocturnal:!1},shark:{halfWidth:.6,height:1.05,health:[32,44],speed:5,damage:[9,13],sight:40,essence:3,nocturnal:!1},nessie:{halfWidth:1.3,height:5.4,health:[1200,1200],speed:2.4,damage:[11,15],sight:ec,essence:25,nocturnal:!1},custom:{halfWidth:.4,height:1.5,health:[50,50],speed:3,damage:[10,10],sight:Es,essence:1,nocturnal:!1}},rc=new WeakMap;function ic({kind:e,design:t}){if(!t)return nc[e];let n=rc.get(t);return n||rc.set(t,n=tc(t)),n}var ac=({kind:e,design:t})=>t??cr[e]??null,B=e=>ic(e),oc=({kind:e,design:t})=>e===`golem`||e===`nessie`||t?.boss===!0,sc=({kind:e,design:t})=>t?{name:t.name}:e===`nessie`?{name:ma}:{},cc=e=>e.kind===`wisp`||ac(e)?.body===`flyer`,lc=e=>e.kind in Cr,uc=e=>oc(e)||e.level===3||ic(e).height>=2.1,dc=e=>e.kind===`golem`||ic(e).halfWidth>=.9&&!lc(e),fc={common:{1:{health:.6,damage:.6,essence:.6},2:{health:1,damage:1,essence:1},3:{health:5,damage:2.5,essence:4}},boss:{1:{health:.6,damage:.6,essence:.6},2:{health:1,damage:1,essence:1},3:{health:2.2,damage:1.5,essence:1.8}}},pc=(e,t)=>Math.max(1,Math.round(e*t)),mc=([e,t],n)=>[pc(e,n),pc(t,n)];function hc({kind:e,design:t,level:n=2}){let{health:r,damage:i,essence:a}=ic({kind:e,design:t}),o=fc[oc({kind:e,design:t})?`boss`:`common`][n];return{health:mc(r,o.health),damage:mc(i,o.damage),essence:pc(a,o.essence)}}var gc=({adventure:e},t,n=1)=>Math.max(1,Math.round(se(e,hc(t).damage)*n)),_c=28,vc=30,yc=.45,bc=[J.Planks,J.Brick,J.Log,J.Lantern],xc=new Set([...bc,J.Dirt]),Sc=(e,t)=>lc(e)?t-Cr[e.kind].draft:cc(e)?t+2:t+.01,Cc=e=>!oc(e)&&!cc(e)&&!lc(e);function wc(e,t,n,r,i,a=2,o){let{adventure:s,world:c}=e,l={kind:t,design:o},u=i??(cc(l)?fr(c,n,r):c.surfaceHeight(Math.floor(n),Math.floor(r))),d=lc(l)?Er(e,l.kind,n,u,r):null;if(lc(l)&&!d)return null;let f=Sc(l,d?.y??u);if(dc(l))for(;yr(e,n,f,r,{halfWidth:B(l).halfWidth,height:.9});)f++;if(!dc(l)&&yr(e,n,f,r,B(l))||Cc(l)&&ur(c,n,u,r))return null;let p=se(s,hc({kind:t,design:o,level:a}).health),m={id:s.nextId++,kind:t,x:n,y:f,z:r,vx:0,vy:0,vz:0,onGround:!1,inWater:!1,facing:F(s)*Math.PI*2,health:p,maxHealth:p,action:`idle`,time:0,cooldown:1,stuck:0,stays:!0,shrineId:null,dirX:0,dirZ:0,calls:0,...a!==2&&{level:a},...o&&{design:o}};return s.mobs.push(m),m}function V(e,t){e.action=t,e.time=0}var Tc=({stays:e,shrineId:t,wokenByPlayers:n})=>e&&t===null&&!n;function Ec(e,t,n,r=()=>!0){let{home:i}=t;return i?al(e,t,1/0,e=>r(e)&&nl(i,e,0))??al(e,t,1/0,n=>r(n)&&nl(i,n,el)&&ru(e,t,n)):al(e,t,Tc(t)?1/0:n,r)}var el=14,tl=12,nl=(e,t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<=e.radius+n&&t.y>e.y-3&&t.y<e.y+tl;function rl(e,t,n){let{home:r}=t;if(!r)return;let i=e=>Math.hypot(e.x-r.x,e.z-r.z),a=Math.max(r.radius,i(n)),o=i(t);if(o<=a)return;let s=r.x+(t.x-r.x)*a/o,c=r.z+(t.z-r.z)*a/o;Object.assign(t,yr(e,s,t.y,c,B(t))?{x:n.x,z:n.z}:{x:s,z:c})}function il(e,t){let{home:n}=t;if(!n||t.action!==`idle`&&t.action!==`walk`)return!1;let r=hl(t,n);if(r.distance<Math.max(2,n.radius*.3)||Ec(e,t,0))return!1;let{speed:i}=ic(t),a=cc(t)||dc(t)?{...r,jump:0}:bl(e,t,{...n,id:`home ${n.x} ${n.z}`},!1);t.action!==`walk`&&V(t,`walk`),ml(t,a.x,a.z),pl(t,a.x,a.z,i*.7),a.jump>0&&t.onGround&&(t.vy=a.jump);let{x:s,z:c}=t;return cc(t)?(t.vy=(n.y+3-t.y)*1.5,fl(e,t)):dl(e,t),t.stuck=Math.hypot(t.x-s,t.z-c)<i*.7*.016666666666666666*.25?t.stuck+o:Math.max(0,t.stuck-o*2),!0}function al(e,t,n,r){let i=null,a=n;for(let n of e.players.values()){if(n.respawnIn>0||r&&!r(n))continue;let e=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z);e<a&&(i=n,a=e)}return i}var ol=({id:e,kind:t,design:n,x:r,y:i,z:a})=>({mobId:e,kind:t,...n&&{design:n.name},x:r,y:i,z:a});function sl(e,t){e.health=0,t.push({type:`mobGone`,playerId:``,...ol(e)}),oc(e)&&e.action!==`asleep`&&t.push({type:`bossGone`,playerId:``,...sc(e)})}function cl(e,t){if(!ur(e.world,t.x,t.y,t.z))return;let n=pr(e.world,t,({x:n,y:r,z:i})=>dc(t)||!yr(e,n,Sc(t,r),i,B(t)));n&&Object.assign(t,{...n,y:Sc(t,n.y),vx:0,vy:0,vz:0})}function ll(e,t){pl(t,0,0,0),dl(e,t),t.cooldown===0&&V(t,`walk`)}function ul(e,t,n){return n&&ic(t).nocturnal?!0:al(e,t,48)===null}function dl(e,t){let n=i-t.y,{height:r}=B(t);return t.inWater=n>r*.5,t.inWater?t.vy+=((n-r*.65)*14-t.vy*4)*o:t.vy=Math.max(-s.maxFallSpeed,t.vy-_c*o),fl(e,t)}function fl(e,t){let{x:n,z:r}=t,i=n=>Cc(t)&&ur(e.world,n.x,n.y,n.z),a=i(t),s=e=>!a&&i(e);if(Sr(e,t,o,B(t)),!s(t))return!1;let{x:c,y:l,z:u}=t,d=Math.abs(c-n)>Math.abs(u-r)?[[c,r],[n,u],[n,r]]:[[n,u],[c,r],[n,r]];for(let[n,r]of d)if(!(s({x:n,y:l,z:r})||yr(e,n,l,r,B(t)))){n!==c&&(t.vx=0),r!==u&&(t.vz=0),t.x=n,t.z=r;break}return!0}function pl(e,t,n,r,i=8){let a=1-Math.exp(-i*o),s=r*(e.chill?yc:1);e.vx+=(t*s-e.vx)*a,e.vz+=(n*s-e.vz)*a}function ml(e,t,n,r=10){let i=Math.atan2(-t,-n),a=Math.atan2(Math.sin(i-e.facing),Math.cos(i-e.facing));e.facing+=a*(1-Math.exp(-r*o))}function hl(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);return i<.01?{x:0,z:1,distance:i}:{x:n/i,z:r/i,distance:i}}var gl=.5,_l=2.5,vl=3,yl=(e,t)=>Math.abs(t.y-e.y)>1.7;function bl(e,t,n,r){let i=hl(t,n),{x:a,z:o,distance:c}=i,l=B(t);t.onGround&&(c<_l&&!yl(t,n)?delete t.detour:(t.stuck>gl||c<_l)&&(r&&Tl(e,t,i)?xs(e,t,n,l)?.steps??1/0:0)<c+5&&(t.detour=!0));let u=t.detour?xs(e,t,n,l):null;if(!u)return t.onGround&&delete t.detour,{x:a,z:o,jump:t.stuck>1.2?function(e,t,n){let r=Math.floor(t.x+n.x*.95),i=Math.floor(t.y+.1),a=Math.floor(t.z+n.z*.95);if(!e.world.isSolid(r,i,a)||Tl(e,t,n))return 0;for(let t=1;t<=vl;t++)if(!e.world.isSolid(r,i+t,a))return Math.sqrt(56*(t+.4));return 0}(e,t,i):0};let d=hl(t,u);return{x:d.x,z:d.z,jump:u.y>t.y+s.stepHeight?9:0}}function xl(e,t,n){let{halfWidth:r,height:i}=B(e);return Math.hypot(t.x-e.x,t.z-e.z)<r+s.halfWidth+n&&t.y<e.y+i+.3&&t.y+s.height>e.y}function Sl(e,t,n){let r=Ec(e,t,t.shrineId===null?nc.slime.sight:30);if(t.onGround||t.inWater){t.onGround&&pl(t,0,0,0,12),t.action===`walk`&&t.time>.1&&V(t,`idle`);let n=r?.55:2.2;if(t.action===`idle`&&t.time>n){let n=F(e.adventure)*Math.PI*2,i=r?bl(e,t,r,!1):{x:Math.cos(n),z:Math.sin(n),jump:0};t.dirX=i.x,t.dirZ=i.z,t.vy=r?Math.max(8,i.jump):6.5,V(t,`walk`)}}if(t.action===`walk`){if(r&&t.detour){let{x:n,z:i}=bl(e,t,r,!1);Object.assign(t,{dirX:n,dirZ:i})}let n=nc.slime.speed*(r?1:.5)*(t.chill?yc:1);t.vx=t.dirX*n,t.vz=t.dirZ*n,ml(t,t.dirX,t.dirZ)}let{x:i,z:a}=t;dl(e,t),t.action===`walk`&&(t.stuck=r&&Math.hypot(t.x-i,t.z-a)<nc.slime.speed*.016666666666666666*.25?t.stuck+o:Math.max(0,t.stuck-o)),r&&t.cooldown===0&&xl(t,r,.12)&&(er(e,r,{amount:gc(e,t),x:t.x,z:t.z,push:5,mobId:t.id,counters:[`block`,`dodge`]},n),t.cooldown=1.1)}function Cl(e,t,n){let r=Ec(e,t,t.shrineId===null?nc.husk.sight:34);if(!r){if(t.time>2.5){let n=F(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),V(t,t.action===`walk`?`idle`:`walk`)}let n=t.action===`walk`?nc.husk.speed*.35:0;pl(t,t.dirX,t.dirZ,n),n>0&&ml(t,t.dirX,t.dirZ),dl(e,t);return}let i=hl(t,r),a=i.distance<1.55&&Math.abs(r.y-t.y)<1.7;if(ml(t,i.x,i.z),t.action===`windup`){pl(t,0,0,0),t.time>=.5&&(n.push({type:`mobAttack`,playerId:``,...ol(t)}),i.distance<2&&Math.abs(r.y-t.y)<1.8&&er(e,r,{amount:gc(e,t),x:t.x,z:t.z,push:6,mobId:t.id,counters:[`block`,`dodge`]},n),t.action===`windup`&&V(t,`recover`)),dl(e,t);return}if(t.action===`recover`){pl(t,0,0,0),t.time>.65&&V(t,`walk`),dl(e,t);return}if(a){V(t,`windup`),dl(e,t);return}t.action!==`walk`&&V(t,`walk`);let s=bl(e,t,r,!0);t.detour&&ml(t,s.x,s.z),pl(t,s.x,s.z,i.distance<.8&&!t.detour?0:nc.husk.speed),s.jump>0&&t.onGround&&(t.vy=s.jump);let{x:c,z:l}=t,u=dl(e,t),d=Math.hypot(t.x-c,t.z-l);t.stuck=(i.distance>.8||t.detour)&&d<nc.husk.speed*.016666666666666666*.25?t.stuck+o:Math.max(0,t.stuck-o*2),u||(t.stuck>.25&&t.stuck<1.4&&t.onGround&&(t.vy=9),t.stuck>1.6&&(t.stuck=.9,El(e,t,s,n)))}var wl=(e,t)=>[1,0].map(n=>({x:Math.floor(e.x+t.x*.95),y:Math.floor(e.y)+n,z:Math.floor(e.z+t.z*.95)})),Tl=({world:e},t,n)=>wl(t,n).some(({x:t,y:n,z:r})=>bc.includes(e.get(t,n,r)));function El(e,t,n,r){r.push({type:`mobAttack`,playerId:``,...ol(t)});for(let{x:i,y:a,z:o}of wl(t,n)){let t=e.world.get(i,a,o);if(!xc.has(t))continue;let n=v(i,a,o),s=(e.damage.get(n)??0)+1;s<f2[t].hits+1?(e.damage.set(n,s),r.push({type:`blockHit`,playerId:``,x:i,y:a,z:o,block:t,hits:s})):(xi(e,i,a,o,r),Ss(e));return}}function eu(e,t,n){let r=Ec(e,t,t.shrineId===null?nc.wisp.sight:34),i=fr(e.world,t.x,t.z)+2+Math.sin(e.adventure.clock*1.7+t.id)*.4;if(r){let a=hl(t,r);i=Math.max(i,r.y+2);let o=t.id%2==0?1:-1,s=!ru(e,t,r),c=a.distance>10||s?1:a.distance<6?-1:0;pl(t,a.x*c-a.z*o*.6,a.z*c+a.x*o*.6,nc.wisp.speed,3),ml(t,a.x,a.z),t.action===`windup`?t.time>=.7&&(Sn(e,`orb`,{x:t.x+a.x*.5,y:t.y+.3,z:t.z+a.z*.5},{x:r.x,y:r.y+1,z:r.z},gc(e,t),n),V(t,`walk`),t.cooldown=2.4+F(e.adventure)):t.cooldown===0&&a.distance<15&&!s&&V(t,`windup`),c>0&&(i=Math.max(i,nu(t)))}else{if(t.time>3){let n=F(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),V(t,`walk`)}pl(t,t.dirX,t.dirZ,1,2)}t.vy+=((i-t.y)*6-t.vy*4)*o,tu(e,t,r)}function tu(e,t,n){let r=n&&hl(t,n).distance;fl(e,t),t.stuck=n&&r-hl(t,n).distance<ic(t).speed*.016666666666666666*.1?Math.min(1,t.stuck+o):Math.max(0,t.stuck-o)}var nu=e=>e.stuck>gl?e.y+2:0;function ru(e,t,n){let r=n.x-t.x,i=t.y+B(t).height*.8,a=n.y+1-i,o=n.z-t.z,s=Math.hypot(r,a,o)||1;return b(e.world,t.x,i,t.z,r/s,a/s,o/s,s)===null}var iu=[1,3,5,10],au=.45,ou=.3,su=[`foeLevel`,`foeCount`,`placeFoe`,`removeFoe`],cu=class{kinds;level=2;count=iu[0];chosen=-1;held=new Set(su);moreIn=0;constructor(e){this.kinds=e}get order(){let e=this.kinds[this.chosen];return e?{kind:e,level:this.level,count:this.count}:null}empty(){this.chosen=-1,su.forEach(e=>this.held.add(e))}update(e,t){let n=new Set(this.held),r=t=>e[t]&&!n.has(t);this.held.clear();for(let t of su)e[t]&&this.held.add(t);let{foe:i,foeStep:a}=e;i!==null&&i<this.kinds.length&&(this.chosen=i===this.chosen?-1:i);let o=this.kinds.length+1;return this.chosen=(this.chosen+1+a+o)%o-1,r(`foeLevel`)&&(this.level=lu(ws,this.level)),r(`foeCount`)&&(this.count=lu(iu,this.count)),r(`removeFoe`)?`remove`:r(`placeFoe`)?(this.moreIn=au,this.order&&`place`):(e.placeFoe||(this.moreIn=0),this.moreIn<=0||(this.moreIn-=t,this.moreIn>0)?null:(this.moreIn=ou,this.order&&`more`))}},lu=(e,t)=>e[(e.indexOf(t)+1)%e.length],uu=.6,du=class{pressed=null;waitForRelease=!1;ignoreUntilReleased(){this.pressed=null,this.waitForRelease=!0}update(e,t,n){if(!e){let{pressed:e}=this;return this.pressed=null,this.waitForRelease=!1,e&&{type:`place`,eye:e.eye}}if(this.waitForRelease||(this.pressed??={eye:{...t},seconds:0},this.pressed.seconds+=n,this.pressed.seconds<uu))return null;let r={type:`remove`,eye:this.pressed.eye};return this.ignoreUntilReleased(),r}},fu=.18,pu=3,mu=2,hu=0,gu=[2,7],_u=10,vu=11,yu=0,bu=4,xu=6,Su=7,Cu=9,wu=3,Tu=5,Eu=Tu,ed=bu,td=6,nd=12,rd=nd,id=nd,ad=13,od=14,sd=15,cd=2,ld=3,ud=nd,dd=ad,fd=.35,pd=0,md=[[ad,`figure`],[wu,`use`],[vu,`camera`],[2,`news`],[pd,`confirm`],[od,`left`],[sd,`right`],[xu,`quieter`],[Su,`louder`]],hd=2,gd=3,_d=4,vd=5,yd=.38,bd=.11;function xd(){`gamepadInputEmulation`in navigator&&(navigator.gamepadInputEmulation=`gamepad`)}var Sd=class{updateOffered=!1;wasPressed=!1;sprinting=!1;sprintHeld=!1;stepHeld=!1;levelHeld=0;menuDirection=``;repeatIn=0;menuHeld=[pd,hd,gd];waitForRelease=!1;get connected(){return this.current()!==null}get name(){return this.current()?.id??null}get updateHeld(){return this.current()?.buttons[nd]?.pressed??!1}ignoreUntilReleased(){this.levelHeld=0,this.waitForRelease=!0}pollAnyPress(){let e=this.current()?.buttons,t=e?.some((e,t)=>e.pressed&&!(this.updateOffered&&t===nd))??!1,n=t&&!this.wasPressed;return this.wasPressed=t,n?md.find(([t])=>e[t]?.pressed)?.[1]??`other`:null}readMenu(e){let t={x:0,y:0,tab:0,confirm:!1,erase:!1,shuffle:!1},n=this.current();if(!n)return t;let r=e=>n.buttons[e]?.pressed??!1;if(this.waitForRelease){if(n.buttons.some(e=>e.pressed))return t;this.waitForRelease=!1,this.menuHeld=[]}let i=e=>r(e)&&!this.menuHeld.includes(e);t.confirm=i(pd),t.erase=i(hd),t.shuffle=i(gd),t.tab=Number(i(vd))-Number(i(_d)),this.menuHeld=[pd,hd,gd,_d,vd].filter(r);let a=Number(r(sd))-Number(r(od)),o=Number(r(ad))-Number(r(rd)),s=Cd(n.axes[0],n.axes[1]);a===0&&o===0&&Math.hypot(s.x,s.y)>.5&&(Math.abs(s.x)>Math.abs(s.y)?a=Math.sign(s.x):o=Math.sign(s.y));let c=a===0&&o===0?``:`${a},${o}`;if(this.repeatIn-=e,c!==this.menuDirection)this.repeatIn=yd;else if(this.repeatIn<=0)this.repeatIn=bd;else return t;return this.menuDirection=c,{...t,x:a,y:o}}read(e,t){let n=this.current();if(!n)return!1;let r=e=>n.buttons[e]?.pressed??!1;if(this.waitForRelease){if(n.buttons.some(e=>e.pressed))return!0;this.waitForRelease=!1}let i=Cd(n.axes[0],n.axes[1]),a=Cd(n.axes[2],n.axes[3]),o=r(hu),s=gu.some(r);r(_u)&&!this.sprintHeld&&(this.sprinting=!this.sprinting),this.sprintHeld=r(_u),i.x===0&&i.y===0&&(this.sprinting=!1),e.moveRight+=i.x,e.moveForward-=i.y,e.turnLeft-=wd(a.x)*pu*t,e.lookUp-=wd(a.y)*mu*t,e.jump||=o,e.action||=s,e.sprint||=this.sprinting,e.use||=r(wu),e.dodge||=r(Tu),e.block||=r(ed),e.place||=r(td),e.swap||=r(id),e.rise||=r(yu),e.sink||=r(bu),e.camera||=r(vu),e.markFlying||=r(Eu),e.zoom+=((n.buttons[xu]?.value??0)-(n.buttons[Su]?.value??0))*Cu*t;let c=Number(r(sd))-Number(r(od));return this.stepHeld||(e.step+=c,e.foeStep+=c),this.stepHeld=c!==0,e.placeFoe||=r(cd),e.removeFoe||=r(ld),e.foeCount||=r(dd),r(ud)?this.levelHeld+=t:(e.foeLevel||=this.levelHeld>0&&(!this.updateOffered||this.levelHeld<fd),this.levelHeld=0),o||s||r(vu)||r(dd)||r(wu)||r(Tu)||r(ed)||r(td)||r(id)||c!==0||i.x!==0||i.y!==0||a.x!==0||a.y!==0}rumble(e,t){this.current()?.vibrationActuator?.playEffect(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e}).catch(()=>{})}current(){let e=null;for(let t of navigator.getGamepads?.()??[])t?.connected&&(!e||t.timestamp>e.timestamp)&&(e=t);return e}};function Cd(e=0,t=0){let n=Math.hypot(e,t);if(n<fu)return{x:0,y:0};let r=Math.min(1,(n-fu)/.77);return{x:e/n*r,y:t/n*r}}function wd(e){return Math.sign(e)*Math.abs(e)**1.7}var Td=350,Ed=class{codes;code=null;pressedAt=-1/0;held=!1;constructor(e){this.codes=e}press(e,t){this.codes.includes(e)&&(e===this.code&&t-this.pressedAt<=Td&&(this.held=!0),this.held&&e!==this.code||(this.code=e,this.pressedAt=t))}release(e){e===this.code&&(this.held=!1)}reset(){this.held=!1,this.pressedAt=-1/0}},ef=100,tf=6,nf=40,rf=4,af=60,of=2,sf=250,cf=class{onMove=null;pending=[];recent=[];last=null;droppedInRow=0;add(e,t,n){if(e===0&&t===0)return;let r=Math.hypot(e,t);this.recent=this.recent.filter(e=>n-e.time<af);let i=Math.max(0,...this.recent.map(e=>Math.hypot(e.x,e.y))),a=this.last===null?1/0:r/Math.min(nf,Math.max(1,n-this.last)),o=r>=ef&&a>tf&&r>rf*i&&this.droppedInRow<of;this.droppedInRow=o?this.droppedInRow+1:0,this.last=n;let s={x:e,y:t,time:n,dropped:o};this.onMove?.(s),o||(this.recent.push(s),this.pending.push(s))}take(e){let t={x:0,y:0};for(let{x:n,y:r,time:i}of this.pending)e-i>sf||(t.x+=n,t.y+=r);return this.pending=[],t}reset(){this.pending=[],this.recent=[],this.last=null,this.droppedInRow=0}},lf=.0024,uf=50,df=100,ff=`KeyR`,pf=200,mf=2e3,hf=50,gf=new Set([`SecurityError`,`NotAllowedError`,`WrongDocumentError`,`InUseAttributeError`]),_f=new Set(`KeyW.KeyA.KeyS.KeyD.ArrowUp.ArrowDown.ArrowLeft.ArrowRight.Space.KeyE.KeyF.KeyQ.KeyC.KeyV.ShiftLeft.Tab.Enter.NumpadEnter.Digit1.Digit2.Digit3.Digit4.Digit5.Digit6.Digit7.Digit8.Digit9.Digit0`.split(`.`)),vf={KeyP:`figure`,KeyF:`use`,KeyV:`camera`,KeyN:`news`,KeyM:`mute`,Minus:`quieter`,NumpadSubtract:`quieter`,Equal:`louder`,NumpadAdd:`louder`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Enter:`confirm`,NumpadEnter:`confirm`},yf=class{canvas;updateOffered=!1;keys=new Set;run=new Ed([`KeyW`,`ArrowUp`]);tapped=new Set;look=new cf;raw=!1;wheel=0;zoom=0;digit=null;anyPress=null;catching=new Set;wanted=!1;attempt=0;releasing=!1;escapeOver=0;enabled=!0;constructor(e){this.canvas=e,addEventListener(`keydown`,e=>{e.code===`Escape`&&(this.escapeOver=1/0)},{capture:!0}),addEventListener(`keyup`,e=>{e.code===`Escape`&&(this.escapeOver=performance.now()+hf)},{capture:!0}),addEventListener(`keydown`,e=>{if(!this.enabled||e.ctrlKey||e.metaKey||e.altKey||(_f.has(e.code)&&e.preventDefault(),e.repeat))return;this.press(e.code),this.run.press(e.code,e.timeStamp);let t=/^Digit([0-9])$/.exec(e.code);t&&(this.digit=(Number(t[1])+9)%10),e.code!==`Escape`&&!(this.updateOffered&&e.code===ff)&&(this.anyPress={device:`key`,meaning:vf[e.code]??`other`})}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),this.run.release(e.code)}),addEventListener(`mousedown`,e=>{if(!this.enabled||e.target.closest?.(`button`))return;this.anyPress={device:`mouse`,meaning:`other`};let t=`Mouse${e.button}`;this.locked?this.catching.delete(t):this.catching.add(t),this.press(t)}),addEventListener(`mouseup`,e=>this.keys.delete(`Mouse${e.button}`)),addEventListener(`wheel`,e=>{if(!this.locked)return;let t=e.deltaY*(e.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:35);this.wheel+=t,this.zoom+=t/df},{passive:!0}),addEventListener(`pointermove`,e=>{if(!this.locked||e.pointerType!==`mouse`)return;let t=e.getCoalescedEvents?.()??[],n=t.reduce((e,t)=>e+t.movementX,0)===e.movementX&&t.reduce((e,t)=>e+t.movementY,0)===e.movementY,r=this.raw?1/devicePixelRatio:1;for(let{movementX:i,movementY:a,timeStamp:o}of n&&t.length>0?t:[e])this.look.add(i*r,a*r,o)}),addEventListener(`pointerlockchange`,()=>this.look.reset()),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`blur`,()=>{this.escapeOver=0,this.reset()})}get locked(){return document.pointerLockElement===this.canvas&&!this.releasing}get updateHeld(){return this.keys.has(ff)}async lock(){this.wanted=!0;let e=++this.attempt,t=()=>e===this.attempt,n=performance.now()+mf;for(;t();){if(this.locked)return`caught`;if(this.releasing||performance.now()<this.escapeOver)n=performance.now()+mf,await bf(20);else{try{if(!this.canvas.requestPointerLock)return`missing`;await this.catchMouse()}catch(e){if(t()&&!gf.has(e.name))return`missing`}if(!this.locked&&t()){if(performance.now()>n)return`refused`;await bf(pf)}}}return`cancelled`}release(){this.wanted=!1,this.attempt++,this.locked&&(this.releasing=!0,document.exitPointerLock())}async catchMouse(){let e=!1,t={get unadjustedMovement(){return e=!0,!0}};try{this.raw=!1,await this.canvas.requestPointerLock(t),this.raw=e}catch(e){if(e.name!==`NotSupportedError`)throw e;await this.canvas.requestPointerLock()}}onUnlock(e){document.addEventListener(`pointerlockchange`,()=>{let t=this.releasing;this.releasing=!1,this.locked?this.wanted||this.release():t||(this.wanted=!1,this.attempt++,e())})}takePress(){let e=this.anyPress;return this.anyPress=null,e}reset(){this.keys.clear(),this.run.reset(),this.tapped.clear(),this.wheel=this.zoom=0,this.digit=null,this.look.reset()}press(e){this.keys.add(e),this.tapped.add(e)}read(e){let t=(...e)=>e.some(e=>this.keys.has(e)||this.tapped.has(e));e.moveRight+=Number(t(`KeyD`,`ArrowRight`))-Number(t(`KeyA`,`ArrowLeft`)),e.moveForward+=Number(t(`KeyW`,`ArrowUp`))-Number(t(`KeyS`,`ArrowDown`));let n=this.look.take(performance.now());e.turnLeft-=n.x*lf,e.lookUp-=n.y*lf,e.jump||=t(`Space`),e.action||=t(`Mouse0`),e.sprint||=this.run.held||t(`ShiftLeft`),e.use||=t(`KeyF`),e.dodge||=t(`KeyQ`),e.block||=t(`KeyE`),e.place||=t(`Mouse2`),e.swap||=t(`Tab`),e.rise||=t(`Space`),e.sink||=t(`KeyC`),e.camera||=t(`KeyV`),e.mark||=t(`KeyM`),e.zoom+=this.zoom;let r=Math.abs(this.wheel)>=uf?Math.sign(this.wheel):0;e.step+=r,r!==0&&(this.wheel=0),e.pick=this.digit??e.pick,e.foe=this.digit??e.foe,e.foeLevel||=t(`KeyQ`),e.foeCount||=t(`KeyE`),e.placeFoe||=t(`Mouse0`)&&!this.catching.has(`Mouse0`),e.removeFoe||=t(`Mouse2`)&&!this.catching.has(`Mouse2`);let i=this.keys.size>0||this.tapped.size>0||this.zoom!==0||n.x!==0||n.y!==0;return this.zoom=0,this.digit=null,this.tapped.clear(),i}},bf=e=>new Promise(t=>setTimeout(t,e)),xf=150,Sf=.8,Cf=1.6,wf=300,Tf=1e4,Ef=20,ep=class{moves=[];frames=[];caught=null;quietUntil=0;reports=0;move(e){this.moves=[...this.moves.slice(-59),e],e.dropped&&this.catch(e.time,`dropped`)}frame(e,t,n,r){this.frames=[...this.frames.slice(-29),{time:e,yaw:t,pitch:n,pad:r}];let i=this.frames.filter(t=>e-t.time<=xf),a=i.length>1?i:this.frames.slice(-2);if(a.some(e=>Math.abs(e.pitch-n)>Sf)?this.catch(e,`pitch`):a.some(e=>Math.abs(e.yaw-t)>Cf)&&this.catch(e,`yaw`),!this.caught||e-this.caught.time<wf)return null;let{why:o,time:s}=this.caught;this.caught=null,this.quietUntil=e+Tf,this.reports++;let c=e=>Math.round(e-s);return{why:o,moves:this.moves.map(({x:e,y:t,time:n,dropped:r})=>[c(n),Math.round(e),Math.round(t),...r?[`dropped`]:[]]),frames:this.frames.map(({time:e,yaw:t,pitch:n,pad:r})=>[c(e),...[t,n,r].map(e=>Number(e.toFixed(3)))])}}forget(){this.frames=[]}catch(e,t){this.caught||e<this.quietUntil||this.reports>=Ef||(this.caught={time:e,why:t})}},tp=class{gamepad=new Sd;keyboard;device=`keyboard`;lookLog=new ep;padLook=0;constructor(e){this.keyboard=new yf(e),this.keyboard.look.onMove=e=>this.lookLog.move(e)}get updateHeld(){return this.gamepad.updateHeld||this.keyboard.updateHeld}set updateOffered(e){this.gamepad.updateOffered=this.keyboard.updateOffered=e}pollAnyPress(){let e=this.gamepad.pollAnyPress(),t=this.keyboard.takePress();return e?{device:`gamepad`,meaning:e}:t}read(e){let t={moveRight:0,moveForward:0,turnLeft:0,lookUp:0,jump:!1,action:!1,sprint:!1,use:!1,dodge:!1,block:!1,place:!1,swap:!1,step:0,pick:null,rise:!1,sink:!1,zoom:0,camera:!1,foe:null,foeStep:0,foeLevel:!1,foeCount:!1,placeFoe:!1,removeFoe:!1,mark:!1,markFlying:!1};this.keyboard.read(t)&&(this.device=`keyboard`);let n=t.lookUp;return this.gamepad.read(t,e)&&(this.device=`gamepad`),this.padLook=t.lookUp-n,t}},np={WrongVersion:4001,Full:4002,Replaced:4003,BadMessage:4004,Restored:4005};function rp(e){let t=+!!e.jump|(e.action?2:0)|(e.sprint?4:0)|(e.use?8:0)|(e.dodge?16:0)|(e.place?32:0)|(e.hand===`tool`?64:0)|(e.hand===`weapon`?128:0)|(e.block?256:0);return[e.moveRight,e.moveForward,e.yaw,e.pitch,t,e.slot,e.craft]}function ip({x:e,y:t,z:n,vx:r,vy:i,vz:a,facing:o,onGround:s,inWater:c}){return[e,t,n,r,i,a,o,!!s|(c?2:0)]}var ap=({x:e,y:t,z:n,yaw:r,pitch:i})=>[e,t,n,r,i],op=[{maxPixels:2073600,shadowMap:2048,shadowReach:46,grass:1,grassDistance:60},{maxPixels:144e4,shadowMap:2048,shadowReach:40,grass:.6,grassDistance:45},{maxPixels:921600,shadowMap:1024,shadowReach:30,grass:.35,grassDistance:32},{maxPixels:518400,shadowMap:0,shadowReach:0,grass:0,grassDistance:0}],sp=45,cp=3,lp=class{level;fixed;slowFor=0;constructor(e){let t=e===null||e===``?NaN:Number(e);this.fixed=Number.isInteger(t)&&t>=0&&t<op.length,this.level=this.fixed?t:0}report(e){return this.slowFor=e<sp?this.slowFor+1:0,this.fixed||this.slowFor<cp||this.level===op.length-1?!1:(this.slowFor=0,this.level++,!0)}},up=1e3,dp=1001,fp=1002,pp=1003,mp=1004,hp=1005,gp=1006,_p=1007,vp=1008,yp=1009,bp=1010,xp=1011,Sp=1012,Cp=1013,wp=1014,Tp=1015,Ep=1016,em=1017,tm=1018,nm=1020,rm=35902,im=35899,am=1021,om=1022,sm=1023,cm=1026,lm=1027,um=1028,dm=1029,fm=1030,pm=1031,mm=1033,hm=33776,gm=33777,_m=33778,vm=33779,ym=35840,bm=35841,xm=35842,Sm=35843,Cm=36196,wm=37492,Tm=37496,Em=37488,eh=37489,th=37490,nh=37491,rh=37808,ih=37809,ah=37810,oh=37811,sh=37812,ch=37813,lh=37814,uh=37815,dh=37816,fh=37817,ph=37818,mh=37819,hh=37820,gh=37821,_h=36492,vh=36494,yh=36495,bh=36283,xh=36284,Sh=36285,Ch=36286,wh=2300,Th=2301,Eh=2302,eg=2303,tg=2400,ng=2401,rg=2402,ig=3200,ag=`srgb`,og=`srgb-linear`,sg=`linear`,cg=`srgb`,lg=7680,ug=35044,dg=35048,fg=2e3;function pg(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mg={};function hg(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gg(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=gg(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=gg(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _g(...e){let t=e.join(` `);t in mg||(mg[t]=!0,H(...e))}var vg={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yg=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bg=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xg=1234567,Sg=Math.PI/180,Cg=180/Math.PI;function wg(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bg[e&255]+bg[e>>8&255]+bg[e>>16&255]+bg[e>>24&255]+`-`+bg[t&255]+bg[t>>8&255]+`-`+bg[t>>16&15|64]+bg[t>>24&255]+`-`+bg[n&63|128]+bg[n>>8&255]+`-`+bg[n>>16&255]+bg[n>>24&255]+bg[r&255]+bg[r>>8&255]+bg[r>>16&255]+bg[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function Tg(e,t){return(e%t+t)%t}function Eg(e,t,n){return(1-n)*e+n*t}function e_(e){return 2**Math.floor(Math.log2(e))}function t_(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function n_(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=t_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function r_(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=t_(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var i_={DEG2RAD:Sg,RAD2DEG:Cg,generateUUID:wg,clamp:W,euclideanModulo:Tg,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Eg,damp:function(e,t,n,r){return Eg(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Tg(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xg=e);let t=xg+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sg},radToDeg:function(e){return e*Cg},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:e_,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:r_,denormalize:n_},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},a_=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return o_.copy(this).projectOnVector(e),this.sub(o_)}reflect(e){return this.sub(o_.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},o_=new K,s_=new a_,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _g(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(c_.makeScale(e,t)),this}rotate(e){return _g(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(c_.makeRotation(-e)),this}translate(e,t){return _g(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(c_.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},c_=new q,l_=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u_=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),d_=function(){let e={enabled:!0,workingColorSpace:og,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=f_(e.r),e.g=f_(e.g),e.b=f_(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=p_(e.r),e.g=p_(e.g),e.b=p_(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sg:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[og]:{primaries:t,whitePoint:r,transfer:sg,toXYZ:l_,fromXYZ:u_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ag},outputColorSpaceConfig:{drawingBufferColorSpace:ag}},[ag]:{primaries:t,whitePoint:r,transfer:cg,toXYZ:l_,fromXYZ:u_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ag}}}),e}();function f_(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function p_(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var m_,h_=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{m_===void 0&&(m_=pg(`canvas`)),m_.width=e.width,m_.height=e.height;let t=m_.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=m_}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pg(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=f_(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(f_(t[e]/255)*255):t[e]=f_(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},g_=0,__=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=wg(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(v_(r[t].image)):e.push(v_(r[t]))}else e=v_(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function v_(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?h_.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var y_=0,b_=new K,x_=class e extends yg{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=dp,i=dp,a=gp,o=vp,s=sm,c=yp,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=wg(),this.name=``,this.source=new __(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(b_).x}get height(){return this.source.getSize(b_).y}get depth(){return this.source.getSize(b_).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case up:e.x-=Math.floor(e.x);break;case dp:e.x=e.x<0?0:1;break;case fp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case up:e.y-=Math.floor(e.y);break;case dp:e.y=e.y<0?0:1;break;case fp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};x_.DEFAULT_IMAGE=null,x_.DEFAULT_MAPPING=300,x_.DEFAULT_ANISOTROPY=1;var S_=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},C_=class extends yg{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gp,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new S_(0,0,e,t),this.scissorTest=!1,this.viewport=new S_(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new x_({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gp,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new __(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},w_=class extends C_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},T_=class extends x_{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pp,this.minFilter=pp,this.wrapR=dp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends x_{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pp,this.minFilter=pp,this.wrapR=dp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},E_=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/e1.setFromMatrixColumn(e,0).length(),i=1/e1.setFromMatrixColumn(e,1).length(),a=1/e1.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n1,e,r1)}lookAt(e,t,n){let r=this.elements;return o1.subVectors(e,t),o1.lengthSq()===0&&(o1.z=1),o1.normalize(),i1.crossVectors(n,o1),i1.lengthSq()===0&&(Math.abs(n.z)===1?o1.x+=1e-4:o1.z+=1e-4,o1.normalize(),i1.crossVectors(n,o1)),i1.normalize(),a1.crossVectors(o1,i1),r[0]=i1.x,r[4]=a1.x,r[8]=o1.x,r[1]=i1.y,r[5]=a1.y,r[9]=o1.y,r[2]=i1.z,r[6]=a1.z,r[10]=o1.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=e1.set(r[0],r[1],r[2]).length(),o=e1.set(r[4],r[5],r[6]).length(),s=e1.set(r[8],r[9],r[10]).length();i<0&&(a=-a),t1.copy(this);let c=1/a,l=1/o,u=1/s;return t1.elements[0]*=c,t1.elements[1]*=c,t1.elements[2]*=c,t1.elements[4]*=l,t1.elements[5]*=l,t1.elements[6]*=l,t1.elements[8]*=u,t1.elements[9]*=u,t1.elements[10]*=u,t.setFromRotationMatrix(t1),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fg,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fg,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},e1=new K,t1=new E_,n1=new K(0,0,0),r1=new K(1,1,1),i1=new K,a1=new K,o1=new K,s1=new E_,c1=new a_,l1=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return s1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c1.setFromEuler(this),this.setFromQuaternion(c1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};l1.DEFAULT_ORDER=`XYZ`;var u1=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},d1=0,f1=new K,p1=new a_,m1=new E_,h1=new K,g1=new K,_1=new K,v1=new a_,y1=new K(1,0,0),b1=new K(0,1,0),x1=new K(0,0,1),S1={type:`added`},C1={type:`removed`},w1={type:`childadded`,child:null},T1={type:`childremoved`,child:null},E1=!0,e0=!0,t0=class e extends yg{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=wg(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new l1,r=new a_,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new E_},normalMatrix:{value:new q}}),this.matrix=new E_,this.matrixWorld=new E_,this.matrixAutoUpdate=E1,this.matrixWorldAutoUpdate=e0,this.matrixWorldNeedsUpdate=!1,this.layers=new u1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return p1.setFromAxisAngle(e,t),this.quaternion.multiply(p1),this}rotateOnWorldAxis(e,t){return p1.setFromAxisAngle(e,t),this.quaternion.premultiply(p1),this}rotateX(e){return this.rotateOnAxis(y1,e)}rotateY(e){return this.rotateOnAxis(b1,e)}rotateZ(e){return this.rotateOnAxis(x1,e)}translateOnAxis(e,t){return f1.copy(e).applyQuaternion(this.quaternion),this.position.add(f1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(y1,e)}translateY(e){return this.translateOnAxis(b1,e)}translateZ(e){return this.translateOnAxis(x1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(m1.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?h1.copy(e):h1.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),g1.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?m1.lookAt(g1,h1,this.up):m1.lookAt(h1,g1,this.up),this.quaternion.setFromRotationMatrix(m1),r&&(m1.extractRotation(r.matrixWorld),p1.setFromRotationMatrix(m1),this.quaternion.premultiply(p1.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(S1),w1.child=e,this.dispatchEvent(w1),w1.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C1),T1.child=e,this.dispatchEvent(T1),T1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),m1.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),m1.multiply(e.parent.matrixWorld)),e.applyMatrix4(m1),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(S1),w1.child=e,this.dispatchEvent(w1),w1.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g1,e,_1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g1,v1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _g(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),E1}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_g(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),E1=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _g(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),e0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_g(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),e0=e}};t0.DEFAULT_UP=new K(0,1,0);var n0=class extends t0{constructor(){super(),this.isGroup=!0,this.type=`Group`}},r0={type:`move`},i0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new n0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new n0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new n0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new n0;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},a0={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},o0={h:0,s:0,l:0},s0={h:0,s:0,l:0};function c0(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ag){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,d_.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=d_.workingColorSpace){return this.r=e,this.g=t,this.b=n,d_.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=d_.workingColorSpace){if(e=Tg(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=c0(i,r,e+1/3),this.g=c0(i,r,e),this.b=c0(i,r,e-1/3)}return d_.colorSpaceToWorking(this,r),this}setStyle(e,t=ag){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ag){let n=a0[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=f_(e.r),this.g=f_(e.g),this.b=f_(e.b),this}copyLinearToSRGB(e){return this.r=p_(e.r),this.g=p_(e.g),this.b=p_(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ag){return d_.workingToColorSpace(l0.copy(this),e),Math.round(W(l0.r*255,0,255))*65536+Math.round(W(l0.g*255,0,255))*256+Math.round(W(l0.b*255,0,255))}getHexString(e=ag){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=d_.workingColorSpace){d_.workingToColorSpace(l0.copy(this),t);let n=l0.r,r=l0.g,i=l0.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=d_.workingColorSpace){return d_.workingToColorSpace(l0.copy(this),t),e.r=l0.r,e.g=l0.g,e.b=l0.b,e}getStyle(e=ag){d_.workingToColorSpace(l0.copy(this),e);let t=l0.r,n=l0.g,r=l0.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(o0),this.setHSL(o0.h+e,o0.s+t,o0.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(o0),e.getHSL(s0),o0.s===0&&(o0.h=s0.h),s0.s===0&&(s0.h=o0.h);let n=Eg(o0.h,s0.h,t),r=Eg(o0.s,s0.s,t),i=Eg(o0.l,s0.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},l0=new Y;Y.NAMES=a0;var u0=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},d0=class extends t0{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new l1,this.environmentIntensity=1,this.environmentRotation=new l1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},f0=new K,p0=new K,m0=new K,h0=new K,g0=new K,_0=new K,v0=new K,y0=new K,b0=new K,x0=new K,S0=new S_,C0=new S_,w0=new S_,T0=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),f0.subVectors(e,t),r.cross(f0);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){f0.subVectors(r,t),p0.subVectors(n,t),m0.subVectors(e,t);let a=f0.dot(f0),o=f0.dot(p0),s=f0.dot(m0),c=p0.dot(p0),l=p0.dot(m0),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,h0)!==null&&h0.x>=0&&h0.y>=0&&h0.x+h0.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,h0)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,h0.x),s.addScaledVector(a,h0.y),s.addScaledVector(o,h0.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return S0.setScalar(0),C0.setScalar(0),w0.setScalar(0),S0.fromBufferAttribute(e,t),C0.fromBufferAttribute(e,n),w0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(S0,i.x),a.addScaledVector(C0,i.y),a.addScaledVector(w0,i.z),a}static isFrontFacing(e,t,n,r){return f0.subVectors(n,t),p0.subVectors(e,t),f0.cross(p0).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return f0.subVectors(this.c,this.b),p0.subVectors(this.a,this.b),f0.cross(p0).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;g0.subVectors(r,n),_0.subVectors(i,n),y0.subVectors(e,n);let s=g0.dot(y0),c=_0.dot(y0);if(s<=0&&c<=0)return t.copy(n);b0.subVectors(e,r);let l=g0.dot(b0),u=_0.dot(b0);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(g0,a);x0.subVectors(e,i);let f=g0.dot(x0),p=_0.dot(x0);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_0,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return v0.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(v0,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(g0,a).addScaledVector(_0,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E0=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tv.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tv.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tv):tv.fromBufferAttribute(r,t),tv.applyMatrix4(e.matrixWorld),this.expandByPoint(tv);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nv.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nv.copy(e.boundingBox)),nv.applyMatrix4(e.matrixWorld),this.union(nv)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tv),tv.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lv),uv.subVectors(this.max,lv),rv.subVectors(e.a,lv),iv.subVectors(e.b,lv),av.subVectors(e.c,lv),!mv(pv,rv,iv,av,uv)))return!1;ov.subVectors(iv,rv),sv.subVectors(av,iv),cv.subVectors(rv,av);let t=[0,-ov.z,ov.y,0,-sv.z,sv.y,0,-cv.z,cv.y,ov.z,0,-ov.x,sv.z,0,-sv.x,cv.z,0,-cv.x,-ov.y,ov.x,0,-sv.y,sv.x,0,-cv.y,cv.x,0];return mv(t,rv,iv,av,uv)?(dv.crossVectors(ov,sv),t=[dv.x,dv.y,dv.z],mv(t,rv,iv,av,uv)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tv).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tv).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ev[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ev[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ev[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ev[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ev[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ev[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ev[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ev[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ev)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ev=[new K,new K,new K,new K,new K,new K,new K,new K],tv=new K,nv=new E0,rv=new K,iv=new K,av=new K,ov=new K,sv=new K,cv=new K,lv=new K,uv=new K,dv=new K,fv=new K,pv=[1,0,0,0,1,0,0,0,1];function mv(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fv.fromArray(e,a);let o=i.x*Math.abs(fv.x)+i.y*Math.abs(fv.y)+i.z*Math.abs(fv.z),s=t.dot(fv),c=n.dot(fv),l=r.dot(fv);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hv=new K,gv=new G,_v=0,vv=class extends yg{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ug,this.updateRanges=[],this.gpuType=Tp,this.version=0,this._normalizationScale=e===void 0?void 0:t_(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gv.fromBufferAttribute(this,t),gv.applyMatrix3(e),this.setXY(t,gv.x,gv.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hv.fromBufferAttribute(this,t),hv.applyMatrix3(e),this.setXYZ(t,hv.x,hv.y,hv.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hv.fromBufferAttribute(this,t),hv.applyMatrix4(e),this.setXYZ(t,hv.x,hv.y,hv.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hv.fromBufferAttribute(this,t),hv.applyNormalMatrix(e),this.setXYZ(t,hv.x,hv.y,hv.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hv.fromBufferAttribute(this,t),hv.transformDirection(e),this.setXYZ(t,hv.x,hv.y,hv.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?n_(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?r_(e,this.array):Math.round(e*t)}},yv=class extends vv{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bv=class extends vv{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xv=class extends vv{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sv=new E0,Cv=new K,wv=new K,Tv=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sv.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cv.subVectors(e,this.center);let t=Cv.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cv,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cv.copy(e.center).add(wv)),this.expandByPoint(Cv.copy(e.center).sub(wv)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ev=0,ey=new E_,ty=new t0,ny=new K,ry=new E0,iy=new E0,ay=new K,oy=new K,sy=new K,cy=class e extends yg{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=wg(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?bv:yv)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ey.makeRotationFromQuaternion(e),this.applyMatrix4(ey),this}rotateX(e){return ey.makeRotationX(e),this.applyMatrix4(ey),this}rotateY(e){return ey.makeRotationY(e),this.applyMatrix4(ey),this}rotateZ(e){return ey.makeRotationZ(e),this.applyMatrix4(ey),this}translate(e,t,n){return ey.makeTranslation(e,t,n),this.applyMatrix4(ey),this}scale(e,t,n){return ey.makeScale(e,t,n),this.applyMatrix4(ey),this}lookAt(e){return ty.lookAt(e),ty.updateMatrix(),this.applyMatrix4(ty.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ny).negate(),this.translate(ny.x,ny.y,ny.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xv(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new E0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ry.setFromBufferAttribute(n),this.morphTargetsRelative?(oy.addVectors(this.boundingBox.min,ry.min),sy.addVectors(this.boundingBox.max,ry.max),this.boundingBox.expandByPoint(oy),this.boundingBox.expandByPoint(sy)):(this.boundingBox.expandByPoint(ry.min),this.boundingBox.expandByPoint(ry.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tv);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ry.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];iy.setFromBufferAttribute(n),this.morphTargetsRelative?(oy.addVectors(ry.min,iy.min),sy.addVectors(ry.max,iy.max),ry.expandByPoint(oy),ry.expandByPoint(sy)):(ry.expandByPoint(iy.min),ry.expandByPoint(iy.max))}ry.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ay.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ay));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ay.fromBufferAttribute(a,t),o&&(ny.fromBufferAttribute(e,t),ay.add(ny)),r=Math.max(r,n.distanceToSquared(ay))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vv(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vv(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ay.fromBufferAttribute(e,t),ay.normalize(),e.setXYZ(t,ay.x,ay.y,ay.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vv(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ly=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ug,this.updateRanges=[],this.version=0,this.uuid=wg()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uy(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wg()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var dy=new K,fy=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:t_(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dy.fromBufferAttribute(this,t),dy.applyMatrix4(e),this.setXYZ(t,dy.x,dy.y,dy.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dy.fromBufferAttribute(this,t),dy.applyNormalMatrix(e),this.setXYZ(t,dy.x,dy.y,dy.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dy.fromBufferAttribute(this,t),dy.transformDirection(e),this.setXYZ(t,dy.x,dy.y,dy.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){hg(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vv(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hg(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?n_(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?r_(e,this.data.array):Math.round(e*t)}},py=new K,my=new K,hy=new q,gy=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=py.subVectors(n,t).cross(my.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(py),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hy.getNormalMatrix(e),r=this.coplanarPoint(py).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_y=0,vy=class extends yg{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=wg(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lg,this.stencilZFail=lg,this.stencilZPass=lg,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gy().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yy=class extends vy{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},by,xy=new K,Sy=new K,Cy=new K,wy=new G,Ty=new G,Ey=new E_,e2=new K,t2=new K,n2=new K,r2=new G,i2=new G,a2=new G,o2=class extends t0{constructor(e=new yy){if(super(),this.isSprite=!0,this.type=`Sprite`,by===void 0){by=new cy;let e=new ly(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);by.setIndex([0,1,2,0,2,3]),by.setAttribute(`position`,new fy(e,3,0,!1)),by.setAttribute(`uv`,new fy(e,2,3,!1))}this.geometry=by,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Sy.setFromMatrixScale(this.matrixWorld),Ey.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cy.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sy.multiplyScalar(-Cy.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;s2(e2.set(-.5,-.5,0),Cy,a,Sy,r,i),s2(t2.set(.5,-.5,0),Cy,a,Sy,r,i),s2(n2.set(.5,.5,0),Cy,a,Sy,r,i),r2.set(0,0),i2.set(1,0),a2.set(1,1);let o=e.ray.intersectTriangle(e2,t2,n2,!1,xy);if(o===null&&(s2(t2.set(-.5,.5,0),Cy,a,Sy,r,i),i2.set(0,1),(o=e.ray.intersectTriangle(e2,n2,t2,!1,xy))===null))return;let s=e.ray.origin.distanceTo(xy);s<e.near||s>e.far||t.push({distance:s,point:xy.clone(),uv:T0.getInterpolation(xy,e2,t2,n2,r2,i2,a2,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function s2(e,t,n,r,i,a){wy.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ty.copy(wy):(Ty.x=a*wy.x-i*wy.y,Ty.y=i*wy.x+a*wy.y),e.copy(t),e.x+=Ty.x,e.y+=Ty.y,e.applyMatrix4(Ey)}var c2=new K,l2=new K,u2=new K,d2=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,c2)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=c2.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(c2.copy(this.origin).addScaledVector(this.direction,t),c2.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){l2.copy(e).add(t).multiplyScalar(.5),u2.copy(t).sub(e).normalize(),d2.copy(this.origin).sub(l2);let i=e.distanceTo(t)*.5,a=-this.direction.dot(u2),o=d2.dot(this.direction),s=-d2.dot(u2),c=d2.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(l2).addScaledVector(u2,d),f}intersectSphere(e,t){if(e.radius<0)return null;c2.subVectors(e.center,this.origin);let n=c2.dot(this.direction),r=c2.dot(c2)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,c2)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,N=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,P=j-te*M,F=ee-ne*M,se=P*oe-F*ae,ce=N*F-ie*P,le=ae*ie-oe*N;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=re*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},p2=class extends vy{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l1,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m2=new E_,h2=new t,g2=new Tv,_2=new K,v2=new K,y2=new K,b2=new K,x2=new K,S2=new K,C2=new K,w2=new G,T2=new G,E2=new G,e4=new S_,t4=new S_,n4=new K,r4=new K,X=class extends t0{constructor(e=new cy,t=new p2){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){t4.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(e4.fromBufferAttribute(a[e],t),o?t4.addScaledVector(e4,r):t4.addScaledVector(e4.sub(n),r))}n.add(t4)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),g2.copy(n.boundingSphere),g2.applyMatrix4(i),h2.copy(e.ray).recast(e.near),g2.containsPoint(h2.origin)===!1&&(h2.intersectSphere(g2,_2)===null||h2.origin.distanceToSquared(_2)>(e.far-e.near)**2)||(m2.copy(i).invert(),h2.copy(e.ray).applyMatrix4(m2),(n.boundingBox===null||h2.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,h2)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=i4(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=i4(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=i4(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=i4(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function i4(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,v2),e.getVertexAttribute(`position`,c,y2),e.getVertexAttribute(`position`,l,b2);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;r4.copy(s),r4.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(r4);return c<n.near||c>n.far?null:{distance:c,point:r4.clone(),object:e}}(e,t,n,r,v2,y2,b2,n4);if(u){let t=new K;T0.getBarycoord(n4,v2,y2,b2,t),i&&(e.getVertexAttribute(`uv`,s,w2),e.getVertexAttribute(`uv`,c,T2),e.getVertexAttribute(`uv`,l,E2),u.uv=new G().addScaledVector(w2,t.x).addScaledVector(T2,t.y).addScaledVector(E2,t.z)),a&&(e.getVertexAttribute(`uv1`,s,w2),e.getVertexAttribute(`uv1`,c,T2),e.getVertexAttribute(`uv1`,l,E2),u.uv1=new G().addScaledVector(w2,t.x).addScaledVector(T2,t.y).addScaledVector(E2,t.z)),o&&(e.getVertexAttribute(`normal`,s,x2),e.getVertexAttribute(`normal`,c,S2),e.getVertexAttribute(`normal`,l,C2),u.normal=new K().addScaledVector(x2,t.x).addScaledVector(S2,t.y).addScaledVector(C2,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};T0.getNormal(v2,y2,b2,n.normal),u.face=n,u.barycoord=t}return u}var a4=class extends x_{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pp,l=pp,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},o4=class extends vv{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},s4=new E_,c4=new E_,l4=[],u4=new E0,d4=new E_,f4=new X,p4=new Tv,m4=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new o4(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,d4)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new E0),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,s4),u4.copy(e.boundingBox).applyMatrix4(s4),this.boundingBox.union(u4)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tv),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,s4),p4.copy(e.boundingSphere).applyMatrix4(s4),this.boundingSphere.union(p4)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(f4.geometry=this.geometry,f4.material=this.material,f4.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),p4.copy(this.boundingSphere),p4.applyMatrix4(n),e.ray.intersectsSphere(p4)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,s4),c4.multiplyMatrices(n,s4),f4.matrixWorld=c4,f4.raycast(e,l4);for(let e=0,n=l4.length;e<n;e++){let n=l4[e];n.instanceId=i,n.object=this,t.push(n)}l4.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new o4(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new a4(new Float32Array(r*this.count),r,this.count,um,Tp));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},h4=new Tv,g4=new G(.5,.5),_4=new K,v4=class{constructor(e=new gy,t=new gy,n=new gy,r=new gy,i=new gy,a=new gy){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fg,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),h4.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),h4.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(h4)}intersectsSprite(e){return h4.center.set(0,0,0),h4.radius=.7071067811865476+g4.distanceTo(e.center),h4.applyMatrix4(e.matrixWorld),this.intersectsSphere(h4)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_4.x=r.normal.x>0?e.max.x:e.min.x,_4.y=r.normal.y>0?e.max.y:e.min.y,_4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y4=new E_,b4=class e{constructor(){this.coordinateSystem=fg,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];y4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new v4),n[e].setFromProjectionMatrix(y4,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new v4),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},x4=class extends vy{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},S4=new K,C4=new K,w4=new E_,T4=new t,E4=new Tv,e3=new K,t3=new K,n3=class extends t0{constructor(e=new cy,t=new x4){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)S4.fromBufferAttribute(t,e-1),C4.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=S4.distanceTo(C4);e.setAttribute(`lineDistance`,new xv(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),E4.copy(n.boundingSphere),E4.applyMatrix4(r),E4.radius+=i,e.ray.intersectsSphere(E4)===!1)return;w4.copy(r).invert(),T4.copy(e.ray).applyMatrix4(w4);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=r3(this,e,T4,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=r3(this,e,T4,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=r3(this,e,T4,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=r3(this,e,T4,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function r3(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(S4.fromBufferAttribute(s,i),C4.fromBufferAttribute(s,a),n.distanceSqToSegment(S4,C4,e3,t3)>r)return;e3.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(e3);if(!(c<t.near||c>t.far))return{distance:c,point:t3.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var i3=new K,a3=new K,o3=class extends n3{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)i3.fromBufferAttribute(t,e),a3.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+i3.distanceTo(a3);e.setAttribute(`lineDistance`,new xv(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},s3=class extends x_{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},c3=class extends x_{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},l3=class extends x_{constructor(e,t,n=wp,r,i,a,o=pp,s=pp,c,l=cm,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new __(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},u3=class extends l3{constructor(e,t=wp,n=301,r,i,a=pp,o=pp,s,c=cm){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},d3=class extends x_{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},f3=class e extends cy{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xv(c,3)),this.setAttribute(`normal`,new xv(l,3)),this.setAttribute(`uv`,new xv(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},p3=class e extends cy{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xv(u,3)),this.setAttribute(`normal`,new xv(d,3)),this.setAttribute(`uv`,new xv(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},m3=new K,h3=new K,g3=new K,_3=new T0,v3=class extends cy{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(Sg*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=_3;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),_3.getNormal(g3),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=_3[s[e]],d=_3[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(g3.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:g3.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;m3.fromBufferAttribute(i,t),h3.fromBufferAttribute(i,n),u.push(m3.x,m3.y,m3.z),u.push(h3.x,h3.y,h3.z)}this.setAttribute(`position`,new xv(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},y3=class e extends cy{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xv(p,3)),this.setAttribute(`normal`,new xv(m,3)),this.setAttribute(`uv`,new xv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},b3=class e extends cy{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new xv(s,3)),this.setAttribute(`normal`,new xv(c,3)),this.setAttribute(`uv`,new xv(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},x3=class e extends cy{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xv(p,3)),this.setAttribute(`normal`,new xv(m,3)),this.setAttribute(`uv`,new xv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function S3(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(w3(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(w3(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=S3(e[n]);for(let e in r)t[e]=r[e]}return t}function w3(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function T3(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:d_.workingColorSpace}var E3={clone:S3,merge:n},e6=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t6=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,n6=class extends vy{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e6,this.fragmentShader=t6,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=S3(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new S_().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new E_().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},r6=class extends n6{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},i6=class extends vy{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l1,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},a6=class extends vy{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},o6=class extends vy{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function s6(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function c6(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var l6=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},u6=class extends l6{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tg,endingEnd:tg}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ng:i=e,o=2*t-n;break;case rg:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ng:a=e,s=2*n-t;break;case rg:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},d6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},f6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},p6=class extends l6{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=g6(n,t,g,y,r);i[p]=m6(x,o,_,b,m)}return i}};function m6(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function h6(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function g6(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=m6(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=h6(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _6=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=s6(t,this.TimeBufferType),this.values=s6(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:s6(e.times,Array),values:s6(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),c6(e.settings)&&(n.settings={inTangents:s6(e.settings.inTangents,Array),outTangents:s6(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new u6(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new p6(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wh:t=this.InterpolantFactoryMethodDiscrete;break;case Th:t=this.InterpolantFactoryMethodLinear;break;case Eh:t=this.InterpolantFactoryMethodSmooth;break;case eg:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wh;case this.InterpolantFactoryMethodLinear:return Th;case this.InterpolantFactoryMethodSmooth:return Eh;case this.InterpolantFactoryMethodBezier:return eg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;c6(this.settings)&&(v6(this.settings.inTangents,e),v6(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;c6(this.settings)&&(y6(this.settings.inTangents,e),y6(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Eh,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,c6(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function v6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function y6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_6.prototype.ValueTypeName=``,_6.prototype.TimeBufferType=Float32Array,_6.prototype.ValueBufferType=Float32Array,_6.prototype.DefaultInterpolation=Th;var r=class extends _6{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=wh,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var x6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};x6.prototype.ValueTypeName=`color`;var S6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};S6.prototype.ValueTypeName=`number`;var C6=class extends l6{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)a_.slerpFlat(i,0,a,c-o,a,c,s);return i}},w6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new C6(this.times,this.values,this.getValueSize(),e)}};w6.prototype.ValueTypeName=`quaternion`,w6.prototype.InterpolantFactoryMethodSmooth=void 0;var T6=class extends _6{constructor(e,t,n){super(e,t,n)}};T6.prototype.ValueTypeName=`string`,T6.prototype.ValueBufferType=Array,T6.prototype.DefaultInterpolation=wh,T6.prototype.InterpolantFactoryMethodLinear=void 0,T6.prototype.InterpolantFactoryMethodSmooth=void 0;var E6=class extends _6{constructor(e,t,n,r){super(e,t,n,r)}};E6.prototype.ValueTypeName=`vector`;var eb=class extends t0{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tb=class extends eb{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(t0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nb=new E_,rb=new K,ib=new K,ab=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=yp,this.map=null,this.mapPass=null,this.matrix=new E_,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new v4,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new S_(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rb.setFromMatrixPosition(e.matrixWorld),t.position.copy(rb),ib.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ib),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nb,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nb)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ob=new K,sb=new a_,cb=new K,lb=class extends t0{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new E_,this.projectionMatrix=new E_,this.projectionMatrixInverse=new E_,this.coordinateSystem=fg,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ob,sb,cb),cb.x===1&&cb.y===1&&cb.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ob,sb,cb.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ob,sb,cb),cb.x===1&&cb.y===1&&cb.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ob,sb,cb.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ub=new K,db=new G,fb=new G,pb=class extends lb{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cg*2*Math.atan(Math.tan(Sg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ub.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ub.x,ub.y).multiplyScalar(-e/ub.z),ub.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ub.x,ub.y).multiplyScalar(-e/ub.z)}getViewSize(e,t){return this.getViewBounds(e,db,fb),t.subVectors(fb,db)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sg*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mb=class extends ab{constructor(){super(new pb(90,1,.5,500)),this.isPointLightShadow=!0}},hb=class extends eb{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gb=class extends lb{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_b=class extends ab{constructor(){super(new gb(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vb=class extends eb{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(t0.DEFAULT_UP),this.updateMatrix(),this.target=new t0,this.shadow=new _b}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yb=-90,bb=1,xb=class extends t0{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pb(yb,bb,e,t);r.layers=this.layers,this.add(r);let i=new pb(yb,bb,e,t);i.layers=this.layers,this.add(i);let a=new pb(yb,bb,e,t);a.layers=this.layers,this.add(a);let o=new pb(yb,bb,e,t);o.layers=this.layers,this.add(o);let s=new pb(yb,bb,e,t);s.layers=this.layers,this.add(s);let c=new pb(yb,bb,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sb=class extends pb{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cb=RegExp(`[\\[\\]\\.:\\/]`,`g`),wb=`[^\\[\\]\\.:\\/]`,Tb=`((?:WC+[\\/:])*)`.replace(`WC`,wb),Eb=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wb),e8=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wb),t8=RegExp(`^`+Tb+`([^\\[\\]:\\/]+)?`+Eb+e8+`$`),n8=[`material`,`materials`,`bones`,`map`],r8=[`__proto__`,`constructor`,`prototype`],i8=class{constructor(e,t,n){let r=n||a8.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},a8=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cb,``)}static parseTrackName(e){let t=t8.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);n8.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r8.includes(r)||r8.includes(n.objectIndex)||r8.includes(i)||r8.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function o8(e,t,n,r){let i=function(e){switch(e){case yp:case bp:return{byteLength:1,components:1};case Sp:case xp:case Ep:return{byteLength:2,components:1};case em:case tm:return{byteLength:2,components:4};case wp:case Cp:case Tp:return{byteLength:4,components:1};case rm:case im:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case am:return e*t;case um:case dm:return e*t/i.components*i.byteLength;case fm:case pm:return e*t*2/i.components*i.byteLength;case om:return e*t*3/i.components*i.byteLength;case sm:case mm:return e*t*4/i.components*i.byteLength;case hm:case gm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _m:case vm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bm:case Sm:return Math.max(e,16)*Math.max(t,8)/4;case ym:case xm:return Math.max(e,8)*Math.max(t,8)/2;case Cm:case wm:case Em:case eh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tm:case th:case nh:case rh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _h:case vh:case yh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bh:case xh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sh:case Ch:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}a8.Composite=i8,a8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},a8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},a8.prototype.GetterByBindingType=[a8.prototype._getValue_direct,a8.prototype._getValue_array,a8.prototype._getValue_arrayElement,a8.prototype._getValue_toArray],a8.prototype.SetterByBindingTypeAndVersioning=[[a8.prototype._setValue_direct,a8.prototype._setValue_direct_setNeedsUpdate,a8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_array,a8.prototype._setValue_array_setNeedsUpdate,a8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_arrayElement,a8.prototype._setValue_arrayElement_setNeedsUpdate,a8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a8.prototype._setValue_fromArray,a8.prototype._setValue_fromArray_setNeedsUpdate,a8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function s8(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function c8(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},l8=class extends w_{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new s3(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new f3(5,5,5),i=new n6({name:`CubemapFromEquirect`,uniforms:S3(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gp),new xb(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},u8=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xb(1,10,null),this._boxMesh=new X(new f3(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=m8(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p8(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m8(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p8(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function d8(e,t,n){return new l8(e,{minFilter:vp,generateMipmaps:t,type:Ep,colorSpace:og,depthBuffer:n})}function f8(e,t,n){return new n6({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function p8(e){return f8(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m8(e){return f8(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h8=256,g8=256,_8=512,v8=class{constructor(e){this._cubeMapGenerator=new u8(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(e_(6/i),16),h8),o=Math.min(2*a,g8),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=d8(a,!1,!1),n.texture.minFilter=gp);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f8(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(e_(n),g8),_8);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=d8(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},y8={basic:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:n([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:n([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:n([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:n([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:n([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:n([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:n([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:n([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};y8.physical={uniforms:n([y8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var b8={r:0,b:0,g:0},x8=new E_,S8=new q;S8.set(-1,0,0,0,1,0,0,0,1);function C8(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new v8(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(b8,T3(e)),n.buffers.color.setClear(b8.r,b8.g,b8.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new f3(1,1,1),new n6({name:`BackgroundCubeMaterial`,uniforms:S3(y8.backgroundCube.uniforms),vertexShader:y8.backgroundCube.vertexShader,fragmentShader:y8.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x8.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(S8),l.material.toneMapped=d_.getTransfer(i.colorSpace)!==cg,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new y3(2,2),new n6({name:`BackgroundMaterial`,uniforms:S3(y8.background.uniforms),vertexShader:y8.background.vertexShader,fragmentShader:y8.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=d_.getTransfer(i.colorSpace)!==cg,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function w8(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function T8(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function E8(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ex(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gy,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tx=256,nx=3,rx=20,ix=256,ax=16,ox=3,sx=new K,cx=new Y,lx=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new u8(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sx}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cx));let h=new xb(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tx,e_(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=d8(e,!1,!1),n=Math.log2(e)-nx;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=d8(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f8(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ix}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=f8(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ax}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ax);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ox)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ix*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f8(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ux(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lx(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lx(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new l8(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function dx(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fx(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bv:yv)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function px(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function hx(e,t,n){let r=new WeakMap,i=new S_;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new T_(h,p,m,u);g.type=Tp,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gx(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _x={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vx(e,t,n,r,i,a){let o=new w_(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cy;u.setAttribute(`position`,new xv([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xv([0,2,0,0,2,0],2));let d=new r6({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new gb(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new w_(t,n,{type:Ep,depthBuffer:!1,stencilBuffer:!1}),c=new w_(t,n,{type:Ep,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new l3(t,n),a===!0&&(l.format=lm,l.type=nm)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},d_.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_x[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var yx=new x_,bx=new l3(1,1),xx=new u3(1),Sx=new T_,Cx=new e,wx=new s3,Tx=[],Ex=[],e5=new Float32Array(16),t5=new Float32Array(9),n5=new Float32Array(4);function r5(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tx[i];if(a===void 0&&(a=new Float32Array(i),Tx[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i5(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a5(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o5(e,t){let n=Ex[t];n===void 0&&(n=new Int32Array(t),Ex[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i5(n,t))return;e.uniform2fv(this.addr,t),a5(n,t)}}function l5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i5(n,t))return;e.uniform3fv(this.addr,t),a5(n,t)}}function u5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i5(n,t))return;e.uniform4fv(this.addr,t),a5(n,t)}}function d5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i5(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a5(n,t)}else{if(i5(n,r))return;n5.set(r),e.uniformMatrix2fv(this.addr,!1,n5),a5(n,r)}}function f5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i5(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a5(n,t)}else{if(i5(n,r))return;t5.set(r),e.uniformMatrix3fv(this.addr,!1,t5),a5(n,r)}}function p5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i5(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a5(n,t)}else{if(i5(n,r))return;e5.set(r),e.uniformMatrix4fv(this.addr,!1,e5),a5(n,r)}}function m5(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i5(n,t))return;e.uniform2iv(this.addr,t),a5(n,t)}}function g5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i5(n,t))return;e.uniform3iv(this.addr,t),a5(n,t)}}function _5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i5(n,t))return;e.uniform4iv(this.addr,t),a5(n,t)}}function v5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i5(n,t))return;e.uniform2uiv(this.addr,t),a5(n,t)}}function b5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i5(n,t))return;e.uniform3uiv(this.addr,t),a5(n,t)}}function x5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i5(n,t))return;e.uniform4uiv(this.addr,t),a5(n,t)}}function S5(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S5(bx):yx,n.setTexture2D(t||a,i)}function w5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cx,i)}function T5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S5(xx):wx,n.setTextureCube(t||a,i)}function E5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sx,i)}function e7(e,t){e.uniform1fv(this.addr,t)}function t7(e,t){let n=r5(t,this.size,2);e.uniform2fv(this.addr,n)}function n7(e,t){let n=r5(t,this.size,3);e.uniform3fv(this.addr,n)}function r7(e,t){let n=r5(t,this.size,4);e.uniform4fv(this.addr,n)}function i7(e,t){let n=r5(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a7(e,t){let n=r5(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o7(e,t){let n=r5(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s7(e,t){e.uniform1iv(this.addr,t)}function c7(e,t){e.uniform2iv(this.addr,t)}function l7(e,t){e.uniform3iv(this.addr,t)}function u7(e,t){e.uniform4iv(this.addr,t)}function d7(e,t){e.uniform1uiv(this.addr,t)}function f7(e,t){e.uniform2uiv(this.addr,t)}function p7(e,t){e.uniform3uiv(this.addr,t)}function m7(e,t){e.uniform4uiv(this.addr,t)}function h7(e,t,n){let r=this.cache,i=t.length,a=o5(n,i),o;i5(r,a)||(e.uniform1iv(this.addr,a),a5(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S5(bx):yx;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function g7(e,t,n){let r=this.cache,i=t.length,a=o5(n,i);i5(r,a)||(e.uniform1iv(this.addr,a),a5(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cx,a[e])}function _7(e,t,n){let r=this.cache,i=t.length,a=o5(n,i),o;i5(r,a)||(e.uniform1iv(this.addr,a),a5(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S5(xx):wx;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function v7(e,t,n){let r=this.cache,i=t.length,a=o5(n,i);i5(r,a)||(e.uniform1iv(this.addr,a),a5(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sx,a[e])}var y7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return s5;case 35664:return c5;case 35665:return l5;case 35666:return u5;case 35674:return d5;case 35675:return f5;case 35676:return p5;case 5124:case 35670:return m5;case 35667:case 35671:return h5;case 35668:case 35672:return g5;case 35669:case 35673:return _5;case 5125:return v5;case 36294:return y5;case 36295:return b5;case 36296:return x5;case 35678:case 36198:case 36298:case 36306:case 35682:return C5;case 35679:case 36299:case 36307:return w5;case 35680:case 36300:case 36308:case 36293:return T5;case 36289:case 36303:case 36311:case 36292:return E5}}(t.type)}},b7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return e7;case 35664:return t7;case 35665:return n7;case 35666:return r7;case 35674:return i7;case 35675:return a7;case 35676:return o7;case 5124:case 35670:return s7;case 35667:case 35671:return c7;case 35668:case 35672:return l7;case 35669:case 35673:return u7;case 5125:return d7;case 36294:return f7;case 36295:return p7;case 36296:return m7;case 35678:case 36198:case 36298:case 36306:case 35682:return h7;case 35679:case 36299:case 36307:return g7;case 35680:case 36300:case 36308:case 36293:return _7;case 36289:case 36303:case 36311:case 36292:return v7}}(t.type)}},x7=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S7=/(\w+)(\])?(\[|\.)?/g;function C7(e,t){e.seq.push(t),e.map[t.id]=t}function w7(e,t,n){let r=e.name,i=r.length;for(S7.lastIndex=0;;){let a=S7.exec(r),o=S7.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C7(n,l===void 0?new y7(s,e,t):new b7(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x7(s),C7(n,e)),n=e}}}var T7=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w7(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E7(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e9=37297,t9=0,n9=new q;function r9(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i9={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a9=new K;function o9(e){return e!==``}function s9(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c9(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l9=/^[ \t]*#include +<([\w\d./]+)>/gm;function u9(e){return e.replace(l9,d9)}function d9(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u9(n)}var f9=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p9(e){return e.replace(f9,m9)}function m9(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h9(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var g9={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_9={302:`ENVMAP_MODE_REFRACTION`},v9={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function y9(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g9[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_9[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:v9[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o9).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o9).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o9).join(`
`)).length>0&&(g+=`
`)):(h=[h9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o9).join(`
`),g=[h9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i9[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){d_._getMatrix(n9,d_.workingColorSpace,e);let t=`mat3( ${n9.elements.map(e=>e.toFixed(4))} )`;switch(d_.getTransfer(e)){case sg:return[t,`LinearTransferOETF`];case cg:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(d_.getLuminanceCoefficients(a9),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a9.x.toFixed(4)}, ${a9.y.toFixed(4)}, ${a9.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o9).join(`
`)),o=u9(o),o=s9(o,n),o=c9(o,n),s=u9(s),s=s9(s,n),s=c9(s,n),o=p9(o),s=p9(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E7(i,i.VERTEX_SHADER,v),x=E7(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r9(i,b,`vertex`),n=r9(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T7(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,e9)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t9++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b9=0,x9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S9(e),t.set(e,n)),n}},S9=class{constructor(e){this.id=b9++,this.code=e,this.usedTimes=0}};function C9(e,t,n,r,i,a){let o=new u1,s=new x9,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=y8[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,ie=N&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:d_.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ct.length-1:null,envMapSize:ie?ct[0].width:null,aoMap:ae,lightMap:oe,bumpMap:P,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&d_.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&d_.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=y8[t];n=E3.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y9(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function w9(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function T9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function eS(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||T9),r.length>1&&r.sort(t||E9),i.length>1&&i.sort(t||E9)}}}function tS(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new eS,e.set(t,[i])):n>=r.length?(i=new eS,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function nS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var rS=0;function iS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function aS(e){let t=new nS,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new E_,o=new E_;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(iS);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=rS++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function oS(e){let t=new aS(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sS(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oS(e),t.set(n,[a])):r>=i.length?(a=new oS(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uS=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],dS=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],fS=new E_,pS=new K,mS=new K;function hS(e,t,n){let r=new v4,i=new G,a=new G,o=new S_,s=new a6,c=new o6,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new n6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:cS,fragmentShader:lS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cy;m.setAttribute(`position`,new vv(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new X(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new w_(i.x,i.y,{format:fm,type:Ep,minFilter:gp,magFilter:gp,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new l3(i.x,i.y,Tp),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=cm,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pp,d.map.depthTexture.magFilter=pp}else l.isPointLight?(d.map=new l8(i.x),d.map.depthTexture=new u3(i.x,wp)):(d.map=new w_(i.x,i.y),d.map.depthTexture=new l3(i.x,i.y,wp)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=cm,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=gp,d.map.depthTexture.magFilter=gp):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pp,d.map.depthTexture.magFilter=pp);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pS.setFromMatrixPosition(l.matrixWorld),e.position.copy(pS),mS.copy(e.position),mS.add(uS[t]),e.up.copy(dS[t]),e.lookAt(mS),e.updateMatrixWorld(),n.makeTranslation(-pS.x,-pS.y,-pS.z),fS.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fS,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new w_(i.x,i.y,{format:fm,type:Ep}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gS(e,t){let n=new function(){let t=!1,n=new S_,r=null,i=new S_(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vg[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new S_().fromArray(ne),ie=new S_().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),P(e.CULL_FACE),le(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _S(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):pg(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sg:d_.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{P(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=d_.getPrimaries(d_.workingColorSpace),r=o.colorSpace===``?null:d_.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===lm,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[up]:e.REPEAT,[dp]:e.CLAMP_TO_EDGE,[fp]:e.MIRRORED_REPEAT},re={[pp]:e.NEAREST,[mp]:e.NEAREST_MIPMAP_NEAREST,[hp]:e.NEAREST_MIPMAP_LINEAR,[gp]:e.LINEAR,[_p]:e.LINEAR_MIPMAP_NEAREST,[vp]:e.LINEAR_MIPMAP_LINEAR},N={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_g(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pp,s=s!==1003&&s!==1006&&a.mipmaps.length>0?mp:pp),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,N[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=d_.getPrimaries(d_.workingColorSpace),r=o.colorSpace===``?null:d_.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===lm,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=o8(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=o8(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(d_.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=F,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function vS(e,t){return{convert:function(n,r=``){let i,a=d_.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new d3(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new n6({vertexShader:yS,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new y3(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},SS=class extends yg{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xS,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new pb;T.viewport=new S_;let E=new pb;E.viewport=new S_;let D=[T,E],O=new Sb,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new i0,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new i0,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new i0,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lm:cm,a=_.stencil?nm:wp);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new w_(d.textureWidth,d.textureHeight,{format:sm,type:yp,depthTexture:new l3(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new w_(f.framebufferWidth,f.framebufferHeight,{format:sm,type:yp,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cg*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new s8;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new pb,o.layers.enable(n),o.viewport=new S_,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new d3,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},CS=new E_,wS=new q;wS.set(-1,0,0,0,1,0,0,0,1);function TS(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wS),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,T3(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ES(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var eC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tC=null,nC=class{constructor(e={}){let{canvas:t=function(){let e=pg(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yp}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mm,pm,dm]),g=new Set([yp,wp,Sp,nm,em,tm]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ag;let j=0,ee=0,M=null,te=-1,ne=null,re=new S_,N=new S_,ie=null,ae=new Y(0),oe=0,P=t.width,F=t.height,se=1,ce=null,le=null,ue=new S_(0,0,P,F),de=new S_(0,0,P,F),fe=!1,pe=new v4,me=new b4,he=!1,ge=!1,_e=new E_,ve=new K,ye=new S_,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),U(`WebGLRenderer: `+e.message),e}function _t(){we=new dx(I),we.init(),mt=new vS(I,we),Te=new E8(I,we,e,mt),L=new gS(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new mx(I),R=new w9,z=new _S(I,we,L,R,Te,mt,Ee),et=new ux(T),tt=new c8(I),ht=new w8(I,tt),nt=new fx(I,tt,Ee,ht),rt=new gx(I,nt,tt,ht,Ee),dt=new hx(I,Te,z),ct=new ex(R),it=new C9(T,et,we,Te,ht,ct),at=new TS(T,R),ot=new tS,st=new sS(we),ut=new C8(T,et,L,rt,p,s),lt=new hS(T,rt,Te),gt=new ES(I,Ee,Te,L),ft=new T8(I,we,Ee),pt=new px(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new vx(m,t.width,t.height,o,r,i));let vt=new SS(T,I);function yt(e){e.preventDefault(),hg(`WebGLRenderer: Context Lost.`),E=!0}function bt(){hg(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(P,F,!1))},this.getSize=function(e){return e.set(P,F)},this.setSize=function(e,n,r=!0){vt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(re.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(N.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:d_.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ne)){let t=e===ne&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(tC===null&&(tC=new a4(eC,16,16,fm,Ep),tC.name=`DFG_LUT`,tC.minFilter=gp,tC.magFilter=gp,tC.wrapS=dp,tC.wrapT=dp,tC.generateMipmaps=!1,tC.needsUpdate=!0),tC)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}T7.upload(I,ln(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T7.upload(I,ln(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new s8;function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(re.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new w_(1,1,{generateMipmaps:!0,type:e?Ep:yp,minFilter:vp,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:d_.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T7.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,fg,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),N.copy(e.scissor),ie=e.scissorTest,L.viewport(re),L.scissor(N),L.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),N.copy(e.scissor),ie=e.scissorTest}else re.copy(ue).multiplyScalar(se).round(),N.copy(de).multiplyScalar(se).round(),ie=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(re),L.scissor(N),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fg}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=d_._getDrawingBufferColorSpace(e),t.unpackColorSpace=d_._getUnpackColorSpace()}},rC=new K;function iC(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rC.copy(t),rC[r]=0,rC.normalize();let l=.5*o/(o+s),u=1-rC.angleTo(e)/c;return Math.sign(rC[n])===1?u*l:s/(o+s)+l+l*(1-u)}var aC=class e extends f3{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=iC(m,c,`z`,`y`,i,n),f[a+1]=1-iC(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-iC(m,c,`z`,`y`,i,n),f[a+1]=1-iC(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-iC(m,c,`x`,`z`,i,e),f[a+1]=iC(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-iC(m,c,`x`,`z`,i,e),f[a+1]=1-iC(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-iC(m,c,`x`,`y`,i,e),f[a+1]=1-iC(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=iC(m,c,`x`,`y`,i,e),f[a+1]=1-iC(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function oC(e,{group:t,size:n,middle:r},{at:i,size:a,color:o,glow:s},c){e.box(t,e.material(o,+!!s),[a[0]*n[0],a[1]*n[1],a[2]*n[2]],[r[0]+i[0]*n[0]*c,r[1]+i[1]*n[1],r[2]-i[2]*n[2]])}var sC={lean:0,left:0,right:0,head:0,twist:0,asleep:!1};function cC({action:e,attack:t,time:n}){if(e===`asleep`)return{...sC,lean:-.22,head:-.55,asleep:!0};if(e===`breath`)return{...sC,lean:-.15,head:-.12+Math.sin(n*30)*.03,left:-.5,right:-.5};if(e===`charge`)return{...sC,lean:-.4,left:-.9,right:-.9};if(e===`dive`)return{...sC,lean:-.5,left:-1.2,right:-1.2};if(e===`recover`){let e=Math.max(0,1-n*2.6);return{...sC,left:t===`swipe`?0:.9*e,right:.9*e,lean:-.28*e,twist:t===`swipe`?.6*e:0}}if(e!==`windup`||!t)return sC;let r=Math.min(1,n/(ni(t).windup*.6)),i=Math.sin(n*40)*.03*r;switch(t){case`swipe`:return{...sC,right:2.2*r,twist:-.6*r,lean:.08*r};case`smash`:return{...sC,left:2.4*r,right:2.4*r,lean:.2*r};case`slam`:return{...sC,left:3*r,right:3*r,head:.35*r,lean:.2*r+.24*Math.min(1,n/ni(t).windup)+i};case`rock`:return{...sC,left:2.7*r,right:2.7*r,lean:.1*r};case`charge`:return{...sC,left:-.7*r,right:-.7*r,lean:-.3*r+i};case`dive`:return{...sC,left:1.1*r,right:1.1*r,lean:.35*r+i};case`breath`:return{...sC,head:.6*r,lean:.12*r,left:-.4*r,right:-.4*r};case`summon`:return{...sC,left:2.8*r+i*4,right:2.8*r-i*4,head:.4*r};default:return{...sC,right:1.7*r,head:.15*r}}}function lC(e,t,n,r=0){let i=new n0;return i.position.set(t,n,r),e.add(i),i}function uC(e,t,n,[r,i,a],o){let s=lC(n,0,0),c=e.material(t.colors.eyes,1);for(let t of[-1,1])e.box(s,c,[r*.2,i*.16,a*.08],[o[0]+t*r*.25,o[1]+i*.08,o[2]-a*.52]);return s}var dC={biped:{leg:.4,torso:[.28,.36,.16],head:[.21,.21,.21],arm:[.09,.3,.1],hand:[.08,.1,.09]},giant:{leg:.32,torso:[.5,.46,.32],head:[.22,.2,.21],arm:[.16,.36,.18],hand:[.2,.22,.21]}};function fC(e,t){let n=e.size,r=dC[e.body===`giant`?`giant`:`biped`],[i,a,o,s]=[r.torso,r.head,r.arm,r.hand].map(e=>[e[0]*n,e[1]*n,e[2]*n]),c=t.material(e.colors.body),l=t.material(e.colors.trim),u=r.leg*n,d=lC(t.body,0,u);t.box(d,c,i,[0,i[1]/2,0]),t.box(d,l,[i[0]*1.08,i[1]*.2,i[2]*1.12],[0,i[1]*.08,0]);let f=lC(d,0,i[1],-i[2]*.12),p=[0,a[1]*.52,0];t.box(f,c,a,p);let m=uC(t,e,f,a,p),h=[],g=[-1,1].map(e=>{let n=lC(d,e*(i[0]+o[0])*.52,i[1]*.92);t.box(n,l,o,[0,-o[1]*.45,0]);let r=[0,-o[1]*.95-s[1]*.3,0];return t.box(n,c,s,r),h.push({group:n,size:s,middle:r}),n}),_=[-1,1].map(e=>{let n=lC(t.body,e*i[0]*.27,u);return t.box(n,l,[i[0]*.4,u,i[2]*.8],[0,-u/2,0]),n});return{eyes:m,parts:{head:{group:f,size:a,middle:p},body:{group:d,size:i,middle:[0,i[1]/2,0]},hand:h[1],otherHand:h[0]},move(e,t){_[0].rotation.x=t*.75,_[1].rotation.x=-t*.75,g[0].rotation.x=e.left||-t*.5,g[1].rotation.x=e.right||t*.5,d.rotation.set(e.lean,e.twist,0),f.rotation.x=e.head}}}var pC={biped:fC,giant:fC,quadruped:function(e,t){let n=e.size,r=t.material(e.colors.body),i=t.material(e.colors.trim),a=[n*.56,n*.46,n*1.02],o=[n*.4,n*.36,n*.44],s=[n*.18,n*.12,n*.22],c=n*.4,l=lC(t.body,0,c,n*.3),u=[0,a[1]/2,-n*.3];t.box(l,r,a,u),t.box(l,i,[a[0]*.7,a[1]*.2,a[2]*.96],[0,a[1]*.98,-n*.3]),t.box(l,i,[n*.12,n*.12,n*.5],[0,a[1]*.72,n*.42]);let d=lC(l,0,a[1]*.82,-n*.76),f=[0,n*.06,-o[2]*.42];t.box(d,r,o,f),t.box(d,i,[o[0]*.7,o[1]*.45,o[2]*.4],[0,f[1]-o[1]*.2,f[2]-o[2]*.6]);let p=uC(t,e,d,o,f),m=[],h=(e,o,l,u)=>{let d=lC(e,o*a[0]*.36,l,u);t.box(d,i,[n*.16,c,n*.18],[0,-c/2,0]);let f=[0,-c+s[1]/2,-n*.03];return t.box(d,r,s,f),m.push({group:d,size:s,middle:f}),d},g=[-1,1].map(e=>h(l,e,.02,-n*.68)),_=[-1,1].map(e=>h(t.body,e,c,n*.62-n*.3+n*.02));return{eyes:p,parts:{head:{group:d,size:o,middle:f},body:{group:l,size:a,middle:u},hand:m[1],otherHand:m[0]},move(e,t){let n=Math.max(0,Math.min(e.left,e.right))/2.4;l.rotation.x=n*.6+(e.asleep?0:e.lean*.35),g[0].rotation.x=e.left?e.left*.35:t*.8,g[1].rotation.x=e.right?e.right*.5:-t*.8,_[0].rotation.x=-t*.8,_[1].rotation.x=t*.8,d.rotation.set(e.head,e.twist*.5,0)}}},flyer:function(e,t){let n=e.size,r=t.material(e.colors.body),i=t.material(e.colors.trim),a=[n*.42,n*.4,n*.9],o=[n*.34,n*.32,n*.42],s=[n*.1,n*.16,n*.14],c=lC(t.body,0,n*.5);t.box(c,r,a,[0,0,0]),t.box(c,i,[n*.14,n*.12,n*.55],[0,n*.04,n*.68]),t.box(c,i,[n*.3,n*.05,n*.22],[0,n*.04,+n]);let l=lC(c,0,n*.14,-n*.42),u=[0,n*.06,-n*.16];t.box(l,r,o,u),t.box(l,i,[o[0]*.6,o[1]*.4,o[2]*.5],[0,u[1]-o[1]*.2,u[2]-o[2]*.6]);let d=uC(t,e,l,o,u),f=[-1,1].map(e=>{let o=lC(c,e*a[0]*.45,n*.12);t.box(o,r,[n*.6,n*.06,n*.5],[e*n*.3,0,0]);let s=lC(o,e*n*.6,0);return t.box(s,i,[n*.55,n*.05,n*.36],[e*n*.27,0,n*.04]),{side:e,inner:o,outer:s}}),p=[-1,1].map(e=>{let r=[e*n*.14,-n*.26,n*.1];return t.box(c,i,s,r),{group:c,size:s,middle:r}});return{eyes:d,parts:{head:{group:l,size:o,middle:u},body:{group:c,size:a,middle:[0,0,0]},hand:p[1],otherHand:p[0]},move(e,t,n,r){let i=e.asleep||n.action===`recover`&&n.attack===`dive`?-.35:Math.sin(r*9+n.id)*.5,a=n.action===`dive`?1:n.action===`windup`&&n.attack===`dive`?.9:i;for(let{side:e,inner:t,outer:n}of f)t.rotation.z=e*a,n.rotation.z=e*a*.7;c.rotation.x=e.lean,l.rotation.x=e.head}}},slime:function(e,t){let n=e.size,r=n*sr.slime.halfWidth*2,i=t.material(e.colors.body,.12);Object.assign(i,{transparent:!0,opacity:.85});let a=[r,n*.86,r],o=[0,n*.43,0],s=lC(t.body,0,0);t.box(s,i,a,o),t.box(s,i,[r*.75,n*.16,r*.75],[0,n*.92,0]),t.box(s,t.material(e.colors.trim),[r*.45,n*.4,r*.45],[0,n*.4,0]);let c=uC(t,e,s,[r,n*1.1,r],[0,n*.5,0]),l={group:s,size:a,middle:o},u=e=>({group:s,size:[r*.22,n*.22,r*.22],middle:[e*r*.62,n*.35,0]});return{eyes:c,parts:{head:l,body:l,hand:u(1),otherHand:u(-1)},move(e,t,n,r){let i=n.action===`windup`?Math.min(1,n.time/.5):0,a=e.asleep?.75:n.action===`windup`?1-i*.32:n.action===`recover`?1+Math.sin(n.time*14)*.12*Math.max(0,1-n.time):1-Math.sin(r*5+n.id)*.06;s.scale.set(1/Math.sqrt(a),a,1/Math.sqrt(a))}}}},mC={full:1/0,gone:1/0},hC=1e6,gC={zenith:{value:new Y},horizon:{value:new Y},glow:{value:new Y},sun:{value:new K(0,1,0)},night:{value:0},hazeCentre:{value:new G},hazeRange:{value:new G(hC,hC*2)},hazeTint:{value:1}},_C=mC;function vC(e,t,n){_C=e,gC.hazeCentre.value.set(t.x,t.z),gC.hazeRange.value.set(Math.min(hC,_C.full),Math.min(hC*2,_C.gone)),gC.hazeTint.value=+!n}function yC(e,t){let{x:n,y:r}=gC.hazeCentre.value,i=Math.hypot(e-n,t-r);if(i<=_C.full)return 1;if(i>=_C.gone)return 0;let a=(i-_C.full)/(_C.gone-_C.full);return 1-a*a*(3-2*a)}function bC(e,t,n){let{x:r,y:i}=gC.hazeCentre.value;return Math.hypot(Math.max(e-r,0,r-e-n),Math.max(t-i,0,i-t-n))<_C.gone}var xC=`
  uniform vec2 hazeCentre;
  uniform vec2 hazeRange;
`,SC=`
  
  uniform vec3 zenith;
  uniform vec3 horizon;
  uniform vec3 glow;
  uniform vec3 sun;
  uniform float night;

  vec3 skyColour(vec3 direction) {
    float height = max(0.0, direction.y);
    vec3 color = mix(horizon, zenith, 1.0 - exp(-height * 3.2));
    float facing = max(0.0, dot(direction, sun));
    float band = smoothstep(0.0, 0.08, height + 0.03);
    return color + glow * (pow(facing, 6.0) * 0.16 + pow(facing, 60.0) * 0.28) * band * (1.0 - night);
  }
`,CC=`
  ${SC}
  ${xC}
  uniform float hazeTint;
`,wC=`
  attribute vec4 pattern;
  ${xC}
  vec3 shrunk(vec3 point) {
    if (pattern.w > 7.5) {
      #ifdef USE_INSTANCING
        vec3 foot = (modelMatrix * instanceMatrix[3]).xyz;
      #else
        vec3 foot = modelMatrix[3].xyz;
      #endif
      return point * (1.0 - smoothstep(hazeRange.x, hazeRange.y, distance(foot.xz, hazeCentre)));
    }
    vec3 upper = mod(floor(pattern.w / vec3(1.0, 2.0, 4.0)), 2.0);
    vec3 middle = floor(position + 0.5) - upper + 0.5;
    vec3 place = (modelMatrix * vec4(middle, 1.0)).xyz;
    float width = hazeRange.y - hazeRange.x;
    float start = hazeRange.x + fract(sin(dot(place, vec3(12.9898, 78.233, 37.719))) * 43758.5453) * width * 0.6;
    return mix(point, middle, smoothstep(start, start + width * 0.4, distance(place.xz, hazeCentre)));
  }
`;Z.fog_pars_vertex=`
  #ifdef USE_FOG
    varying float vFogDepth;
    varying vec3 vHazePlace;
  #endif
`,Z.fog_vertex=`
  #ifdef USE_FOG
    vFogDepth = -mvPosition.z;
    vHazePlace = cameraPosition + mvPosition.xyz * mat3(viewMatrix);
  #endif
`,Z.fog_pars_fragment=`
  #ifdef USE_FOG
    uniform vec3 fogColor;
    uniform float fogNear;
    uniform float fogFar;
    varying float vFogDepth;
    varying vec3 vHazePlace;
    ${CC}
  #endif
`,Z.fog_fragment=`
  #ifdef USE_FOG
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth));
    float hazed = hazeTint * smoothstep(hazeRange.x, hazeRange.y, distance(vHazePlace.xz, hazeCentre));
    #ifdef HAZE_CUT
      if (hazed >= 1.0) discard;
    #endif
    #ifndef HAZE_NONE
      if (hazed > 0.0) gl_FragColor.rgb = mix(gl_FragColor.rgb, skyColour(normalize(vHazePlace - cameraPosition)), hazed);
    #endif
  #endif
`,vy.prototype.onBeforeCompile=e=>{Object.assign(e.uniforms,gC)};function TC(e){return e.defines={...e.defines,HAZE_CUT:``},e}function EC(e){return e.defines={...e.defines,HAZE_NONE:``},e}var ew=new f3(1,1,1),tw=[0xffb52e,0xff6a14,0xe83a0c].map(e=>new p2({color:e,transparent:!0,opacity:.8,depthWrite:!1})),nw=26,rw=class{group=new n0;sparks=[];hide(){for(let e of this.sparks)e.visible=!1}update(e,t){let n=e.action===`breath`;n&&this.sparks.length===0&&(this.sparks=Array.from({length:nw},(e,t)=>new X(ew,tw[t%tw.length])),this.group.add(...this.sparks));let{height:r,halfWidth:i}=B(e),a=ni(`breath`).to;this.sparks.forEach((o,s)=>{if(o.visible=n,!n)return;let c=(t*1.9+s/nw)%1;c*a>e.time*14&&(o.visible=!1);let l=Math.sin(s*2.4)*Math.tan(Math.acos(ai))*.85,u=r*.75,d=cc(e)?-1.6:.7;o.position.set(l*c*a,u+(d-u)*c+Math.sin(s*5+t*9)*.25*c,-i-c*a),o.scale.setScalar(.16+c*.5),o.rotation.set(t*5+s,t*4+s,0)})}};function iw(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new cy;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=aw(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=aw(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function aw(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?Tp:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vv(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ow=new WeakMap,sw=e=>i_.smoothstep(e,0,1);function cw(e,t,n,r){let i=new n0;return i.position.set(t,n,r),e.add(i),i}function lw(e,{material:t,box:n}){let r=t(5663098),i=t(3885914),a=t(0xdfe6e8),o=t(1119771);n(e,r,[.72,.5,1.3],[0,.6,-.15]),n(e,a,[.62,.22,1.25],[0,.32,-.15]),n(e,r,[.6,.4,.6],[0,.63,-.98]),n(e,r,[.42,.26,.36],[0,.68,-1.36]);for(let t of[-.31,.31]){n(e,o,[.05,.1,.1],[t,.7,-1.08]);let r=cw(e,t,.38,-.35);r.rotation.set(0,t>0?-.5:.5,t>0?-.35:.35),n(r,i,[.7,.08,.32],[Math.sign(t)*.35,0,0])}let s=cw(e,0,.45,-.75);n(s,a,[.48,.12,.6],[0,-.06,-.32]);for(let e of[-.16,0,.16])n(s,t(0xffffff),[.07,.1,.05],[e,.03,-.58]);let c=cw(e,0,.8,-.05);n(c,i,[.13,.36,.52],[0,.12,0]),n(c,i,[.11,.3,.3],[0,.38,.12]);let l=cw(e,0,.58,.48);n(l,r,[.46,.38,.6],[0,0,.26]);let u=cw(l,0,0,.55);return n(u,r,[.26,.24,.4],[0,0,.15]),n(u,i,[.1,.55,.26],[0,.27,.4]),n(u,i,[.1,.34,.22],[0,-.17,.38]),({action:t,time:n},r,i)=>{let a=t===`windup`,o=a?Math.sin(i*26)*.22:Math.sin(r*1.1+i*1.5)*(t===`charge`?.55:.38);l.rotation.y=o,u.rotation.y=o*.9,e.rotation.y=-o*.18,e.rotation.x=a?sw(n/(pa.shark.windup*.7))*.3:t===`dive`?-.35:t===`charge`?.08:0,s.rotation.x=t===`charge`?-.75:a?-.3*sw(n/pa.shark.windup):-.04}}var uw=5,dw=.74,fw=5.8;function pw(e,{material:t,box:n}){let r=t(3109992),i=t(2051917),a=t(0xa9cfa8),o=t(0xffd84a,1);n(e,r,[2.3,1.5,2.7],[0,1.75,.1]),n(e,i,[1.5,.4,2],[0,2.6,.2]);for(let t of[-.5,.2,.9])n(e,a,[.16,.36,.4],[0,2.92,t]);let s=[],c=cw(e,0,2.3,-.75);for(let e=0;e<4;e++){let t=.92-e*.1;n(c,r,[t,.82,t],[0,.36,0]),n(c,a,[t*.6,.7,.12],[0,.36,-t/2]),n(c,i,[.14,.42,.26],[0,.42,t/2+.06]),s.push(c),c=cw(c,0,.7,0)}let l=c;n(l,r,[.92,.6,1],[0,.22,-.2]),n(l,r,[.7,.36,.6],[0,.14,-.9]);let u=cw(l,0,-.04,-.35);n(u,a,[.64,.16,.95],[0,-.06,-.38]);for(let e of[-.3,.3])n(l,o,[.24,.22,.12],[e,.4,-.68]),n(l,t(1055258),[.1,.14,.06],[e,.4,-.75]),n(l,i,[.16,.42,.16],[e,.7,.06]);let d=t(Tw.rock),f=Array.from({length:6},(t,o)=>{let{x:s,z:c}=so(o),l=[],u=cw(e,s*.75,1.75,c*.75);u.rotation.order=`YXZ`,u.rotation.y=Math.atan2(s,c)+Math.PI;for(let e=0;e<uw;e++){let t=.56-e*.075;n(u,e%2==0?r:i,[t,.84,t],[0,dw/2,0]),n(u,a,[t*.55,dw*.6,.07],[0,dw/2,t/2]),l.push(u),u=cw(u,0,dw,0)}return{segments:l,block:n(u,d,[.85,.85,.85],[0,.35,0])}});return({action:t,time:n},r,i)=>{e.position.y=t===`rise`?(sw(n/_a)-1)*fw:t===`dive`?-sw(n/va)*fw:Math.sin(i*1.3)*.07;let a=t===`throw`,o=t===`windup`?sw(n/(pa.nessie.windup*.7)):+!!a,c=t===`slam`?sw(n/(pa.nessie.whipWindup*.7)):0,d=t===`recover`?Math.max(0,1-n/.5):0;s.forEach((e,t)=>{e.rotation.x=[-.34,.16,.2,.1][t]+Math.sin(i*1.1+t*.6)*.05+(o+c)*.1-d*.16,e.rotation.z=Math.sin(i*.8+t*.7)*.06}),l.rotation.x=-.12-(o+c)*.35,u.rotation.x=-.08-Math.max(o,c,d)*.5,f.forEach(({segments:e,block:t},r)=>{let s=a?n-r*pa.nessie.throwEvery:-1,l=s<0?o:1-sw(s/.8),u=s>=0?Math.sin(Math.min(1,s/.35)*Math.PI)*.3:0;t.visible=l>.25&&s<0&&o>0,e.forEach((e,t)=>{let n=Math.sin(i*1.7+r*1.35-t*.8)*.13,a=(t===0?-.25:-.42)+n,o=-.09+Math.sin(i*30+r)*.012,s=.24+Math.sin(i*34+r)*.015,f=i_.lerp(i_.lerp(a,o,l),s,c);e.rotation.x=f-u-d*.2})})}}var mw=new aC(1,1,1,2,.09),hw=.16,gw=Object.fromEntries(Cs.map(e=>[e,{}])),_w=e=>i_.smoothstep(e,0,1),vw=class{ghost;group=new n0;body=new n0;materials=[];limbs=[];bar=new n0;barFill;breath=null;kind;design;boss;move=null;stars=new n0;stride=0;hurt=0;lastHealth;constructor(e,t){this.ghost=t;let{kind:n,level:r=2}=e;if(this.kind=n,this.design=e.design,this.boss=oc(e),this.lastHealth=e.health,this.group.add(this.body),n===`slime`)this.buildSlime();else if(n===`husk`)this.buildHusk();else if(n===`wisp`)this.buildWisp();else if(n===`golem`)this.buildGolem();else{let t=ac(e),n={body:this.body,material:(e,t)=>this.material(e,t),box:(...e)=>this.box(...e)};lc(e)?this.move=function(e,t){let n=new n0;return t.body.add(n),(e===`shark`?lw:pw)(n,t)}(e.kind,n):t&&(this.move=function(e,t){let{parts:n,eyes:r,move:i}=pC[e.body](e,t);for(let r of e.boxes)oC(t,n[r.on],r,1),r.both&&oC(t,r.on===`hand`?n.otherHand:n[r.on],r,-1);return(n,a,o)=>{let{body:s}=t;i(cC(n),Math.sin(a)*Math.min(1,n.speed/2),n,o),n.action===`rise`?s.position.y=(Math.min(1,n.time/yo)-1)*e.size*1.05:s.position.y=0,r.visible=n.action!==`asleep`}}(t,n))}{let t=ac(e)??gw[n],r=this.body,i=this.material(0xffffff);i.vertexColors=!0;let a=[];r.traverse(e=>{if(!(e instanceof n0))return;let t=new Map;for(let n of e.children.filter(e=>e instanceof X)){let{material:e}=n,r=e.userData.glow>0||e.opacity!==i.opacity?e:i;t.set(r,[...t.get(r)??[],n])}for(let[n,r]of t)r.length>1&&a.push({group:e,boxes:r,own:n!==i})});let o=ow.get(t);o||ow.set(t,o=a.map(({boxes:e})=>function(e){return iw(e.map(e=>{e.updateMatrix();let t=e.geometry.clone().applyMatrix4(e.matrix),{r:n,g:r,b:i}=e.material.color,a=Array.from({length:t.getAttribute(`position`).count},()=>[n,r,i]).flat();return t.setAttribute(`color`,new xv(a,3))}))}(e))),a.forEach(({group:e,boxes:t,own:n},r)=>{let a=new X(o[r],n?t[0].material:i);a.castShadow=t[0].castShadow,e.remove(...t),e.add(a)})}let i=new X(mw,bw);i.scale.set(1,.13,.01),this.barFill=new X(mw,Sw[r]),this.barFill.position.z=.01,this.bar.add(i,this.barFill),this.bar.visible=!1,this.group.add(this.bar);let{height:a,halfWidth:o}=B(e);this.bar.position.y=a+.45;for(let e=0;e<4;e++){let t=new X(mw,Cw);t.scale.setScalar(.13),t.position.set(Math.cos(e*Math.PI/2)*(o+.15),a+.15,Math.sin(e*Math.PI/2)*(o+.15)),this.stars.add(t)}this.group.add(this.stars),t||(this.breath=new rw,this.group.add(this.breath.group))}dispose(){this.materials.forEach(e=>e.dispose())}update(e,t,n,r){this.group.position.set(e.x,e.y,e.z),this.body.rotation.y=e.facing,e.health<this.lastHealth&&(this.hurt=hw),this.lastHealth=e.health,this.hurt=Math.max(0,this.hurt-t);for(let t of this.materials)t.emissiveIntensity=this.hurt>0?1:e.chilled?.7:t.userData.glow;for(let t of this.materials)t.emissive.copy(this.hurt>0?yw:e.chilled?ww:t.userData.emissive);if(this.stride+=t*e.speed*(this.kind===`golem`?1.1:2.6),this.kind===`slime`?this.moveSlime(e,r):this.kind===`husk`?this.moveHusk(e):this.kind===`wisp`?this.moveWisp(e,r):this.kind===`golem`?this.moveGolem(e):this.move?.(e,this.stride/Math.max(1,B(e).height*.55),r),this.breath&&(this.breath.group.rotation.y=e.facing,this.breath.update(e,r)),this.stars.visible=e.action===`stunned`,this.stars.rotation.y=r*5,this.stars.visible?this.body.rotation.z=Math.sin(e.time*9)*.12:this.body.rotation.z=0,this.bar.visible=!this.boss&&!this.ghost&&(e.health<e.maxHealth||(e.level??2)!==2),!this.bar.visible)return;let i=Math.max(.001,e.health/e.maxHealth);this.barFill.scale.set(i*.94,.08,.01),this.barFill.position.x=(i-1)*.47,this.bar.quaternion.copy(n.quaternion)}moveSlime(e,t){let n=e.action===`walk`?1.18:1-Math.sin(t*5+e.id)*.07-(e.action===`idle`&&e.time>.35?.16:0);this.body.scale.set(1/Math.sqrt(n),n,1/Math.sqrt(n))}moveHusk(e){let[t,n,r,i]=this.limbs,a=Math.sin(this.stride)*Math.min(1,e.speed/2);r.rotation.x=a*.8,i.rotation.x=-a*.8;let o=e.action===`windup`?1.4+Math.min(1,e.time/.5)*1.5:e.action===`recover`?Math.max(.2,1.2-e.time*3):1.25+a*.15;t.rotation.x=n.rotation.x=o,this.body.rotation.x=e.action===`windup`?.18:-.12}moveWisp(e,t){let n=e.action===`windup`?Math.min(1,e.time/.7):0;this.limbs.forEach((e,r)=>{let i=t*(1.6+n*7)+r/this.limbs.length*Math.PI*2,a=.52-n*.18;e.position.set(Math.cos(i)*a,.3+Math.sin(t*3+r*2)*.13,Math.sin(i)*a),e.rotation.set(i,i*.7,0)}),this.body.scale.setScalar(1+n*.35)}moveGolem(e){let[t,n,r,i]=this.limbs,a=Math.sin(this.stride)*Math.min(1,e.speed/2);r.rotation.x=a*.5,i.rotation.x=-a*.5;let o=-a*.4,s=a*.4,c=0,l=0,u=0,d=e.action===`rise`?Math.min(1,e.time/2.4):1;if(e.action===`slam`){let t=Math.sin(Math.min(1,e.time/.3)*Math.PI),n=_w((e.time-.15)/.5),a=Math.min(1,e.time/Ti.windup),d=_w((e.time-Ti.windup+.14)/.14),f=n*(1-d);o=s=n*2.9-d*2,l=f*.5,c=f*(.2+a*.22+Math.sin(e.time*45)*.02)-t*.2-d*.4,u=f*.55-t*.35-d*.3,r.rotation.x=f*-.35,i.rotation.x=f*.3}else if(e.action===`throw`)s=Math.min(1,e.time/.6)*3;else if(e.action===`aim`)[o,s,c]=[-.7,-.7,-.35+Math.sin(e.time*40)*.03];else if(e.action===`charge`)[o,s,c]=[-1,-1,-.5];else if(e.action===`recover`){let t=Math.max(0,1-e.time*2.5);o=s=.9*t,c=-.3*t}t.rotation.set(o,0,-l),n.rotation.set(s,0,l),this.body.rotation.x=c,this.body.position.y=(d-1)*4.6+u}material(e,t=0){let n=new i6({color:e,emissive:e,emissiveIntensity:t});return this.ghost&&Object.assign(n,{transparent:!0,opacity:.72,depthWrite:!1}),n.userData={glow:t,emissive:new Y(e)},this.materials.push(n),n}box(e,t,n,r){let i=new X(mw,t);return i.scale.set(...n),i.position.set(...r),i.castShadow=!this.ghost,e.add(i),i}limb(e,t,n=0){let r=new n0;return r.position.set(e,t,n),this.body.add(r),this.limbs.push(r),r}buildSlime(){let e=this.material(7327884,.12);e.transparent=!0,e.opacity=.82;let t=this.material(1915690);this.box(this.body,e,[.8,.6,.8],[0,.3,0]),this.box(this.body,e,[.6,.12,.6],[0,.66,0]),this.box(this.body,this.material(4168291),[.36,.28,.36],[0,.28,0]);for(let e of[-.17,.17])this.box(this.body,t,[.11,.15,.04],[e,.4,-.41]);this.box(this.body,t,[.2,.05,.04],[0,.24,-.41])}buildHusk(){let e=this.material(5917278),t=this.material(8361080),n=this.material(0xff5a3c,1);this.box(this.body,e,[.5,.62,.28],[0,1.03,0]),this.box(this.body,this.material(4601929),[.56,.16,.34],[0,.78,0]),this.box(this.body,t,[.38,.38,.38],[0,1.54,-.04]);for(let e of[-.1,.1])this.box(this.body,n,[.08,.06,.03],[e,1.57,-.24]);for(let n of[-.33,.33]){let r=this.limb(n,1.27);this.box(r,e,[.16,.3,.2],[0,-.12,0]),this.box(r,t,[.13,.4,.15],[0,-.45,0]);for(let e of[-.04,.04])this.box(r,this.material(0xe0dcc8),[.03,.14,.04],[e,-.7,-.03])}for(let t of[-.13,.13])this.box(this.limb(t,.72),e,[.2,.72,.22],[0,-.36,0])}buildWisp(){this.box(this.body,this.material(0x9fe8ff,1),[.34,.34,.34],[0,.3,0]).castShadow=!1;let e=this.material(5926872,.6);for(let t=0;t<5;t++)this.box(this.limb(0,.3),e,[.12,.26,.12],[0,0,0]).castShadow=!1}buildGolem(){let e=this.material(9077880),t=this.material(6249300),n=this.material(6064707),r=this.material(5562576,1);this.box(this.body,e,[2.3,1.7,1.4],[0,2.75,0]),this.box(this.body,t,[1.6,.6,1.1],[0,1.7,0]),this.box(this.body,n,[1.9,.22,1.25],[0,3.68,.05]),this.box(this.body,e,[.95,.85,.9],[0,4.05,-.25]),this.box(this.body,n,[.98,.16,.7],[0,4.5,-.12]);for(let e of[-.22,.22])this.box(this.body,r,[.2,.12,.06],[e,4.1,-.72]);this.box(this.body,r,[.5,.5,.08],[0,2.85,-.72]);for(let e of[-1.1,1.1])this.box(this.body,n,[.5,.18,.9],[e*1.1,3.65,0]);for(let n of[-1.5,1.5]){let i=this.limb(n,3.35);this.box(i,t,[.6,1.2,.7],[0,-.45,0]),this.box(i,e,[.85,1.25,.9],[0,-1.6,0]),this.box(i,r,[.88,.1,.5],[0,-1.35,0])}for(let n of[-.55,.55]){let r=this.limb(n,1.45);this.box(r,t,[.65,.7,.75],[0,-.3,0]),this.box(r,e,[.85,.75,1],[0,-1.05,-.05])}}},yw=new Y(0xffffff),bw=new p2({color:1842982,fog:!1}),xw=e=>new p2({color:Ts[e],fog:!1}),Sw={1:xw(1),2:xw(2),3:xw(3)},Cw=new p2({color:0xffe27a}),ww=new Y(4169696),Tw={orb:0x9fe8ff,rock:9077880,bolt:0xffe27a,frost:9427199,fire:0xff7a3c},Ew={orb:.38,rock:1.1,bolt:.2,frost:.3,fire:.42},eT=e=>({orb:e(`orb`),rock:e(`rock`),bolt:e(`bolt`),frost:e(`frost`),fire:e(`fire`)}),tT=eT(e=>e===`rock`?new i6({color:Tw.rock}):new p2({color:Tw[e]})),nT=eT(e=>EC(new p2({color:Tw[e],transparent:!0,opacity:.35,blending:2,depthWrite:!1}))),rT=new p2({color:0xffd76a}),iT=class{ghost;group=new n0;creatures=new Map;shots=new Map;time=0;constructor(e=!1){this.ghost=e}clear(){for(let e of this.creatures.values())e.dispose();this.creatures.clear(),this.shots.clear(),this.group.clear()}update(e,t,n,r){this.time+=n;for(let t of e){let e=this.creatures.get(t.id);e&&e.design!==t.design&&(this.group.remove(e.group),e.dispose(),e=void 0),e||(e=new vw(t,this.ghost),this.creatures.set(t.id,e),this.group.add(e.group));let i=yC(t.x,t.z);e.group.visible=i>0,e.group.scale.setScalar(i),e.update(t,n,r,this.time)}for(let[t,n]of this.creatures)e.some(e=>e.id===t)||(this.group.remove(n.group),n.dispose(),this.creatures.delete(t));for(let e of t){let t=this.shots.get(e.id);if(!t){if(t=new X(mw),e.kind!==`rock`){let n=new X(mw,nT[e.kind]);n.scale.setScalar(2),t.add(n)}this.shots.set(e.id,t),this.group.add(t)}t.material=e.kind===`orb`&&e.returnedBy!==null?rT:tT[e.kind];let n=yC(e.x,e.z);t.visible=n>0,t.scale.setScalar(Ew[e.kind]*n),t.position.set(e.x,e.y,e.z),t.rotation.set(this.time*6,this.time*4.3,0)}for(let[e,n]of this.shots)t.some(t=>t.id===e)||(this.group.remove(n),this.shots.delete(e))}},aT={shark:1.9,nessie:6.6},oT=40,sT=-Math.PI/2,cT=1,lT=60,uT=11,dT=2.5,fT=.14,pT=3,mT=.25,hT=class{eye;look;velocity={x:0,y:0,z:0};zoomLeft=0;constructor(e){this.look=e.pitch,this.eye={...e},this.bend()}update(e,t,n){let{eye:r,velocity:i}=this;r.yaw+=t.turnLeft,this.look=Math.min(-sT,Math.max(sT,this.look+t.lookUp));let a=uT*(1+Math.max(0,r.y-20)/30)*(t.sprint?dT:1),o=Math.max(1,Math.hypot(t.moveRight,t.moveForward)),s=t.moveRight/o*a,c=t.moveForward/o*a,l=Math.sin(r.yaw),u=Math.cos(r.yaw),d=1-Math.exp(-9*n);i.x+=(s*u-c*l-i.x)*d,i.z+=(-s*l-c*u-i.z)*d,i.y+=((Number(t.rise)-Number(t.sink))*a-i.y)*d,r.x+=i.x*n,r.y+=i.y*n,r.z+=i.z*n,this.bend(),this.zoomLeft+=t.zoom;let f=this.zoomLeft*(1-Math.exp(-10*n));this.zoomLeft-=f,Math.abs(f)>1e-4&&this.zoom(e,f);let p=e=>Math.min(256+lT,Math.max(-60,e));r.x=p(r.x),r.z=p(r.z)}zoom(e,t){let{eye:n}=this,r=n.pitch<0?vi(e,n).y:i,a=Math.max(pT,n.y-r)*Math.exp(t*fT);if(a<pT)return;let o=()=>Math.max(0,n.y-r)/Math.tan(Math.min(-sT,Math.max(mT,-n.pitch))),s=o();n.y=r+a,this.bend();let c=o()-s;n.x+=Math.sin(n.yaw)*c,n.z+=Math.cos(n.yaw)*c}bend(){let{eye:e}=this;e.y=Math.min(120,Math.max(cT,e.y));let t=Math.max(0,(e.y-oT)/80);e.pitch=this.look+(sT-this.look)*t*t*(3-2*t)}},gT=[0xe8b793,0xf3d3b8,0xc98f68,9067068,6044200],_T=[`short`,`long`,`none`],vT=[5912608,2038296,0xc98a3a,0xe6cf8a,0xa8472a,0xd8d4cc],yT=[`none`,`straw`,`beanie`,`cap`,`wizard`,`crown`,`viking`],bT=[4157347,0xb23b3b,0xc9772b,0xd9c34a,5999674,3120277,8014492,0xc75b86,0xe6e0d0,5922672,2830138],xT=[null,...bT],ST={skin:gT.length,hair:_T.length,hairColor:vT.length,hat:yT.length,hatColor:bT.length,tunic:bT.length,cape:xT.length,trousers:bT.length},CT=/[^\p{L}\p{N} _-]/gu;function wT(e){return typeof e==`string`?iE(e.slice(0,200).normalize(`NFC`).replace(CT,``).replace(/ +/g,` `).trim(),16):``}function TT(e){let{name:t,look:n}=e??{},r=Object.entries(ST).map(([e,t])=>{let r=n?.[e];return[e,Number.isInteger(r)&&r>=0&&r<t?r:0]});return{name:wT(t),look:Object.fromEntries(r)}}function ET(e,t){return e===t||Object.keys(ST).every(n=>e[n]===t[n])}var eE={first:[`Rychlý`,`Tichý`,`Veselý`,`Statečný`,`Chytrý`,`Divoký`,`Lesní`,`Mořský`,`Kamenný`,`Zlatý`],second:[`Bobr`,`Krtek`,`Jezevec`,`Rys`,`Čáp`,`Sysel`,`Medvěd`,`Sokol`,`Ježek`,`Vlk`]};function tE(){return`${rE(eE.first)} ${rE(eE.second)}`}function nE(){return Object.fromEntries(Object.entries(ST).map(([e,t])=>[e,Math.floor(Math.random()*t)]))}var rE=e=>e[Math.floor(Math.random()*e.length)],iE=(e,t)=>[...e].slice(0,t).join(``).trimEnd(),aE={NoBuild:1,NoBreak:2};function oE(e,t,n,r,i){return!sE(e,t,n,r,i,aE.NoBuild)}function sE(e,t,n,r,i,a){return t.id!==e.storyteller&&_(n,r,i)&&(e.protection[v(n,r,i)]&a)!==0}var cE=[{id:`soil`,block:J.Dirt,cost:{soil:1}},{id:`planks`,block:J.Planks,cost:{wood:1}},{id:`brick`,block:J.Brick,cost:{stone:1}},{id:`lantern`,block:J.Lantern,cost:{wood:2,stone:1}},{id:`flame`,block:J.Flame,cost:{wood:10}},{id:`brew`,block:null,cost:{essence:3}}],lE=.2,uE=1,dE=.5,fE=2;function pE(e,t,n,r){let i=_t(e.world,t,n),a=gt(n,r),o=b(e.world,i.x,i.y,i.z,a.x,a.y,a.z,c.reach);if(!o||o.distance===0)return null;let s=o.distance-1e-4,l=Math.floor(i.x+a.x*s),u=Math.floor(i.y+a.y*s),d=Math.floor(i.z+a.z*s);return!_(l,u,d)||u>=62||e.world.isSolid(l,u,d)||wi(e,l,u,d)||e.trees.some(e=>e.health>0&&Math.floor(e.x)===l&&Math.floor(e.z)===d&&u+1>e.y&&u<e.y+mt[e.kind].trunkHeight)?null:{x:l,y:u,z:d}}var mE=4.4,hE=.3,gE=.2,_E=12,vE=6,yE=class{distance=mE;position={x:0,y:0,z:0};shoulder=0;update(e,t,n,r,i,a){let o=gt(r,i),s=Math.cos(r),c=-Math.sin(r),l=_t(e,t,r),u=b(e,l.x,l.y,l.z,-o.x,-o.y,-o.z,4.7),d=u?Math.max(gE,u.distance-hE):mE;this.distance+=(d-this.distance)*(1-Math.exp(-(d<this.distance?_E:vE)*a));let f=(l.x-t.x)*s+(l.z-t.z)*c;this.shoulder+=(f-this.shoulder)*(1-Math.exp(-12*a));let p=l.y-t.y+n,m=n=>(this.position.x=t.x+s*this.shoulder-o.x*n,this.position.y=p-o.y*n,this.position.z=t.z+c*this.shoulder-o.z*n,bE(e,this.position)),h=this.distance;for(;!m(h)&&h>d;)h=Math.max(d,h-.1);this.distance=h,m(h)||(this.shoulder=f,m(h))}};function bE(e,{x:t,y:n,z:r}){for(let i of[-.12,.12])for(let a of[-.12,.12])for(let o of[-.12,.12])if(e.isSolid(Math.floor(t+i),Math.floor(n+a),Math.floor(r+o)))return!1;return!0}var xE=256,SE=[3,8],CE=class{state;group=new n0;stages=SE.map(e=>{let t=new p2({map:function(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.strokeStyle=`rgb(20 14 10 / .8)`,n.lineWidth=2.5;for(let t=0;t<e;t++){let r=t/e*Math.PI*2+.6,i=32,a=32;n.beginPath(),n.moveTo(i,a);for(let e=1;e<=4;e++)r+=Math.sin(t*7.3+e*4.1)*.7,i+=Math.cos(r)*64*.13,a+=Math.sin(r)*64*.13,n.lineTo(i,a);n.stroke()}return new c3(t)}(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new m4(new f3(1.004,1.004,1.004),t,xE);return n.count=0,n.frustumCulled=!1,this.group.add(n),n});constructor(e){this.state=e,this.update()}update(){let e=new E_;for(let e of this.stages)e.count=0;for(let[t,n]of[...this.state.damage].slice(-256)){let{x:r,y:i,z:a}=y(t),o=this.stages[+(n/f2[this.state.world.get(r,i,a)].hits>.5)];o.setMatrixAt(o.count++,e.makeTranslation(r+.5,i+.5,a+.5))}for(let e of this.stages)e.instanceMatrix.needsUpdate=!0}},wE=220,TE=class{world;mesh=new m4(new f3(1,1,1),new i6,wE);pieces=Array.from({length:wE},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:0,life:0}));next=0;matrix=new E_;color=new Y;constructor(e){this.world=e,this.mesh.instanceMatrix.setUsage(dg),this.mesh.frustumCulled=!1;for(let e=0;e<wE;e++)this.mesh.setColorAt(e,this.color)}burst(e,t,n,r,i,a=.4){if(yC(e,n)!==0){for(let o=0;o<i;o++){let i=this.next;this.next=(this.next+1)%wE;let o=()=>Math.random()*2-1;Object.assign(this.pieces[i],{x:e+o()*a,y:t+o()*a,z:n+o()*a,vx:o()*2.4,vy:1.5+Math.random()*3,vz:o()*2.4,size:.07+Math.random()*.12,life:.6+Math.random()*.6}),this.mesh.setColorAt(i,this.color.set(r).multiplyScalar(.8+Math.random()*.35))}this.mesh.instanceColor.needsUpdate=!0}}update(e){this.pieces.forEach((t,n)=>{if(t.life-=e,t.life>0){t.vy-=16*e;let n=t.y+t.vy*e;this.world.isSolid(Math.floor(t.x),Math.floor(n),Math.floor(t.z))?(t.vy*=-.3,t.vx*=.6,t.vz*=.6):t.y=n,t.x+=t.vx*e,t.z+=t.vz*e}let r=t.life>0?t.size*Math.min(1,t.life*4):0;this.matrix.makeScale(r,r,r).setPosition(t.x,t.y,t.z),this.mesh.setMatrixAt(n,this.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}};function EE(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function eD(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return r=Math.imul(r^r>>>13,0x41c64e6d),(((r=Math.imul(r^r>>>16,0x85ebca77))^r>>>13)>>>0)/4294967296}var tD=e=>e*e*(3-2*e);function nD(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=tD(e-r),o=tD(t-i),s=eD(r,i,n),c=eD(r+1,i,n),l=eD(r,i+1,n),u=eD(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}function rD(e,t,n,r=3){let i=0,a=1,o=0;for(let s=0;s<r;s++)i+=nD(e,t,n+s*101)*a,o+=a,a*=.5,e*=2,t*=2;return i/o}var iD=[{x:0,z:0,width:.42,height:.95,color:0xff7a1a},{x:-.22,z:.12,width:.28,height:.6,color:0xff4d12},{x:.2,z:-.16,width:.28,height:.68,color:0xff5a14},{x:.03,z:.02,width:.22,height:.55,color:0xffe07a}],aD=1500,oD=1500,sD=8,cD=8,lD=.7,uD=class{world;group=new n0;places=new Map;dirty=!0;time=0;fires=[];flames=iD.map(({color:e})=>pD(new f3(1,1,1).translate(0,.5,0),TC(new p2({color:e})),aD));bars=pD(new f3(1,1,1),TC(new i6({color:0x9a9da6})),oD*2);ties=pD(new f3(1,1,1),TC(new i6({color:6111271})),oD*2);stream=function(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=eD(n,3,77),i=Math.sin((t/64+r)*Math.PI*2)*.5+.5,a=rD(n/2.5,1,5)*.6+i*r*.7,o=Math.min(1,Math.max(0,(a-.5)*2.2));e.set([70+o*175,170+o*80,215+o*40,255],(n+t*64)*4)}return dD(e,64)}();water=new X(new cy,TC(new i6({map:this.stream,transparent:!0,opacity:.85,depthWrite:!1})));melt=function(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=9,i=9,a=Math.floor(n/64*5),o=Math.floor(t/64*5);for(let e=o-1;e<=o+1;e++)for(let o=a-1;o<=a+1;o++){let a=(o+5)%5,s=(e+5)%5,c=Math.hypot(o+eD(a,s,11)-n/64*5,e+eD(a,s,12)-t/64*5);c<r?[i,r]=[r,c]:c<i&&(i=c)}let s=Math.max(0,1-(i-r)*1.7);e.set([205+s*50,50+s*s*165,10+s**4*80,255],(n+t*64)*4)}return dD(e,64)}();lava=new X(new cy,TC(new p2({map:this.melt,side:2})));constructor(e){this.world=e,this.water.frustumCulled=this.lava.frustumCulled=!1,this.group.add(...this.flames,this.bars,this.ties,this.water,this.lava),this.redraw()}redraw(){this.places.clear(),this.world.blocks.forEach((e,t)=>{e!==J.Air&&C3(e)&&this.places.set(t,e)}),this.dirty=!0}blockChanged(e){let t=this.world.blocks[e],n=t!==J.Air&&C3(t);n&&this.places.set(e,t),(n||this.places.delete(e)||this.places.size>0)&&(this.dirty=!0)}update(e){this.time+=e,this.dirty&&this.rebuild(),this.stream.offset.y=this.time*lD%1,this.melt.offset.set(Math.sin(this.time*.13)*.3,this.time*.03%1),this.flicker()}rebuild(){this.dirty=!1,this.fires.length=0,this.bars.count=this.ties.count=0;let e={positions:[],uvs:[]},t={positions:[],uvs:[]};for(let[n,r]of this.places){let{x:i,y:a,z:o}=y(n);r===J.Fire&&this.fires.length<aD?this.fires.push({index:n,x:i,y:a,z:o}):r===J.Rail&&this.bars.count<oD*2?this.addRail(i,a,o):b6(r)&&this.addLiquid(i,a,o,r,r===J.Lava?t:e)}this.bars.instanceMatrix.needsUpdate=this.ties.instanceMatrix.needsUpdate=!0,fD(this.water,e),fD(this.lava,t)}flicker(){let e=new E_;this.flames.forEach((t,n)=>{let{x:r,z:i,width:a,height:o}=iD[n];t.count=this.fires.length,this.fires.forEach((s,c)=>{let l=this.time*(7+n*1.7)+s.index*1.3+n*2,u=o*(.8+.25*Math.sin(l)+.12*Math.sin(l*2.3)),d=a*(1+.12*Math.sin(l*1.4));e.makeScale(d,u,d).setPosition(s.x+.5+r+Math.sin(l*.7)*.04,s.y,s.z+.5+i),t.setMatrixAt(c,e)}),t.instanceMatrix.needsUpdate=!0})}addRail(e,t,n){let r=(r,i)=>[-1,0,1].some(a=>this.world.get(e+r,t+a,n+i)===J.Rail),i=(r(1,0)||r(-1,0))&&!(r(0,1)&&r(0,-1)),a=new E_;for(let r of[-.3,.3])a.makeScale(i?1.02:.08,.1,i?.08:1.02).setPosition(e+.5+(i?0:r),t+.13,n+.5+(i?r:0)),this.bars.setMatrixAt(this.bars.count++,a),a.makeScale(i?.16:.86,.08,i?.86:.16).setPosition(e+.5+(i?r*.85:0),t+.04,n+.5+(i?0:r*.85)),this.ties.setMatrixAt(this.ties.count++,a)}addLiquid(e,t,n,r,{positions:i,uvs:a}){let o=(r,i,a)=>this.world.blocks[v(e+r,t+i,n+a)],s=o(0,1,0)===r?1:.8,c=e=>C3(e)&&e!==r,l=(...o)=>{let c=o.every(([,e])=>e===s);for(let s of[0,1,2,0,2,3]){let[l,u,d]=o[s];i.push(e+l,t+u,n+d),c&&r===J.Lava?a.push((e+l)/sD,(n+d)/sD):a.push((e+l+n+d)/sD,c?0:(t+u)/cD)}};s<1&&l([0,s,0],[0,s,1],[1,s,1],[1,s,0]);let u=(e,t)=>c(o(e,0,t))?0:s===1&&o(e,0,t)===r&&c(o(e,1,t))?.8:null,[d,f,p,m]=[u(1,0),u(-1,0),u(0,1),u(0,-1)];d!==null&&l([1,d,0],[1,s,0],[1,s,1],[1,d,1]),f!==null&&l([0,f,0],[0,f,1],[0,s,1],[0,s,0]),p!==null&&l([0,p,1],[1,p,1],[1,s,1],[0,s,1]),m!==null&&l([0,m,0],[0,s,0],[1,s,0],[1,m,0])}};function dD(e,t){let n=new a4(e,t,t);return n.wrapS=n.wrapT=up,n.magFilter=n.minFilter=gp,n.colorSpace=ag,n.needsUpdate=!0,n}function fD(e,{positions:t,uvs:n}){let r=new cy;r.setAttribute(`position`,new vv(new Float32Array(t),3)),r.setAttribute(`uv`,new vv(new Float32Array(n),2)),r.computeVertexNormals(),e.geometry.dispose(),e.geometry=r}function pD(e,t,n){let r=new m4(e,t,n);return r.count=0,r.frustumCulled=!1,r}var mD=e=>Math.max(1.6,e*.05),hD=76,gD=`700 42px system-ui, "Segoe UI", sans-serif`,_D={fill:`#ffc93c`,edge:`#5c3d00`,text:`#2b1c00`,pole:0xffc93c},vD={fill:`rgb(18 34 52 / .82)`,edge:`#fff`,text:`#fff`,pole:0xffffff},yD={transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1},bD=new p3(.5,.5,1,8).translate(0,.5,0),xD=new b3(.72,1,32).rotateX(-Math.PI/2);function SD(e,{fill:t,edge:n,text:r}){let i=document.createElement(`canvas`),a=i.getContext(`2d`);return a.font=gD,i.width=Math.max(hD,Math.ceil(a.measureText(e).width)+44),i.height=hD,a.font=gD,a.beginPath(),a.roundRect(4,4,i.width-8,68,hD/2-4),a.fillStyle=t,a.fill(),a.lineWidth=5,a.strokeStyle=n,a.stroke(),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=r,a.fillText(e,i.width/2,40),i}var CD=class{mark;group=new n0;label;aspect;pole;ring;material;constructor(e){this.mark=e;let{id:t,name:n,x:r,y:i,z:a}=e,o=e.here?_D:vD,s=SD(n===void 0?String(t):`${t} · ${n}`,o);this.aspect=s.width/s.height;let c=new c3(s);c.colorSpace=ag,c.generateMipmaps=!1,c.minFilter=gp,this.label=new o2(new yy({map:c,...yD})),this.label.center.set(.5,0),this.material=new p2({color:o.pole,opacity:.85,...yD}),this.pole=new X(bD,this.material),this.ring=new X(xD,this.material),this.ring.position.y=.06,this.pole.renderOrder=this.ring.renderOrder=e.here?12:10,this.label.renderOrder=e.here?13:11,this.group.position.set(r,i,a),this.group.add(this.pole,this.ring,this.label)}update(e){let t=this.group.position.distanceTo(e.position),n=Math.max(.5,t*.052),r=Math.max(.03,t*.0035),i=mD(t);this.pole.scale.set(r,i,r),this.ring.scale.setScalar(Math.max(.7,t*.02)),this.label.position.y=i,this.label.scale.set(n*this.aspect,n,1)}dispose(){this.material.dispose(),this.label.material.map.dispose(),this.label.material.dispose()}},wD=class{group=new n0;shown=[];posts=new Map;update(e,t){e!==this.shown&&this.rebuild(e);for(let e of this.posts.values())e.update(t)}rebuild(e){this.shown=e;for(let[t,n]of this.posts){let r=e.find(e=>e.id===t);r&&r.name===n.mark.name&&r.here===n.mark.here||(this.group.remove(n.group),n.dispose(),this.posts.delete(t))}for(let t of e){if(this.posts.has(t.id))continue;let e=new CD(t);this.posts.set(t.id,e),this.group.add(e.group)}}},TD=Cs,ED=0xffd76a,eO=0xff4a3c,tO=class{group=new n0;creatures=new iT(!0);ring=new b3(.86,1,32).rotateX(-Math.PI/2);material=new p2({transparent:!0,opacity:.9,depthTest:!1});rings=[];constructor(){this.group.add(this.creatures.group)}update(e,t,n,r){let{order:i,plan:a,at:o}=e??{},s=a?.spots??[];this.creatures.update(i?s.map((e,n)=>({id:TD.indexOf(i.kind)*100+n,kind:i.kind,level:i.level,x:e.x,y:Sc(i,e.y),z:e.z,facing:t+Math.PI,health:1,maxHealth:1,action:`idle`,time:.1,speed:0})):[],[],n,r);let c=s.length>0||!o?s:[o];for(;this.rings.length<c.length;){let e=new X(this.ring,this.material);e.renderOrder=9,this.rings.push(e),this.group.add(e)}this.material.color.set(a?.refused?eO:ED),this.rings.forEach((e,t)=>{let n=c[t];e.visible=n!==void 0,n&&i&&(e.position.set(n.x,n.y+.06,n.z),e.scale.setScalar(B(i).halfWidth+.18))})}},nO=[`oak`,`pine`,`birch`];function rO(e=0,t=0){return{moveRight:0,moveForward:0,yaw:e,pitch:t,jump:!1,action:!1,sprint:!1,use:!1,dodge:!1,block:!1,place:!1,slot:0,craft:0,hand:null}}var $={Plain:0,Grass:1,GrassSide:2,Dirt:3,Stone:4,Sand:5,Snow:6,Brick:7,Bark:8,Rings:9,BirchBark:10,Leaves:11,Needles:12,Planks:13,Cobble:14,MossyCobble:15,Marble:16,Tiles:17,Thatch:18,Metal:19,Window:20,Cloth:21,Plaster:22},iO=(e,t)=>({pattern:e,color:new Y(t)});function aO(e,t){let n=iO(e,t);return{top:n,side:n,bottom:n}}var oO={[J.Grass]:9417562,[J.Dirt]:0x9a7350,[J.Leaves]:7315278,[J.Pine]:5013603,[J.BirchLeaves]:0xe0ad4a,[J.Planks]:0xa98660},sO=new Set([J.Flame,J.Lantern]),cO=e=>oO[e]??f2[e].color,lO=iO($.Dirt,cO(J.Dirt)),uO=new Map([[J.Grass,{top:iO($.Grass,cO(J.Grass)),side:iO($.GrassSide,cO(J.Dirt)),bottom:lO}],[J.Dirt,{top:lO,side:lO,bottom:lO}],[J.Stone,aO($.Stone,cO(J.Stone))],[J.Sand,aO($.Sand,cO(J.Sand))],[J.Snow,aO($.Snow,cO(J.Snow))],[J.Brick,aO($.Brick,cO(J.Brick))],[J.Bedrock,aO($.Stone,cO(J.Bedrock))],[J.Log,{top:iO($.Rings,0xb98b58),side:iO($.Bark,cO(J.Log)),bottom:iO($.Rings,0xb98b58)}],[J.Birch,{top:iO($.Rings,0xd9c79c),side:iO($.BirchBark,0xe9e4d6),bottom:iO($.Rings,0xd9c79c)}],[J.Planks,aO($.Planks,cO(J.Planks))],[J.BlackStone,aO($.Brick,cO(J.BlackStone))],[J.DiamondOre,aO($.Stone,cO(J.DiamondOre))],[J.Leaves,aO($.Leaves,cO(J.Leaves))],[J.Pine,aO($.Needles,cO(J.Pine))],[J.BirchLeaves,aO($.Leaves,cO(J.BirchLeaves))],[J.Cobblestone,aO($.Cobble,cO(J.Cobblestone))],[J.Door,aO($.Planks,6112308)],[J.MossyStone,aO($.MossyCobble,cO(J.MossyStone))],[J.Marble,aO($.Marble,cO(J.Marble))],[J.Plaster,aO($.Plaster,cO(J.Plaster))],[J.DarkPlanks,aO($.Planks,cO(J.DarkPlanks))],[J.RoofRed,aO($.Tiles,cO(J.RoofRed))],[J.RoofSlate,aO($.Tiles,cO(J.RoofSlate))],[J.Thatch,aO($.Thatch,cO(J.Thatch))],[J.Gold,aO($.Metal,cO(J.Gold))],[J.Window,{top:iO($.Planks,cO(J.Window)),side:iO($.Window,cO(J.Window)),bottom:iO($.Planks,cO(J.Window))}],[J.ClothRed,aO($.Cloth,cO(J.ClothRed))],[J.ClothBlue,aO($.Cloth,cO(J.ClothBlue))]]);function dO(e){let t=uO.get(e);return t||uO.set(e,t=aO($.Plain,f2[e]?.color??0xff00ff)),t}var fO=[{normal:[1,0,0],u:[0,1,0],v:[0,0,1]},{normal:[-1,0,0],u:[0,0,1],v:[0,1,0]},{normal:[0,1,0],u:[0,0,1],v:[1,0,0]},{normal:[0,-1,0],u:[1,0,0],v:[0,0,1]},{normal:[0,0,1],u:[1,0,0],v:[0,1,0]},{normal:[0,0,-1],u:[0,1,0],v:[1,0,0]}],pO=[[0,0],[1,0],[1,1],[0,1]],mO=[.5,.7,.86,1],hO=1.1,gO=.11,_O=1-1/Math.SQRT2,vO=1-1/Math.sqrt(3),yO=[],bO=[[],[],[]];for(let e=0;e<256;e++){let t=[[!1,!1],[!1,!1],[!1,!1]];for(let n=0;n<3;n++)for(let r=0;r<2;r++){let i=[0,1,2,3,4,5,6,7].filter(t=>(t>>n&1)===r&&e>>t&1),a=[0,0,0];if(i.length===1)for(let e=0;e<3;e++){if(e===n)continue;let r=i[0]>>e&1;a[e]=r?1:-1,t[e][r]=!0}r===1&&bO[n].push(a)}yO.push(t.map(([e,t])=>Number(t)-Number(e)))}var xO=e=>e[0]===0&&e[1]===0&&e[2]===0;function SO(e,{from:t,to:n,origin:r,scale:i,bevel:a=gO}){let o=[],s=[],c=[],l=[],u=[],d=n[0]-t[0]+2,f=n[1]-t[1]+2,p=n[2]-t[2]+2,m=[1,d*p,d],h=new Uint8Array(d*f*p);for(let n=0,r=0;n<f;n++)for(let i=0;i<p;i++)for(let a=0;a<d;a++)h[r++]=e(t[0]+a-1,t[1]+n-1,t[2]+i-1);let g=e=>e[0]*m[0]+e[1]*m[1]+e[2]*m[2],_=e=>h[e]===J.Air?0:1,v=e=>{let t=0;for(let n=0;n<8;n++){let r=e+((n&1)-1)+((n>>1&1)-1)*m[1]+((n>>2&1)-1)*m[2];h[r]!==J.Air&&(t|=1<<n)}return t},y=fO.map(({normal:e,u:t,v:n})=>({n:g(e),u:g(t),v:g(n)}));for(let e=t[1];e<n[1];e++)for(let d=t[2];d<n[2];d++)for(let f=t[0];f<n[0];f++){let n=f-t[0]+1+(e-t[1]+1)*m[1]+(d-t[2]+1)*m[2],p=h[n];if(p!==J.Air)for(let t=0;t<6;t++){let{n:m,u:g,v:b}=y[t],x=n+m;if(h[x]!==J.Air)continue;let{normal:S,u:C,v:w}=fO[t],T=dO(p),{pattern:E,color:D}=S[1]>0?T.top:S[1]<0?T.bottom:T.side,O=(.95+.1*TO(f,e,d))*255,k=f+Math.max(0,S[0]),A=e+Math.max(0,S[1]),j=d+Math.max(0,S[2]),ee=n+Math.max(0,m),M=pO.map(([e,t])=>{let n=e?g:-g,r=t?b:-b,i=_(x+n),a=_(x+r);return mO[i&&a?0:3-i-a-_(x+n+r)]}),te=(e,n,a,u)=>{let d=(M[0]*(1-e)+M[1]*e)*(1-n)+(M[3]*(1-e)+M[2]*e)*n;o.push((k+C[0]*e+w[0]*n+a[0]*u-r[0])*i,(A+C[1]*e+w[1]*n+a[1]*u-r[1])*i,(j+C[2]*e+w[2]*n+a[2]*u-r[2])*i);let f=u>0&&a[0]*S[0]+a[1]*S[1]+a[2]*S[2]<0,p=f?-Math.hypot(...a):1,m=f?a:S;s.push(m[0]/p*127,m[1]/p*127,m[2]/p*127,0);let h=d*O*(f?hO:1);c.push(wO(D.r*h),wO(D.g*h),wO(D.b*h),255);let g=t===0||t===4||t===3?t===0?n:e:t===1?e:n,_=t===0?e:t===1||t===4?n:t===5||t===2?e:n,v=t=>Number(Math.max(0,S[t])+C[t]*e+w[t]*n>.5);return l.push(g*255,_*255,E,i===1?v(0)+v(1)*2+v(2)*4:8),o.length/3-1},ne=pO.map(([e,t])=>v(ee+e*g+t*b)),re=ne.map(e=>yO[e]),N=C.indexOf(1),ie=w.indexOf(1),ae=[bO[N][ne[0]],bO[ie][ne[1]],bO[N][ne[3]],bO[ie][ne[0]]],oe=ae.map((e,t)=>!xO(e)||!xO(re[t])||!xO(re[(t+1)%4])),P=pO.map(([e,t],n)=>{let r=re[n],i=Math.abs(r[0])+Math.abs(r[1])+Math.abs(r[2]);return te(e,t,r,i===0?0:a*(i===3?vO:_O))});if(a===0||!oe.includes(!0)){CO(u,P,M);continue}let F=pO.map(([e,t])=>te(e?1-a:a,t?1-a:a,re[0],0));CO(u,F,M);for(let e=0;e<4;e++){let t=(e+1)%4;if(!oe[e]){u.push(P[e],P[t],F[t],P[e],F[t],F[e]);continue}let[n,r]=pO[e],[i,o]=pO[t],s=xO(ae[e])?0:a*_O,c=te(n+(i-n)*a,r+(o-r)*a,ae[e],s),l=te(i+(n-i)*a,o+(r-o)*a,ae[e],s);u.push(P[e],c,F[e],c,l,F[t],c,F[t],F[e],l,P[t],F[t])}}}let b=new cy;return b.setAttribute(`position`,new vv(new Float32Array(o),3)),b.setAttribute(`normal`,new vv(new Int8Array(s),4,!0)),b.setAttribute(`color`,new vv(new Uint8Array(c),4,!0)),b.setAttribute(`pattern`,new vv(new Uint8Array(l),4)),b.setIndex(new vv(o.length/3>65535?new Uint32Array(u):new Uint16Array(u),1)),b}function CO(e,[t,n,r,i],a){a[0]+a[2]>=a[1]+a[3]?e.push(t,n,r,t,r,i):e.push(n,r,i,n,i,t)}var wO=e=>Math.min(255,Math.round(e));function TO(e,t,n){let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)}var EO=16,ek=48,tk=4,nk=24,rk=class{world;onRedrawn;group=new n0;chunks=[];details=[];dirty=new Set;started=!1;budgetMs=6;constructor(e,t,n,r=()=>{}){this.world=e,this.onRedrawn=r;for(let e=0;e<EO*EO;e++){let r=new X(new cy,t);r.position.set(e%EO*16,0,Math.floor(e/EO)*16),r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=n,r.matrixAutoUpdate=!1,r.updateMatrix(),r.visible=!1,this.chunks.push(r),this.details.push(`none`),this.group.add(r)}}blockChanged(e,t){for(let n of[e-1,e+1])for(let e of[t-1,t+1])n<0||e<0||n>=256||e>=256||this.dirty.add(Math.floor(n/16)+Math.floor(e/16)*EO)}redraw(){this.chunks.forEach((e,t)=>this.dirty.add(t))}update(e,t){let n=[];this.chunks.forEach((r,i)=>{let{x:a,z:o}=r.position;if(!bC(a,o,16)){r.visible=!1,bC(a-nk,o-nk,64)||this.replace(i,new cy,`none`);return}let s=a+8,c=o+8,l=Math.hypot(s-e.x,c-e.z);r.visible=r.geometry.index!==null;let u=this.detailAt(i,ak(s,c,t));(u!==this.details[i]||this.dirty.has(i))&&n.push({index:i,away:l,detail:u})}),n.sort((e,t)=>e.away-t.away);let r=performance.now();for(let{index:e,detail:t}of n){let n=this.dirty.delete(e);if((n||this.details[e]===`none`||this.chunks[e].geometry.index)&&(this.replace(e,this.build(e,t),t),n&&this.onRedrawn(e)),this.details[e]=t,this.started&&performance.now()-r>this.budgetMs)return}this.started=!0}get bytes(){return this.chunks.reduce((e,{geometry:{attributes:t,index:n}})=>e+[...Object.values(t),n].reduce((e,t)=>e+(t?.array.byteLength??0),0),0)}detailAt(e,t){return t<ek+(this.details[e]===`round`?tk:this.details[e]===`sharp`?-4:0)?`round`:`sharp`}replace(e,t,n){if(n===`none`&&this.details[e]===`none`)return;let r=this.chunks[e];r.geometry.dispose(),r.geometry=t,r.visible=t.index!==null,this.details[e]=n}build(e,t){let n=e%EO*16,r=Math.floor(e/EO)*16;return this.isOpenSea(n,r)?new cy:SO((e,t,n)=>{let r=this.world.get(e,t,n);return this.world.isSolid(e,t,n)&&!sO.has(r)?r:J.Air},{from:[n,0,r],to:[n+16,64,r+16],origin:[n,0,r],scale:1,bevel:t===`round`?gO:0})}isOpenSea(e,t){for(let n=Math.max(0,t-1);n<=Math.min(255,t+16);n++)for(let t=Math.max(0,e-1);t<=Math.min(255,e+16);t++)if(this.world.surfaceHeight(t,n)!==3)return!1;return!0}},ik=20,ak=(e,t,n)=>Math.hypot(e-n.x,Math.max(0,n.y-ik),t-n.z),ok=.35,sk=1.3,ck=3,lk=.24,uk=36,dk=50,fk=4,pk=class{trees;material;shadow;group=new n0;stands=[];slots=new Map;shaking=new Map;falling=[];sortedAt={focus:new K(1/0),eye:new K(1/0),sight:0};constructor(e,t,n){this.trees=e,this.material=t,this.shadow=n;for(let e of nO)for(let t=0;t<ck;t++)this.plant(e,t)}plant(e,t){let n=this.trees.filter(n=>n.kind===e&&n.id%ck===t);if(n.length===0)return;let r=(r,i)=>{let a=new m4(hk(e,t,r),this.material,n.length);return a.castShadow=i,a.receiveShadow=!0,a.customDepthMaterial=this.shadow,a.frustumCulled=!1,this.group.add(a),a};this.stands.push({members:n,round:r(lk,!0),sharp:r(0,!0),far:r(0,!1)})}sort(e,t){let{sortedAt:n}=this,r=gC.hazeRange.value.y;if(!(n.sight===r&&n.focus.distanceTo(e)<fk&&n.eye.distanceTo(t)<fk)){n.sight=r,n.focus.copy(e),n.eye.copy(t),this.slots.clear();for(let{members:n,...r}of this.stands){let i=Object.values(r);for(let e of i)e.count=0;for(let i of n){if(i.health<=0||!bC(i.x-fk,i.z-fk,8))continue;let n=Math.hypot(i.x-e.x,i.z-e.z),a=ak(i.x,i.z,t)<uk?r.round:n<dk?r.sharp:r.far;this.slots.set(i.id,{mesh:a,slot:a.count}),a.setMatrixAt(a.count++,gk(i,1))}for(let e of i)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}}hit(e){this.shaking.set(e,ok)}fell(e,t,n){let r=this.trees[e];this.shaking.delete(e),this.place(r,gk(r,0));let i=new X(hk(r.kind,r.id%ck,lk),this.material);i.scale.setScalar(_k(r)),i.castShadow=!0,i.position.set(r.x,r.y,r.z),this.group.add(i),this.falling.push({mesh:i,tree:r,axis:new K(n,0,-t),dirX:t,dirZ:n,time:0})}update(e,t,n,r){this.sort(t,n);for(let[t,n]of this.shaking){let r=n-e,i=r>0?Math.sin(r*45)*.07*(r/ok):0,a=gk(this.trees[t],1);this.place(this.trees[t],a.multiply(new E_().makeRotationX(i))),r>0?this.shaking.set(t,r):this.shaking.delete(t)}let i=new a_;this.falling=this.falling.filter(t=>{t.time+=e;let n=Math.min(1,t.time/sk);if(i.setFromAxisAngle(new K(0,1,0),t.tree.turn*Math.PI/2),t.mesh.quaternion.setFromAxisAngle(t.axis,n**3*1.45).multiply(i),n<1)return!0;let{x:a,y:o,z:s,kind:c}=t.tree,l=mt[c].trunkHeight+1.5;return r([.2,.4,.6,.8,1].map(e=>new K(a+t.dirX*l*e,o+.8,s+t.dirZ*l*e)),c),this.group.remove(t.mesh),!1})}grow(){this.sortedAt.focus.setScalar(1/0)}dispose(){for(let{round:e,sharp:t,far:n}of this.stands)for(let r of[e,t,n])r.dispose()}place(e,t){let n=this.slots.get(e.id);n&&(n.mesh.setMatrixAt(n.slot,t),n.mesh.instanceMatrix.needsUpdate=!0)}},mk=new Map;function hk(e,t,n){let r=`${e} ${t} ${n}`,i=mk.get(r);return i||mk.set(r,i=function(e,t,n){let r=mt[e].trunkHeight/pt,i=EE(t*7+5),a=e=>(i()-.5)*2*e,o=vk(t,[[0,r+1.5,0,3.3],[2.2,r+a(.6),a(1.5),2.3],[-2.1,r+a(.8),a(1.5),2.4],[a(1.5),r+a(.8),2.2,2.2],[a(1),r+.4,-2.2,2.3],[a(1),r+3.6,a(1),2.1]]),s=vk(t+10,[[0,r,0,2.3],[a(.8),r+2.6,a(.8),2.2],[a(.5),r+4.8,a(.5),1.5],[1.3,r-.6,a(1),1.7],[-1.3,r+.8,a(1),1.7]]),c=11+t,l={oak:(e,n,i)=>e===0&&i===0&&n<r||n===0&&Math.abs(e)+Math.abs(i)===1&&(e+2*i+t)%4!=0?J.Log:o(e,n,i)?J.Leaves:J.Air,pine:(e,n,i)=>{let a=n-3;if(e===0&&i===0&&n<Math.max(r,c))return J.Log;if(a<0||a>c)return J.Air;let o=a%3==0?1.15:a%3==1?.35:-.35,s=Math.max(a===c?0:.5,(c-a)*.3+o);return Math.hypot(e,i)<=s-(eD(e*5+a,i,t)>.8?.5:0)?J.Pine:J.Air},birch:(e,t,n)=>e===0&&n===0&&t<r?J.Birch:s(e,t,n)?J.BirchLeaves:J.Air},u=SO((t,n,r)=>n<0?J.Air:l[e](t,n,r),{from:[-5,0,-5],to:[6,18,6],origin:[.5,0,.5],scale:pt,bevel:n});return function(e){let{position:t,color:n,pattern:r}=e.attributes;for(let e=0;e<t.count;e++){if(r.getZ(e)!==$.Leaves&&r.getZ(e)!==$.Needles)continue;let i=.72+.45*Math.min(1,Math.max(0,(t.getY(e)-2)/5));n.setXYZ(e,...[n.getX(e),n.getY(e),n.getZ(e)].map(e=>Math.min(1,e*i)))}}(u),u}(e,t,n)),i}function gk(e,t){return new E_().compose(new K(e.x,e.y,e.z),new a_().setFromAxisAngle(new K(0,1,0),e.turn*Math.PI/2),new K().setScalar(t*_k(e)))}var _k=e=>.92+eD(e.id,3,503)*.22;function vk(e,t){return(n,r,i)=>t.some(([t,a,o,s])=>Math.hypot(n-t,(r-a)*1.12,i-o)<s-(eD(n*31+r,i*17-r,e)>.72?.75:0))}function yk(e,t=!1){let n=e.map(([e,n,r,i=0])=>{let a=t?new f3(...n).toNonIndexed():new aC(...n,2,Math.min(.045,Math.min(...n)*.35));a.rotateY(i).translate(...r);let{r:o,g:s,b:c}=new Y(e),l=a.getAttribute(`position`).count;return a.setAttribute(`color`,new vv(new Float32Array(l*3).map((e,t)=>[o,s,c][t%3]),3)),a}),r=iw(n);return n.forEach(e=>e.dispose()),r}var bk=7227948,xk=3882308,Sk={body:yk([...Array.from({length:8},(e,t)=>{let n=t/8*Math.PI*2;return[t%2?9146262:7764610,[.26,.18+t%3*.03,.2],[Math.sin(n)*.38,.09,Math.cos(n)*.38],n]}),[0xc8451c,[.42,.06,.42],[0,.03,0]],[bk,[.62,.12,.13],[0,.13,.06],.5],[bk,[.62,.12,.13],[0,.2,0],1.7],[bk,[.58,.12,.13],[0,.26,-.03],2.7]]),light:yk([[0xff7a26,[.3,.42,.3],[0,.46,0],.4],[0xffa23a,[.2,.36,.2],[.05,.68,.03],.9],[0xffdf7a,[.15,.3,.15],[-.03,.42,.13],.2],[0xffb04a,[.12,.2,.12],[-.12,.62,-.05],.6]])},Ck=[[xk,[.56,.1,.56],[0,.05,0]],[xk,[.56,.1,.56],[0,.76,0]],[xk,[.34,.1,.34],[0,.85,0]],...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,t])=>[xk,[.08,.64,.08],[e*.22,.4,t*.22]])],wk=[[0xffd98a,[.36,.56,.36],[0,.4,0]]],Tk=new i6({vertexColors:!0}),Ek=new p2({vertexColors:!0});function eA(e,t){let n=e.children[1];n.scale.set(1-t*.08,1+t*.16,1-t*.08),n.rotation.y=t*.12}var tA=24,nA=class{group=new n0;near=new rA(this.group,!1);far=new rA(this.group,!0);show(e,{x:t,y:n,z:r}){let i=e=>Math.hypot(e.x-t,e.y-n,e.z-r)<tA;this.near.show(e.filter(i)),this.far.show(e.filter(e=>!i(e)))}},rA=class{group;shapes;meshes=[];room=0;constructor(e,t){this.group=e,this.shapes=[yk(Ck,t),yk(wk,t)]}show(e){e.length>this.room&&this.make(e.length*2);let t=new E_;for(let n of this.meshes)e.forEach(({x:e,y:r,z:i,scale:a},o)=>n.setMatrixAt(o,t.makeScale(a,a,a).setPosition(e,r,i))),n.count=e.length,n.visible=e.length>0,n.instanceMatrix.needsUpdate=!0}make(e){this.room=e;for(let e of this.meshes)this.group.remove(e),e.dispose();this.meshes=this.shapes.map((t,n)=>new m4(t,n===0?Tk:Ek,e)),this.meshes[0].castShadow=this.meshes[0].receiveShadow=!0;for(let e of this.meshes)e.frustumCulled=!1;this.group.add(...this.meshes)}},iA={[J.Flame]:{color:0xff8a3c,size:3,light:20,flicker:.16},[J.Fire]:{color:0xff8a3c,size:2.6,light:16,flicker:.16},[J.Lava]:{color:0xff5a1c,size:0,light:22,flicker:.05},[J.Lantern]:{color:0xffc56a,size:2.4,light:16,flicker:.03},[J.Shrine]:{color:0x9a6cff,size:2.2,light:8,flicker:.08},[J.ShrineLit]:{color:0xffdf8a,size:3,light:16,flicker:.03},[J.Checkpoint]:{color:5219327,size:2.2,light:9,flicker:.05},[J.CheckpointEnd]:{color:8118394,size:2.2,light:9,flicker:.05},[J.Altar]:{color:5562576,size:2,light:7,flicker:.08}},aA=60,oA=.25,sA=class{state;group=new n0;sources=new Map;lanterns=new nA;lanternsAt=new K(1/0);lanternsSight=0;lights=Array.from({length:4},()=>new hb(0xffffff,0,13,1.6));texture=cA();materials=new Map;beams=[];rings=[];time=0;constructor(e){this.state=e,this.group.add(...this.lights,this.lanterns.group),this.rescan()}rescan(){for(let e of[...this.sources.keys()])this.remove(e);let{blocks:e}=this.state.world;for(let t=0;t<e.length;t++)e[t]>=J.Lantern&&this.changed(y(t))}changed({x:e,y:t,z:n}){this.place(e,t,n),t>0&&this.state.world.get(e,t-1,n)===J.Lava&&this.place(e,t-1,n)}place(e,t,n){let r=v(e,t,n);this.remove(r);let i=this.state.world.get(e,t,n),a=iA[i];if(!a||i===J.Lava&&!this.lavaGlows(e,t,n))return;let o=this.materials.get(i);o||(o=EC(new yy({map:this.texture,color:a.color,blending:2,transparent:!0,depthWrite:!1})),this.materials.set(i,o));let s=new o2(o);s.position.set(e+.5,t+.6,n+.5),this.group.add(s);let c=i===J.Flame?function(){let e=new X(Sk.body,Tk);e.castShadow=e.receiveShadow=!0;let t=new n0;return t.add(e,new X(Sk.light,Ek)),t}():null;c&&(c.position.set(e+.5,t,n+.5),this.group.add(c)),this.sources.set(r,{x:e+.5,y:t+.9,z:n+.5,block:i,sprite:s,prop:c}),i===J.Lantern&&this.lanternsAt.setScalar(1/0)}lavaGlows(e,t,n){return(e+n*2)%5==0&&this.state.world.get(e,t+1,n)===J.Air}shock(e,t,n,r,i=0xffb070){let a=new X(new b3(.72,1,40),new p2({color:i,transparent:!0,side:2,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e,t+.15,n),this.group.add(a),this.rings.push({mesh:a,radius:r,age:0})}update(e,t,n){this.time+=e;let r=[];for(let e of this.sources.values()){let i=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),{size:a,flicker:o}=iA[e.block],s=yC(e.x,e.z);e.sprite.visible=a>0&&i<aA&&s>0,e.prop&&(e.prop.visible=i<120&&s>0,e.prop.scale.setScalar(s)),i>=aA||(e.prop&&eA(e.prop,this.wave(e)),r.push({source:e,distance:i}),e.sprite.scale.setScalar(a*s*(1+o*this.wave(e))*(.6+.4*(1-n))))}(this.lanternsAt.distanceTo(t)>=oA||this.lanternsSight!==gC.hazeRange.value.y)&&this.showLanterns(t),r.sort((e,t)=>e.distance-t.distance),this.lights.forEach((e,t)=>{let i=r[t];if(e.intensity=0,!i||i.distance>34)return;let{color:a,light:o,flicker:s}=iA[i.source.block];e.color.set(a),e.position.set(i.source.x,i.source.y+.4,i.source.z),e.intensity=yC(i.source.x,i.source.z)*o*(.25+.75*(1-n))*(1+s*this.wave(i.source))}),this.updateBeams(),this.updateRings(e)}showLanterns(e){this.lanternsAt.copy(e),this.lanternsSight=gC.hazeRange.value.y;let t=[];for(let{x:n,y:r,z:i,block:a}of this.sources.values()){let o=a===J.Lantern&&e.distanceTo({x:n,y:r,z:i})<120?yC(n,i):0;o>0&&t.push({x:n,y:r-.9,z:i,scale:o})}this.lanterns.show(t,e)}wave({x:e,z:t}){return Math.sin(this.time*9+e*3)*.6+Math.sin(this.time*17+t*5)*.4}updateBeams(){let{shrines:e,altar:t}=this.state.adventure,n=e.every(e=>e.state===`lit`),r=[...e.map(e=>({...e,color:e.state===`lit`?0xffdf8a:0x9a6cff,strength:e.state===`lit`?.16:.4})),{...t,color:5562576,strength:n?.5:0}];for(;this.beams.length<r.length;){let e=new X(new p3(.45,.45,70,10,1,!0),new p2({transparent:!0,depthWrite:!1,fog:!1}));this.beams.push(e),this.group.add(e)}this.beams.forEach((e,t)=>{let n=r[t],i=n?n.strength*yC(n.x,n.z):0;e.visible=i>0,e.visible&&(e.position.set(n.x+.5,n.y+35,n.z+.5),e.material.color.set(n.color),e.material.opacity=i*(.85+.15*Math.sin(this.time*2+t)))})}updateRings(e){for(let t of[...this.rings]){t.age+=e;let n=t.age/.45;t.mesh.scale.setScalar(Math.max(.01,t.radius*Math.min(1,n))),t.mesh.material.opacity=Math.max(0,1-n)*.9*yC(t.mesh.position.x,t.mesh.position.z),n<1||(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.rings.splice(this.rings.indexOf(t),1))}}remove(e){let t=this.sources.get(e);t&&(this.group.remove(t.sprite),t.prop&&this.group.remove(t.prop),t.block===J.Lantern&&this.lanternsAt.setScalar(1/0),this.sources.delete(e))}};function cA(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32),r=new Y(0xffffff).getStyle();return n.addColorStop(0,r),n.addColorStop(.25,`rgb(255 255 255 / .45)`),n.addColorStop(1,`rgb(255 255 255 / 0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new c3(e)}var lA=128,uA=(e,t)=>(e%t+t)%t,dA=(e,t,n)=>e+(t-e)*n,fA=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function pA(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=(e,t)=>eD(uA(e,n),uA(t,n),r),l=fA(0,1,i-o),u=fA(0,1,a-s);return dA(dA(c(o,s),c(o+1,s),l),dA(c(o,s+1),c(o+1,s+1),l),u)}function mA(e,t,n,r,i){let a=e*n,o=t*r,s=1/0,c=1/0,l=0;for(let e=Math.floor(o)-1;e<=Math.floor(o)+1;e++)for(let t=Math.floor(a)-1;t<=Math.floor(a)+1;t++){let u=uA(t,n),d=uA(e,r),f=Math.hypot(t+.15+.7*eD(u,d,i)-a,e+.15+.7*eD(u,d,i+1)-o);f<s?(c=s,s=f,l=eD(u,d,i+2)):f<c&&(c=f)}return{id:l,border:c-s}}var hA=(e,t)=>{let n=mA(e,t,5,5,31),r=mA(e+.13,t+.4,4,4,37),i=r.id>.72?fA(.42,.55,r.border):0;return{shade:dA(.88+n.id*.2+(pA(e,t,16,3)-.5)*.1,1.28,i*.8)}},gA=(e,t)=>{let n=mA(e+(pA(e,t,5,141)-.5)*.05,t,4,4,143);return dA(.5,.86+n.id*.26+fA(.1,.6,n.border)*.08+(pA(e,t,14,145)-.5)*.08,fA(.04,.16,n.border))},_A={[$.Plain]:(e,t)=>({shade:.95+pA(e,t,5,1)*.07+pA(e,t,14,2)*.04}),[$.Grass]:(e,t)=>{let n=mA(e+t*1,t,9,6,11);return{shade:.9+n.id*.16+(pA(e,t,4,12)-.5)*.1+fA(.3,0,n.border)*-.03}},[$.GrassSide]:(e,t)=>{let n=.74-.2*pA(e,.5,6,21)-.1*pA(e,.5,17,22),r=fA(n-.012,n+.012,t),i=1-.34*fA(n-.11,n-.01,t)*(1-r),a=.88+pA(e,.5,17,23)*.18+(t-n)*.25;return{shade:dA(hA(e,t).shade*i,a,r),accent:r}},[$.Dirt]:hA,[$.Stone]:(e,t)=>{let n=mA(e+(pA(e,t,6,51)-.5)*.06,t,3,3,53),r=mA(e,t,9,9,57);return{shade:.86+n.id*.24-fA(.07,0,n.border)*.17+(r.id>.85?.05:0)}},[$.Sand]:(e,t)=>({shade:.98+Math.sin((t*4+(pA(e,t,3,61)-.5)*1.3)*Math.PI*2)*.025+(pA(e,t,32,62)-.5)*.1}),[$.Snow]:(e,t)=>({shade:.97+pA(e,t,3,71)*.05+(eD(e*lA,t*lA,72)>.985?.05:0)}),[$.Brick]:(e,t)=>{let n=Math.floor(t*3),r=n===1?.25:n===2?.6:0,i=Math.floor(uA(e+r,1)*2),a=(pA(e,t,7,81)-.5)*.035,o=uA(e+r,1)*2-i,s=t*3-n,c=fA(.012,.035,Math.min(Math.min(o,1-o)/2,Math.min(s,1-s)/3)+a*.5),l=fA(.75,.95,s)*.08-fA(.28,.05,s)*.12;return{shade:dA(.55,.92+eD(i,n,82)*.2+l+(pA(e,t,12,83)-.5)*.1,c)}},[$.Planks]:(e,t)=>{let n=Math.floor(t*4),r=t*4-n,i=Math.abs(uA(e-eD(n,7,131),1)-.5),a=Math.min(Math.min(r,1-r)/4,i),o=pA(e,t,3,132)*.06+(eD(Math.floor(t*32),n,133)-.5)*.07;return{shade:dA(.5,.88+eD(n,3,134)*.2+o,fA(.004,.022,a))}},[$.Bark]:(e,t)=>({shade:.7+fA(0,.4,mA(e+(pA(e,t,3,41)-.5)*.14,t,7,2,43).border)*.42}),[$.Rings]:(e,t)=>{let n=Math.hypot(e-.5,t-.5)+(pA(e,t,4,91)-.5)*.05;return{shade:(.95+Math.sin(n*58)*.08)*(n>.46?.6:1)}},[$.BirchBark]:(e,t)=>{let n=mA(e,t,3,7,101);return{shade:.95+pA(e,t,5,102)*.08,accent:n.id>.6?fA(.42,.62,n.border):0}},[$.Leaves]:(e,t)=>{let n=mA(e,t,6,6,111);return{shade:.74+n.id*.36+fA(0,.5,n.border)*.12}},[$.Needles]:(e,t)=>{let n=mA(e,t,10,4,121);return{shade:.76+n.id*.32+fA(0,.4,n.border)*.12}},[$.Cobble]:(e,t)=>({shade:gA(e,t)}),[$.MossyCobble]:(e,t)=>{let n=fA(.52,.68,pA(e,t,4,154)*.6+pA(e,t,13,152)*.4);return{shade:dA(gA(e,t),.85+pA(e,t,18,153)*.25,n),accent:n*.9}},[$.Marble]:(e,t)=>{let n=Math.abs(pA(e,t,3,161)+(pA(e,t,8,162)-.5)*.35-.5),r=Math.min(e,1-e,t,1-t);return{shade:(1.02-fA(.05,0,n)*.13)*dA(.78,1,fA(.004,.02,r))}},[$.Plaster]:(e,t)=>({shade:.95+mA(e+t*1,t,4,7,221).id*.05+pA(e,t,4,222)*.05}),[$.Tiles]:(e,t)=>{let n=Math.floor(t*4),r=t*4-n,i=e*4+n%2*.5,a=uA(i,1)-.5,o=r-.32*(4*a*a);return{shade:dA(.52,.86+eD(uA(Math.floor(i),4),n,171)*.22+r*-.08+fA(.2,.05,o)*.08,fA(0,.07,o))*dA(.82,1,fA(.5,.45,Math.abs(a)))}},[$.Thatch]:(e,t)=>{let n=uA(t*3+(pA(e,.5,9,181)-.5)*.35,1);return{shade:dA(.6,.86+(eD(Math.floor(e*42),Math.floor(t*3),182)*.24+pA(e,t,7,183)*.08),fA(0,.22,n))}},[$.Metal]:(e,t)=>{let n=Math.min(e,1-e,t,1-t),r=fA(.12,0,Math.abs(uA(e+t,1)-.5))*.14;return{shade:n<.07?e<.07||t>.93?1.2:.74:.98+r+pA(e,t,5,191)*.05}},[$.Window]:(e,t)=>{if(Math.min(e,1-e,t,1-t)<.11||Math.abs(e-.5)<.035||Math.abs(t-.5)<.035)return{shade:.9+pA(e,t,9,201)*.2};let n=fA(.09,.05,Math.abs(uA(e+t,.5)-.25));return{shade:.84+t*.16+n*.16,accent:1}},[$.Cloth]:(e,t)=>{let n=Math.sin(e*Math.PI*6)*.07,r=(Math.floor(e*32)+Math.floor(t*32))%2*.05;return{shade:.94+n+r+pA(e,t,6,211)*.05}}},vA={value:0},yA=`
  vec3 grassTint(vec2 p) {
    float patchy = sin(p.x * 0.13 + sin(p.y * 0.09) * 1.7) * 0.5 + sin(p.y * 0.15 + sin(p.x * 0.07) * 2.0) * 0.5;
    return 1.0 + patchy * vec3(0.17, 0.05, -0.14);
  }
`,bA=Array.from({length:23},()=>new Y(0xffffff));bA[$.GrassSide].copy(dO(J.Grass).top.color),bA[$.BirchBark].set(3880754),bA[$.MossyCobble].set(8229973),bA[$.Window].set(0x9fd0e6);function xA(){let e=new a6;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,gC),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${wC}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = shrunk(transformed);`)},e}var SA=dO(J.Grass).top.color,CA=new Y(0xf2b632),wA=[0xfff6ea,0xf7d25c,0xef7f8e,0xb7a2f0].map(e=>new Y(e)),TA=3,EA=class{world;group=new n0;distance={value:0};density=0;material=function(e){let t=new i6({vertexColors:!0,side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,gC,{time:vA,fadeDistance:e}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 sway;
        uniform float time;
        uniform float fadeDistance;
        uniform vec2 hazeCentre;
        uniform vec2 hazeRange;
        ${yA}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 place = (modelMatrix * vec4(position, 1.0)).xyz;
        float gust = sin(time * 1.7 + place.x * 0.45 + place.z * 0.3) * 0.7 + sin(time * 3.1 + place.x * 1.3 - place.z) * 0.3;
        transformed.xz += vec2(gust, gust * 0.5) * sway.x * sway.x * 0.55;
        // In the ground before the blocks below start to shrink.
        float sunk = smoothstep(hazeRange.x - 4.0, hazeRange.x, distance(place.xz, hazeCentre));
        transformed.y -= sway.x * max(sunk, smoothstep(0.65, 1.0, distance(place, cameraPosition) / fadeDistance));
        vColor.rgb *= mix(vec3(1.0), grassTint(place.xz), sway.y);`),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`)},t}(this.distance);patches=new Map;stale=new Set;growing=null;constructor(e){this.world=e}setQuality(e,t){this.density=e,this.distance.value=t,this.group.visible=e>0}chunkChanged(e){this.patches.has(e)&&this.stale.add(e),this.growing?.index===e&&(this.growing=null)}update(e){if(this.density===0)return;let t=-1,n=this.distance.value+11.2;for(let r=0;r<EO*EO;r++){let i=r%EO*16,a=Math.floor(r/EO)*16,o=Math.hypot(i+8-e.x,a+8-e.z),s=this.patches.get(r);s&&o>this.distance.value+32?this.remove(r,s):(!s||this.stale.has(r))&&o<n&&(n=o,t=r)}!this.growing&&t>=0&&(this.growing=this.start(t)),this.growing&&this.grow(this.growing);for(let t of this.patches.values())this.thin(t,e)}start(e){return this.stale.delete(e),{index:e,work:ej(this.world,e%EO*16,Math.floor(e/EO)*16,16)}}grow({index:e,work:t}){let n=performance.now()+TA,r=t.next();for(;!r.done&&performance.now()<n;)r=t.next();if(!r.done)return;this.growing=null;let i=this.patches.get(e);i&&this.remove(e,i);let a=new X(r.value,this.material);a.position.set(e%EO*16,0,Math.floor(e/EO)*16),a.receiveShadow=!0,this.patches.set(e,a),this.group.add(a)}thin(e,t){let n=Math.hypot(e.position.x+8-t.x,e.position.z+8-t.z),r=Math.min(1,Math.max(.25,1.35-n/this.distance.value))*this.density,{count:i}=e.geometry.getAttribute(`position`);e.geometry.setDrawRange(0,Math.floor(i*r/3)*3)}remove(e,t){t.geometry.dispose(),this.group.remove(t),this.patches.delete(e),this.stale.delete(e)}};function*ej(e,t,n,r){let i=[],a=[],o=[],s=(e,r,s,c,l,u,d)=>{i.push(e-t,r,s-n),a.push(...[l.r,l.g,l.b].map(e=>Math.min(255,e*u*255)),255),o.push(c,d)},c=(e,t,n,r,i,a=SA,o=1)=>{let c=.035+r*.05,l=Math.cos(i),u=Math.sin(i),d=r*.35,f=(i,f,p)=>s(e+l*c*i-u*d*f*f,t+r*f,n+u*c*i+l*d*f*f,r*f,a,p,o);f(-1,0,.9),f(1,0,.9),f(.7,.55,1.12),f(-1,0,.9),f(.7,.55,1.12),f(-.7,.55,1.12),f(-.7,.55,1.12),f(.7,.55,1.12),f(0,1,1.4)},l=(e,t,n,r,i,a)=>{c(e,t,n,r,a,SA);let o=t+r;for(let t=0;t<5;t++){let c=a+t/5*Math.PI*2,l=(t,a,l,u,d=i)=>s(e+Math.cos(c+a)*t,o+l,n+Math.sin(c+a)*t,r,d,u,0);l(.015,0,0,.8),l(.075,.5,.03,1),l(.075,-.5,.03,1),l(.075,.5,.03,1),l(.105,0,.02,1.1),l(.075,-.5,.03,1),l(0,0,.045,1.1,CA),l(.03,.63,.03,.9,CA),l(.03,-.63,.03,.9,CA)}},u=[];for(let i=n;i<n+r;i++)for(let n=t;n<t+r;n++)for(let t=1;t<64;t++)e.get(n,t-1,i)===J.Grass&&e.get(n,t,i)===J.Air&&u.push({x:n,y:t,z:i});let d=e=>eD(e.x,e.z,91);u.sort((e,t)=>d(e)-d(t));for(let{x:e,y:t,z:n}of u){yield;let r=rD(e/7,n/7,401),i=Math.floor(r*5.5-.7+eD(e,n,402));for(let a=0;a<i;a++){let i=t=>eD(e*8+a,n,410+t),o=e+.12+i(0)*.76,s=n+.12+i(1)*.76,l=3+Math.floor(i(2)*3);for(let e=0;e<l;e++){let n=i(3+e)*Math.PI*2;c(o+Math.cos(n)*.07,t-.01,s+Math.sin(n)*.07,.16+i(10+e)*.24*(.5+r),n+1.2)}}if(rD(e/5,n/5,421)>.6&&eD(e,n,422)>.45){let r=wA[Math.floor(rD(e/11,n/11,423)*8)%wA.length];for(let i=0;i<2;i++)l(e+.15+eD(e,n,430+i)*.7,t-.01,n+.15+eD(e,n,440+i)*.7,.26+eD(e,n,450+i)*.2,r,i*2+e)}}let f=i.length/3,p=new cy;p.setAttribute(`position`,new vv(new Float32Array(i),3));let m=new Int8Array(f*4);for(let e=1;e<m.length;e+=4)m[e]=127;return p.setAttribute(`normal`,new vv(m,4,!0)),p.setAttribute(`color`,new vv(new Uint8Array(a),4,!0)),p.setAttribute(`sway`,new vv(new Float32Array(o),2)),p}var tj=18,nj=3.5,rj=class{x=NaN;y=NaN;z=NaN;offset=0;speed=0;get height(){return this.y+this.offset}update(e,t){let n=e.y-this.y;if(Math.hypot(e.x-this.x,n,e.z-this.z)>nj)this.offset=this.speed=0;else{let r=e.onGround?n:n-s.jumpSpeed*t;r>0&&(this.offset-=r)}this.x=e.x,this.y=e.y,this.z=e.z;let r=this.speed+tj*this.offset,i=Math.exp(-18*t);this.offset=(this.offset+r*t)*i,this.speed=(this.speed-tj*r*t)*i}},ij=0xc9d2da;function aj(e,t,n,r,i){return[[5913122,[.07,.07,.26],[0,0,.03]],[n,[.11,.11,.09],[0,0,.19]],[n,[.38,.09,.08],[0,0,-.13]],[e,[i,.055,r],[0,0,-.16-r/2]],[t,[i*.36,.085,r*.86],[0,0,-.16-r*.43]],[e,[i*.62,.053,.12],[0,0,-.2-r]],[e,[i*.28,.05,.1],[0,0,-.29-r]]]}var oj={axe:{parts:[[8016432,[.065,.065,.84],[0,0,-.27]],[ij,[.08,.2,.17],[0,-.03,-.58]],[ij,[.05,.12,.3],[0,-.17,-.58]],[0xeef3f6,[.035,.06,.36],[0,-.25,-.58]]]},pick:{parts:[[8016432,[.065,.065,.9],[0,0,-.3]],[9146262,[.1,.24,.12],[0,0,-.68]],...[-1,1].flatMap(e=>[[9146262,[.08,.2,.1],[0,e*.2,-.66]],[ij,[.06,.16,.08],[0,e*.35,-.61]]])]},stoneSword:{parts:aj(0xa9b0b8,0xd6dce2,0xe0b64a,.9,.2)},runeSword:{parts:aj(9067760,0xe3d3ff,4935523,1,.22),glow:3809136},golemBlade:{parts:aj(0xffc94a,0xfff2b8,7304832,1.12,.28),glow:8014336}};function sj(e){e.geometry.dispose(),e.material.dispose()}var cj=new i6({vertexColors:!0});function lj(e,t){let n=new X(yk(t),cj);n.castShadow=n.receiveShadow=!0,e.add(n)}function uj(e,t,n,r=0){let i=new n0;return i.position.set(t,n,r),e.add(i),i}var dj=7227948,fj=5059360,pj=0xe0b64a,mj=0xc9d2da,hj=2237998,gj=0xe2c26a,_j=0xf1ede2,vj=0xefe6cf,yj=9069110,bj={none:()=>[],straw:e=>[[gj,[.82,.05,.82],[0,1.73,0]],[gj,[.5,.18,.5],[0,1.83,0]],[e,[.52,.06,.52],[0,1.78,0]]],beanie:e=>[[e,[.5,.22,.5],[0,1.77,.01]],[_j,[.54,.1,.54],[0,1.68,.01]],[_j,[.16,.15,.16],[0,1.94,.01]]],cap:e=>[[e,[.5,.18,.5],[0,1.77,.01]],[e,[.42,.045,.28],[0,1.705,-.36]]],wizard:e=>[[e,[.82,.05,.82],[0,1.73,0]],[e,[.5,.2,.5],[0,1.83,0]],[pj,[.52,.06,.52],[0,1.78,0]],[e,[.35,.2,.35],[0,1.99,.03]],[e,[.2,.18,.2],[0,2.14,.08]]],crown:e=>[[pj,[.53,.11,.53],[0,1.76,.01]],...[-.22,0,.22].flatMap(e=>[-.21,.23].map(t=>[pj,[.09,.13,.08],[e,1.86,t]])),...[-.22,.22].map(e=>[pj,[.08,.13,.09],[e,1.86,.01]]),[e,[.09,.08,.03],[0,1.76,-.26]]],viking:e=>[[mj,[.5,.22,.5],[0,1.78,.01]],[e,[.54,.08,.54],[0,1.69,.01]],...[-1,1].flatMap(e=>[[vj,[.16,.1,.11],[e*.32,1.79,.01]],[vj,[.09,.2,.09],[e*.38,1.9,.01]]])]},xj=.95,Sj=-.42,Cj=.35,wj=class{look;group=new n0;body=new n0;cape;leftArm;rightArm;leftLeg;rightLeg;stride=0;glide=new rj;hand;held=null;plates=new n0;plateMaterial=new i6;fallen=0;shield;raised=0;casting=0;glow=new X(new x3(1,20,14),new p2({color:0xffe07a,transparent:!0,depthWrite:!1}));glowing=0;constructor(e){this.look=e;let t=gT[e.skin],n=bT[e.tunic],r=xT[e.cape],i=bT[e.trousers];this.group.add(this.body,this.glow),this.glow.scale.set(.75,1.15,.75),this.glow.position.y=.95,this.glow.visible=!1,lj(this.body,[[n,[.5,.58,.3],[0,1.03,0]],[n,[.54,.2,.34],[0,.68,0]],[dj,[.53,.09,.33],[0,.8,0]],[pj,[.11,.1,.04],[0,.8,-.165]],[r??n,[.46,.13,.4],[0,1.31,.01]],[t,[.42,.38,.39],[0,1.54,0]],[t,[.07,.07,.05],[0,1.49,-.205]],[hj,[.06,.09,.03],[-.1,1.55,-.19]],[hj,[.06,.09,.03],[.1,1.55,-.19]],...function(e,t){if(e===`none`)return[];let n=[[t,[.47,.15,.46],[0,1.72,.01]],[t,[.47,.3,.14],[0,1.59,.17]],[t,[.2,.09,.08],[-.12,1.66,-.2]],[t,[.05,.16,.2],[-.215,1.62,.05]],[t,[.05,.16,.2],[.215,1.62,.05]]];return e===`short`?n:[...n,[t,[.09,.48,.26],[-.225,1.45,.06]],[t,[.09,.48,.26],[.225,1.45,.06]],[t,[.5,.5,.13],[0,1.42,.24]]]}(_T[e.hair],vT[e.hairColor]),...bj[yT[e.hat]](bT[e.hatColor])]),this.cape=uj(this.body,0,1.33,.18),r!==null&&lj(this.cape,[[r,[.46,.42,.06],[0,-.21,.01]],[r,[.52,.46,.06],[0,-.58,.03]]]),this.leftArm=uj(this.body,-.34,1.27),this.rightArm=uj(this.body,.34,1.27);let a=[[n,[.2,.36,.23],[0,-.13,0]],[dj,[.18,.12,.2],[0,-.36,0]],[t,[.15,.16,.17],[0,-.48,0]]];lj(this.leftArm,a),lj(this.rightArm,a),this.shield=uj(this.leftArm,-.13,-.38,-.02),this.shield.rotation.y=-Math.PI/2,lj(this.shield,[[yj,[.56,.62,.07],[0,0,0]],[yj,[.36,.14,.07],[0,-.36,0]],[mj,[.62,.08,.09],[0,.31,0]],...[-1,1].map(e=>[mj,[.07,.62,.09],[e*.29,0,0]]),[bT[e.tunic],[.44,.13,.09],[0,.04,0]],[pj,[.18,.18,.12],[0,.04,0]]]),this.hand=uj(this.rightArm,0,-.5,-.02);for(let[e,t,n,r,i]of[[.57,.42,.37,0,1.12],[.27,.13,.31,-.35,1.33],[.27,.13,.31,.35,1.33]]){let a=new X(new aC(e,t,n,2,.045),this.plateMaterial);a.position.set(r,i,0),a.castShadow=a.receiveShadow=!0,this.plates.add(a)}this.body.add(this.plates),this.leftLeg=uj(this.body,-.13,.72),this.rightLeg=uj(this.body,.13,.72);for(let e of[this.leftLeg,this.rightLeg])lj(e,[[i,[.21,.5,.23],[0,-.25,0]],[fj,[.23,.2,.26],[0,-.52,0]],[fj,[.23,.13,.34],[0,-.655,-.04]]])}sit(e,t){if(this.body.position.y=-.42,this.body.rotation.x=0,this.leftLeg.rotation.x=this.rightLeg.rotation.x=1.45,e.swing>=0)return;this.stride+=t*(1+e.speed);let n=e.seat===0?1+Math.sin(this.stride)*Math.min(.5,e.speed*.12):.4;this.leftArm.rotation.x=this.rightArm.rotation.x=n}dispose(){this.held&&sj(this.held.model),this.group.traverse(e=>{e instanceof X&&e.geometry.dispose()}),this.plateMaterial.dispose(),this.glow.material.dispose()}get smoothY(){return this.glide.height}wear(e){e.held!==this.held?.item&&(this.held&&(this.hand.remove(this.held.model),sj(this.held.model)),this.held={item:e.held,model:function(e){let{parts:t,glow:n=0}=oj[e],r=new X(yk(t),new i6({vertexColors:!0,emissive:n}));return r.castShadow=r.receiveShadow=!0,r}(e.held)},this.hand.add(this.held.model)),this.plates.visible=e.armor>0,this.plateMaterial.color.set(e.armor>1?0x9aa3ad:9069110)}cast(){this.casting=Cj}useLeftArm(e,t){this.raised+=(Number(e.guard)-this.raised)*(1-Math.exp(-26*t)),this.casting=Math.max(0,this.casting-t),this.shield.visible=e.guard||fe(e.held);let n=Math.sin(this.casting/Cj*Math.PI)*(1-this.raised),{rotation:r}=this.leftArm;r.x+=(1.35-r.x)*this.raised+(1.75-r.x)*n,r.y=-.75*this.raised,this.shield.rotation.x=-1.35*this.raised,this.shield.rotation.y=-Math.PI/2*(1-this.raised)}update(e,t){var n;this.glide.update(e,t),this.group.position.set(e.x,this.smoothY,e.z),this.group.rotation.y=e.facing,this.wear(e);let r=(e.onGround||e.inWater)&&e.speed>.4,i=Math.floor(this.stride/Math.PI);r&&(this.stride+=t*(3+e.speed*1.5));let a=r&&e.onGround&&Math.floor(this.stride/Math.PI)!==i,o=r?Math.sin(this.stride)*Math.min(1,e.speed/5):0;this.leftLeg.rotation.x=e.onGround||e.inWater?o*.8:.5,this.rightLeg.rotation.x=e.onGround||e.inWater?-o*.8:-.3,this.leftArm.rotation.x=e.onGround?-o*.7:e.inWater?1.6-o:.9,this.rightArm.rotation.x=e.swing>=0?(n=e.swing)<u.impactAt*.5?n/(u.impactAt*.5)*2.7:n<u.impactAt?2.7-(n/u.impactAt*2-1)*1.9:.8*(1-(n-u.impactAt)/(u.duration-u.impactAt)):e.onGround?o*.5:.5;let s=e.swing>=0?Math.sin(Math.min(1,e.swing/u.duration)*Math.PI):0;this.hand.rotation.x=xj+-1.2999999999999998*s,this.hand.rotation.y=Sj*(1-s),this.held&&fe(this.held.item)&&(this.held.model.rotation.z=s*Math.PI/2);let c=Math.sin(this.stride*2)*.05,d=e.onGround?Math.min(.75,e.speed*.085):e.inWater?.2:.9;return this.cape.rotation.x+=(-.06-d+c-this.cape.rotation.x)*(1-Math.exp(-9*t)),this.body.rotation.y=e.swing>=0?Math.sin(e.swing/u.duration*Math.PI)*.35:0,this.body.rotation.x=e.inWater?-.5:-Math.min(.14,e.speed*.016),e.dodge>0&&(this.body.rotation.x=-(1-e.dodge/l.duration)*Math.PI*2),this.fallen+=(+!!e.down-this.fallen)*(1-Math.exp(-9*t)),this.group.rotation.x=0,this.body.rotation.z=this.fallen*Math.PI/2,this.body.position.y=(e.dodge>0?.35:0)+this.fallen*.25,e.boat>=0&&this.sit(e,t),this.useLeftArm(e,t),this.glow.visible=e.risen,this.glowing=e.risen?this.glowing+t:0,this.glow.material.opacity=.32+.16*Math.sin(this.glowing*12),a&&e.boat<0}},Tj=44,Ej=64,eM=.36,tM=.036,nM=class{name;sprite;texture;aspect;constructor(e){this.name=e;let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`700 ${Tj}px system-ui, "Segoe UI", sans-serif`;n.font=r,t.width=Math.ceil(n.measureText(e).width)+24,t.height=Ej,this.aspect=t.width/Ej,n.font=r,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=10,n.strokeStyle=`rgb(12 28 44 / .85)`,n.strokeText(e,t.width/2,Ej/2),n.fillStyle=`#fff`,n.fillText(e,t.width/2,Ej/2),this.texture=new c3(t),this.texture.colorSpace=ag,this.texture.generateMipmaps=!1,this.texture.minFilter=gp,this.sprite=new o2(new yy({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1})),this.sprite.center.set(.5,0),this.sprite.renderOrder=10}update(e,t,n,r){this.sprite.position.set(e,t,n);let i=this.sprite.position.distanceTo(r.position),a=Math.max(eM,i*tM);this.sprite.scale.set(a*this.aspect,a,1),this.sprite.material.opacity=(i>40?.7:1)*yC(e,n),this.sprite.visible=this.sprite.material.opacity>0}dispose(){this.texture.dispose(),this.sprite.material.dispose()}},rM={h:J.Log,p:J.Planks,b:J.Birch,k:J.BlackStone,g:J.Lantern,d:J.DiamondOre};function iM(e,t,n){let r=e[0][0].length,i=e[0].length,a=new X(SO((t,n,r)=>rM[e[n]?.[r]?.[t]]??J.Air,{from:[0,0,0],to:[r,e.length,i],origin:[r/2,0,i/2],scale:t}),n);return a.castShadow=a.receiveShadow=!0,a}var aM=[[`kppppk`,`pppppp`,`pppppp`,`kppppk`],[`kppppk`,`p....p`,`p....p`,`kppppk`],[`kkggkk`,`k....k`,`k....k`,`kkkkkk`]],oM=[[`kpggpk`,`pppppp`,`pppppp`,`kppppk`],[`kppppk`,`kppppk`,`kppppk`,`kppppk`]],sM=.2,cM=class{state;group=new n0;drawn=new Map;boat;chest;lid;time=0;constructor(e,t){this.state=e,this.boat=iM(function(){let e=[1,2,3,3,4,4,4,4,4,4,4,4,4,4,3,3],t=t=>e.map((e,n)=>Array.from({length:8},(r,i)=>{let a=i<4?4-i:i-3;return a>e?`.`:t(e-a,n)}).join(``)),n=t=>t<=1||t===e.length-1;return[t(e=>e===0?`h`:`p`),t((e,t)=>e===0||n(t)?`h`:[3,4,9,10].includes(t)?`b`:`.`),t((e,t)=>e===0||n(t)?`b`:`.`),t((e,t)=>t===0?`b`:`.`)]}(),.25,t),this.chest=iM(aM,.15,t),this.lid=iM(oM,.15,t)}clear(){this.drawn.clear(),this.group.clear()}update(e,t){this.time+=e;for(let[e,{group:t}]of this.drawn)this.state.objects.has(e)||(this.group.remove(t),this.drawn.delete(e));for(let n of this.state.objects.values()){let r=this.drawn.get(n.id);if(!r){if(r={group:new n0,lid:null,open:+!!n.open},r.group.add((n.kind===`boat`?this.boat:this.chest).clone()),n.kind===`chest`){r.lid=new n0,r.lid.position.set(0,.45,.3);let e=this.lid.clone();e.position.set(0,0,-.3),r.lid.add(e),r.group.add(r.lid)}this.drawn.set(n.id,r),this.group.add(r.group)}let{x:i,z:a,facing:o}=(n.kind===`boat`?t.find(e=>e.boat===n.id&&e.seat===0):void 0)??n,s=n.kind===`boat`?Math.sin(this.time*1.3+n.id)*.04:0;r.group.position.set(i,n.y+s+(n.kind===`boat`?sM:0),a),r.group.rotation.set(0,o,s*.6),r.open+=(+!!n.open-r.open)*(1-Math.exp(-7*e)),r.lid&&(r.lid.rotation.x=r.open*1.9)}}};function lM(e){let t=[];for(let n=0;n<e.length;){let r=n+1;for(;r<e.length&&e[r]===e[n];)r++;t.push(r-n,e[n]),n=r}return t}function uM(e,t){let n=0;for(let r=0;r<e.length;r+=2)t.fill(e[r+1],n,n+e[r]),n+=e[r];if(n!==t.length)throw Error(`The world has ${n} cells instead of ${t.length}`)}function dM(e,t){switch(t.type){case`blocksChanged`:{let{adventure:n}=e;for(let n=0;n<t.cells.length;n+=2){let{x:r,y:i,z:a}=y(t.cells[n]);e.world.set(r,i,a,t.cells[n+1]),e.damage.delete(t.cells[n])}if(n.scars.length>0){let e=new Set(t.cells.filter((e,t)=>t%2==0));n.scars=n.scars.filter(([t])=>!e.has(t))}break}case`protectionChanged`:uM(t.protection,e.protection);break;case`treesChanged`:for(let n of t.trees)e.trees[n.id]={...n};break;case`objectPlaced`:e.objects.set(t.object.id,{...t.object});break;case`objectRemoved`:e.objects.delete(t.objectId)}}var fM={north:{x:0,z:-1},east:{x:1,z:0},south:{x:0,z:1},west:{x:-1,z:0}},pM=2e4,mM=2,hM=3,gM=e=>e.closing===!0,_M=e=>new Set(e.flatMap(({then:e})=>e.flatMap(({cells:e})=>e))),vM=({cells:e,axis:t},n)=>e.map(e=>{let{x:r,y:i,z:a}=y(e);return t===`x`?{x:r+n,y:i,z:a}:{x:r,y:i,z:a+n}});function yM(e,t,n){let r=(t,r,i)=>r>=64||_(t,r,i)&&!n.has(v(t,r,i))&&C3(e.get(t,r,i)),i=(e,t,n)=>r(e,t,n)&&r(e,t+1,n),a=(t,n,i,a)=>{let o=e.get(t,n,i);return o===J.Lava?hM:b6(o)||n<6||!r(t,n-1,i)?mM:a},o=new Map,s=[],c=(e,t,n,r)=>{if(!_(e,t,n))return!1;let i=a(e,t,n,r),c=v(e,t,n);return(o.get(c)??-1)>=i||(o.set(c,i),s.push({x:e,y:t,z:n,rise:i}),o.size<=pM)};for(let{x:e,y:n,z:r}of t)if(i(e,n,r)&&!c(e,n,r,0))return null;for(;s.length>0;){let{x:e,y:t,z:n,rise:a}=s.pop();if(t>0&&r(e,t-1,n)&&!c(e,t-1,n,0)||a>0&&r(e,t+2,n)&&!c(e,t+1,n,a-1))return null;for(let{x:r,z:o}of Object.values(fM))if(!_(e+r,t,n+o)||i(e+r,t,n+o)&&!c(e+r,t,n+o,a))return null}return new Set(o.keys())}var bM=({when:e},{cells:t})=>e.every(e=>e.type===`button`&&t.has(v(e.x,e.y,e.z))),xM=(e,t,n,r)=>function(e,t,n){let r=new Set([...n,...t.cells]),i=[];for(let n of[1,-1]){let a=yM(e,vM(t,n),r);if(!a||a.size===0)continue;if(vM(t,-n).some(({x:e,y:t,z:n})=>a.has(v(e,t,n))))return[];let o=!1,s=new Set;for(let t of a){let{x:n,y:r,z:i}=y(t),a=r;for(;a<64&&C3(e.get(n,a,i))&&!s.has(v(n,a,i));)s.add(v(n,a++,i));o||=a===64}i.push({side:n,cells:s,openAbove:o})}return i}(e,n,r).filter(e=>!bM(t,e)),SM=({x:e,y:t,z:n})=>v(Math.floor(e),Math.floor(t+.01),Math.floor(n));function CM(e,t,n){let{puzzles:r}=e.adventure,i=n.cells.map(y),a=xM(e.world,t,n,_M(r)),o=[...e.players.values()].filter(e=>a.some(t=>t.cells.has(SM(e)))||i.some(({x:t,y:n,z:r})=>Ci(e,s,t,n,r))).map(({id:e})=>e);return{players:o,doorway:o.length===0&&i.some(({x:t,y:n,z:r})=>wi(e,t,n,r))}}function wM(e,{name:t},n,r,i,a=!1){if(delete n.closing,n.open===r)return;n.open=r;let o={type:`blocksChanged`,playerId:``,cells:n.cells.flatMap(e=>[e,r?J.Air:J.Door])};dM(e,o),i.push(o),Ss(e),a||i.push({type:r?`doorOpened`:`doorClosed`,playerId:``,name:t,cells:n.cells})}function TM(e,t,{side:n}){for(let r of[2,1,3])for(let{x:i,y:a,z:o}of vM(t,-n*r))for(let t of[a,a-1,a-2]){let n={x:i+.5,y:t+.01,z:o+.5};if(e.world.isSolid(i,t-1,o)&&!yr(e,n.x,n.y,n.z))return n}return null}function EM({cells:e}){let t=e.map(y),n=e=>t.reduce((t,n)=>t+n[e],0)/t.length+.5;return{x:n(`x`),y:Math.min(...t.map(({y:e})=>e)),z:n(`z`)}}var eN=0xffb52e,tN=3882308,nN=6112308,rN=.9,iN={south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2},aN=yk([[4869461,[.7,.7,.12],[0,0,-.44]],[9277593,[.56,.56,.12],[0,0,-.4]]]),oN=yk([[0xffffff,[.34,.34,.24],[0,0,0]]]),sN=class{state;group=new n0;buttons=new Map;doors=new Map;metal=new i6({vertexColors:!0});waiting=new p2({color:eN});pressed=new p2({color:8118394});glow=cA();halos=[eN,8118394].map(e=>EC(new yy({map:this.glow,color:e,blending:2,transparent:!0,depthWrite:!1})));time=0;constructor(e){this.state=e}clear(){for(let e of[...this.buttons.keys()])this.removeButton(e);for(let e of[...this.doors.keys()])this.removeDoor(e)}update(e,t){this.time+=e;let n=new Set;for(let{id:r,when:i,then:a,solved:o}of this.state.adventure.puzzles)i.forEach((i,a)=>{n.add(`${r}/${a}`),this.updateButton(`${r}/${a}`,i,i.pressed||o,e,t)}),a.forEach((t,i)=>{n.add(`${r}:${i}`),this.updateDoor(`${r}:${i}`,t,e)});for(let e of[...this.buttons.keys()])n.has(e)||this.removeButton(e);for(let e of[...this.doors.keys()])n.has(e)||this.removeDoor(e)}updateButton(e,{x:t,y:n,z:r,side:i},a,o,s){let c=[t,n,r,i].join(),l=this.buttons.get(e);l&&l.key!==c&&(this.removeButton(e),l=void 0);let u=a?.02:.14;if(!l){let a=new n0;a.position.set(t+.5,n+.5,r+.5),a.rotation.y=iN[i];let o=new X(aN,this.metal);o.castShadow=o.receiveShadow=!0;let s=new X(oN,this.waiting),d=new o2(this.halos[0]);d.position.z=-.1,a.add(o,s,d),this.group.add(a),l={group:a,knob:s,halo:d,depth:u,key:c},this.buttons.set(e,l)}let d=yC(t+.5,r+.5);l.group.visible=d>0,l.group.scale.setScalar(Math.max(d,.001)),l.depth+=(u-l.depth)*Math.min(1,o*14),l.knob.position.z=-.4+l.depth,l.knob.material=a?this.pressed:this.waiting,l.halo.material=this.halos[+!!a];let f=a?.8:1.15+.15*Math.sin(this.time*3);l.halo.scale.setScalar(f*(.7+.5*(1-s)))}updateDoor(e,t,n){let r=t.cells.join(),i=this.doors.get(e);if(i&&i.key!==r&&(this.removeDoor(e),i=void 0),!i){let{x:n,y:a,z:o}=EM(t),s=Math.max(...t.cells.map(e=>y(e).y))+1-a,c=new X(yk(cN(t,{x:n,y:a,z:o},s),!0),this.metal);c.castShadow=c.receiveShadow=!0;let l=new n0;l.position.set(n,a,o),l.add(c),this.group.add(l),i={group:l,mesh:c,key:r,top:s,open:+!!t.open},this.doors.set(e,i)}i.open=t.open?Math.min(1,i.open+n/rN):0;let a=yC(i.group.position.x,i.group.position.z);i.group.visible=a>0&&i.open<1,i.group.scale.setScalar(Math.max(a,.001));let o=1-i.open*i.open;i.mesh.scale.y=Math.max(o,.001),i.mesh.position.y=i.top*(1-o)}removeButton(e){this.group.remove(this.buttons.get(e).group),this.buttons.delete(e)}removeDoor(e){let{group:t,mesh:n}=this.doors.get(e);this.group.remove(t),n.geometry.dispose(),this.doors.delete(e)}};function cN({cells:e,axis:t},n,r){let i=(e,n,r)=>t===`z`?[e,n,r]:[r,n,e],a=[];for(let t of e){let{x:e,y:o,z:s}=y(t),c=[e+.5-n.x,o+.5-n.y,s+.5-n.z];a.push([nN,i(.98,1,.9),c]);let l=o-n.y;(l===0||l===r-1)&&a.push([tN,i(1,.2,1.08),c])}return a.push([tN,i(.5,.5,1.12),[0,Math.min(r/2,1.6),0]],[eN,i(.12,.22,1.16),[0,Math.min(r/2,1.6),0]]),a}var lN=`
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,uN=`
  ${SC}
  uniform float time;
  varying vec3 vDirection;

  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }

  void main() {
    vec3 direction = normalize(vDirection);
    float height = max(0.0, direction.y);
    vec3 color = skyColour(direction);
    float facing = max(0.0, dot(direction, sun));
    float band = smoothstep(0.0, 0.08, height + 0.03);
    color = mix(color, vec3(1.0, 0.98, 0.9), smoothstep(0.9988, 0.9993, facing) * (1.0 - night) * band);

    if (night > 0.0) {
      vec3 moon = vec3(-sun.x, -sun.y, sun.z);
      float toMoon = dot(direction, moon);
      float disc = smoothstep(0.9982, 0.9986, toMoon);
      float bite = smoothstep(0.9982, 0.9986, dot(direction, normalize(moon + vec3(0.022, 0.014, 0.0))));
      color += vec3(0.35, 0.45, 0.8) * pow(max(0.0, toMoon), 90.0) * 0.45 * night;
      color = mix(color, vec3(0.93, 0.95, 1.0), clamp(disc - bite * 0.85, 0.0, 1.0) * night);
      vec3 grid = direction * 90.0;
      float seed = hash(floor(grid));
      float star = step(0.988, seed) * smoothstep(0.45, 0.1, length(fract(grid) - 0.5));
      color += star * (0.6 + 0.4 * sin(time * 2.0 + seed * 900.0)) * night * smoothstep(0.05, 0.3, height) * (1.0 - disc);
    }
    gl_FragColor = vec4(color, 1.0);
  }
`,dN=class{mesh;constructor(e){this.mesh=new X(new x3(e,24,16),new n6({uniforms:{...gC,time:vA},vertexShader:lN,fragmentShader:uN,side:1,depthWrite:!1})),this.mesh.renderOrder=-1,this.mesh.frustumCulled=!1}},fN=2,pN=256*fN,mN=class{world;texture;data=new Uint8Array(pN*pN*2);changed=null;constructor(e){this.world=e,this.texture=new a4(this.data,pN,pN,fm,yp),this.texture.magFilter=this.texture.minFilter=gp,this.texture.wrapS=this.texture.wrapT=dp,this.worldChanged(),this.update()}worldChanged(){this.changed={fromX:0,fromZ:0,toX:256,toZ:256}}columnChanged(e,t){if(this.data[(e+t*pN)*fN*2+1]===this.depthAt(e,t))return;let n=this.changed??{fromX:e,fromZ:t,toX:e,toZ:t};this.changed={fromX:Math.max(0,Math.min(n.fromX,e-8)),toX:Math.min(256,Math.max(n.toX,e+8+1)),fromZ:Math.max(0,Math.min(n.fromZ,t-8)),toZ:Math.min(256,Math.max(n.toZ,t+8+1))}}update(){this.changed&&(this.draw(this.changed),this.changed=null,this.texture.needsUpdate=!0)}isShore(e,t){return this.world.isSolid(e,Math.floor(i),t)}depthAt(e,t){let n=Math.floor(i)+1;for(;n>0&&!this.world.isSolid(e,n-1,t);)n--;return Math.floor(Math.min(1,Math.max(0,i-n)/6)*255)}draw({fromX:e,fromZ:t,toX:n,toZ:r}){let i=Math.max(0,e-8),a=Math.max(0,t-8),o=(Math.min(256,n+8)-i)*fN,s=(Math.min(256,r+8)-a)*fN,c=new Float32Array(o*s);for(let e=0;e<c.length;e++){let t=i+Math.floor(e%o/fN),n=a+Math.floor(Math.floor(e/o)/fN);c[e]=this.isShore(t,n)?0:8}{let e=c,t=o,n=s,r=1/fN,i=Math.SQRT2/fN,a=(a,o,s)=>{let c=a+o*t,l=e[c],u=(r,i,a)=>{r>=0&&i>=0&&r<t&&i<n&&(l=Math.min(l,e[r+i*t]+a))};u(a-s,o,r),u(a,o-s,r),u(a-s,o-s,i),u(a+s,o-s,i),e[c]=l};for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n,e,1);for(let e=n-1;e>=0;e--)for(let n=t-1;n>=0;n--)a(n,e,-1)}for(let s=t;s<r;s++)for(let t=e;t<n;t++){let e=this.depthAt(t,s);for(let n=0;n<4;n++){let r=t*fN+n%fN,l=s*fN+Math.floor(n/fN),u=c[r-i*fN+(l-a*fN)*o];this.data[(r+l*pN)*2]=Math.min(1,u/8)*255,this.data[(r+l*pN)*2+1]=e}}}},hN=900,gN=`
  varying vec3 vPlace;
  void main() {
    vPlace = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPlace, 1.0);
  }
`,_N=`
  uniform sampler2D shore;
  uniform float time;
  uniform vec3 shallow;
  uniform vec3 deep;
  uniform vec3 sky;
  uniform vec3 light;
  uniform vec3 lightDirection;
  uniform float brightness;
  uniform vec2 fogRange;
  varying vec3 vPlace;
  ${CC}

  vec2 hash(vec2 p) {
    return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
  }

  float cellBorder(vec2 p) {
    vec2 cell = floor(p);
    vec2 inside = fract(p);
    float nearest = 8.0;
    float second = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 offset = vec2(x, y);
        vec2 point = 0.5 + 0.4 * sin(time * 0.7 + 6.2831 * hash(cell + offset));
        float d = length(offset + point - inside);
        if (d < nearest) { second = nearest; nearest = d; } else second = min(second, d);
      }
    }
    return second - nearest;
  }

  vec2 slope(vec2 p) {
    vec2 s = vec2(0.0);
    s += vec2(0.8, 0.6) * cos(dot(p, vec2(0.8, 0.6)) * 0.9 + time * 1.1) * 0.05;
    s += vec2(-0.5, 0.86) * cos(dot(p, vec2(-0.5, 0.86)) * 1.7 + time * 1.5) * 0.045;
    s += vec2(0.28, -0.96) * cos(dot(p, vec2(0.28, -0.96)) * 3.3 + time * 2.2) * 0.04;
    s += vec2(-0.93, -0.36) * cos(dot(p, vec2(-0.93, -0.36)) * 5.9 + time * 2.7) * 0.035;
    return s;
  }

  void main() {
    if (cameraPosition.y < vPlace.y) {
      // From below: a bright window overhead, darker towards the sides.
      vec3 up = normalize(vPlace - cameraPosition);
      float ripple = cellBorder(vPlace.xz * 0.8);
      vec3 ceiling = mix(deep, shallow, smoothstep(0.1, 0.8, up.y)) * brightness + light * smoothstep(0.12, 0.0, ripple) * 0.25;
      float haze = smoothstep(fogRange.x, fogRange.y, distance(vPlace, cameraPosition));
      gl_FragColor = vec4(mix(ceiling, deep * brightness, haze), 0.8 + 0.2 * haze);
      return;
    }
    vec2 uv = vPlace.xz / ${256 .toFixed(1)};
    vec2 field = texture2D(shore, uv).rg;
    vec2 beyond = max(abs(uv - 0.5) - 0.5, 0.0) * ${256 .toFixed(1)};
    float fromShore = field.r * ${8 .toFixed(1)} + length(beyond);
    float depth = field.g * ${6 .toFixed(1)} + length(beyond) * 0.25;

    vec3 toEye = cameraPosition - vPlace;
    float away = length(toEye);
    vec3 view = toEye / away;
    float calm = 1.0 / (1.0 + away * away * 0.0012);
    vec3 normal = normalize(vec3(slope(vPlace.xz) * calm, 1.0).xzy);

    float deepness = 1.0 - exp(-(depth * 0.35 + max(0.0, fromShore - 2.0) * 0.12));
    vec3 color = mix(shallow, deep, clamp(deepness, 0.0, 1.0)) * brightness;

    float detail = smoothstep(70.0, 15.0, away);
    float net = detail > 0.0 ? cellBorder(vPlace.xz * 0.8 + slope(vPlace.xz) * 1.5) : 1.0;
    color += light * smoothstep(0.09, 0.0, net) * 0.13 * detail * (1.0 - deepness * 0.6);

    float fresnel = 0.03 + 0.75 * pow(1.0 - max(dot(view, normal), 0.0), 4.0);
    vec3 reflected = reflect(-view, normal);
    color = mix(color, mix(horizon, sky, clamp(reflected.y * 1.6, 0.0, 1.0)), fresnel);

    vec3 halfway = normalize(view + lightDirection);
    float glint = pow(max(dot(normal, halfway), 0.0), 700.0);
    color += light * smoothstep(0.25, 0.6, glint) * 0.85;

    float wobble = sin(vPlace.x * 1.9 + time * 0.8) * sin(vPlace.z * 2.1 - time * 0.6) * 0.09;
    float lip = smoothstep(0.34, 0.24, fromShore + wobble);
    float wave = fract(fromShore * 0.42 + time * 0.16);
    float roll = smoothstep(0.86, 0.95, wave) * smoothstep(1.0, 0.97, wave)
      * smoothstep(2.6, 0.5, fromShore) * step(0.45, sin(vPlace.x * 0.7 + vPlace.z * 0.9 + time * 0.2) * 0.5 + 0.7 + wobble * 3.0);
    float foam = max(lip, roll * 0.8);
    color = mix(color, vec3(0.96, 0.99, 1.0) * (0.25 + 0.75 * brightness), foam * 0.9);

    float alpha = mix(0.62, 0.96, clamp(deepness * 1.3, 0.0, 1.0));
    alpha = max(max(alpha, foam), fresnel);
    float fog = smoothstep(fogRange.x, fogRange.y, away);
    // Sooner than the land: its glitter would end in a line.
    float hazed = hazeTint * smoothstep(hazeRange.x * 0.45, hazeRange.y, distance(vPlace.xz, hazeCentre));
    color = mix(mix(color, horizon, fog), skyColour(-view), hazed);
    gl_FragColor = vec4(color, mix(alpha, 1.0, max(fog, hazed)));
  }
`,vN=class{mesh;shore;uniforms;constructor(e){this.shore=new mN(e),this.uniforms={...gC,time:vA,shore:{value:this.shore.texture},shallow:{value:new Y},deep:{value:new Y},sky:{value:new Y},light:{value:new Y},lightDirection:{value:new K(0,1,0)},brightness:{value:1},fogRange:{value:[1,2]}},this.mesh=new X(new y3(hN,hN).rotateX(-Math.PI/2),new n6({uniforms:this.uniforms,vertexShader:gN,fragmentShader:_N,transparent:!0,depthWrite:!1,side:2}))}light(e,t,n){let{uniforms:r}=this;r.shallow.value.copy(e.shallow),r.deep.value.copy(e.deep),r.sky.value.copy(e.sky),r.light.value.copy(e.light),r.lightDirection.value.copy(t),r.brightness.value=n}get murk(){return this.uniforms.deep.value.clone().multiplyScalar(this.uniforms.brightness.value).convertSRGBToLinear()}setFogRange(e,t){this.uniforms.fogRange.value=[e,t]}update(e){this.shore.update(),this.mesh.position.set(e.x,i+Math.sin(vA.value*.9)*.04,e.z)}},yN=128,bN=420,xN=90,SN=70,CN=330,wN=60,TN=2.35,EN=[`zenith`,`horizon`,`glow`,`light`,`ambient`,`ground`,`shallow`,`deep`,`cloud`];function eP(e,t,n,r){return{...Object.fromEntries(EN.map(t=>[t,new Y(e[t])])),lightPower:t,ambientPower:n,water:r}}var tP=eP({zenith:4033494,horizon:0xcdeaf2,glow:0xfff0c8,light:0xffedcc,ambient:0xb4d4ff,ground:0xa89c7c,shallow:5821384,deep:1535902,cloud:0xffffff},3.7,2.7,1),nP=eP({zenith:5208253,horizon:0xf8c795,glow:0xffa860,light:0xffb066,ambient:0xb3a9e0,ground:0xa58273,shallow:6273456,deep:2448774,cloud:0xffdcc0},3.8,2.6,.92),rP=eP({zenith:659504,horizon:2768238,glow:0,light:0xb4c6ff,ambient:8229062,ground:4016760,shallow:3112851,deep:1060954,cloud:5925788},1.5,2.3,.5),iP=class{sun=new vb;ambient=new tb;fog=new u0(0xffffff);sky=new dN(480);water;clouds=new n0;cloudMaterial=new i6({vertexColors:!0,fog:!1});now=eP({zenith:0,horizon:0,glow:0,light:0,ambient:0,ground:0,shallow:0,deep:0,cloud:0},0,0,0);seaFloor=new X(new y3(900,900).rotateX(-Math.PI/2),new p2({color:4029836}));lightDirection=new K;shadowReach=40;constructor(e,t){e.fog=this.fog,e.background=this.fog.color,this.water=new vN(t);let{shadow:n}=this.sun;n.camera.near=1,n.camera.far=180,n.normalBias=.05,n.radius=1.6,this.seaFloor.position.y=2.95,this.addClouds(),e.add(this.ambient,this.sun,this.sun.target,this.sky.mesh,this.seaFloor,this.water.mesh,this.clouds),this.setTime(TN,1)}setTime(e,t){let n=Math.sin(e),r=sP(.62,.12,n),{now:i}=this;for(let e of EN)i[e].copy(tP[e]).lerp(nP[e],r).lerp(rP[e],1-t);for(let e of[`lightPower`,`ambientPower`,`water`])i[e]=oP(oP(tP[e],nP[e],r),rP[e],1-t);let a=new K(Math.cos(e),n,.5).normalize(),o=n<0;this.lightDirection.set(a.x*(o?-1:1),Math.abs(a.y),a.z),this.lightDirection.y=Math.max(.2,this.lightDirection.y),this.lightDirection.normalize(),this.sun.color.copy(i.light);let s=sP(0,.14,Math.abs(n));this.sun.intensity=i.lightPower*s,this.ambient.color.copy(i.ambient),this.ambient.groundColor.copy(i.ground),this.ambient.intensity=i.ambientPower*(1.4-.4*s),this.cloudMaterial.emissive.copy(i.cloud).multiplyScalar(.42),this.cloudMaterial.color.copy(i.cloud),gC.zenith.value.copy(aP(i.zenith)),gC.horizon.value.copy(aP(i.horizon)),gC.glow.value.copy(aP(i.glow)),gC.sun.value.copy(a),gC.night.value=1-t,this.water.light({shallow:aP(i.shallow),deep:aP(i.deep),sky:aP(i.zenith),light:aP(i.light)},this.lightDirection,i.water)}setHour(e){let t=(e-6)/12*Math.PI;this.setTime(t,sP(-.12,.25,Math.sin(t)))}worldChanged(){this.water.shore.worldChanged()}columnChanged(e,t){this.water.shore.columnChanged(e,t)}update(e,t,n,r){vA.value+=e,this.sky.mesh.position.copy(n),this.water.update(n),this.seaFloor.position.set(n.x,this.seaFloor.position.y,n.z);let i=n.y<this.water.mesh.position.y;vC(r,t,i),this.sky.mesh.visible=!i,this.clouds.visible=!i&&n.y<wN,this.fog.color.copy(i?this.water.murk:this.now.horizon),this.fog.near=i?0:SN,this.fog.far=i?26:CN,this.water.setFogRange(this.fog.near,this.fog.far),this.clouds.position.x=vA.value*.9%bN,this.followShadow(t)}setShadows(e,t){let{shadow:n}=this.sun;this.sun.castShadow=e>0,e!==0&&(this.shadowReach=t,n.camera.left=n.camera.bottom=-t,n.camera.right=n.camera.top=t,n.camera.updateProjectionMatrix(),n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null))}followShadow(e){let{sun:t,lightDirection:n}=this,r=this.shadowReach*2/t.shadow.mapSize.x,i=new K(0,1,0).cross(n).normalize(),a=n.clone().cross(i),o=Math.round(e.dot(i)/r)*r,s=Math.round(e.dot(a)/r)*r;t.target.position.set(0,0,0).addScaledVector(i,o).addScaledVector(a,s).addScaledVector(n,e.dot(n)),t.position.copy(t.target.position).addScaledVector(n,xN)}addClouds(){let e=EE(11);for(let t=0;t<4;t++){let n=new m4(cP(t),this.cloudMaterial,14);for(let t=0;t<7;t++){let r=new E_().makeRotationY(Math.floor(e()*4)*Math.PI/2).setPosition((e()-.5)*bN,78+e()*26,(e()-.5)*bN);n.setMatrixAt(t*2,r),n.setMatrixAt(t*2+1,r.clone().premultiply(new E_().makeTranslation(-420,0,0)))}n.position.set(yN,0,yN),n.frustumCulled=!1,this.clouds.add(n)}}},aP=e=>e.clone().convertLinearToSRGB(),oP=(e,t,n)=>e+(t-e)*n;function sP(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function cP(e){let t=EE(e+77),n=Array.from({length:6},(e,n)=>({x:(n-2.5)*1.9+t(),z:(t()-.5)*3,r:1.4+t()*1.7}));return SO((e,t,r)=>((e,t,r)=>t>=0&&n.some(n=>Math.hypot(e-n.x,t*1.35,r-n.z)<n.r))(e,t,r)?J.Snow:J.Air,{from:[-9,0,-6],to:[10,5,7],origin:[0,0,0],scale:3,bevel:.24})}var lP=0xff3b30,uP=3.4,dP=45,fP=10,pP=Math.atan2(-Math.cos(4/12*Math.PI),-.5),mP={oak:f2[J.Leaves].color,pine:f2[J.Pine].color,birch:f2[J.BirchLeaves].color},hP=[],gP={slime:7327884,husk:5917278,wisp:0x9fe8ff,golem:9077880,shark:5663098,nessie:3109992},_P=class{session;callbacks;renderer;scene=new d0;camera=new pb(65,1,.1,500);terrain;forest;cracks;voxels=function(){let e=new i6({vertexColors:!0}),t={value:function(){let e=new Uint8Array(1507328);for(let t of Object.values($)){let n=t*lA*lA*4;for(let r=0;r<lA;r++)for(let i=0;i<lA;i++,n+=4){let{shade:a,accent:o=0}=_A[t]((i+.5)/lA,(r+.5)/lA);e[n]=Math.min(255,Math.max(0,a*128)),e[n+1]=o*255,e[n+3]=255}}let t=new T_(e,lA,lA,23);return t.format=sm,t.type=yp,t.wrapS=t.wrapT=up,t.magFilter=gp,t.minFilter=vp,t.anisotropy=4,t.generateMipmaps=!0,t.needsUpdate=!0,t}()};return e.onBeforeCompile=e=>{Object.assign(e.uniforms,gC,{time:vA,patterns:t,accents:{value:bA}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        ${wC}
        uniform float time;
        uniform vec3 accents[23];
        varying vec3 vPattern;
        varying vec3 vAccent;
        varying vec3 vPlace;
        ${yA}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          // Trees: the crown leans in the wind, the foot of the trunk stays.
          vec2 rooted = instanceMatrix[3].xz;
          float gust = sin(time * 1.3 + rooted.x * 0.35 + rooted.y * 0.2 + position.y * 0.5);
          transformed.xz += vec2(gust, gust * 0.6 + sin(time * 2.1 + rooted.y + position.x)) * 0.012 * max(0.0, position.y - 1.0);
          transformed = shrunk(transformed);
          vPlace = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          transformed = shrunk(transformed);
          vPlace = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        vPattern = vec3(pattern.xy / 255.0, pattern.z);
        int layer = int(pattern.z + 0.5);
        vAccent = accents[layer];
        vec3 tint = grassTint(vPlace.xz);
        if (layer == ${$.Grass}) vColor.rgb *= tint;
        if (layer == ${$.GrassSide}) vAccent *= tint;`),e.fragmentShader=(e.instancing?`#define DISSOLVE_NEAR
`:``)+e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform highp sampler2DArray patterns;
        uniform float time;
        varying vec3 vPattern;
        varying vec3 vAccent;
        varying vec3 vPlace;`).replace(`#include <color_fragment>`,`
        #ifdef DISSOLVE_NEAR
          // A crown between the camera and the hero dissolves instead of covering the whole view.
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (distance(vPlace, cameraPosition) < 2.2 + grain * 2.0) discard;
        #endif
        vec2 drawing = texture(patterns, vec3(vPattern.xy, floor(vPattern.z + 0.5))).rg;
        diffuseColor.rgb = mix(vColor.rgb, vAccent, drawing.g) * drawing.r * 2.0;
        float under = ${i.toFixed(2)} - vPlace.y;
        if (under > 0.0) {
          vec2 p = vPlace.xz * 1.1;
          vec2 warp = vec2(sin(p.y * 1.7 + time * 0.9), sin(p.x * 1.5 - time * 0.8));
          float net = abs(sin(p.x * 1.3 + warp.x) + sin(p.y * 1.3 + warp.y));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.92, 0.95), min(1.0, under * 0.6));
          diffuseColor.rgb *= 1.0 + 0.55 * smoothstep(0.28, 0.0, net) * smoothstep(0.0, 0.5, under);
        }`)},e}();treeShadow=xA();cover;debris;creatures=new iT;glow;ghost=new X(new f3(1,1,1),new p2({transparent:!0,opacity:.45,depthWrite:!1}));foes=null;foePreview=new tO;marks=new wD;shake=0;sight=a;hour=null;extras;objects;puzzles;scenery;heroes=new Map;nameplates=new Map;portrait=null;portraitTime=0;outline=new o3(new v3(new f3(1.01,1.01,1.01)),new x4({color:0xffffff,transparent:!0,opacity:.75}));focus=new K;rig=new yE;level=0;constructor(e,t,n){this.session=t,this.callbacks=n,this.renderer=new nC({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=7;let{world:r,trees:i}=t.state;this.cover=new EA(r),this.terrain=new rk(r,this.voxels,xA(),e=>this.cover.chunkChanged(e)),this.forest=new pk(i,this.voxels,this.treeShadow),this.cracks=new CE(t.state),this.debris=new TE(r),this.glow=new sA(t.state),this.ghost.visible=!1,this.scene.add(this.creatures.group,this.foePreview.group,this.marks.group,this.glow.group,this.ghost),this.extras=new uD(r),this.objects=new cM(t.state,this.voxels),this.puzzles=new sN(t.state),this.scenery=new iP(this.scene,r),this.outline.visible=!1,this.scene.add(this.terrain.group,this.cover.group,this.forest.group,this.cracks.group,this.debris.mesh,this.outline),this.scene.add(this.extras.group,this.objects.group,this.puzzles.group),this.setQuality(0),addEventListener(`resize`,this.resize)}close(){removeEventListener(`resize`,this.resize),this.renderer.dispose(),this.renderer.forceContextLoss()}drawWhole(){this.terrain.budgetMs=1/0}get terrainBytes(){return this.terrain.bytes}switchTo(e){this.session=e,this.creatures.clear(),this.objects.clear(),this.puzzles.clear(),this.portrait!==null&&this.setPortrait(!0)}setQuality(e){this.level=e;let{shadowMap:t,shadowReach:n,grass:r,grassDistance:i}=op[e];this.scenery.setShadows(t,n),this.cover.setQuality(r,i),this.resize()}handle(e){switch(e.type){case`resync`:this.terrain.redraw(),this.scenery.worldChanged(),this.glow.rescan(),this.extras.redraw(),this.cracks.update(),this.replant();break;case`blocksChanged`:for(let t=0;t<e.cells.length;t+=2){let{x:n,y:r,z:i}=y(e.cells[t]);this.terrain.blockChanged(n,i),this.scenery.columnChanged(n,i),this.extras.blockChanged(e.cells[t]),this.glow.changed({x:n,y:r,z:i});let a=e.cells[t+1];t%40==0&&a!==J.Air&&this.debris.burst(n+.5,r+.5,i+.5,f2[a].color,4,.8)}this.cracks.update();break;case`treesChanged`:this.replant();break;case`blockHit`:this.cracks.update(),this.debris.burst(e.x+.5,e.y+.5,e.z+.5,f2[e.block].color,7,.6);break;case`blockBroken`:this.terrain.blockChanged(e.x,e.z),this.scenery.columnChanged(e.x,e.z),this.glow.changed(e),this.extras.blockChanged(v(e.x,e.y,e.z)),this.cracks.update(),this.debris.burst(e.x+.5,e.y+.5,e.z+.5,f2[e.block].color,20);break;case`blockPlaced`:this.terrain.blockChanged(e.x,e.z),this.scenery.columnChanged(e.x,e.z),this.glow.changed(e),this.extras.blockChanged(v(e.x,e.y,e.z)),this.cracks.update(),e.block!==J.Air&&this.debris.burst(e.x+.5,e.y+.2,e.z+.5,f2[e.block].color,5,.6);break;case`treeGrown`:this.forest.grow();break;case`mobHurt`:this.debris.burst(e.x,e.y,e.z,0xffffff,6,.3);break;case`mobDied`:case`mobGone`:{let t={kind:e.kind,design:this.session.state.adventure.designs.find(({name:t})=>t===e.design)};if(e.type===`mobGone`&&lc(t))break;let{height:n}=B(t),r=gP[e.kind]??ac(t)?.colors.body??9077880;this.debris.burst(e.x,e.y+n/2,e.z,r,n>3?120:22,n/2.5);break}case`shotHit`:this.debris.burst(e.x,e.y,e.z,Tw[e.kind],e.kind===`fire`?45:16,e.kind===`fire`?1.6:.4);break;case`cast`:if(this.heroes.get(e.playerId)?.cast(),e.spell!==`wave`)break;this.glow.shock(e.x,e.y,e.z,6,0xc79bff),this.debris.burst(e.x,e.y+.6,e.z,0xc79bff,40,2);break;case`blocked`:this.debris.burst(e.x,e.y,e.z,e.exact?0xffe27a:0xc9d2da,e.exact?22:7,.5),e.exact&&this.glow.shock(e.x,e.y-1,e.z,1.8,0xffe27a);break;case`slam`:this.glow.shock(e.x,e.y,e.z,e.radius),this.debris.burst(e.x,e.y+.3,e.z,9068348,50,3),this.shakeAt(e.x,e.z,.5);break;case`playerHurt`:if(e.playerId===this.session.localPlayerId&&(this.shake=Math.max(this.shake,.22)),e.lava){let t=this.session.state.players.get(e.playerId);t&&this.debris.burst(t.x,t.y+1,t.z,0xff7a1a,24,1)}break;case`treeHit`:case`treeFelled`:{let t=this.session.state.trees[e.treeId];this.debris.burst(t.x,t.y+1.1,t.z,0xc79a63,10,.3),e.type===`treeHit`?this.forest.hit(t.id):this.forest.fell(t.id,e.dirX,e.dirZ),this.debris.burst(t.x,t.y+4,t.z,mP[t.kind],8,1.4)}}}replant(){this.scene.remove(this.forest.group),this.forest.dispose(),this.forest=new pk(this.session.state.trees,this.voxels,this.treeShadow),this.scene.add(this.forest.group)}setPortrait(e){this.portrait=null,this.portraitTime=0;let t=e&&!this.session.flying?this.session.player:void 0;if(!t)return;let n=-1/0;for(let e=0;e<16;e++){let r=pP+Math.PI/8*e,i=this.portraitRoom(t,r)+Math.cos(r-pP);i<=n||(n=i,this.portrait=r)}}portraitOffset(e){let t={x:-Math.sin(e),z:-Math.cos(e)},n=.48*Math.tan(this.camera.fov*Math.PI/360)*this.camera.aspect;return{x:t.x+t.z*n,z:t.z-t.x*n}}portraitRoom({x:e,y:t,z:n},r){let i=this.portraitOffset(r),a=Math.hypot(i.x,i.z),o=b(this.session.state.world,e,t+1.25,n,i.x/a,0,i.z/a,uP*a+.3),s=o?(o.distance-.3)/a:uP;for(let t of this.session.state.trees){if(t.health<=0)continue;let r=((t.x-e)*i.x+(t.z-n)*i.z)/a,o=Math.abs((t.x-e)*i.z-(t.z-n)*i.x)/a;r>0&&o<1&&(s=Math.min(s,(r-1)/a))}return Math.max(.6,s)}shakeAt(e,t,n){let r=Math.hypot(e-this.focus.x,t-this.focus.z);this.shake=Math.max(this.shake,n*Math.max(0,1-r/24))}get eye(){let{x:e,y:t,z:n}=this.camera.position;return{x:e,y:t,z:n,yaw:this.camera.rotation.y,pitch:this.camera.rotation.x}}render(e,t,n,r,i,a){let{clock:o}=this.session.state.adventure;this.portrait===null?this.hour===null?this.scenery.setTime(ar(o),or(o)):this.scenery.setHour(this.hour):this.scenery.setHour(fP);let s=this.session.getPlayers();this.updateHeroes(s,e),this.debris.update(e),this.extras.update(e),this.objects.update(e,s);let c=s.find(e=>e.id===this.session.localPlayerId);c&&this.portrait!==null?this.film(c,this.portrait):a?this.fly(a):c&&this.follow(c,t,n,e),this.scenery.update(e,this.focus,this.camera.position,this.session.storyteller===`you`?mC:this.sight),this.terrain.update(this.focus,this.camera.position),this.cover.update(this.focus),this.forest.update(e,this.focus,this.camera.position,(e,t)=>{e.forEach((e,n)=>{this.debris.burst(e.x,e.y,e.z,n<2?9069632:mP[t],18,.8)}),this.callbacks.onTreeLanded(e[2].x,e[2].z)}),this.updateNameplates(s),this.creatures.update(this.session.getMobs(),this.session.getShots(),e,this.camera),this.foePreview.update(a&&this.foes,a?.yaw??0,e,this.camera),this.marks.update(this.portrait===null?this.session.marks:hP,this.camera),this.puzzles.update(e,or(o)),this.glow.update(e,this.focus,or(o)),this.updateOutline(t,n,r),this.updateGhost(t,n,r?i:null),this.renderer.render(this.scene,this.camera)}updateHeroes(e,t){this.portraitTime+=t;for(let n of e){let e=this.heroes.get(n.id);e&&ET(e.look,n.look)||(e&&this.removeHero(n.id,e),e=new wj(n.look),this.heroes.set(n.id,e),this.scene.add(e.group));let r=n.id===this.session.localPlayerId;if(!r){let t=yC(n.x,n.z);e.group.visible=this.portrait===null&&t>0,e.group.scale.setScalar(t)}let i=this.portrait!==null&&r?{...n,facing:this.portrait+Math.sin(this.portraitTime*.8)*.6,speed:0}:n;e.update(i,t)&&this.callbacks.onFootstep(n)}for(let[t,n]of this.heroes)e.some(e=>e.id===t)||this.removeHero(t,n)}removeHero(e,t){this.scene.remove(t.group),t.dispose(),this.heroes.delete(e)}updateNameplates(e){let t=this.portrait===null?e.filter(e=>e.name!==``&&e.id!==this.session.localPlayerId):[];for(let[e,n]of this.nameplates)t.some(t=>t.id===e&&t.name===n.name)||(this.scene.remove(n.sprite),n.dispose(),this.nameplates.delete(e));for(let e of t){let t=this.nameplates.get(e.id);t||(t=new nM(e.name),this.nameplates.set(e.id,t),this.scene.add(t.sprite)),t.update(e.x,this.heroes.get(e.id).smoothY+(e.down?1:2.3),e.z,this.camera)}}film(e,t){let n=this.portraitRoom(e,t),r=this.heroes.get(e.id);r.group.visible=!0,this.focus.set(e.x,e.y,e.z);let i=this.portraitOffset(t);this.camera.position.set(e.x+i.x*n,r.smoothY+1.25,e.z+i.z*n),this.camera.rotation.set(-.03,t+Math.PI,0,`YXZ`)}fly(e){this.shake=0,this.camera.position.copy(e),this.camera.rotation.set(e.pitch,e.yaw,0,`YXZ`);let t=vi(this.session.state.world,e),n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.min(1,dP/(n||1));this.focus.set(e.x+(t.x-e.x)*r,t.y,e.z+(t.z-e.z)*r)}follow(e,t,n,r){let i=this.heroes.get(e.id);this.rig.update(this.session.state.world,e,i.smoothY,t,n,r),i.group.visible=this.rig.distance>.9,this.focus.set(e.x,e.y,e.z),this.camera.position.copy(this.rig.position),this.shake*=Math.exp(-7*r);let a=()=>(Math.random()-.5)*this.shake;this.camera.position.x+=a(),this.camera.position.y+=a(),this.camera.rotation.set(n+a()*.1,t+a()*.1,0,`YXZ`)}updateGhost(e,t,n){let{state:r,localPlayerId:i}=this.session,a=n===null?null:cE[n].block,o=r.players.get(i),s=a!==null&&o?pE(r,o,e,t):null;this.ghost.visible=s!==null,s&&a!==null&&(this.ghost.material.color.set(oE(r,o,s.x,s.y,s.z)?f2[a].color:lP),this.ghost.position.set(s.x+.5,s.y+.5,s.z+.5))}updateOutline(e,t,n){let{state:r,localPlayerId:i}=this.session,a=r.players.get(i),o=n&&a?vt(r,a,e,t):null;this.outline.visible=o!==null,o&&(o.type===`block`?(this.outline.position.set(o.x+.5,o.y+.5,o.z+.5),this.outline.scale.set(1,1,1)):(this.outline.position.set(o.tree.x,o.tree.y+.75,o.tree.z),this.outline.scale.set(.6,1.5,.6)))}resize=()=>{let e=innerWidth,t=innerHeight,n=e*t*devicePixelRatio**2,r=Math.min(1,Math.sqrt(op[this.level].maxPixels/n));this.renderer.setPixelRatio(devicePixelRatio*r),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}},vP=26;function yP(e,t,n,r=(...t)=>e.set(...t)){let i=Math.min(56,e.surfaceHeight(t,n));for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){for(let e=i;e<Math.min(64,i+6);e++)r(t+o,e,n+a,J.Air);for(let s=i-1;s>=1&&(s===i-1||!e.isSolid(t+o,s,n+a));s--)r(t+o,s,n+a,J.Brick);if(Math.abs(o)===2&&Math.abs(a)===2)for(let e=i;e<i+3;e++)r(t+o,e,n+a,J.Brick)}return r(t,i,n,J.Brick),r(t,i+1,n,J.Shrine),{x:t,y:i+1,z:n}}function bP(e){return e.adventure.shrines.filter(e=>e.state===`lit`).length}function xP(e,t,n){if(t.state!==`dormant`)return;t.state=`fighting`,n.push({type:`shrineWoken`,playerId:``,shrineId:t.id});let r=bP(e)+Math.max(0,e.players.size-1),i=[[`slime`,2+r],[`husk`,1+r],[`wisp`,r]];for(let[n,r]of i)for(let i=0;i<Math.min(8,r);i++)SP(e,t,n)}function SP(e,t,n){for(let r=0;r<20;r++){let r=F(e.adventure)*Math.PI*2,i=5+F(e.adventure)*5,a=t.x+.5+Math.cos(r)*i,o=t.z+.5+Math.sin(r)*i;if(a<1||o<1||a>255||o>255||Math.abs(e.world.surfaceHeight(Math.floor(a),Math.floor(o))-t.y)>6)continue;let s=wc(e,n,a,o);if(s){s.shrineId=t.id;return}}}var CP=3,wP=3,TP=26;function EP(e,t,n,r){let i=function(e,t,n){let r=Math.floor(n.x),i=Math.floor(n.z)-12,a=(n,r)=>eF(e,t,n,r)&&e.surfaceHeight(n,r)>7.8,o={x:r,z:i},s=1/0;for(let e=-12;e<=12;e++)for(let t=-12;t<=12;t++){let c=Math.hypot(t,e);c>=s||Math.hypot(r+t-n.x,i+e-n.z)<6||!a(r+t,i+e)||(o={x:r+t,z:i+e},s=c)}let c=e.surfaceHeight(o.x,o.z);return e.set(o.x,c,o.z,J.Altar),{x:o.x,y:c,z:o.z}}(e,t,r),a=[],o=new Uint8Array(65536);for(let t=0;t<o.length;t++)o[t]=e.surfaceHeight(t%256,Math.floor(t/256));for(;a.length<CP;){let s=tF(e,t,o,n,[r,i,...a]);if(!s)break;for(let e of n)Math.abs(e.x-.5-s.x)<=wP&&Math.abs(e.z-.5-s.z)<=wP&&(e.health=0);a.push(yP(e,s.x,s.z))}return{shrines:a,altar:i}}function eF(e,t,n,r){if(e===t)return!0;let i=t.surfaceHeight(n,r);if(e.surfaceHeight(n,r)!==i)return!1;for(let a=1;a<i;a++)if(e.get(n,a,r)!==t.get(n,a,r))return!1;return!0}function tF(e,t,n,r,i){let a=[];for(let e=8;e<256-wP-5;e+=2)for(let t=8;t<256-wP-5;t+=2){if(n[t+e*256]<=7.8)continue;let o=Math.min(...i.map(n=>Math.hypot(n.x-t,n.z-e)));if(o<14)continue;let s=1/0,c=0;for(let r=-3;r<=wP;r++)for(let i=-3;i<=wP;i++){let a=n[t+i+(e+r)*256];s=Math.min(s,a),c=Math.max(c,a)}if(s<=7.8||c>TP)continue;let l=r.filter(n=>Math.abs(n.x-t)<=4&&Math.abs(n.z-e)<=4).length;a.push({x:t,z:e,score:Math.min(o,34)-(c-s)*4-l*3})}return a.sort((e,t)=>t.score-e.score),a.find(n=>{for(let r=-3;r<=wP;r++)for(let i=-3;i<=wP;i++)if(!eF(e,t,n.x+i,n.z+r))return!1;return!0})??null}var nF=3,rF=60,iF=12,aF=5,oF=4,sF=120,cF=Math.ceil(i),lF=[[1,0],[-1,0],[0,1],[0,-1]];function uF({platforms:e},{x:t,z:n}){return e.some(({minX:e,maxX:r,minZ:i,maxZ:a})=>t>e-nF&&t<r+nF&&n>i-nF&&n<a+nF)}function dF(e,{x:t,y:n,z:r}){let i=new fF(e),a={minX:t,maxX:t+1,minZ:r,maxZ:r+1,minY:n,maxY:n},o=i.platformAt(t,n,r),s=o?[o]:i.near(a,iF);for(let e of s)s.length<sF&&s.push(...i.near(e,aF));return o||s.unshift(function(e,t){let n=({minX:e,minZ:n})=>Math.hypot(e-t.minX,n-t.minZ),[r]=e.toSorted((e,t)=>n(e)-n(t));return r?{minX:Math.min(t.minX,r.minX),maxX:Math.max(t.maxX,r.maxX),minZ:Math.min(t.minZ,r.minZ),maxZ:Math.max(t.maxZ,r.maxZ),minY:Math.min(t.minY,r.minY),maxY:Math.max(t.maxY,r.maxY)}:{...t,minX:t.minX-iF,maxX:t.maxX+iF,minZ:t.minZ-iF,maxZ:t.maxZ+iF}}(s,a)),{platforms:s,level:Math.min(...s.map(({minY:e})=>e))}}var fF=class{world;seen=new Set;land=new Set;constructor(e){this.world=e}near({minX:e,maxX:t,minZ:n,maxZ:r,minY:i,maxY:a},o){let s=[];for(let c=n-o;c<r+o;c++)for(let n=e-o;n<t+o;n++)for(let e=i-oF;e<=a+oF;e++){let t=this.platformAt(n,e,c);t&&s.push(t)}return s}platformAt(e,t,n){if(!this.isFloor(e,t,n)||this.seen.has(v(e,t,n)))return null;let r=new Set([v(e,t,n)]),i={minX:e,maxX:e+1,minZ:n,maxZ:n+1,minY:t,maxY:t},a=!1,o=!1,s=0;for(let e of r){if(this.seen.add(e),a||=r.size>rF||this.land.has(e))continue;let t=y(e);i.minX=Math.min(i.minX,t.x),i.maxX=Math.max(i.maxX,t.x+1),i.minZ=Math.min(i.minZ,t.z),i.maxZ=Math.max(i.maxZ,t.z+1),i.minY=Math.min(i.minY,t.y),i.maxY=Math.max(i.maxY,t.y),this.world.isSolid(t.x,t.y-2,t.z)&&this.world.isSolid(t.x,t.y-3,t.z)&&s++;for(let[e,n]of lF){o||=this.world.isSolid(t.x+e,t.y,t.z+n)&&this.world.isSolid(t.x+e,t.y+1,t.z+n);for(let i of[0,1,-1])this.isFloor(t.x+e,t.y+i,t.z+n)&&r.add(v(t.x+e,t.y+i,t.z+n))}}return!a&&!(o&&s>r.size/2)?i:(r.forEach(e=>this.land.add(e)),null)}isFloor(e,t,n){let{world:r}=this;return t>=cF&&_(e,t,n)&&r.isSolid(e,t-1,n)&&!r.isSolid(e,t,n)&&!r.isSolid(e,t+1,n)&&!b6(r.get(e,t,n))}},pF={on:!1},mF=1.5,hF=2.5,gF=1.5;function _F(e,t){if(!pF.on||t.checkpoint===null)return null;let n=e.adventure.checkpoints.find(({id:e})=>e===t.checkpoint);return n&&SF(e,n)?n:null}function vF(e,{x:t,y:n,z:r}){for(let i=0;i<4;i++){let a={x:t+.5,y:n+i+.01,z:r+.5};if(!yr(e,a.x,a.y,a.z))return a}return null}var yF=new WeakMap;function bF(e,t,n=600){let r=yF.get(e);r||yF.set(e,r=new Map);let i=r.get(t.id);if(i&&e.tick-i.tick<n)return i.course;let a=dF(e.world,t);return r.set(t.id,{course:a,tick:e.tick}),a}var xF=({end:e})=>e?J.CheckpointEnd:J.Checkpoint,SF=({world:e},t)=>e.get(t.x,t.y-1,t.z)===xF(t),CF=2.2,wF=1.3,TF=e=>e.pressed;function EF({x:e,y:t,z:n,side:r}){let{x:i,z:a}=fM[r];return{x:e+.5-i*.4,y:t+.5,z:n+.5-a*.4}}function eI(e,t,{puzzle:n,button:r},i){r.pressed=!0;let{x:a,y:o,z:s}=r;i.push({type:`buttonPressed`,playerId:t.id,name:n.name,left:n.when.filter(e=>!TF(e)).length,x:a,y:o,z:s}),n.solved||!n.when.every(TF)||function(e,t,n){if(!t.solved){t.solved=!0,n.push({type:`puzzleSolved`,playerId:``,name:t.name});for(let r of t.then)wM(e,t,r,!0,n);t.say&&n.push({type:`story`,playerId:``,text:t.say,to:null})}}(e,n,i)}var tI=1.3,nI=6,rI=13,iI=8,aI=400;function oI({adventure:e,players:t},n){n&&e.bossesDefeated++,e.shots=[];for(let e of t.values())n&&(e.weapon=le.length-1,pe(e,`weapon`)),e.respawnIn<=0&&(e.health=R(e))}function sI(e,t,n){if(t.hurt=Math.max(0,t.hurt-o),t.risen=Math.max(0,t.risen-o),t.respawnIn>0){if(function(e,t){return t.rescue=Math.max(0,t.rescue-o*lt),t.rescue>0?!0:t.helpLeft<=0||e.world.inLava(t)?!1:(t.helpLeft=[...e.players.values()].some(e=>e.respawnIn<=0&&Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)<st)?Math.max(0,t.helpLeft-o):0,t.helpLeft>0)}(e,t))return;t.respawnIn=Math.max(0,t.respawnIn-o),t.respawnIn===0&&(t.inventory.essence=cI(t.inventory.essence),Object.assign(t,lI(e,t),{vx:0,vy:0,vz:0,health:R(t),hurt:0,risen:3,calm:0}),function(e,t){let{puzzles:n}=e.adventure,r=_M(n),i=!1;for(let a=0;a<n.length;a++){let a=n.flatMap(n=>n.then.filter(({open:e})=>!e).map(i=>{let a=xM(e.world,n,i,r).find(({cells:e})=>e.has(SM(t)));return a&&TM(e,i,a)})).find(e=>e);if(!a)break;Object.assign(t,a),i=!0}return i}(e,t),n.push({type:`playerRespawned`,playerId:t.id}));return}if(t.burns&&(t.burns.ago+=.016666666666666666)>=tn.forgetAfter&&delete t.burns,e.world.inLava(t)&&function(e,t){if(e.respawnIn>0||e.risen>0||e.hurt>0||e.burns&&e.burns.ago<tn.every)return;let n=(e.burns?.count??0)+1;e.burns={count:n,ago:0};let r=Math.ceil(R(e)*tn.share);hn(e,n<tn.burns?r:Math.max(r,Math.ceil(e.health)),e,!0,t)}(t,n),e.tick%30==0){let n=ce(e.world,{x:t.x,y:t.y+.5,z:t.z},nI,3,J.Flame);t.warm=n!==null,t.home&&e.world.get(t.home.x,t.home.y,t.home.z)!==J.Flame&&(t.home=null),t.home??=n}t.calm+=o,Ce(t);let r=t.calm<5?0:t.warm?14:4;t.health=Math.min(R(t),t.health+r*et(t)*o)}var cI=e=>Math.ceil(e/2);function lI(e,t){let{world:n,spawn:r}=e,i=_F(e,t),a=i&&vF(e,i);if(a&&!n.inLava(a))return a;if(t.home&&n.get(t.home.x,t.home.y,t.home.z)===J.Flame){let{x:r,y:i,z:a}=t.home;for(let[t,o]of[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]])for(let s of[0,1,-1]){let c={x:r+t+.5,y:i+s+.01,z:a+o+.5};if(!yr(e,c.x,c.y,c.z)&&!n.inLava(c))return c}}let o=(e,t)=>({x:e,y:n.surfaceHeight(Math.floor(e),Math.floor(t))+.01,z:t});for(let e=0;e<40;e++)for(let[t,i]of[[0,1],[1,0],[0,-1],[-1,0]]){let a=o(r.x+t*e,r.z+i*e);if(!n.inLava(a))return a}return o(r.x,r.z)}function uI(e,t){let{adventure:n,world:r}=e;if(n.noWildEnemies||t.respawnIn>0||na(e,t))return;let i=rr(n.clock),a=n.mobs.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<40);if(a.some(e=>e.shrineId!==null)||a.length>=(i?3+Math.min(4,ir(n.clock)):3))return;let o=F(n)*Math.PI*2,s=15+F(n)*11,c=t.x+Math.cos(o)*s,l=t.z+Math.sin(o)*s;if(c<2||l<2||c>254||l>254)return;let u=r.surfaceHeight(Math.floor(c),Math.floor(l)),d=r.get(Math.floor(c),u-1,Math.floor(l));if(u<=7.8||!dI.has(d)||[...e.players.values()].some(e=>Math.hypot(e.x-c,e.z-l)<13))return;let f={x:c,y:u,z:l};if(ce(r,f,rI,9,J.Flame)||ce(r,f,iI,6,J.Lantern))return;let p=F(n),m=wc(e,i?p<.55?`husk`:p<.8?`wisp`:`slime`:`slime`,c,l);m&&(m.stays=!1)}var dI=new Set([J.Grass,J.Dirt,J.Stone,J.Snow]);function fI(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++)if((a>0||o===0&&i===0)&&e.world.isSolid(t+o,n+a,r+i)||a<2&&wi(e,t+o,n+a,r+i))return!0;return!1}var pI=70,mI=128,hI=mI-48;function gI(e){let t=new h,n=EE(e);{let n=new Int16Array(65536);for(let t=0;t<256;t++)for(let r=0;r<256;r++)n[r+t*256]=_I(r,t,e);let r=(e,t)=>n[Math.min(255,Math.max(0,e))+Math.min(255,Math.max(0,t))*256];for(let n=0;n<256;n++)for(let i=0;i<256;i++){let a=r(i,n),o=Math.max(Math.abs(a-r(i+1,n)),Math.abs(a-r(i-1,n)),Math.abs(a-r(i,n+1)),Math.abs(a-r(i,n-1))),s=eD(i-hI,n-hI,e+5)*2,c=J.Grass,l=J.Dirt;a<=7.8?c=l=J.Sand:a>24+s?c=J.Snow:(o>2||a>18+s)&&(c=l=J.Stone);for(let e=0;e<a;e++){let r=J.Stone;e===0?r=J.Bedrock:e===a-1?r=c:e>=a-4&&(r=l),t.set(i,e,n,r)}}}let r=function(e){let t={x:mI+.5,y:0,z:mI+.5},n=1/0;for(let r=mI;r<hI+96-12;r+=2)for(let i=mI-16;i<mI+24;i+=2){let a=e.surfaceHeight(i,r);if(e.get(i,a-1,r)!==J.Grass)continue;let o=0;for(let t=-5;t<=5;t++)for(let n=-5;n<=5;n++)o+=Math.abs(e.surfaceHeight(i+n,r+t)-a);let s=o+Math.hypot(i-mI,r-mI-12)*2;s<n&&(n=s,t={x:i+.5,y:a,z:r+.5})}return t}(t);(function(e,t,n){let r=Math.floor(t.x)-3,i=Math.floor(t.z)-15,a=e.surfaceHeight(r+3,i+3);if(!(a<=7.8))for(let t=0;t<7;t++)for(let o=0;o<7;o++){let s=r+o,c=i+t,l=e.surfaceHeight(s,c);for(let t=a;t<l;t++)e.set(s,t,c,J.Air);for(let t=Math.min(l,a-1);t<a;t++)e.set(s,t,c,J.Brick);let u=o===0||o===6,d=t===0||t===6;if(!u&&!d||t===6&&o>=2&&o<=4)continue;let f=u&&d?4+Math.floor(n()*2):1+Math.floor(n()*3);for(let t=a;t<a+f;t++)e.set(s,t,c,J.Brick)}})(t,r,n),r.y=t.surfaceHeight(Math.floor(r.x),Math.floor(r.z));let i=function(e,t,n){let r=[];for(let i=0;i<4e3&&r.length<pI;i++){let i=hI+Math.floor(n()*96),a=hI+Math.floor(n()*96),o=i+.5,s=a+.5,c=e.surfaceHeight(i,a);if(e.get(i,c-1,a)!==J.Grass||Math.hypot(o-t.x,s-t.z)<5||Math.abs(o-t.x)<5&&s<t.z&&s>t.z-17||r.some(e=>Math.hypot(e.x-o,e.z-s)<3.6))continue;let l=c>14?`pine`:nO[Math.floor(n()*nO.length)];r.push({id:r.length,kind:l,x:o,y:c,z:s,turn:Math.floor(n()*4),health:mt[l].health})}return r}(t,r,n),{shrines:a,altar:o}=EP(t,t,i,r);return{seed:e,tick:0,world:t,damage:new Map,trees:i,objects:new Map,spawn:r,players:new Map,protection:new Uint8Array(t.blocks.length),storyteller:null,adventure:P(e,a,o)}}function _I(e,t,n){let r=e-hI,i=t-hI;if(r<0||i<0||r>=96||i>=96)return 3;let a=r/96*2-1,o=i/96*2-1,s=(rD(r/18,i/18,n+7)-.5)*.45,c=1-function(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/.48));return r*r*(3-2*r)}(.5,.98,Math.hypot(a,o)+s),l=rD(r/26,i/26,n),u=Math.hypot(a+.25,o+.3),d=Math.exp(-((u/.27)**2))*(12+7*rD(r/9,i/9,n+31));return Math.floor(3+c*(4.8+l*7+d))}var vI=96,yI=40,bI=80;function xI(e,{seed:t,spawn:n,trees:r}){let{shrines:i,altar:a}=EP(e,gI(t).world,r,n);return P(t,i,a)}function SI({adventure:e},t,n){e.noWildEnemies=t===`none`,t!==`wild`&&function(e,t,n){for(let r of e.mobs)!r.stays&&t(r)&&sl(r,n);e.mobs=e.mobs.filter(e=>e.health>0)}(e,()=>!0,n)}var CI=4,wI=2.2;function TI(e,t){if(t.respawnIn>0)return null;if(t.boat>=0)return{type:`leave`};let n=function(e,t){let n=null,r=CF;for(let i of e.adventure.puzzles)if(!i.solved)for(let a of i.when){if(a.pressed)continue;let o=EF(a),s=o.x-t.x,c=o.y-t.y-wF,l=o.z-t.z,u=Math.hypot(s,l);if(u>=r||Math.abs(c)>wF)continue;let d=Math.hypot(u,c)||1,f=b(e.world,t.x,t.y+wF,t.z,s/d,c/d,l/d,d);f&&f.distance<d||(r=u,n={puzzle:i,button:a})}return n}(e,t);if(n)return{type:`button`,...n};let r=function(e,t){for(let n of e.objects.values())if(n.kind===`chest`&&!n.open&&Math.abs(n.y-t.y)<1.5&&Math.hypot(n.x-t.x,n.z-t.z)<wI)return n;return null}(e,t);if(r)return{type:`chest`,chest:r};let{shrines:i,altar:a,mobs:o,bossesDefeated:s}=e.adventure,c=e=>Math.hypot(e.x+.5-t.x,e.y-t.y,e.z+.5-t.z)<CI,l=i.find(e=>e.state===`dormant`&&c(e));if(l)return{type:`shrine`,shrine:l};if(c(a)&&!o.some(e=>e.kind===`golem`))return{type:`altar`,missing:bP(e)<i.length?`shrines`:s>0&&t.inventory.essence<20?`essence`:null};let u=function(e,t){let n=null,r=si.reach;for(let i of e.objects.values()){if(i.kind!==`boat`||Math.abs(i.y-t.y)>4)continue;let a=Math.hypot(i.x-t.x,i.z-t.z);a>=r||pi(e,i.id).length>=si.seats||(n=i,r=a)}return n}(e,t);if(u)return{type:`boat`,boat:u};let d=ce(e.world,{x:t.x,y:t.y+.5,z:t.z},CI,2,J.Flame);return d&&{type:`flame`,cell:d}}function EI(e,t,n){let r=t.loot??{};for(let t of Object.keys(r))e.inventory[t]+=r[t]??0;t.open=!0,delete t.loot,n.push({type:`chestOpened`,playerId:e.id,objectId:t.id,loot:r})}function eL(e,t){let n=[];for(let r of e.players.values())n.push(...tL(e,r,t.get(r.id)??rO(r.yaw,r.pitch)));return n.push(...function(e){let t=[],{adventure:n}=e,r=rr(n.clock);n.clock+=o;let i=rr(n.clock);i!==r&&t.push({type:i?`nightFell`:`dayBroke`,playerId:``});let a=n.mobs.filter(oc);(function(e,t){let{adventure:n,players:r}=e;n.blows=n.blows.filter(n=>{let i=r.get(n.playerId);return!i||i.respawnIn>0||tr(e,i,n,t)?!1:(n.wait-=o,n.wait>0||(mn(i,n.amount,n,n.push,t),!1))})})(e,t),function(e,t){let{adventure:n}=e,r=!rr(n.clock);for(let i of[...n.mobs]){if(i.health<=0)continue;let a=i.chill?yc:1;if(i.time+=o*a,i.cooldown=Math.max(0,i.cooldown-o*a),i.chill&&=Math.max(0,i.chill-o),i.action===`asleep`){pl(i,0,0,0),dl(e,i);continue}if(lc(i)){eo(e,i,t);continue}let s=i.calledBy!==void 0&&n.mobs.some(({id:e})=>e===i.calledBy);if(!i.stays&&!s&&ul(e,i,r)){i.health=0,t.push({type:`mobGone`,playerId:``,...ol(i)});continue}Cc(i)&&(e.tick+i.id)%vc===0&&cl(e,i);let{x:c,y:l,z:u}=i;i.action===`stunned`?ll(e,i):il(e,i)?i.cooldown=Math.max(i.cooldown,.3):i.kind===`slime`?Sl(e,i,t):i.kind===`husk`?Cl(e,i,t):i.kind===`wisp`?eu(e,i,t):i.kind===`golem`?ca(e,i,t):es(e,i,t),rl(e,i,{x:c,y:l,z:u})}(function(e){let{mobs:t}=e.adventure;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let r=t[e],i=t[n],a=B(r).halfWidth+B(i).halfWidth,o=i.x-r.x,s=i.z-r.z,c=Math.hypot(o,s);if(c>=a||c<.001||Math.abs(r.y-i.y)>1.5)continue;let l=(a-c)/c*3;oc(r)||(r.vx-=o*l,r.vz-=s*l),oc(i)||(i.vx+=o*l,i.vz+=s*l)}})(e),n.mobs=n.mobs.filter(e=>e.health>0)}(e,t),function(e,t){let{adventure:n}=e,r=n.noWildEnemies||n.calmWater,i=n.mobs.some(({kind:e})=>e===`nessie`);for(let a of e.players.values()){let{swim:s}=a;if(r||a.respawnIn>0)delete a.swim;else if(!xa(e,a))s&&(s.ashore+=.016666666666666666)>=pa.forgetAfter&&delete a.swim;else{let r=a.swim??={ashore:0,sharkIn:se(n,pa.shark.first),nessieIn:pa.nessie.after};r.ashore=0,r.sharkIn-=o,r.nessieIn=i?pa.nessie.after:r.nessieIn-o,r.sharkIn<=0&&(r.sharkIn=Sa(e,a)?se(n,pa.shark.next):1),r.nessieIn<=0&&!Ca(e,a,t)&&(r.nessieIn=1)}}}(e,t),function(e,t){let{adventure:n,world:r}=e;n.shots=n.shots.filter(i=>{if(i.kind===`rock`&&(i.vy-=fn*o),i.x+=i.vx*o,i.y+=i.vy*o,i.z+=i.vz*o,i.life-=o,i.life<=0||i.y<0)return!1;let a=r.get(Math.floor(i.x),Math.floor(i.y),Math.floor(i.z))!==J.Air,c=i.kind===`rock`?.7:.3,l=i.returnedBy,u=a;if(i.returnedBy!==null){let r=n.mobs.find(e=>{let{halfWidth:t,height:n}=B(e);return e.health>0&&Math.hypot(e.x-i.x,e.z-i.z)<=t+.5&&i.y>=e.y-.4&&i.y<=e.y+n+.4});(u||=r!==void 0)&&function(e,t,n,r){let i={x:t.x-t.vx,z:t.z-t.vz},a=t.returnedBy;if(t.kind===`fire`)for(let i of e.adventure.mobs){let{halfWidth:o,height:s}=B(i),c=Math.hypot(i.x-t.x,i.y+s/2-t.y,i.z-t.z)-Math.max(o,s/2);i!==n&&c<2.8&&gn(e,i,Math.round(t.damage*.6),a,t,r)}n&&(t.kind===`frost`&&(n.chill=4),gn(e,n,t.damage,a,i,r,t.kind===`bolt`?3:7))}(e,i,r,t)}else{let n=[...e.players.values()].filter(e=>e.respawnIn<=0&&Math.hypot(e.x-i.x,e.z-i.z)<s.halfWidth+c&&i.y>e.y-c&&i.y<e.y+s.height+c);if(u||=n.some(e=>e.dodge<=0)){let r=i.kind===`rock`?[...e.players.values()].filter(e=>Math.hypot(e.x-i.x,e.y+.8-i.y,e.z-i.z)<pn):n;for(let n of r)er(e,n,{x:i.x-i.vx*.2,z:i.z-i.vz*.2,amount:i.damage,push:i.kind===`rock`?7:3,counters:[`block`,`dodge`],shot:i.kind===`rock`?null:i},t)}}return l!==i.returnedBy||(u&&t.push({type:`shotHit`,playerId:``,kind:i.kind,x:i.x,y:i.y,z:i.z}),!u)})}(e,t),n.mobs=n.mobs.filter(e=>e.health>0);for(let{id:n,kind:r,health:i,design:o}of a)i>0||t.some(e=>e.type===`mobGone`&&e.mobId===n)||(oI(e,r===`golem`),t.push({type:`bossDefeated`,playerId:``,...sc({kind:r,design:o})}));(function(e,t){let{adventure:n,players:r}=e;if(e.tick%15==0)for(let i of n.shrines){if(i.state!==`fighting`)continue;let a=n.mobs.filter(e=>e.shrineId===i.id),o=[...r.values()].filter(e=>e.respawnIn<=0&&Math.hypot(e.x-i.x,e.z-i.z)<vP);if(o.length===0){i.state=`dormant`;for(let e of a)e.health=0,t.push({type:`mobGone`,playerId:``,...ol(e)});n.mobs=n.mobs.filter(e=>e.shrineId!==i.id),t.push({type:`shrineLost`,playerId:``,shrineId:i.id})}else if(a.length===0){i.state=`lit`,e.world.set(i.x,i.y,i.z,J.ShrineLit),it(e,10,i);for(let e of o)e.health=R(e);t.push({type:`blockPlaced`,playerId:``,x:i.x,y:i.y,z:i.z,block:J.ShrineLit},{type:`shrineLit`,playerId:``,shrineId:i.id})}}})(e,t),ft(e);for(let n of e.players.values())sI(e,n,t);if(e.tick%30==0&&e.adventure.puzzles.some(({then:e})=>e.some(gM))&&function(e,t){for(let n of e.adventure.puzzles)for(let r of n.then){if(!gM(r))continue;let{players:i,doorway:a}=CM(e,n,r);i.length===0&&!a&&wM(e,n,r,!1,t)}}(e,t),e.tick%60==0&&(function(e,t){let{adventure:n,world:r}=e;if(n.scars.length===0||rr(n.clock))return;let i=n.mobs.filter(e=>dc(e)&&e.action!==`asleep`);n.scars=n.scars.filter(([n,a])=>{let{x:o,y:s,z:c}=y(n);return r.isSolid(o,s,c)?!1:i.some(e=>Math.hypot(e.x-o,e.z-c)<Si)||wi(e,o,s,c)?!0:(r.set(o,s,c,a),t.push({type:`blockPlaced`,playerId:``,x:o,y:s,z:c,block:a}),!1)})}(e,t),function(e){let{adventure:t}=e;t.checkpoints.some(t=>!SF(e,t))&&(t.checkpoints=t.checkpoints.filter(t=>SF(e,t)))}(e),function(e,t){let{adventure:n,world:r}=e;for(let i of e.trees){if(i.health>0||(i.felledAt??=n.clock,n.clock-i.felledAt<aI))continue;let a=Math.floor(i.x),o=Math.floor(i.z),s=r.get(a,i.y-1,o);s!==J.Grass&&s!==J.Dirt||fI(e,a,i.y,o,Math.ceil(mt[i.kind].trunkHeight))||(i.health=mt[i.kind].health,delete i.felledAt,t.push({type:`treeGrown`,playerId:``,treeId:i.id}))}}(e,t)),n.spawnTimer-=o,n.spawnTimer<=0){n.spawnTimer=tI;for(let t of e.players.values())uI(e,t)}return t}(e)),e.tick++,n}function tL(e,t,n,r=!1){let i=[],a=function(e){let t=e=>Number.isFinite(e)?e:0,n=(e,t)=>Number.isInteger(e)&&e>=0&&e<=t?e:0,r=t(e.moveRight),i=t(e.moveForward),a=Math.hypot(r,i);return a>1&&(r/=a,i/=a),{jump:e.jump===!0,action:e.action===!0,sprint:e.sprint===!0,use:e.use===!0,dodge:e.dodge===!0,block:e.block===!0,place:e.place===!0,slot:n(e.slot,cE.length+bt.length-1),craft:n(e.craft,ge.length+we.length+xt.length),hand:e.hand===`tool`||e.hand===`weapon`?e.hand:null,moveRight:r,moveForward:i,yaw:t(e.yaw),pitch:Math.min(c.maxPitch,Math.max(c.minPitch,t(e.pitch)))}}(n),d=t.respawnIn>0?rO(a.yaw,a.pitch):a;if(t.yaw=d.yaw,t.pitch=d.pitch,!r&&t.boat>=0&&t.respawnIn>0&&di(e,t,i),function(e,t){!t||e.dodge>0||e.swing>=0?(e.guardRest=e.guard>=0?0:Math.min(Cn.rest,e.guardRest+o),e.guard=-1):e.guard>=0?e.guard+=o:e.guard=e.guardRest<Cn.rest?Cn.exact+o:0}(t,d.block),t.boat>=0?function(e,t,n,r){let i=e.objects.get(t.boat);if(!i)return fi(e,t);t.y=si.seatY,t.vy=0,t.onGround=!0,t.inWater=!1,t.jumpHeld=n.jump,t.seat===0?function(e,t,n,r){let i=r.moveRight*Math.cos(r.yaw)-r.moveForward*Math.sin(r.yaw),a=-r.moveRight*Math.sin(r.yaw)-r.moveForward*Math.cos(r.yaw),s=Math.hypot(i,a),c=0;if(s>.1){let e=Math.atan2(-i,-a)-t.facing,n=Math.atan2(Math.sin(e),Math.cos(e)),r=si.turnRate*o;t.facing+=Math.min(r,Math.max(-r,n)),c=Math.max(0,Math.cos(n))*Math.min(1,s)}let l=-Math.sin(t.facing),u=-Math.cos(t.facing),d=t.vx*l+t.vz*u,f=d+(c*si.speed-d)*(1-Math.exp(-1.4*o));t.vx=l*f,t.vz=u*f;let p=t.x+t.vx*o,h=m(e,`x`,t.x,p);h===p&&ci(e,p,t.z)||(t.vx=0),ci(e,h,t.z)&&(t.x=h);let g=t.z+t.vz*o,_=m(e,`z`,t.z,g);_===g&&ci(e,t.x,g)||(t.vz=0),ci(e,t.x,_)&&(t.z=_),Object.assign(n,{x:t.x,z:t.z,facing:t.facing})}(e,t,i,n):r||Object.assign(t,li(i),{facing:i.facing,vx:0,vz:0})}(e,t,d,r):function(e,t,n,r,i){let a=Math.sin(n.yaw),c=Math.cos(n.yaw),u=n.moveRight*c-n.moveForward*a,d=-n.moveRight*a-n.moveForward*c,f=e.world.liquidSurface(Math.floor(t.x),t.y,Math.floor(t.z)),p=Math.min(3,f-t.y);t.inWater=p>.8;let m=t.guard>=0,h=(t.inWater?s.swimSpeed:n.sprint&&!m?s.sprintSpeed:s.walkSpeed)*(m?Cn.speed:1),g=1-Math.exp(-(t.onGround?14:5)*o);t.vx+=(u*h-t.vx)*g,t.vz+=(d*h-t.vz)*g,function(e,t,n,r,i){if(e.dodgeCooldown=Math.max(0,e.dodgeCooldown-o),t.dodge&&e.dodge<=0&&e.dodgeCooldown<=0){let t=Math.hypot(n,r);e.dodgeX=t>.1?n/t:-Math.sin(e.facing),e.dodgeZ=t>.1?r/t:-Math.cos(e.facing),e.dodge=l.duration,e.dodgeCooldown=l.cooldown*tt(e),e.swing=-1,e.guard=-1,i.push({type:`dodge`,playerId:e.id})}if(e.dodge<=0)return;e.dodge=Math.max(0,e.dodge-o);let a=l.speed*(e.inWater?l.inWater:1);e.vx=e.dodgeX*a,e.vz=e.dodgeZ*a}(t,n,u,d,r),t.inWater?(t.vy+=((p-1.15)*14-t.vy*4)*o,n.jump&&(t.vy=Math.max(t.vy,e.world.inLava(t)?s.lavaJumpSpeed:4.5))):(t.ledge=t.onGround?s.ledgeSeconds:Math.max(0,t.ledge-o),t.jumpWaits=n.jump&&!t.jumpHeld?s.jumpWaitSeconds:Math.max(0,t.jumpWaits-o),t.jumpWaits>0&&t.ledge>0&&(t.ledge=t.jumpWaits=0,t.vy=s.jumpSpeed,r.push({type:`jump`,playerId:t.id})),t.vy=Math.max(-s.maxFallSpeed,t.vy-s.gravity*o)),t.jumpHeld=n.jump;let _=t.onGround,v=-t.vy;Sr(e,t,o);let y=t.softFall;if((t.onGround||t.inWater)&&(t.softFall=!1),t.fallFrom=_||t.inWater?t.y:Math.max(t.fallFrom,t.y),!i&&function(e,t,n){if(!pF.on)return t.checkpoint=null,!1;if(t.respawnIn>0)return t.stood=null,!1;if(t.checkpoint!==null){let r=_F(e,t),i=r?function(e,t,n){if(t.inWater)return e.world.inLava(t)?`on`:`back`;if(!t.onGround)return`on`;let r=t.stood===null?0:t.stood-t.y;if(r>=n.drop)return`back`;let i=bF(e,n);return uF(i,t)||(i=bF(e,n,60)),uF(i,t)?r>=gF&&t.y<i.level-.5?`back`:`on`:`away`}(e,t,r):`away`,a=i===`back`&&vF(e,r);if(a)return Object.assign(t,a,{vx:0,vy:0,vz:0,dodge:0,onGround:!1,inWater:!1,fallFrom:a.y,stood:a.y}),n.push({type:`checkpointReturned`,playerId:t.id}),!0;i===`away`&&(t.checkpoint=null,r&&n.push({type:`checkpointLeft`,playerId:t.id}))}t.onGround&&(t.stood=t.y);let r=e.adventure.checkpoints.find(n=>Math.hypot(n.x+.5-t.x,n.z+.5-t.z)<mF&&t.y>n.y-.5&&t.y<n.y+hF&&SF(e,n));return r&&(r.end?(t.checkpoint!==null&&n.push({type:`checkpointEnd`,playerId:t.id}),t.checkpoint=null):t.checkpoint!==r.id&&(t.checkpoint=r.id,t.stood=r.y,n.push({type:`checkpointReached`,playerId:t.id}))),!1}(e,t,r))return;t.onGround&&!_&&v>4&&(r.push({type:`land`,playerId:t.id,speed:v}),!i&&!y&&v>s.safeFallSpeed&&mn(t,(v-s.safeFallSpeed+2)*5,t,0,r));let b=n.place&&n.slot>=cE.length;t.swing>=0||t.guard>=0||b?nL(t,n.yaw,18):Math.hypot(u,d)>.1&&nL(t,Math.atan2(-u,-d),12)}(e,t,d,i,r),d.hand&&pe(t,d.hand),function(e,t,n,r,i){if(t.swing<0){if(!n.action||t.dodge>0)return;t.swing=0,!i&&t.hand===`weapon`&&(t.risen=0),r.push({type:`swing`,playerId:t.id});return}let a=t.swing;t.swing+=o*bn(e,t),!i&&a<u.impactAt&&t.swing>=u.impactAt&&function(e,t,n){if(function(e,t,n){let r=!1;for(let i of e.adventure.shots)i.kind!==`rock`&&i.returnedBy===null&&vn(t,i,.8,.3)&&(xn(e,i,t,n),I(t,12),r=!0);let i=!1;for(let a of e.adventure.mobs)a.health<=0||!vn(t,a,B(a).halfWidth,B(a).height)||(gn(e,a,_n(t,a),t.id,t,n),r=i=!0);return i&&I(t,8),r}(e,t,n)){t.risen=0;return}let r=vt(e,t,t.yaw,t.pitch);if(!r)return;if(r.type===`block`&&e.world.get(r.x,r.y,r.z)===J.Door){n.push({type:`refused`,playerId:t.id,doing:`break`,door:!0});return}if(r.type===`block`&&!function(e,t,n,r,i){return!sE(e,t,n,r,i,aE.NoBreak)||e.world.get(n,r,i)===J.DiamondOre}(e,t,r.x,r.y,r.z)){n.push({type:`refused`,playerId:t.id,doing:`break`});return}if(t.hand===`weapon`){n.push({type:`toolNeeded`,playerId:t.id});return}let i=1+t.pick;if(r.type===`tree`){r.tree.health=Math.max(0,r.tree.health-i),r.tree.health===0?rL(e,r.tree,t,n):n.push({type:`treeHit`,playerId:t.id,treeId:r.tree.id,health:r.tree.health});return}let{x:a,y:o,z:s}=r,c=e.world.get(a,o,s),l=v(a,o,s),u=(e.damage.get(l)??0)+i;if(u<f2[c].hits){e.damage.set(l,u),n.push({type:`blockHit`,playerId:t.id,x:a,y:o,z:s,block:c,hits:u});return}e.damage.delete(l),t.inventory[f2[c].drops]+=F(e.adventure)<rt(t)?2:1,e.world.set(a,o,s,J.Air),n.push({type:`blockBroken`,playerId:t.id,x:a,y:o,z:s,block:c});let d=e.trees.find(e=>e.health>0&&Math.floor(e.x)===a&&Math.floor(e.z)===s&&e.y===o+1);d&&rL(e,d,t,n)}(e,t,r),t.swing<u.duration||(n.action&&!n.place&&!n.block&&yn(e,t)?(t.swing-=u.duration,r.push({type:`swing`,playerId:t.id})):t.swing=-1)}(e,t,d,i,r),t.placeCooldown=Math.max(0,t.placeCooldown-o),!r){d.place&&d.slot<cE.length?function(e,t,n,r){let i=cE[n];if(!i||t.placeCooldown>0||!ve(t,i.cost))return;if(i.block===null){if(t.health>=R(t))return;ye(t,i.cost),t.health=Math.min(R(t),t.health+45),t.placeCooldown=fE,r.push({type:`healed`,playerId:t.id});return}let a=pE(e,t,t.yaw,t.pitch);a&&(oE(e,t,a.x,a.y,a.z)?(ye(t,i.cost),t.placeCooldown=i.block===J.Flame?uE:lE,e.world.set(a.x,a.y,a.z,i.block),i.block===J.Flame&&(t.home=a),r.push({type:`blockPlaced`,playerId:t.id,...a,block:i.block})):(t.placeCooldown=dE,r.push({type:`refused`,playerId:t.id,doing:`build`})))}(e,t,d.slot,i):d.place&&function(e,t,n,r){if(!n||t.respawnIn>0||t.placeCooldown>0||t.swing>=0||t.dodge>0||!Tt(t,n))return;t.placeCooldown=n.wait,t.energy-=n.energy,t.risen=0;let i=Math.round(se(e.adventure,n.damage)*z(t));if(r.push({type:`cast`,playerId:t.id,spell:n.id,x:t.x,y:t.y,z:t.z}),n.id===`wave`)return function(e,t,n,r){let i=(e,n=0)=>Math.hypot(e.x-t.x,e.z-t.z)<6+n&&Math.abs(e.y-t.y-s.height/2)<5;e.adventure.shots=e.adventure.shots.filter(e=>e.returnedBy!==null||!i(e));for(let a of e.adventure.mobs)a.health>0&&i(a,B(a).halfWidth)&&gn(e,a,n,t.id,t,r,12)}(e,t,i,r);let a=Math.cos(t.yaw),o=-Math.sin(t.yaw),c={x:t.x+a*.3,y:t.y+1.2,z:t.z+o*.3},l=Ct[n.id],u=function(e,t,n,r){let i=_t(e.world,t,t.yaw),a=gt(t.yaw,t.pitch),o=b(e.world,i.x,i.y,i.z,a.x,a.y,a.z,St),s=null,c=1;for(let t of e.adventure.mobs){if(t.health<=0)continue;let{halfWidth:n,height:r}=B(t),o={x:t.x-i.x,y:t.y+r/2-i.y,z:t.z-i.z},l=o.x*a.x+o.y*a.y+o.z*a.z;if(l<.5||l>St)continue;let u=Math.max(0,Math.abs(o.y-a.y*l)-r/2),d=Math.max(0,Math.hypot(o.x-a.x*l,o.z-a.z*l)-n),f=Math.hypot(u,d)/(.5+l*.07);f>=c||!Et(e,i,o)||(s=t,c=f)}if(!s){let e=Math.max(2,o?.distance??St);return{x:i.x+a.x*e,y:i.y+a.y*e,z:i.z+a.z*e}}let{height:l}=B(s),u=Math.hypot(s.x-n.x,s.z-n.z)/r;return{x:s.x+s.vx*u,y:s.y+l*.55,z:s.z+s.vz*u}}(e,t,c,l);{let r=n.id,a=t.id,o=u.x-c.x,s=u.y-c.y,d=u.z-c.z,f=l/(Math.hypot(o,s,d)||1);e.adventure.shots.push({id:e.adventure.nextId++,kind:r,...c,vx:o*f,vy:s*f,vz:d*f,life:St/l,damage:i,returnedBy:a})}}(e,t,bt[d.slot-cE.length],i);let n=d.use&&function(e,t,n){let r=dt(t,[...e.players.values()].map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,down:e.respawnIn>0,other:e})))?.other;return r?(r.rescue+=o*1.5,r.rescue<1.5||(Object.assign(r,{respawnIn:0,helpLeft:0,rescue:0,health:Math.round(R(r)*ct),hurt:2,calm:0}),n.push({type:`rescued`,playerId:r.id,by:t.id})),!0):!1}(e,t,i);d.use&&!t.useHeld&&!n&&function(e,t,n){let r=TI(e,t);if(r)switch(r.type){case`leave`:return di(e,t,n);case`button`:return eI(e,t,r,n);case`boat`:return ui(e,t,r.boat,n);case`chest`:return EI(t,r.chest,n);case`shrine`:return xP(e,r.shrine,n);case`flame`:t.home=r.cell,n.push({type:`rested`,playerId:t.id});return;case`altar`:if(r.missing!==null)return;e.adventure.bossesDefeated>0&&(t.inventory.essence-=20),sa(e,e.adventure.altar,n,!0)}}(e,t,i),t.respawnIn>0&&a.use&&!t.useHeld&&(t.helpLeft=0),d.craft>ge.length+we.length?function(e,t,n,r){wt(t,n)===`ready`&&xe(e,t)&&(t.inventory.essence-=n.xp,t.spells=[...t.spells,n.id],r.push({type:`spellLearned`,playerId:t.id,spell:n.id}))}(e,t,xt[d.craft-1-ge.length-we.length],i):d.craft>ge.length?function(e,t,n,r){let i=L(t,n);i===null||t.inventory.essence<i||!xe(e,t)||(t.inventory.essence-=i,t.skills[n]++,n===`health`&&(t.health=R(t)),r.push({type:`learned`,playerId:t.id,skill:n,rank:t.skills[n]}))}(e,t,we[d.craft-1-ge.length],i):d.craft>0&&function(e,t,n,r){_e(t,n)===`ready`&&xe(e,t)&&(ye(t,n.cost),t[n.gear]=n.level,n.gear!==`armor`&&pe(t,n.gear===`weapon`?`weapon`:`tool`),r.push({type:`crafted`,playerId:t.id,recipe:n.id}))}(e,t,ge[d.craft-1],i)}return t.useHeld=a.use,i}function nL(e,t,n){let r=Math.atan2(Math.sin(t-e.facing),Math.cos(t-e.facing));e.facing+=r*(1-Math.exp(-n*o))}function rL(e,t,n,r){t.health=0,t.felledAt=e.adventure.clock,n.inventory.wood+=Math.round(mt[t.kind].wood*(1+rt(n)));let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a)||1;r.push({type:`treeFelled`,playerId:n.id,treeId:t.id,dirX:i/o,dirZ:a/o})}var iL=[`jump`,`action`,`use`,`dodge`,`block`,`place`],aL=class{command=rO();latched=rO();submit(e){this.command=e;for(let t of iL)this.latched[t]||=e[t];e.craft>0&&(this.latched.craft=e.craft),e.hand&&(this.latched.hand=e.hand)}take(){let{latched:e}=this,t={...this.command,craft:e.craft,hand:e.hand};for(let n of iL)t[n]=e[n],e[n]=this.command[n];return e.craft=0,e.hand=null,t}},oL=`local`,sL=({x:e,y:t,z:n,facing:r})=>({x:e,y:t,z:n,facing:r}),cL=class{state;localPlayerId=oL;canPause=!0;player;storyteller=`free`;flying=null;marks=[];latch=new aL;pending=0;profile=TT(null);events=[];previousPlayer;previousMobs=new Map;constructor(e){let{state:t,players:n}=typeof e==`number`?{state:gI(e),players:[]}:function(e){let t=e.size?e:function(e){let t=new Uint8Array(9216*yI);uM(e.blocks,t);let{world:n}=gI(e.seed),r=e=>v(e%vI+bI,Math.floor(e/vI**2),Math.floor(e%vI**2/vI)+bI);t.forEach((e,t)=>n.blocks[r(t)]=e);let i=e=>({...e,x:e.x+bI,z:e.z+bI});return{...e,blocks:lM(n.blocks),spawn:i(e.spawn),damage:e.damage.map(([e,t])=>[r(e),t]),trees:e.trees.map(i),players:e.players.map(([e,t])=>[e,{...i(t),home:t.home?i(t.home):null}]),adventure:e.adventure&&function(e,t,n){let{altar:r,shrines:i,mobs:a,shots:o,checkpoints:s,scars:c}=e;return{...e,altar:t(r),shrines:i.map(t),mobs:a.map(t),shots:o.map(t),checkpoints:s?.map(t)??[],scars:c.map(([e,t])=>[n(e),t])}}(e.adventure,i,r)}}(e);if(t.format!==1)throw Error(`Unknown world format ${String(t.format)}`);if(t.size&&(t.size.width!==256||t.size.height!==64))throw Error(`Unknown world size`);let n=new h;uM(t.blocks,n.blocks),n.blocksReplaced();let{seed:r,spawn:i,trees:a}=t;return{state:{seed:r,tick:0,world:n,damage:new Map(t.damage),trees:a,spawn:i,players:new Map,protection:new Uint8Array(n.blocks.length),storyteller:null,objects:new Map(t.objects?.map(e=>[e.id,e])),adventure:t.adventure?{...P(r,[],t.adventure.altar),...t.adventure}:xI(n,t)},players:t.players}}(e);this.state=t,typeof e!=`number`&&e.storyteller!==void 0&&(this.storyteller=`you`);let r=this.player=function(e,t){let n={id:t,...e.spawn,vx:0,vy:0,vz:0,facing:0,yaw:0,pitch:0,onGround:!1,inWater:!1,jumpHeld:!1,ledge:0,jumpWaits:0,fallFrom:e.spawn.y,stood:null,softFall:!1,checkpoint:null,swing:-1,inventory:{wood:0,stone:0,soil:0,essence:0,diamond:0},health:100,hurt:0,calm:0,respawnIn:0,risen:0,helpLeft:0,rescue:0,home:null,warm:!1,dodge:0,dodgeX:0,dodgeZ:0,dodgeCooldown:0,guard:-1,guardRest:Cn.rest,energy:0,spells:[`bolt`],placeCooldown:0,useHeld:!1,boat:-1,seat:0,hand:`tool`,weapon:0,armor:0,pick:0,skills:{health:0,strength:0,fitness:0,gathering:0}};return e.players.set(t,n),n}(t,oL),i=n[0];i&&function(e,t){let n=t.hand??(t.weapon?`weapon`:`tool`);Object.assign(e,t,{hand:n,inventory:{...e.inventory,...t.inventory},skills:{...e.skills,...t.skills}})}(r,i[1]),this.previousPlayer=sL(r)}save(){return function(e,t,n){let{seed:r,spawn:i,world:a,damage:o,trees:s,adventure:c,objects:l}=e;return{format:1,size:{width:256,height:64},seed:r,spawn:i,blocks:lM(a.blocks),damage:[...o],trees:s,players:t,adventure:c,objects:[...l.values()],...n!==null&&{storyteller:n}}}(this.state,[[oL,function(e,t){let{inventory:n,hand:r,weapon:i,armor:a,pick:o,home:s,checkpoint:c,skills:l,energy:u,spells:d}=t,f=t.respawnIn>0,{x:p,y:m,z:h}=f?lI(e,t):t;return{x:p,y:m,z:h,inventory:{...n,...f&&{essence:cI(n.essence)}},health:f?R(t):t.health,hand:r,weapon:i,armor:a,pick:o,home:s,checkpoint:c,skills:{...l},energy:u,spells:[...d]}}(this.state,this.player)]],this.storyteller===`you`?oL:null)}setEnemies(e){SI(this.state,e,this.events)}becomeStoryteller(){this.storyteller=`you`}fly(e){this.storyteller===`you`&&(e&&!this.flying&&function(e,t,n){(function(e,t,n){let{boat:r}=t;if(r<0)return;fi(e,t);let{x:i,z:a,facing:o}=e.objects.get(r)??t;n.push({type:`boatLeft`,playerId:t.id,objectId:r,x:i,z:a,facing:o})})(e,t,n),e.players.delete(t.id)}(this.state,this.player,this.events),!e&&this.flying&&(bi(this.state,this.player,this.flying),this.previousPlayer=sL(this.player)),this.flying=e&&{...e})}placeFoes(e,t){this.flying&&go(this.state,e,yi(this.state.world,t),this.events)}mark(){}unmark(){}report(){}removeFoe(e){this.flying&&function(e,t,n){let{adventure:r}=e,i=r.mobs.filter(e=>_o(e)&&t(e));r.mobs=r.mobs.filter(e=>!i.includes(e));for(let e of i)sl(e,n);return i.length}(this.state,t=>t.id===e,this.events)}setProfile(e){this.profile=e}submit(e){this.latch.submit(e)}advance(e){for(this.pending+=e;this.pending>=o;)this.pending-=o,this.previousPlayer=sL(this.player),this.previousMobs=new Map(this.state.adventure.mobs.map(e=>[e.id,sL(e)])),this.events.push(...eL(this.state,new Map([[oL,this.latch.take()]])))}drainEvents(){let e=this.events;return this.events=[],e}getPlayers(){let{player:e}=this;return this.flying?[]:[{id:e.id,...this.profile,...this.blend(this.previousPlayer,e),speed:Math.hypot(e.vx,e.vz),onGround:e.onGround,inWater:e.inWater,swing:e.swing<0?-1:e.swing+this.pending*bn(this.state,e),health:e.health,held:de(e),armor:e.armor,dodge:e.dodge,guard:e.guard>=0,down:e.respawnIn>0,risen:e.risen>0,rescue:e.rescue,boat:e.boat,seat:e.seat}]}getMobs(){return this.state.adventure.mobs.map(e=>({...e,...this.blend(this.previousMobs.get(e.id)??e,e),speed:Math.hypot(e.vx,e.vz),...e.chill&&{chilled:!0}}))}getShots(){let e=o-this.pending;return this.state.adventure.shots.map(t=>({...t,x:t.x-t.vx*e,y:t.y-t.vy*e,z:t.z-t.vz*e}))}blend(e,t){let n=this.pending/o;return{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,facing:e.facing+(t.facing-e.facing)*n}}},lL=`voxel-isle.world`,uL=10,dL=class e{session;key;sinceSave=0;constructor(e,t){this.session=e,this.key=t}static open(t,n){let r=`${lL}.${t}`,i=n?null:function(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}(r),a=null;try{i&&(a=new cL(i))}catch(e){console.error(`The saved world cannot be read`,e),fL(`${r}.broken`,JSON.stringify(i))}return new e(a??new cL(t),r)}advance(e){this.sinceSave+=e,this.sinceSave>=uL&&this.save()}save(){this.sinceSave=0,fL(this.key,JSON.stringify(this.session.save()))}};function fL(e,t){try{localStorage.setItem(e,t)}catch(e){console.error(`The world could not be saved`,e)}}var pL=class{onMessage;stream=new DecompressionStream(`deflate-raw`);writer=this.stream.writable.getWriter();constructor(e,t){this.onMessage=e,this.read().catch(t)}receive(e){this.writer.write(e).catch(()=>{})}async read(){let e=this.stream.readable.getReader(),t=new TextDecoder,n=``;for(;;){let{value:r,done:i}=await e.read();if(i)return;let a=(n+t.decode(r,{stream:!0})).split(`
`);n=a.pop();for(let e of a)this.handle(JSON.parse(e))}}handle(e){try{this.onMessage(e)}catch(e){queueMicrotask(()=>{throw e})}}},mL=7,hL=3,gL=300,_L=6,vL=new Set([`swing`,`jump`,`land`,`dodge`]),yL=TT(null),bL=[`x`,`y`,`z`,`vx`,`vy`,`vz`,`facing`,`yaw`,`pitch`,`onGround`,`inWater`,`jumpHeld`,`ledge`,`jumpWaits`,`fallFrom`,`swing`,`dodge`,`dodgeX`,`dodgeZ`,`dodgeCooldown`,`guard`,`guardRest`],xL={vx:0,vy:0,vz:0,onGround:!1,inWater:!1,cooldown:0,stuck:0,stays:!0,shrineId:null,dirX:0,dirZ:0,calls:0};function SL({seed:e,spawn:t,adventure:n}){let r=new h;return{seed:e,tick:0,world:r,protection:new Uint8Array(r.blocks.length),storyteller:null,damage:new Map,trees:[],objects:new Map,spawn:t,players:new Map,adventure:n}}var CL=class{send;state;canPause=!1;localPlayerId;player;storyteller;flying=null;marks=[];roster=new Map;look;latch=new aL;pending=0;events=[];previous;offset={x:0,y:0,z:0};seq=0;moves=0;unacknowledged=[];outbox=[];sinceCamera=0;updates=[];viewTick=0;time=0;ping=0;constructor(e,t,n){this.send=t,this.state=n??SL(e),Object.assign(this.state,{seed:e.seed,spawn:e.spawn,storyteller:null}),this.enter(e),n&&(this.events=[{type:`resync`}])}get playerCount(){return(this.updates.at(-1)?.others.size??0)+1}get pingMs(){return Math.round(this.ping*1e3)}disconnect(){this.send=null,this.unacknowledged=[],this.outbox=[]}get place(){let{x:e,y:t,z:n,boat:r,respawnIn:i}=this.player;return!this.flying&&r<0&&i<=0?{x:e,y:t,z:n}:null}isHere(e){return this.roster.has(e)}becomeStoryteller(){this.send?.({type:`storyteller`})}fly(e){if(this.storyteller===`you`&&(e||this.flying)){if(e){let t=!this.flying;this.flying={...e},t&&this.sendCamera()}else bi(this.state,this.player,this.flying),this.previous=TL(this.player),Object.assign(this.offset,{x:0,y:0,z:0}),this.sendCamera(),this.flying=null,this.send?.({type:`camera`,at:null})}}placeFoes(e,t){this.flying&&this.send?.({type:`placeFoes`,...e,at:ap(t)})}removeFoe(e){this.flying&&this.send?.({type:`removeFoe`,id:e})}mark(e){this.storyteller===`you`&&this.send?.({type:`mark`,at:ap(e)})}unmark(e){this.storyteller===`you`&&this.send?.({type:`unmark`,id:e})}report(e){this.send?.({type:`report`,text:e})}sendCamera(){this.outbox.length>0&&this.flush(),this.send?.({type:`camera`,at:ap(this.flying)})}reconnect(e,t){let n=TL(this.player);this.send=t,this.enter(e),this.glideFrom(n),this.events=[{type:`resync`}]}enter(e){let{state:t}=this;uM(e.blocks,t.world.blocks),uM(e.protection,t.protection),t.world.blocksReplaced(),t.tick=e.tick,t.damage.clear();for(let[n,r]of e.damage)t.damage.set(n,r);t.trees.splice(0,1/0,...e.trees),t.adventure=e.adventure,t.objects.clear();for(let n of e.objects)t.objects.set(n.id,n);t.players.clear(),this.localPlayerId=e.playerId,this.setRoster(e.roster),this.look=this.profileOf(e.playerId).look,this.setRole(e.storyteller),this.storyteller!==`you`&&(this.flying=null),this.setBackstage(e.backstage??{marks:[]}),this.player={id:e.playerId,...e.self},t.players.set(e.playerId,this.player),this.previous=TL(this.player),this.seq=0,this.moves=0,this.unacknowledged=[],this.outbox=[],this.updates=[],Object.assign(this.offset,{x:0,y:0,z:0})}setBackstage({marks:e}){this.marks=e}setProfile(e){this.look=e.look,this.send?.({type:`profile`,profile:e})}submit(e){this.latch.submit(e)}advance(e){for(this.time+=e,this.pending+=e;this.pending>=o;){this.pending-=o,this.previous=TL(this.player);let e=this.latch.take();this.flying?++this.sinceCamera%_L===0&&this.sendCamera():(this.events.push(...tL(this.state,this.player,e,!0)),this.send&&(this.unacknowledged.push({seq:++this.seq,command:e,sentAt:this.time}),this.outbox.push(rp(e)),this.outbox.length>=2&&this.flush()))}let t=Math.exp(-12*e);this.offset.x*=t,this.offset.y*=t,this.offset.z*=t,this.moveViewTime(e)}receive(e){let{state:t}=this;t.tick=e.tick;for(let t of e.events)this.apply(t),t.playerId===this.localPlayerId&&vL.has(t.type)||this.events.push(t);this.events.length>gL&&(this.events=[{type:`resync`}]);for(let n of e.others){let e=n.seat===0?t.objects.get(n.boat):void 0;e&&Object.assign(e,{x:n.x,z:n.z,facing:n.facing})}let{adventure:n}=t;if(n.clock=e.clock,e.quest){let t=new Map(n.designs.map(e=>[JSON.stringify(e),e]));Object.assign(n,e.quest,{designs:e.quest.designs.map(e=>t.get(JSON.stringify(e))??e)})}let r=e.mobs.map(e=>{let t=e.named===void 0?void 0:n.designs.find(({name:t})=>t===e.named);return t?{...e,design:t}:e});for(n.mobs=r.map(e=>({...xL,...e})),e.roster&&this.setRoster(e.roster),e.storyteller&&this.setRole(e.storyteller),e.backstage&&this.setBackstage(e.backstage),this.updates.push({tick:e.tick,others:new Map(e.others.map(e=>[e.id,e])),mobs:new Map(r.map(e=>[e.id,e])),shots:new Map(e.shots.map(e=>[e.id,e]))}),this.updates.length===1&&(this.viewTick=e.tick-mL);this.updates.length>2&&this.updates[1].tick<=this.viewTick;)this.updates.shift();this.updates.length>60&&this.updates.splice(0,this.updates.length-2),this.reconcile(e)}drainEvents(){let e=this.events;return this.events=[],e}getPlayers(){let{player:e,previous:t,offset:n}=this,r=this.pending/o,i={id:e.id,name:this.profileOf(e.id).name,look:this.look,x:t.x+(e.x-t.x)*r+n.x,y:t.y+(e.y-t.y)*r+n.y,z:t.z+(e.z-t.z)*r+n.z,facing:t.facing+(e.facing-t.facing)*r,speed:Math.hypot(e.vx,e.vz),onGround:e.onGround,inWater:e.inWater,swing:e.swing<0?-1:e.swing+this.pending*bn(this.state,e),health:e.health,held:de(e),armor:e.armor,dodge:e.dodge,guard:e.guard>=0,down:e.respawnIn>0,risen:e.risen>0,rescue:e.rescue,boat:e.boat,seat:e.seat},a=[...this.flying?[]:[i],...this.otherPlayers()];for(let e of a){let t=e.seat>0&&a.find(t=>t.boat===e.boat&&t.seat===0);t&&Object.assign(e,li(t),{y:t.y,facing:t.facing})}return a}getMobs(){return this.between(e=>e.mobs,(e,t,n)=>({...t,...wL(e,t,n),speed:e.speed+(t.speed-e.speed)*n,time:e.action===t.action&&t.time>=e.time?e.time+(t.time-e.time)*n:t.time}))}getShots(){return this.between(e=>e.shots,(e,t,n)=>({...t,x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n}))}setRole(e){this.storyteller=e,this.state.storyteller=e===`you`?this.localPlayerId:null}setRoster(e){this.roster=new Map(e.map(({id:e,name:t,look:n})=>[e,{name:t,look:n}]))}profileOf(e){return this.roster.get(e)??yL}flush(){this.send?.({type:`commands`,seq:this.seq-this.outbox.length+1,commands:this.outbox,pose:ip(this.player),moves:this.moves}),this.outbox=[]}apply(e){let{state:t}=this;switch(e.type){case`blockHit`:t.damage.set(v(e.x,e.y,e.z),e.hits);break;case`blockBroken`:t.damage.delete(v(e.x,e.y,e.z)),t.world.set(e.x,e.y,e.z,J.Air);break;case`blockPlaced`:t.damage.delete(v(e.x,e.y,e.z)),t.world.set(e.x,e.y,e.z,e.block);break;case`treeGrown`:t.trees[e.treeId].health=mt[t.trees[e.treeId].kind].health;break;case`treeHit`:t.trees[e.treeId].health=e.health;break;case`treeFelled`:t.trees[e.treeId].health=0;break;case`boatLeft`:{let n=t.objects.get(e.objectId);n&&Object.assign(n,{x:e.x,z:e.z,facing:e.facing});break}case`chestOpened`:{let n=t.objects.get(e.objectId);n&&(n.open=!0);break}case`blocksChanged`:case`protectionChanged`:case`treesChanged`:case`objectPlaced`:case`objectRemoved`:dM(t,e)}}reconcile({self:e,ack:t,moves:n}){let{player:r,previous:i}=this,a=TL(r),o=this.unacknowledged.findLast(e=>e.seq<=t);if(o&&(this.ping+=(this.time-o.sentAt-this.ping)*(this.ping===0?1:.1)),this.unacknowledged=this.unacknowledged.filter(e=>e.seq>t),n===this.moves){let t=Object.fromEntries(bL.map(e=>[e,r[e]]));Object.assign(r,e,t);let n=this.unacknowledged.findLast(e=>e.command.hand)?.command.hand;n&&pe(r,n)}else{this.moves=n,Object.assign(r,e);for(let{command:e}of this.unacknowledged)tL(this.state,r,e,!0);i.x+=r.x-a.x,i.y+=r.y-a.y,i.z+=r.z-a.z,i.facing+=r.facing-a.facing,this.glideFrom(a)}}glideFrom(e){let{player:t,offset:n}=this;n.x-=t.x-e.x,n.y-=t.y-e.y,n.z-=t.z-e.z,Math.hypot(n.x,n.y,n.z)>hL&&Object.assign(n,{x:0,y:0,z:0})}moveViewTime(e){let t=this.updates.at(-1);if(!t)return;this.viewTick+=e*60;let n=t.tick-mL-this.viewTick;Math.abs(n)>30?this.viewTick+=n:this.viewTick+=n*(1-Math.exp(-2*e))}otherPlayers(){return this.between(e=>e.others,(e,t,n)=>({...e,...wL(e,t,n),speed:e.speed+(t.speed-e.speed)*n,swing:e.swing<0||t.swing<e.swing?e.swing:e.swing+(t.swing-e.swing)*n})).map(e=>({...this.profileOf(e.id),...e}))}between(e,t){let{updates:n,viewTick:r}=this;if(n.length===0)return[];let i=n.findLastIndex(e=>e.tick<=r);i<0&&(i=0);let a=n[i],o=n[i+1]??a,s=o===a?0:Math.min(1,Math.max(0,(r-a.tick)/(o.tick-a.tick)));return[...e(n.at(-1))].map(([n,r])=>{let i=e(a).get(n)??e(o).get(n)??r;return t(i,e(o).get(n)??i,s)})}},wL=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,facing:e.facing+(t.facing-e.facing)*n}),TL=({x:e,y:t,z:n,facing:r})=>({x:e,y:t,z:n,facing:r}),EL=class extends Error{reason;constructor(e){super(e),this.reason=e}},eR=6e3,tR=2e3,nR=6e3;async function rR(e){if(e)return e;try{let{url:e}=await(await fetch(`server.json?${Date.now()}`,{cache:`no-store`})).json();return typeof e==`string`?e:null}catch{return null}}var iR=class e{override;profile;takeOver;session;connected=!1;ended=null;refused=null;tab=crypto.randomUUID();constructor(e,t,n){this.override=e,this.profile=t,this.takeOver=n}static async join(t,n,r){let i=await rR(t);if(!i)return null;let a=new e(t,n,r);return await a.connect(i),a}connect(e){return new Promise((t,n)=>{let r=!1,i=!1,a=performance.now(),o=new WebSocket(e);o.binaryType=`arraybuffer`;let s=setInterval(()=>{performance.now()-a>(r?nR:eR)&&u()},1e3),c=e=>{o.readyState===WebSocket.OPEN&&o.send(JSON.stringify(e))};o.onopen=()=>c({type:`hello`,version:25,token:function(){let e=`voxel-isle.player`;try{let t=localStorage.getItem(e);return t||localStorage.setItem(e,t=crypto.randomUUID()),t}catch{return crypto.randomUUID()}}(),tab:this.tab,profile:this.profile(),at:this.session?.place??void 0,camera:this.session?.flying?ap(this.session.flying):void 0});let l=e=>{if(!i){if(e.type===`update`)return this.session.receive(e);r=this.connected=!0,this.refused=null,this.enter(e,c),t()}},u=(e,t=``)=>{if(!i){if(i=!0,clearInterval(s),o.close(),!r)return n(new EL(function(e,t){return e===np.Full?`full`:e===np.WrongVersion?Number(t)>25?`outdated`:`ahead`:`unreachable`}(e,t)));this.connected=!1,this.session.disconnect(),e===np.Replaced?this.ended=`replaced`:setTimeout(()=>void this.reconnect(),tR)}},d=new pL(l,()=>u());o.onmessage=({data:e})=>{a=performance.now(),i||d.receive(e)},o.onclose=({code:e,reason:t})=>u(e,t)})}enter(e,t){this.session?this.session.reconnect(e,t):this.session=new CL(e,t,this.takeOver?.())}async reconnect(){try{let e=await rR(this.override);if(!e)throw new EL(`unreachable`);await this.connect(e)}catch(e){this.refused=e instanceof EL?e.reason:`unreachable`,this.refused===`outdated`?this.ended=`outdated`:setTimeout(()=>void this.reconnect(),tR)}}},aR=2e3,oR=e=>new Promise(t=>setTimeout(t,e));async function sR(e){try{return await e()}catch(e){if(e instanceof EL)return e.reason;throw e}}async function cR(e,t){let n=!1,r=Date.now()+1e4;for(;;){let i=await sR(e);if(i===`full`||typeof i==`object`&&i)return i;if(i===`outdated`||i===`ahead`)n=!0,r=Date.now()+6e4,t(i);else if(i===null&&!n||Date.now()>=r)return`unreachable`;await oR(aR)}}var lR=class{refused;join;isWanted;onJoined;constructor(e,t,n,r){this.refused=e,this.join=t,this.isWanted=n,this.onJoined=r,this.watch()}async watch(){for(;;){if(await oR(aR),!this.isWanted())continue;let e=await sR(this.join);if(typeof e==`object`&&e)return this.onJoined(e);this.refused=e??`unreachable`}}},uR=`voxel-isle.profile`,dR=class{profile;chosen;constructor(){let e=function(){try{let e=TT(JSON.parse(localStorage.getItem(uR)??`null`));return e.name===``?null:e}catch{return null}}();this.chosen=e!==null,this.profile=e??{name:tE(),look:nE()}}get shown(){return this.chosen?this.profile:{...this.profile,name:``}}save(){this.chosen=!0;try{localStorage.setItem(uR,JSON.stringify(this.profile))}catch{}}},fR=`voxel-isle.news-seen`,pR=class{build;news;since;constructor(e,t,n){this.build=e,this.news=t,this.since=function(){try{let e=Number.parseInt(localStorage.getItem(fR)??``,10);return Number.isNaN(e)?null:e}catch{return null}}()??(n?0:e),this.waiting||this.markSeen()}get waiting(){return this.news.some(e=>e.build>this.since)}markSeen(){this.since=Math.max(this.since,this.build);try{localStorage.setItem(fR,String(this.since))}catch{}}},mR={wood:`#a8733f`,stone:`#a3a7ae`,soil:`#8a5f3c`,essence:`#9fe8ff`,diamond:`#6fe3ea`},hR={wood:`dřevo`,stone:`kámen`,soil:`hlína`,essence:`XP`,diamond:`diamanty`},gR={wood:`dřeva`,stone:`kamene`,soil:`hlíny`,essence:`XP`,diamond:`diamantů`},_R={flame:`vyrábět a zlepšovat se u ohniště`,shrine:`probudit svatyni (přijdou strážci)`,chest:`otevřít truhlu`,boat:`nastoupit do lodi`,leave:`vystoupit z lodi`,button:`stisknout tlačítko`},vR={soil:`Hlína`,planks:`Prkna`,brick:`Cihly`,lantern:`Lucerna`,flame:`Ohniště`,brew:`Lektvar`},yR={axe:`Sekyra`,pick:`Krumpáč`,stoneSword:`Kamenný meč`,runeSword:`Runový meč`,golemBlade:`Golemův meč`},bR={tool:`kácí a kope`,weapon:`bojuje`},xR=e=>`zásah ${le[e]} (nástrojem ${le[0]})`,SR=e=>`kopeš o ${CR(e)} % rychleji než na začátku${e>2?` (dosud o ${CR(e-1)} %)`:``}`,CR=e=>Math.round((nt(e)-1)*100),wR=CR(2),TR={name:yR.golemBlade,effect:xR(3)},ER={stoneSword:{name:yR.stoneSword,effect:xR(1)},pick:{name:`Krumpáč`,effect:`kope a kácí aspoň dvakrát rychleji`},woodArmor:{name:`Dřevěná zbroj`,effect:`o čtvrtinu menší zranění`},runeSword:{name:yR.runeSword,effect:xR(2)},stoneArmor:{name:`Kamenná zbroj`,effect:`poloviční zranění`}},ez={health:{name:`Výdrž`,effect:`+20 zdraví`},strength:{name:`Síla`,effect:`o 15 % silnější zásah`},fitness:{name:`Kondice`,effect:`rychlejší hojení a častější úskok`},gathering:{name:`Sběr`,effect:`víc dřeva a větší šance na dva bloky místo jednoho`}},tz=e=>bt.find(t=>t.id===e).damage.join(`–`),nz={bolt:{name:`Střela`,effect:`zásah ${tz(`bolt`)}, nic nestojí`,color:`#ffe27a`},frost:{name:`Mráz`,effect:`zásah ${tz(`frost`)}, nepřítele zpomalí`,color:`#8fd8ff`},fire:{name:`Oheň`,effect:`zásah ${tz(`fire`)}, zraní i ty okolo`,color:`#ff7a3c`},wave:{name:`Vlna`,effect:`zásah ${tz(`wave`)} kolem tebe, odhodí a smete střely`,color:`#c79bff`}},rz={wood:(e,t)=>`Pokácej stromy a naber dřevo (${e}/${t})`,flame:()=>`Postav ohniště: vyber ho na opasku a polož ho`,sword:()=>`U ohniště si vyrob kamenný meč`,skill:()=>`Máš dost XP: u ohniště si zlepši první dovednost`,shrines:(e,t)=>`Najdi svatyně pod fialovou září a rozsviť je (${e}/${t})`,summon:()=>`Svatyně září. Probuď golema u oltáře v ruině`,golem:()=>`Poraz kamenného golema`,rematch:e=>`Golem poražen (${e}×). Za 20 XP ho vyzvi znovu: kdo je při tom ve hře, získá Golemův meč`},iz={shrine:{sign:`◆`,color:`#b48cff`},shrineLit:{sign:`◆`,color:`#ffdf8a`},altar:{sign:`▲`,color:`#54e0d0`},home:{sign:`●`,color:`#ff9a4c`},fallen:{sign:`✚`,color:`#ff6b6b`}},az={gamepad:{confirm:`A`,figure:`Y`,use:`Y`,place:`LT`,action:`X`,choose:`křížek ← →`,dodge:`RB`,block:`LB`,swap:`křížek ↑`,update:`křížek ↑`,news:`X`,close:`A`},keyboard:{confirm:`Enter`,figure:`P`,use:`F`,place:`pravé tlačítko`,action:`levé tlačítko`,choose:`kolečko / 1–9`,dodge:`Q`,block:`E`,swap:`Tab`,update:`R`,news:`N`,close:`Enter`}},oz={title:`Hráč`,lines:[`Prozkoumáváš ostrov, kácíš, kopeš a stavíš.`,`Bojuješ s nepřáteli a plníš úkoly vypravěče.`],go:`Hrát`},sz=[`Řekneš Claudovi, co postavit, a před hráči to vyroste.`,`Claude běží na počítači se serverem hry.`],cz={free:{title:`Vypravěč`,lines:[`Létáš nad ostrovem, hráči tě nevidí.`,...sz],go:`Chci vyprávět`},you:{title:`Vypravěč`,lines:[`Tenhle svět vyprávíš ty.`,...sz],go:`Pokračovat ve vyprávění`},taken:{title:`Vypravěč`,lines:[`Létá nad ostrovem a tvoří svět i úkoly, které hrajete.`,`V každém světě je jen jeden.`],go:`Vypravěč už tu je`},alone:{title:`Vypravěč`,lines:[`Sám můžeš ostrov jen prolétnout.`,`Stavět s Claudem jde ve společném světě.`],go:`Proletět ostrov`}},lz=`Potvrď: role je jedna a nejde předat`,uz={gamepad:{player:[[`levá páčka`,`chůze`],[`pravá páčka`,`rozhlížení`],[`A`,`skok`],[`stisk levé`,`běh`],[`X`,`sekat, kopat, bít`],[`LT`,`stavět, kouzlit`],[`křížek ↑`,`nástroj / meč`],[`Y`,`použít`],[`LB`,`štít`],[`RB`,`úskok`]],storyteller:[[`levá páčka`,`let`],[`pravá páčka`,`rozhlížení`],[`A`,`výš`],[`LB`,`níž`],[`LT`,`oddálit`],[`RT`,`přiblížit`],[`křížek ← →`,`nepřátelé`],[`RB`,`značka místa`],[`stisk pravé`,`kamera / postava`]]},keyboard:{player:[[`W A S D`,`chůze`],[`myš`,`rozhlížení`],[`mezerník`,`skok`],[`2× W`,`běh`],[`levé tl.`,`sekat, kopat, bít`],[`pravé tl.`,`stavět, kouzlit`],[`Tab`,`nástroj / meč`],[`F`,`použít`],[`E`,`štít`],[`Q`,`úskok`]],storyteller:[[`W A S D`,`let`],[`myš`,`rozhlížení`],[`mezerník`,`výš`],[`C`,`níž`],[`kolečko`,`oddálit, přiblížit`],[`2× W`,`rychleji`],[`1–9`,`nepřátelé`],[`M`,`značka místa`],[`V`,`kamera / postava`]]}},dz={gamepad:`<kbd>křížek / LS</kbd> vybrat · <kbd>A</kbd> % · <kbd>LB</kbd> <kbd>RB</kbd> jiná záložka · <kbd>Y</kbd> zavřít`,keyboard:`<kbd>klik</kbd> % · <kbd>Tab</kbd> jiná záložka · <kbd>Esc</kbd> zavřít`},fz={gamepad:`stisk RS`,keyboard:`V`},pz={gamepad:`křížek ← →`,keyboard:`M`},mz={...pz,gamepad:`LT, RT`},hz={gamepad:`<b>LS</b> letět · <b>RS</b> rozhlížet se · <b>A</b> výš · <b>LB</b> níž · <b>stisk LS</b> rychleji · <b>LT</b> oddálit · <b>RT</b> přiblížit · <b>RB</b> značka, podržet = smazat · <b>stisk RS</b> zpět do postavy`,keyboard:`<b>WASD</b> letět · <b>myš</b> rozhlížet se · <b>mezerník</b> výš · <b>C</b> níž · <b>2× W</b> nebo <b>Shift</b> rychleji · <b>kolečko</b> oddálit a přiblížit · <b>M</b> značka, podržet = smazat · <b>V</b> zpět do postavy`},gz={slime:`Sliz`,husk:`Nemrtvý`,wisp:`Bludička`,spitter:`Plivač`,knight:`Rytíř`,drake:`Dráček`,golem:`Golem`,shark:`Žralok`,nessie:`Nesska`},_z={1:`lehký`,2:`normální`,3:`těžký`},vz={gamepad:{kinds:`křížek ← →`,level:`křížek ↑`,count:`křížek ↓`,hint:`<b>X</b> umístit, držet = další · <b>Y</b> odebrat pod křížkem · <b>křížek ← →</b> jiný nebo nic v ruce`},keyboard:{kinds:`1–9`,level:`Q`,count:`E`,hint:`<b>levé tlačítko</b> umístit, držet = další · <b>pravé</b> odebrat pod křížkem · <b>stejné číslo</b> znovu = nic v ruce`}},yz={nowhere:`Tady není země, namiř na ni křížek`,full:`Ve světě už je 40 nepřátel, víc se jich nevejde`,golem:`Golem může být jen jeden`,nessie:`Nesska může být jen jedna`,crowded:`Tady pro ně není místo`,sea:`V okolí není žádná pevnina`,dry:`V okolí není dost hluboká voda`},bz={gamepad:`<b>LS</b> pohyb · <b>RS</b> kamera · <b>A</b> skok · <b>X / RT</b> bít, sekat, kopat · <b>křížek ↑</b> meč / nástroj · <b>LB</b> štít · <b>RB</b> úskok · <b>LT</b> stavět, kouzlit · <b>křížek ← →</b> co stavět a kouzlit · <b>Y</b> použít · <b>stisk LS</b> běh · <b>křížek ↓</b> tvoje postava`,keyboard:`<b>WASD</b> pohyb · <b>myš</b> kamera · <b>mezerník</b> skok · <b>levé tlačítko</b> bít, sekat, kopat · <b>Tab</b> meč / nástroj · <b>E</b> štít · <b>Q</b> úskok · <b>pravé tlačítko</b> stavět, kouzlit · <b>kolečko / číslice</b> co stavět a kouzlit · <b>F</b> použít · <b>2× W</b> a držet běh (nebo <b>Shift</b>) · <b>P</b> tvoje postava`};function xz(e){return Object.entries(e).map(([e,t])=>`<span class="cost"><i style="background:${mR[e]}"></i>${t}</span>`).join(` `)}function Sz(e,t){e.textContent!==t&&(e.textContent=t)}var Cz=new WeakMap;function wz(e,t){Cz.get(e)===t&&e.childNodes.length>0||(Cz.set(e,t),e.innerHTML=t)}var Tz=[{title:`Výroba`,verb:`Vyrobit`,entries:function(e){let t=ge.map((t,n)=>{let{id:r,cost:i}=t,a=_e(e,t),o=ge.find(({gear:e,level:n})=>e===t.gear&&n===t.level-1),s=a===`owned`?e[t.gear]>t.level?`máš lepší ✓`:Ez:a===`locked`?`nejdřív ${o?ER[o.id].name:`slabší`}`:eB(e,i);return{...ER[r],order:n+1,state:a,note:s,cost:a===`owned`||a===`locked`?null:i,rank:0}}),n=de(e,`weapon`)===`golemBlade`;return[...t,{...TR,order:0,state:n?`owned`:`locked`,note:n?Ez:`odměna za golema`,cost:null,rank:0}]}},{title:`Dovednosti`,verb:`Zlepšit`,entries:function(e){return we.map((t,n)=>{let r=L(e,t),i=e.skills[t],a=ge.length+n+1;if(r===null)return{...ez[t],order:a,state:`owned`,note:`nejvyšší ✓`,cost:null,rank:i};let o=eB(e,{essence:r});return{...ez[t],effect:`${ez[t].effect}, kopání +${wR} %`,order:a,state:o?`poor`:`ready`,note:o,cost:{essence:r},rank:i}})}},{title:`Kouzla`,verb:`Naučit`,entries:function(e){return xt.map((t,n)=>{let r=wt(e,t),i={essence:t.xp};return{...nz[t.id],order:ge.length+we.length+n+1,state:r,rank:0,note:r===`owned`?`umíš ✓`:eB(e,i),cost:r===`owned`?null:i}})}}],Ez=`máš ✓`;function eB(e,t){let n=Object.entries(t).filter(([t,n])=>e.inventory[t]<n).map(([t,n])=>`${Math.ceil(n-e.inventory[t])} ${gR[t]}`);return n.length>0?`chybí ${n.join(` a `)}`:``}var tB=e=>Tz.map(({entries:t})=>t(e)),nB=class{on;device=`keyboard`;root=document.getElementById(`crafting`);tabs;rows=this.root.querySelector(`main`);close=this.root.querySelector(`.close`);buttons=[...this.root.querySelectorAll(`header kbd`)];tab=0;chosen=0;player=null;constructor(e){this.on=e,this.tabs=Tz.map(({title:e},t)=>{let n=document.createElement(`button`);return n.type=`button`,n.tabIndex=-1,n.textContent=e,n.addEventListener(`click`,()=>this.showTab(t)),n}),this.root.querySelector(`nav`).replaceChildren(...this.tabs),this.root.addEventListener(`mousedown`,e=>e.stopPropagation()),this.root.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||e.movementX===0&&e.movementY===0)return;this.device=`keyboard`;let t=this.rowOf(e.target);t>=0&&this.choose(t)}),this.root.addEventListener(`click`,e=>{this.device=`keyboard`;let t=this.rowOf(e.target);t>=0?(this.choose(t),this.order()):(e.target===this.root||e.target===this.close)&&this.on.close(`mouse`)}),addEventListener(`keydown`,e=>this.onKey(e),{capture:!0})}get isOpen(){return!this.root.hidden}open(e,t){this.device=t,this.player=e,this.root.hidden=!1,this.showTab(0)}hide(){this.root.hidden=!0}update(e){this.player=e;let t=this.device===`gamepad`,{verb:n}=Tz[this.tab];this.root.classList.toggle(`pad`,t),this.tabs.forEach((e,t)=>e.classList.toggle(`chosen`,t===this.tab)),this.buttons.forEach(e=>{e.hidden=!t}),Sz(this.close,t?`Y ×`:`×`),Sz(this.root.querySelector(`.xp`),`${Math.floor(e.inventory.essence)} XP`),wz(this.root.querySelector(`footer`),dz[this.device].replace(`%`,n.toLowerCase()));let r=tB(e)[this.tab];for(;this.rows.children.length>r.length;)this.rows.lastElementChild.remove();for(;this.rows.children.length<r.length;){let e=document.createElement(`div`);e.innerHTML=`<b></b><small></small><span></span>`,this.rows.append(e)}r.forEach(({name:e,effect:r,state:i,note:a,cost:o,rank:s},c)=>{let l=this.rows.children[c],[u,d,f]=l.children,p=c===this.chosen;l.className=`recipe ${i}${p?` chosen`:``}`,wz(u,`${e}${s>0?` <em>${s}. úroveň</em>`:``}`),Sz(d,r),wz(f,[a&&`<span class="note">${a}</span>`,o&&xz(o),p&&i===`ready`&&`<strong>${t?`A&nbsp; `:``}${n}</strong>`].filter(Boolean).join(` `))})}steer(e){if((e.y!==0||e.tab!==0||e.confirm||e.erase||e.shuffle)&&(this.device=`gamepad`),e.shuffle)return this.on.close(`gamepad`);e.tab!==0&&this.showTab(this.tab+e.tab),e.y!==0&&this.choose(this.chosen+e.y),(e.confirm||e.erase)&&this.order()}onKey(e){if(!this.isOpen||e.ctrlKey||e.metaKey||e.altKey)return;e.stopImmediatePropagation();let{code:t,repeat:n}=e,r=t===`ArrowDown`||t===`KeyS`;if(r||t===`ArrowUp`||t===`KeyW`)this.choose(this.chosen+(r?1:-1));else if(t===`Tab`)n||this.showTab(this.tab+(e.shiftKey?-1:1));else if(t===`Enter`||t===`NumpadEnter`)n||this.order();else if(t===`Escape`||t===`KeyF`)n||this.on.close(`key`);else return;this.device=`keyboard`,e.preventDefault()}showTab(e){this.tab=(e+Tz.length)%Tz.length,this.chosen=0,this.rows.scrollTop=0,this.player&&this.update(this.player)}choose(e){let{length:t}=this.rows.children;this.chosen=(e+t)%t,this.rows.children[this.chosen]?.scrollIntoView({block:`nearest`})}order(){let e=this.player&&tB(this.player)[this.tab][this.chosen];if(e){if(e.state===`ready`)return this.on.order(e.order);this.rows.children[this.chosen].querySelector(`span`).animate({transform:[`none`,`translateX(-.3em)`,`translateX(.3em)`,`none`]},180)}}rowOf(e){let t=e.closest(`.recipe`);return t?[...this.rows.children].indexOf(t):-1}},rB=[`abcdefghij`,`klmnopqrst`,`uvwxyz0123`,`456789-_`],iB=[`áčďéěíňóřš`,`ťúůýžäöüôľ`,`ĺŕßåæøñçàè`,`456789-_`];function aB({capitals:e,accents:t}){let n=(t?iB:rB).map(t=>[...t].map(t=>{let n=e&&t!==`ß`?t.toUpperCase():t;return{type:`write`,text:n,label:n,span:1}}));return n[3].push({type:`write`,text:` `,label:`mezera`,span:2}),n.push([{type:`case`,label:e?`a b c`:`A B C`,span:2},{type:`accents`,label:t?`bez háčků`:`háčky, čárky`,span:3},{type:`erase`,label:`smazat`,span:2},{type:`done`,label:`hotovo`,span:3}]),n}function oB(e,{row:t,index:n},r,i){if(r!==0)return{row:t,index:(n+r+e[t].length)%e[t].length};if(i===0)return{row:t,index:n};let a=sB(e[t],n)+e[t][n].span/2,o=(t+i+e.length)%e.length;return{row:o,index:e[o].findIndex((t,n)=>a<sB(e[o],n)+t.span)}}var sB=(e,t)=>e.slice(0,t).reduce((e,t)=>e+t.span,0),cB={short:`krátké`,long:`dlouhé`,none:`žádné`},lB={none:`žádná`,straw:`slamák`,beanie:`kulich`,cap:`kšiltovka`,wizard:`kouzelnický klobouk`,crown:`koruna`,viking:`vikingská helma`},uB=[{part:`skin`,label:`Pleť`,options:gT},{part:`hair`,label:`Vlasy`,options:_T.map(e=>cB[e])},{part:`hairColor`,label:`Barva vlasů`,options:vT},{part:`hat`,label:`Čepice`,options:yT.map(e=>lB[e])},{part:`hatColor`,label:`Barva čepice`,options:bT},{part:`tunic`,label:`Tunika`,options:bT},{part:`cape`,label:`Plášť`,options:xT},{part:`trousers`,label:`Kalhoty`,options:bT}],dB=0,fB=uB.length+1,pB=uB.length+2,mB=uB.length+3,hB={gamepad:`<b>křížek</b> vybrat a změnit · <b>A</b> potvrdit · <b>Y</b> náhodně · <b>X</b> co je nového`,letters:`<b>křížek</b> pohyb · <b>A</b> napsat · <b>X</b> smazat · <b>Y</b> jiný nápad`,key:`Napiš jméno, zbytek myší nebo šipkami · <b>Enter</b> hotovo`},gB=class{callbacks;root=document.getElementById(`figure`);input=vB(`input`,``);rows=[];list=vB(`div`,`rows`);board=vB(`div`,`letters`);written=vB(`div`,`written`);keys=vB(`div`,`keys`);help=vB(`p`,``);look;name=``;suggested=!1;row=dB;device=`key`;letters=null;freshKey=!1;constructor(e){this.callbacks=e,this.input.maxLength=16,this.input.autocomplete=`off`,this.input.spellcheck=!1,this.input.setAttribute(`aria-label`,`Jméno`),this.input.addEventListener(`input`,e=>{e.isComposing||(this.name=this.input.value.replace(CT,``),this.suggested=!1,this.name!==this.input.value&&(this.input.value=this.name))}),this.addRow(`Jméno`,this.input);for(let[e,{label:t,options:n}]of uB.entries())this.addRow(t,this.choices(e,n));this.addButton(`Náhodně`,`shuffle`,()=>this.shuffle()),this.addButton(`Hotovo`,`done`,()=>this.finish(`mouse`)),this.board.append(this.written,this.keys);let t=vB(`div`,`panel`);t.append(vB(`h2`,``,`Tvoje postava`),this.list,this.board,this.help),this.root.append(t),addEventListener(`keydown`,e=>this.onKey(e))}get isOpen(){return!this.root.hidden}get isWriting(){return this.letters!==null}open({name:e,look:t},n,r){this.look={...t},this.name=this.input.value=e,this.suggested=n,this.letters=null,this.row=dB,this.device=r,this.freshKey=!1,this.root.hidden=!1,this.show(),r===`key`&&this.input.select()}steer(e){if(e.x!==0||e.y!==0||e.confirm||e.erase||e.shuffle){if(this.device=`gamepad`,this.letters)return this.steerLetters(this.letters,e);e.shuffle&&this.shuffle(),e.y!==0&&(this.row=_B(this.row+e.y,mB)),e.x!==0&&this.step(e.x),e.confirm?this.confirm():this.show()}}confirm(){if(this.row===pB)return this.finish(`gamepad`);if(this.row===fB)return this.shuffle();this.row===dB?(this.suggested&&(this.name=``),this.letters={page:{capitals:this.name===``,accents:!1},spot:{row:0,index:0}}):this.step(1),this.show()}steerLetters(e,t){let n=aB(e.page);e.spot=oB(n,oB(n,e.spot,t.x,0),0,t.y),t.shuffle&&this.suggest(tE()),t.erase&&this.erase(),t.confirm&&this.type(n[e.spot.row][e.spot.index]),this.show()}type(e){let{page:t}=this.letters;if(e.type===`write`){let n=(this.suggested?``:this.name)+e.text;if(n.length>16)return;this.name=n,this.suggested=!1,t.capitals=e.text===` `}else e.type===`case`?t.capitals=!t.capitals:e.type===`accents`?t.accents=!t.accents:e.type===`erase`?this.erase():(this.letters=null,wT(this.name)===``&&this.suggest(tE()),this.row=1)}erase(){this.name=this.suggested?``:[...this.name].slice(0,-1).join(``),this.suggested=!1,this.name===``&&(this.letters.page.capitals=!0)}suggest(e){this.name=e,this.suggested=!0}shuffle(){this.look=nE(),(this.suggested||this.name===``)&&this.suggest(tE()),this.callbacks.onLook({...this.look}),this.show()}step(e){let t=uB[this.row-1];t&&this.choose(t.part,_B(this.look[t.part]+e,ST[t.part]))}choose(e,t){this.look[e]=t,this.callbacks.onLook({...this.look}),this.show()}finish(e){let t=wT(this.name)||tE();this.input.blur(),this.root.hidden=!0,this.callbacks.onDone({name:t,look:{...this.look}},e)}onKey(e){if(this.isOpen&&!e.isComposing){if(e.repeat&&!this.freshKey)return e.preventDefault();if(this.freshKey=!0,!(e.ctrlKey||e.metaKey||e.altKey)){if(this.device=`key`,this.letters=null,e.key===`Enter`&&this.row===fB)this.shuffle();else if(e.key===`Enter`||e.key===`Escape`)return e.preventDefault(),this.finish(`key`);else if(e.key===`ArrowDown`||e.key===`ArrowUp`)this.row=_B(this.row+(e.key===`ArrowDown`?1:-1),mB);else if(this.row!==dB&&(e.key===`ArrowLeft`||e.key===`ArrowRight`))this.step(e.key===`ArrowLeft`?-1:1);else return this.show();e.preventDefault(),this.show()}}}show(){if(this.list.hidden=this.letters!==null,this.board.hidden=this.letters===null,this.help.innerHTML=this.letters?hB.letters:hB[this.device],this.letters)return this.showLetters(this.letters);this.input.value!==this.name&&(this.input.value=this.name),this.input.readOnly=this.device===`gamepad`,this.device===`key`&&this.row===dB?this.input.focus():this.input.blur(),this.rows.forEach((e,t)=>e.classList.toggle(`chosen`,t===this.row)),this.rows[this.row].scrollIntoView({block:`nearest`}),uB.forEach(({part:e,options:t},n)=>{let r=this.rows[n+1],i=t[this.look[e]];typeof i==`string`&&(r.querySelector(`b`).textContent=i),r.querySelectorAll(`i`).forEach((t,n)=>t.classList.toggle(`chosen`,n===this.look[e])),r.classList.toggle(`idle`,e===`hairColor`&&_T[this.look.hair]===`none`||e===`hatColor`&&yT[this.look.hat]===`none`)})}showLetters({page:e,spot:t}){this.written.textContent=this.name,this.written.classList.toggle(`idea`,this.suggested),this.keys.replaceChildren(...aB(e).flatMap((e,n)=>e.map((e,r)=>{let i=vB(`button`,n===t.row&&r===t.index?`chosen`:``,e.label);return i.style.gridColumn=`span ${e.span}`,i.addEventListener(`click`,()=>{this.letters.spot={row:n,index:r},this.type(e),this.show()}),i})))}choices(e,t){let{part:n}=uB[e],r=vB(`div`,`options`),i=(t,n)=>{let r=vB(`button`,`arrow`,t);return r.addEventListener(`click`,()=>{this.row=e+1,this.step(n)}),r},a=typeof t[0]==`string`?[vB(`b`,``)]:t.map((t,r)=>{let i=vB(`i`,t===null?`none`:``);return t!==null&&(i.style.background=`#${t.toString(16).padStart(6,`0`)}`),i.addEventListener(`click`,()=>{this.row=e+1,this.choose(n,r)}),i});return r.append(i(`◀`,-1),...a,i(`▶`,1)),r}addRow(e,t){let n=vB(`div`,`row`);n.append(vB(`span`,``,e),t),n.addEventListener(`mousedown`,()=>{this.device=`key`,this.row=this.rows.indexOf(n)}),this.rows.push(n),this.list.append(n)}addButton(e,t,n){let r=vB(`button`,`row ${t}`,e);r.addEventListener(`click`,n),this.rows.push(r),this.list.append(r)}},_B=(e,t)=>(e+t)%t;function vB(e,t,n=``){let r=document.createElement(e);return r.className=t,r.textContent=n,r instanceof HTMLButtonElement&&([r.type,r.tabIndex]=[`button`,-1]),r}var yB=10,bB=`#7a5230`,xB=(e,t,n)=>[[bB,7,12,2,3],[n,4.5,10.8,7,1.6],[e,6.2,1.8,3.6,9],[e,7.2,.6,1.6,1.4],[t,7.5,1.8,1,9]],SB={axe:[[bB,7.2,1,1.7,14],[`#c9d2da`,8.4,2,2.6,4.6],[`#eef3f6`,10.6,1.2,1.6,6.2]],pick:[[bB,7.2,2,1.7,13],[`#8b8f96`,4,1.4,8,2.4],[`#c9d2da`,1.6,2.6,3,1.9],[`#c9d2da`,11.4,2.6,3,1.9]],stoneSword:xB(`#a9b0b8`,`#e4e9ee`,`#e0b64a`),runeSword:xB(`#8a5cf0`,`#e3d3ff`,`#4b4f63`),golemBlade:xB(`#f0a92a`,`#fff2b8`,`#6f7680`)};function CB(e){return`<svg viewBox="0 0 16 16"><g transform="rotate(40 8 8)">${SB[e].map(([e,t,n,r,i])=>`<rect fill="${e}" x="${t}" y="${n}" width="${r}" height="${i}" rx=".4"/>`).join(``)}</g></svg>`}var wB=new Set([`Enter`,`NumpadEnter`,`Escape`,`Space`,`KeyN`]),TB=class{build;news;root=document.getElementById(`news`);version=this.root.querySelector(`p`);list=this.root.querySelector(`ol`);done=this.root.querySelector(`button`);onClose=()=>{};constructor(e,t){this.build=e,this.news=t,this.root.addEventListener(`mousedown`,e=>e.stopPropagation()),this.root.addEventListener(`click`,e=>{(e.target===this.root||e.target===this.done)&&this.close(`mouse`)}),addEventListener(`keydown`,e=>this.onKey(e),{capture:!0})}get isOpen(){return!this.root.hidden}open(e,t,n){this.onClose=n,this.version.textContent=`${t?`Vyšla verze ${t.build}, obnov hru. `:``}${this.build>0?`Máš verzi ${this.build}.`:EB(0)}`,this.list.replaceChildren(...(t?.news??[]).map(e=>eV(e,`po obnovení`)),...this.news.map(t=>eV(t,t.build>e?`nové`:``))),this.root.hidden=!1,this.list.scrollTop=0}setDevice(e){let t=`Zavřít (${az[e].close})`;this.done.textContent!==t&&(this.done.textContent=t)}steer(e){if(e.confirm||e.erase)return this.close(`gamepad`);e.y!==0&&this.scroll(e.y)}onKey(e){if(!(!this.isOpen||e.ctrlKey||e.metaKey||e.altKey)){if(e.stopImmediatePropagation(),e.code===`ArrowDown`||e.code===`ArrowUp`)this.scroll(e.code===`ArrowDown`?1:-1);else if(wB.has(e.code))e.repeat||this.close(`key`);else return;e.preventDefault()}}scroll(e){this.list.scrollBy({top:e*this.list.clientHeight*.3})}close(e){this.root.hidden=!0,this.onClose(e)}};function EB(e){return e>0?`Verze ${e}`:`Vývojová verze`}function eV({build:e,date:t,text:n},r){let i=document.createElement(`li`);i.classList.toggle(`fresh`,r!==``);let[,a,o]=t?.split(`-`).map(Number)??[],s=[`Verze ${e}`,n,[r,o?`${o}. ${a}.`:``].filter(Boolean).join(` · `)];return i.append(...[`b`,`span`,`small`].map((e,t)=>{let n=document.createElement(e);return n.textContent=s[t],n})),i}var tV={start:``,resume:`Pauza – pokračuj libovolným tlačítkem`,resumeOnline:`Svět běží dál – vrať se libovolným tlačítkem`,connecting:`Připojuji se do společného světa…`,waitForServer:`Společný svět se právě aktualizuje…`,waitForPage:`Nová verze hry se právě nahrává…`,refresh:`Je tu nová verze hry – obnov ji libovolným tlačítkem`,returning:`Vracím se do hry…`,click:`Klikni pro pokračování`},nV=e=>document.getElementById(e),rV=(e,t)=>e.querySelector(t),iV=Math.PI*.9,aV=[[`S`,0],[`V`,-Math.PI/2],[`J`,Math.PI],[`Z`,Math.PI/2]],oV=class{overlay=nV(`overlay`);prompt=nV(`prompt`);mode=nV(`mode`);notice=nV(`notice`);alone=nV(`alone`);fps=nV(`fps`);hint=nV(`hint`);counts={wood:nV(`wood`),stone:nV(`stone`),soil:nV(`soil`),essence:nV(`essence`),diamond:nV(`diamond`)};health=nV(`health`);boss=nV(`boss`);goal=nV(`goal`);offer=nV(`offer`);story=nV(`story`);storyTimer=0;toast=nV(`toast`);hurt=nV(`hurt`);melt=nV(`melt`);down=nV(`down`);compass=nV(`compass`);slots;hands;spells;energy=nV(`energy`);marks=[];openFigure=nV(`open-figure`);openNews=nV(`open-news`);storyteller=nV(`storyteller`);volume=nV(`volume`);loudness=1;flight=nV(`flight`);foes=null;ownName=``;role=`taken`;flying=!1;confirmingRole=!1;hurtLeft=0;gain=nV(`gain`);lastXp=null;gained=0;gainLeft=0;toastLeft=0;device=null;constructor(){this.slots=cE.map((e,t)=>{let n=document.createElement(`div`);n.className=`slot`;let r=e.block===null?0x9fe8ff:f2[e.block].color;return n.innerHTML=`<kbd>${t+1}</kbd><i style="background:${sV(r)}"></i>${vR[e.id]}<small>${xz(e.cost)}</small>`,n}),nV(`pieces`).replaceChildren(...this.slots);let e=()=>{let e=document.createElement(`div`);return e.className=`slot`,e};this.hands={tool:e(),weapon:e()},nV(`hands`).replaceChildren(this.hands.tool,this.hands.weapon),this.spells=bt.map(({id:e,energy:t},n)=>{let r=document.createElement(`div`);return r.className=`slot`,r.innerHTML=`<kbd>${(cE.length+n+1)%10}</kbd><i style="background:${nz[e].color}"></i>${nz[e].name}<small>${t||`zdarma`}</small>`,r}),nV(`spells`).replaceChildren(...this.spells)}showOverlay(e){this.prompt.textContent=tV[e],document.body.classList.remove(`playing`),document.body.classList.toggle(`starting`,e===`start`),this.confirmingRole=!1,this.showRole(),this.setVolume(this.loudness),this.overlay.hidden=!1}hideOverlay(e=!0){document.body.classList.toggle(`playing`,e),document.body.classList.remove(`starting`),this.overlay.hidden=!0}get atStart(){return document.body.classList.contains(`starting`)}confirmRole(){return this.confirmingRole?!0:(this.confirmingRole=!0,this.showRole(),!1)}setDevice(e){if(e===this.device)return;this.device=e;let{kinds:t,level:n,count:r}=vz[e],i=[t,n,r];this.flight.querySelectorAll(`h2 kbd`).forEach((e,t)=>Sz(e,i[t])),Sz(rV(nV(`hand`),`kbd`),az[e].swap),Sz(rV(nV(`build`),`kbd`),az[e].choose),Sz(rV(nV(`magic`),`kbd`),az[e].place),this.showHint(),this.openNews.textContent=`${EB(105)} · co je nového (${az[e].news})`,this.showOwnName(),this.showRole(),this.setVolume(this.loudness)}setRole(e,t){(e!==this.role||t!==this.flying)&&(this.role=e,this.flying=t,document.body.classList.toggle(`flying`,t),this.showHint(),this.showRole())}showFoes(e,t,n){if(!this.foes){let t=n(),r=(e,t)=>{let n=t.map(e=>{let t=document.createElement(`div`);return t.className=`slot`,t.innerHTML=e,t});return nV(e).replaceChildren(...n),n};this.foes={kinds:r(`foe-kinds`,e.kinds.map((e,n)=>`<kbd>${n+1}</kbd><img src="${t[n]}" alt="">${gz[e]}`)),levels:r(`foe-levels`,ws.map(e=>`<i style="background:${sV(Ts[e])}"></i>${_z[e]}`)),counts:r(`foe-counts`,iu.map(String))}}this.foes.kinds.forEach((t,n)=>t.classList.toggle(`chosen`,n===e.chosen)),this.foes.levels.forEach((t,n)=>t.classList.toggle(`chosen`,ws[n]===e.level)),this.foes.counts.forEach((t,n)=>t.classList.toggle(`chosen`,iu[n]===e.count));let r=this.device??`keyboard`,i=rV(this.flight,`p`);i.classList.toggle(`refused`,!!t?.refused),Sz(rV(i,`b`),t?``:`Kamera vypravěče`),wz(rV(i,`span`),t?t.refused?yz[t.refused]:vz[r].hint:hz[r])}onStoryteller(e){this.storyteller.addEventListener(`click`,t=>{t.detail<=1&&e()})}setVolume(e){this.loudness=e;let t=e===0?`Zvuk vypnutý`:`Zvuk ${Math.round(e*100)} %`,n=this.device??`keyboard`;this.volume.querySelectorAll(`button`)[1].textContent=`${t} (${(this.atStart?mz:pz)[n]})`}onVolume(e,t){let[n,r,i]=this.volume.querySelectorAll(`button`);n.addEventListener(`click`,()=>e(-1)),r.addEventListener(`click`,t),i.addEventListener(`click`,()=>e(1))}showHint(){this.hint.innerHTML=(this.flying?hz:bz)[this.device??`keyboard`]}showRole(){if(!this.device)return;if(this.storyteller.hidden=!1,this.storyteller.classList.toggle(`taken`,this.role===`taken`),this.role===`taken`){this.storyteller.textContent=`Vypravěč už tu je`;return}let e=fz[this.device],t=this.role===`free`?this.confirmingRole?lz:`Chci být vypravěč`:this.flying?`Zpět do postavy`:`Kamera vypravěče`;this.storyteller.textContent=`${t} (${e})`}setOwnName(e){this.ownName=e,this.showOwnName()}onOpenFigure(e){this.openFigure.addEventListener(`click`,e)}onOpenNews(e){this.openNews.addEventListener(`click`,e)}showOwnName(){let e=document.createElement(`kbd`);e.dataset.button=e.textContent=az[this.device??`keyboard`].figure,this.openFigure.replaceChildren(e,` ${this.ownName?`${this.ownName}: `:``}jméno a vzhled`)}get saying(){return this.toastLeft>0}update(e,t,n,r,i,a){for(let e of Object.keys(this.counts))Sz(this.counts[e],String(t.inventory[e]));rV(this.health,`i`).style.width=`${t.health/R(t)*100}%`,Sz(rV(this.health,`b`),`${Math.ceil(t.health)} / ${R(t)} · úroveň ${Ee(t)}`),this.health.classList.toggle(`warm`,t.warm),this.slots.forEach((e,n)=>{e.classList.toggle(`chosen`,n===r.slot),e.classList.toggle(`poor`,!ve(t,cE[n].cost))}),this.spells.forEach((e,n)=>{e.hidden=!t.spells.includes(bt[n].id),e.classList.toggle(`chosen`,cE.length+n===r.slot),e.classList.toggle(`poor`,!Tt(t,bt[n]))}),rV(this.energy,`i`).style.width=`${t.energy/100*100}%`;for(let e of[`tool`,`weapon`]){let n=this.hands[e],r=e===`weapon`&&t.weapon===0;n.classList.toggle(`chosen`,e===t.hand),n.classList.toggle(`poor`,r);let i=de(t,e);wz(n,r?`${CB(`stoneSword`)}Bez meče<small>vyrob u ohniště</small>`:`${CB(i)}${yR[i]}<small>${bR[e]}</small>`)}let o=na(e,t);if(this.boss.hidden=!o,o){Sz(rV(this.boss,`b`),sc(o).name??`Kamenný golem`);let{style:e}=rV(this.boss,`.bar i`);e.width=`${o.health/o.maxHealth*100}%`,e.background=sV(Ts[o.level??2])}let{story:s,clock:c}=e.adventure,{id:l,done:u,total:d}=function(e,t){let{shrines:n,mobs:r,bossesDefeated:i}=e.adventure,a=(e,t=0,n=1)=>({id:e,done:t,total:n});if(r.some(e=>e.kind===`golem`&&e.action!==`asleep`))return a(`golem`);if(t.home===null)return t.inventory.wood<yB?a(`wood`,t.inventory.wood,yB):a(`flame`);if(t.weapon===0)return a(`sword`);let o=L(t,`health`);if(Ee(t)===1&&o!==null&&t.inventory.essence>=o)return a(`skill`);let s=bP(e);return s<n.length?a(`shrines`,s,n.length):i===0?a(`summon`):a(`rematch`,i,i)}(e,t);if(Sz(rV(this.goal,`small`),`Den ${ir(c)}${rr(c)?` · noc`:``}${s?` · úkol vypravěče`:``}`),Sz(rV(this.goal,`span`),s??rz[l](u,d)),this.down.hidden=t.respawnIn<=0,!this.down.hidden){let e=t.checkpoint===null?t.home?`u ohniště`:`na začátku`:`na checkpointu`,{use:n}=az[this.device??`keyboard`];wz(rV(this.down,`span`),t.rescue>0?`Kamarád tě zvedá…`:t.helpLeft>0?`Kamarád tě může zvednout ještě ${Math.ceil(t.helpLeft)} s<small><b>${n}</b> nečekat a vstát ${e} (za půlku XP)</small>`:`Vstaneš ${e} za ${Math.ceil(t.respawnIn)} s`)}this.updateGain(t.inventory.essence,a),this.updateOffer(e,t,n,r),this.updateCompass(e,t,n,i),this.hurtLeft=Math.max(0,this.hurtLeft-a),this.hurt.style.opacity=String(Math.max(this.hurtLeft/.5,t.health<25&&t.respawnIn<=0?.35:0)),this.toastLeft-=a,this.toast.classList.toggle(`shown`,this.toastLeft>0)}coverWithLava(e){this.melt.hidden=!e}flashHurt(){this.hurtLeft=.5}say(e,t=``,n=3){if(this.toast.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,this.toast.append(e)}this.toastLeft=n}setMode(e){Sz(this.mode,e)}setAlone(e){this.alone.hidden=e===null,Sz(rV(this.alone,`small`),e??``)}setNotice(e){Sz(this.notice,e),this.notice.hidden=e===``}tell(e){this.story.textContent=e,this.story.hidden=!1,clearTimeout(this.storyTimer),this.storyTimer=window.setTimeout(()=>this.story.hidden=!0,5e3+e.length*60)}found(e){let t=Object.keys(e).map(t=>`${hR[t]} +${e[t]}`);this.say(t.length>0?`V truhle`:`Truhla je prázdná`,t.join(`, `))}setStats(e){this.fps.textContent=e}showError(e){this.prompt.textContent=e,this.overlay.hidden=!1}updateGain(e,t){let n=e-(this.lastXp??e);this.lastXp=e,this.gainLeft-=t,n>0&&(this.gained=n+(this.gainLeft>0?this.gained:0),this.gainLeft=1.6,Sz(this.gain,`+${this.gained} XP`)),this.gain.classList.toggle(`shown`,this.gainLeft>0)}updateOffer(e,t,n,r){let{use:i}=az[this.device??`keyboard`],a=dt(t,n);if(a){this.offer.hidden=!1;let e=a.rescue>0?` ${Math.min(99,Math.round(a.rescue/at*100))} %`:``;return function(e,t,n){let r=document.createElement(`span`);r.textContent=n,wz(e,`<b>${t}</b> ${r.innerHTML}`)}(this.offer,`drž ${i}`,`zvednout: ${a.name||`kamarád`}${e}`)}let o=r.menuOpen?null:TI(e,t);if(this.offer.hidden=!o,!o)return;let s=o.type===`altar`?o.missing===null?`probudit golema`:null:_R[o.type];s?wz(this.offer,`<b>${i}</b> ${s}`):wz(this.offer,o.type===`altar`&&o.missing===`essence`?`Oltář chce 20 XP`:`Oltář spí, dokud nesvítí všechny svatyně`)}updateCompass(e,t,n,r){let i=[...aV.map(([e,t])=>({sign:e,angle:t,color:`rgb(255 255 255 / .55)`,distance:null})),...[...function(e,t){let{shrines:n,altar:r}=e.adventure,i=n.map(({x:e,y:t,z:n,state:r})=>({x:e,y:t,z:n,kind:r===`lit`?`shrineLit`:`shrine`}));return i.push({...r,kind:`altar`}),t.home&&i.push({...t.home,kind:`home`}),i}(e,t),...n.filter(e=>e.down&&e.id!==t.id).map(({x:e,z:t})=>({kind:`fallen`,x:e,z:t}))].map(({kind:e,x:n,z:r})=>{let i=n+.5-t.x,a=r+.5-t.z;return{...iz[e],angle:Math.atan2(-i,-a),distance:Math.round(Math.hypot(i,a))}})];for(;this.marks.length<i.length;){let e=document.createElement(`span`);this.marks.push(e),this.compass.append(e)}this.marks.forEach((e,t)=>{let n=i[t],a=n?Math.atan2(Math.sin(r-n.angle),Math.cos(r-n.angle)):1/0,o=e=>Math.abs(Math.atan2(Math.sin(e.angle-n.angle),Math.cos(e.angle-n.angle)));if(e.hidden=n?.distance===null&&i.some(e=>e.distance!==null&&o(e)<.14)||Math.abs(a)>iV/2,e.hidden)return;e.style.left=`${50+a/iV*100}%`,e.style.color=n.color;let s=i.some(e=>e!==n&&e.distance!==null&&n.distance!==null&&e.distance<n.distance&&o(e)<.3);wz(e,n.distance===null||s?n.sign:`${n.sign}<small> ${n.distance}</small>`)})}},sV=e=>`#${e.toString(16).padStart(6,`0`)}`,cV=/^(Key|Digit|Numpad|Arrow|Space|Enter|Tab|Escape|Backspace)/;async function lV(){let e=document.getElementById(`mobile`);e.hidden=!1,await new Promise(e=>{let t=({code:e})=>{cV.test(e)&&i()},n=!1,r=setInterval(()=>{let e=navigator.getGamepads?.().some(e=>e?.buttons.some(e=>e.pressed))??!1;n&&!e&&i(),n=e},30),i=()=>{removeEventListener(`keydown`,t),clearInterval(r),e()};addEventListener(`keydown`,t)}),e.hidden=!0}var uV=class{chosen=`player`;confirming=!1;role=`taken`;alone=!1;moved=!1;update(e,t){(e!==this.role||t!==this.alone)&&(this.role=e,this.alone=t,this.confirming=!1,e===`taken`?this.chosen=`player`:e===`you`&&!t&&!this.moved&&(this.chosen=`storyteller`))}move(e){(e!==`storyteller`||this.role!==`taken`)&&(e!==this.chosen&&(this.confirming=!1),this.chosen=e,this.moved=!0)}confirm(){return this.chosen===`storyteller`&&this.role===`free`&&!this.alone&&!this.confirming?(this.confirming=!0,null):this.chosen}pick(e){return e===`storyteller`&&this.role===`taken`?null:(this.move(e),this.confirm())}},dV={player:`<svg viewBox="0 0 16 16"><path fill="#7a4a26" d="M4 1h8v3H4z"/><path fill="#e8b48c" d="M4 4h8v4H4z"/><path fill="#1c2630" d="M5 5h1.4v1.6H5zM9.6 5H11v1.6H9.6z"/><path fill="#3a72b5" d="M3 8h10v5H3z"/><path fill="#ffd76a" d="M3 11.6h10v1H3z"/><path fill="#5b4030" d="M4 13h3.4v3H4zM8.6 13H12v3H8.6z"/></svg>`,storyteller:`<svg viewBox="0 0 16 16"><path fill="#ffd76a" d="M7.3 0h1.4v2.6H7.3zM3 1.6l1-1 1.7 1.7-1 1zM13 1.6l-1-1-1.7 1.7 1 1z"/><path fill="#8fd16a" d="M8 4l6 3-6 3-6-3z"/><path fill="#8a5f3c" d="M2 7l6 3v5.6l-6-3z"/><path fill="#684428" d="M14 7l-6 3v5.6l6-3z"/><path fill="#6fae45" d="M2 7l6 3v1.4L2 8.4zM14 7l-6 3v1.4l6-3z"/></svg>`},fV=class{onStart;cards={player:document.getElementById(`as-player`),storyteller:document.getElementById(`as-storyteller`)};basics=document.getElementById(`basics`);choice=new uV;constructor(e){this.onStart=e;for(let e of[`player`,`storyteller`])this.cards[e].addEventListener(`click`,t=>{t.detail<=1&&this.start(this.choice.pick(e),`mouse`)})}show(e,t,n){this.choice.update(e,t);let{chosen:r,confirming:i}=this.choice,a=cz[e!==`taken`&&t?`alone`:e];this.fill(`player`,oz,n),this.fill(`storyteller`,i?{...a,go:lz}:a,n),this.cards.storyteller.classList.toggle(`taken`,e===`taken`),wz(this.basics,uz[n][r].map(([e,t])=>`<span>${pV(e)} ${t}</span>`).join(``))}steer(e,t){let n=e||(t?.meaning===`left`?-1:+(t?.meaning===`right`));n!==0&&this.choice.move(n<0?`player`:`storyteller`),t?.meaning===`confirm`?this.start(this.choice.confirm(),t.device):t?.meaning===`camera`&&this.start(this.choice.pick(`storyteller`),t.device)}start(e,t){e&&this.onStart(e,t)}fill(e,{title:t,lines:n,go:r},i){let a=this.choice.chosen===e;this.cards[e].classList.toggle(`chosen`,a),wz(this.cards[e],`${dV[e]}<b>${t}</b><span>${n.map(e=>`<span>${e}</span>`).join(``)}</span><i>${a?`${pV(az[i].confirm)} `:``}${r}</i>`)}},pV=e=>`<kbd data-button="${e}">${e}</kbd>`,mV=12,hV=3,gV=class{bar=document.getElementById(`update`);text=this.bar.querySelector(`p`);news=this.bar.querySelector(`ul`);progress=this.bar.querySelector(`i`);build=0;newsLeft=0;shownText=``;constructor(e){this.bar.addEventListener(`mousedown`,e=>e.stopPropagation()),this.bar.addEventListener(`click`,e)}show(e,t,n,r,i,a){if(this.bar.hidden=!e,!e)return;if(e.build!==this.build){this.build=e.build,this.newsLeft=mV;let t=e.news.map(e=>e.text);t.length>hV&&t.splice(hV,1/0,`a další`),this.news.replaceChildren(...t.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t}))}n&&!a&&(this.newsLeft-=i),this.news.hidden=e.news.length===0||n&&this.newsLeft<=0;let o=`<b>Nová verze</b> · podrž <kbd>${az[t].update}</kbd> ${!n&&t===`keyboard`?`nebo klikni sem`:`a obnov`}`;o!==this.shownText&&(this.text.innerHTML=this.shownText=o),this.progress.style.transform=`scaleX(${r})`}},_V=12e4,vV=15e3,yV=1e3,bV=class{build;load;update=null;checkedAt=-1/0;constructor(e,t=xV){this.build=e,this.load=t}tick(e,t){e-this.checkedAt<(t?vV:_V)||(this.checkedAt=e,this.load().then(e=>this.update=function(e,t){return typeof e?.build!=`number`||typeof e.protocol!=`number`||!Array.isArray(e.news)||e.build<=t?null:{build:e.build,protocol:e.protocol,news:e.news.filter(e=>e.build>t)}}(e,this.build)??this.update,()=>{}))}};async function xV(){return(await fetch(`version.json`,{cache:`no-store`})).json()}var SV=class{since=null;progress(e,t){return e?this.since??=t:this.since=null,this.since===null?0:Math.min(1,(t-this.since)/yV)}},CV=`voxel-isle.refreshed`,wV=class{reload;storage;constructor(e,t=()=>sessionStorage){this.reload=e,this.storage=t}to(e){try{let t=this.storage();if(t.getItem(CV)===String(e))return!1;t.setItem(CV,String(e))}catch{return!1}return this.reload(),!0}},TV={ahead:[`waitForServer`,`Server se brzy aktualizuje. Pak tě připojím sám`],outdated:[`waitForPage`,`Počkej chvilku, hra se obnoví sama`],refresh:[`refresh`,`Společný svět už má novější verzi než tahle stránka`]},EV=class{hud;updates=new bV(105);refresh=new wV(()=>location.reload());isOffered=!1;constructor(e){this.hud=e}show(e){e===`outdated`&&this.updates.tick(performance.now(),!0);let{update:t}=this.updates,n=e===`outdated`&&t!==null&&!this.refresh.to(t.build),[r,i]=TV[n?`refresh`:e];this.hud.showOverlay(r),this.hud.setMode(i),n&&!this.isOffered&&function(){let e=()=>location.reload();addEventListener(`keydown`,e),addEventListener(`pointerdown`,e);let t=!0;setInterval(()=>{let n=navigator.getGamepads().some(e=>e?.buttons.some(({pressed:e})=>e));n&&!t&&e(),t=n},50)}(),this.isOffered||=n}},eH=`modulepreload`,tH={},nH={},rH=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},iH=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return rH(tH,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?nH[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:eH,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete nH[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(nH[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},aH=new URLSearchParams(location.search),oH={unreachable:`Server teď neběží – hraješ sám. Až naběhne, přepnu tě do společného světa`,full:`Společný svět je plný – hraješ sám. Až se uvolní místo, přepnu tě tam`,outdated:`Tahle verze hry je starší než server a nejde s ním dohromady – obnov hru. Teď hraješ sám`,ahead:`Server má ještě starší verzi hry a tahle s ním nejde dohromady – teď hraješ sám, přepnu tě, až ji dostane`},sH={unreachable:`server neběží, připojím tě sám`,full:`společný svět je plný, připojím tě sám`,outdated:`server má novější verzi, obnov hru`,ahead:`server se aktualizuje, připojím tě sám`};function cH(e,t,n){let r=document.querySelector(`canvas`),i=new ne,o=new ie,s=new O,l=new tp(r),u=new lp(aH.get(`quality`)),d=n instanceof iR?n:null,f=d?null:dL.open(Number(aH.get(`seed`))||7,aH.has(`new`));f?.session.setEnemies(aH.get(`enemies`)===`none`?`none`:`wild`);let p=d?.session??f.session,m=new _P(r,p,{onFootstep:e=>{i.loudness=s.hearStep(e,rt()),i.footstep()},onTreeLanded:(e,t)=>{let n=k({x:e,y:nt().y,z:t},nt());i.loudness=n,i.treeLanded(),h&&n>.3&&l.gamepad.rumble(.8*n,260)}});m.setQuality(u.level),m.sight=function(e){if(e===`off`)return mC;let t=Number(e);return t>0?{full:t,gone:t+a.gone-a.full}:a}(aH.get(`view`)),aH.has(`time`)&&(m.hour=Number(aH.get(`time`)));let h=!1,g=!1,v=!1,y=0,b=-.12,x=performance.now(),S=0,C=x,w=!1,T=0,E=!1,D=1,A=0,j=new nB({order:e=>{A=e},close:L}),ee={tool:1,weapon:cE.length},M=`tool`,te=!1,re=!1,N=null,ae=new cu(Cs),oe=new du,P=!1,F=!1,se=new bV(105),ce=new SV,le=new gV(ft),ue=!1,de=new TB(105,[{build:105,date:`2026-12-30`,text:`Když vyjde nová verze a hraje se, dvě minuty předem uvidíš, že se svět restartuje. O nic nepřijdeš.`},{build:104,date:`2026-12-30`,text:`Úvodní obrazovka vysvětlí hru, ovládání i role a hru spustí Enter, A nebo klik na kartu`},{build:104,date:`2026-12-30`,text:`Roli vypravěče je potřeba potvrdit druhým stiskem a obsazená role hlásí „Vypravěč už tu je“`},{build:102,date:`2026-12-30`,text:`Na adrese hry s ?mereni na konci si hra sama změří, jak na tvém počítači nebo Xboxu běží.`},{build:101,date:`2026-12-30`,text:`Velký houf nepřátel už hru tolik nezpomalí.`},{build:100,date:`2026-12-30`,text:`Malý drak se teď jmenuje Dráček`},{build:99,date:`2026-12-30`,text:`Láva pálí víc: první dva zásahy přežiješ, třetí tě zabije a léčení nepomůže. Drž skok a vyskoč ven.`},{build:98,date:`2026-12-30`,text:`Kopání a rány už neznějí pořád dokola: co je daleko, není slyšet, a co se opakuje bez konce, utichne`},{build:98,date:`2026-12-30`,text:`V pauze jde nastavit hlasitost (− a +, na ovladači křížek ← →) a klávesou M zvuk kdykoli vypnout`},{build:97,date:`2026-12-30`,text:`Checkpointy jsou vypnuté: nikoho už nevracejí, kdo spadne, vyšplhá zpátky sám, a po smrti vstaneš u ohniště.`},{build:95,date:`2026-12-30`,text:`S každou úrovní kopeš i kácíš rychleji, na nejvyšší dvakrát. Hra u nové úrovně napíše, o kolik.`},{build:94,date:`2026-12-30`,text:`Krumpáč opravdu zrychlí kopání i kácení: každý blok jde aspoň dvakrát rychleji, kámen třikrát. Kdo už ho má, nemusí nic dělat.`},{build:94,date:`2026-12-30`,text:`Po zlepšení dovednosti hra napíše, co přesně dělá.`},{build:93,date:`2026-12-30`,text:`Po oživení ti 3 vteřiny nic neublíží, postava přitom září. Skončí to, jakmile sám zaútočíš.`},{build:92,date:`2026-12-30`,text:`Vypravěč si klávesou M (na ovladači RB) položí značku, a Claude pak staví přesně na ní.`},{build:91,date:`2026-12-30`,text:`Golemův meč je slabší (zásah 36 místo 46), pořád je ale nejlepší`},{build:91,date:`2026-12-30`,text:`Nemrtví, plivači, rytíři a draci vydrží víc ran`},{build:90,date:`2026-12-30`,text:`Kdo plave déle než 10 až 20 vteřin, po tom jdou žraloci`},{build:90,date:`2026-12-30`,text:`Po minutě ve vodě se vynoří Loch Nesska a háže kostky všemi chapadly`},{build:90,date:`2026-12-30`,text:`Vypravěč umí žraloka i Nessku umístit do vody a jejich objevování vypnout`}]),fe=new pR(105,[{build:105,date:`2026-12-30`,text:`Když vyjde nová verze a hraje se, dvě minuty předem uvidíš, že se svět restartuje. O nic nepřijdeš.`},{build:104,date:`2026-12-30`,text:`Úvodní obrazovka vysvětlí hru, ovládání i role a hru spustí Enter, A nebo klik na kartu`},{build:104,date:`2026-12-30`,text:`Roli vypravěče je potřeba potvrdit druhým stiskem a obsazená role hlásí „Vypravěč už tu je“`},{build:102,date:`2026-12-30`,text:`Na adrese hry s ?mereni na konci si hra sama změří, jak na tvém počítači nebo Xboxu běží.`},{build:101,date:`2026-12-30`,text:`Velký houf nepřátel už hru tolik nezpomalí.`},{build:100,date:`2026-12-30`,text:`Malý drak se teď jmenuje Dráček`},{build:99,date:`2026-12-30`,text:`Láva pálí víc: první dva zásahy přežiješ, třetí tě zabije a léčení nepomůže. Drž skok a vyskoč ven.`},{build:98,date:`2026-12-30`,text:`Kopání a rány už neznějí pořád dokola: co je daleko, není slyšet, a co se opakuje bez konce, utichne`},{build:98,date:`2026-12-30`,text:`V pauze jde nastavit hlasitost (− a +, na ovladači křížek ← →) a klávesou M zvuk kdykoli vypnout`},{build:97,date:`2026-12-30`,text:`Checkpointy jsou vypnuté: nikoho už nevracejí, kdo spadne, vyšplhá zpátky sám, a po smrti vstaneš u ohniště.`},{build:95,date:`2026-12-30`,text:`S každou úrovní kopeš i kácíš rychleji, na nejvyšší dvakrát. Hra u nové úrovně napíše, o kolik.`},{build:94,date:`2026-12-30`,text:`Krumpáč opravdu zrychlí kopání i kácení: každý blok jde aspoň dvakrát rychleji, kámen třikrát. Kdo už ho má, nemusí nic dělat.`},{build:94,date:`2026-12-30`,text:`Po zlepšení dovednosti hra napíše, co přesně dělá.`},{build:93,date:`2026-12-30`,text:`Po oživení ti 3 vteřiny nic neublíží, postava přitom září. Skončí to, jakmile sám zaútočíš.`},{build:92,date:`2026-12-30`,text:`Vypravěč si klávesou M (na ovladači RB) položí značku, a Claude pak staví přesně na ní.`},{build:91,date:`2026-12-30`,text:`Golemův meč je slabší (zásah 36 místo 46), pořád je ale nejlepší`},{build:91,date:`2026-12-30`,text:`Nemrtví, plivači, rytíři a draci vydrží víc ran`},{build:90,date:`2026-12-30`,text:`Kdo plave déle než 10 až 20 vteřin, po tom jdou žraloci`},{build:90,date:`2026-12-30`,text:`Po minutě ve vodě se vynoří Loch Nesska a háže kostky všemi chapadly`},{build:90,date:`2026-12-30`,text:`Vypravěč umí žraloka i Nessku umístit do vody a jejich objevování vypnout`}],t.chosen),pe=new Map,me=[],he=typeof n==`string`?new lR(n,()=>iR.join(aH.get(`server`),()=>t.shown,()=>(f.save(),p.state)),()=>!document.hidden,function(t){d=t,p=t.session,f=null,N=null,P=!1,j.isOpen&&L(l.device===`gamepad`?`gamepad`:`key`),m.switchTo(p),e.setAlone(null),g&&!h&&!ge.isOpen&&!de.isOpen&&e.showOverlay(`resumeOnline`),e.say(`Jsi ve společném světě`,`svět, kde jsi hrál sám, zůstal uložený v tomhle prohlížeči`,5)}):null,ge=new gB({onLook:e=>p.setProfile({...t.shown,look:e}),onDone(n,r){t.profile=n,t.save(),p.setProfile(t.shown),e.setOwnName(n.name),m.setPortrait(!1),l.keyboard.enabled=!0,g||v?be(r):e.showOverlay(`start`)}}),_e=new fV((e,n)=>{if(!w){if(e===`storyteller`){if(p.storyteller===`free`&&d&&!d.connected)return;R()}v=!0,t.chosen?be(n):ve(n)}});function ve(n){h=!1,j.hide(),f?.save(),xd(),l.keyboard.enabled=!1,l.keyboard.reset(),l.gamepad.ignoreUntilReleased(),Se(),e.hideOverlay(!1),m.setPortrait(!0),ge.open(t.profile,!t.chosen,n===`gamepad`?`gamepad`:`key`)}function ye(){let t=h;h=!1,Se(),t&&(j.hide(),f?.save(),e.hideOverlay(!1)),l.keyboard.reset(),l.gamepad.ignoreUntilReleased(),de.open(fe.since,pt(),e=>{fe.markSeen(),t&&be(e)})}function be(t){if(t===`gamepad`||l.keyboard.locked)return Ce(t);if(w)return;w=!0;let n=++T;setTimeout(()=>{n===T&&w&&e.showOverlay(`returning`)},150),l.keyboard.lock().then(e=>{n===T&&(w=!1,e===`refused`&&!E?I():e!==`cancelled`&&Ce(t))})}function Se(){w=!1,T++,l.keyboard.release()}function I(){E=!0,e.showOverlay(`click`)}function Ce(t){t===`gamepad`&&Se(),E=!1,h=g=!0,xd(),i.unlock(),l.keyboard.reset(),l.gamepad.ignoreUntilReleased(),l.device=t===`gamepad`?`gamepad`:`keyboard`,e.hideOverlay(),S=0,C=performance.now()}function we(){return`gamepadInputEmulation`in navigator||l.gamepad.connected?`gamepad`:`keyboard`}function Te(){h&&(h=!1,j.hide(),Se(),f?.save(),l.keyboard.takePress(),oe.ignoreUntilReleased(),p.canPause&&i.suspend(),e.showOverlay(p.canPause?`resume`:`resumeOnline`))}function L(e){j.hide(),l.keyboard.reset(),l.gamepad.ignoreUntilReleased(),e!==`gamepad`&&l.keyboard.lock().then(e=>{e===`refused`&&h&&!j.isOpen&&(Te(),I())})}function R(){if(p.storyteller!==`taken`){if(N)p.fly(null),y=N.eye.yaw,b=Math.min(c.maxPitch,Math.max(c.minPitch,N.eye.pitch)),N=null,l.lookLog.forget(),l.keyboard.reset(),l.gamepad.ignoreUntilReleased(),oe.ignoreUntilReleased();else{if(p.storyteller===`free`){if(d&&!d.connected)return e.say(`Teď to nejde`,`nejdřív se musí vrátit spojení se serverem`);p.becomeStoryteller()}P=!0}}}function z(t){(p.storyteller!==`free`||!d||e.confirmRole())&&(be(t),R())}function et(t,n,r){let i=oe.update(t,n,r);if(i){if(!d)return e.say(`Značky jsou jen ve společném světě`,`staví na nich Claude a ten do hry pro jednoho nevidí`);if(p.storyteller!==`you`)return e.say(`Značky má jen vypravěč`,p.storyteller===`free`?`tím se staneš klávesou ${fz.keyboard}`:`tenhle svět vypráví někdo jiný`);if(!d.connected)return e.say(`Teď to nejde`,`nejdřív se musí vrátit spojení se serverem`);if(i.type===`remove`){let t=function(e,t){let n=gt(t.yaw,t.pitch),r=null,i=1/0;for(let a of e){let e=mD(Math.hypot(a.x-t.x,a.y-t.y,a.z-t.z))*1.5;for(let o of[0,.25,.5,.75,1]){let s={x:a.x-t.x,y:a.y+e*o-t.y,z:a.z-t.z},c=s.x*n.x+s.y*n.y+s.z*n.z;if(c<=0)continue;let l=Math.hypot(s.x-n.x*c,s.y-n.y*c,s.z-n.z*c);l>Math.max(.8,c*.04)||l/c>=i||(r=a,i=l/c)}}return r}(p.marks,i.eye);return t?(p.unmark(t.id),e.say(`Značka ${t.id} smazaná`,``,2)):e.say(`Pod křížkem není značka`,`namiř na ni a tlačítko podrž`,2)}if(p.marks.length>=20)return e.say(`Značek už je 20`,`nějakou nejdřív smaž: namiř na ni a tlačítko podrž`);if(!function(e,t){let n=yi(e,t);return n&&_(Math.floor(n.x),0,Math.floor(n.z))?n:null}(p.state.world,i.eye))return e.say(`Sem značka nejde`,`namiř křížek na zem nebo na moře uvnitř mapy`,2);p.mark(i.eye)}}let tt=()=>p.player,nt=()=>N?m.focus:tt();function rt(){let{x:e,y:t,z:n}=nt();return{id:p.localPlayerId,x:e,y:t,z:n,players:p.getPlayers(),trees:p.state.trees}}function it(){i.setVolume(o.value),e.setVolume(o.value)}function at(e){o.change(e),it()}function ot({device:t,meaning:n}){let[r,i]=t===`gamepad`&&!e.atStart?[`left`,`right`]:[`quieter`,`louder`];return Number(n===i)-Number(n===r)}function st(){o.toggle(),it(),h&&e.say(o.value===0?`Zvuk vypnutý`:`Zvuk zapnutý`,``,1.5)}let ct=()=>p.state.adventure.mobs.some(e=>Math.hypot(e.x-tt().x,e.z-tt().z)<12);function lt(t,n){if(m.handle(t),t.type===`resync`)return;if(t.type===`story`){t.to&&t.to!==p.localPlayerId||e.tell(t.text);return}let r=t.playerId===p.localPlayerId;switch(i.loudness=n?0:s.hear(t,rt(),performance.now()/1e3),t.type){case`swing`:return i.swing();case`jump`:return i.jump();case`land`:return i.land(t.speed);case`treeHit`:i.chop();break;case`treeFelled`:i.chop(),i.treeCrack();break;case`blockHit`:i.dig(f2[t.block].drops===`stone`);break;case`blockBroken`:i.breakBlock();break;case`blockPlaced`:if(t.playerId===``)return;i.place();break;case`dodge`:return i.dodge();case`blocked`:i.blocked(t.exact),r&&l.gamepad.rumble(t.exact?.5:.3,90);return;case`cast`:i.cast(t.spell),r&&l.gamepad.rumble(t.spell===`bolt`?.15:.4,70);return;case`spellLearned`:return r?(i.chime([523,698,880,1175]),e.say(nz[t.spell].name,nz[t.spell].effect)):void 0;case`mobHurt`:i.hitMob();break;case`mobDied`:i.mobDied();break;case`mobAttack`:return t.kind===`shark`?i.shark():t.kind===`nessie`?i.roar():i.mobAttack();case`shotFired`:return i.shot();case`shotReturned`:i.hitMob();break;case`shotHit`:return t.kind===`fire`?i.burst():t.kind===`rock`?i.breakBlock():i.hitMob();case`slam`:return i.loudness>.2&&l.gamepad.rumble(.8,250),i.slam();case`playerHurt`:if(i.hurt(),t.lava&&i.sizzle(),!r)return;t.lava&&tt().respawnIn<=0&&e.say(`Láva pálí!`,`drž skok a vyskoč ven, třetí zásah zabije`,1.5),e.flashHurt(),l.gamepad.rumble(.7,160);return;case`playerDied`:r&&i.gloom(),r&&t.lava&&e.say(`Shořel jsi v lávě`);return;case`rescued`:i.chime([392,523,659]),r&&e.say(`Zpátky na nohou`,`XP ti zůstaly`,2);return;case`toolNeeded`:return!r||e.saying||ct()?void 0:e.say(`Meč nekácí ani nekope`,`nástroj si vezmeš do ruky: ${az[l.device].swap}`,2.5);case`refused`:if(t.doing===`break`&&i.knock(),!r||ct()&&tt().hand===`weapon`)return;if(t.door)return e.say(`Zamčeno`,`najdi, co dveře otevírá`,2);e.say(t.doing===`build`?`Tady stavět nejde`:`Tohle nejde rozbít`,`patří to k tomu, co postavil vypravěč`,2);break;case`healed`:return i.chime([523,659]);case`crafted`:i.chime([523,659,784]),r&&e.say(ER[t.recipe].name,ER[t.recipe].effect);return;case`learned`:return r?(i.chime([523,659,784,1047]),e.say(`${ez[t.skill].name} ${t.rank} · úroveň ${Ee(tt())}`,`${ez[t.skill].effect} · ${SR(Ee(tt()))}`,5)):void 0;case`rested`:r&&i.chime([392,523]);return;case`checkpointReached`:return r?(i.chime([587,880]),e.say(`Checkpoint`,`když spadneš, vrátíš se sem`,2)):void 0;case`checkpointEnd`:return r?(i.chime([587,740,880]),e.say(`Trasa zdolána`,``,2)):void 0;case`checkpointLeft`:return r?e.say(`Mimo trať`,`checkpoint už tě nevrací`,2):void 0;case`checkpointReturned`:r&&i.chime([440,330]);return;case`buttonPressed`:i.button(),t.left>0&&e.say(`Tlačítko stisknuto`,`ještě zbývá: ${t.left}`,2.5);break;case`puzzleSolved`:return i.chime([523,659,880]);case`doorOpened`:case`doorClosed`:i.door(),t.type===`doorOpened`&&e.say(`Dveře se otevřely`,t.name,3);return;case`shrineWoken`:return i.gloom(),e.say(`Svatyně se probouzí`,`poraz její strážce`);case`shrineLit`:return i.chime([392,523,659,784]),e.say(`Svatyně svítí`,`+10 XP pro všechny u ní, zdraví doplněno`);case`shrineLost`:return e.say(`Svatyně zase usnula`,`strážci zmizeli, zkus to znovu`);case`bossSpawned`:return na(p.state,nt())?(i.gloom(),t.name===void 0?e.say(`Kamenný golem`,`když zvedne ruce, uteč od něj nebo včas uskoč, výskok nepomůže`):t.name===`Loch Nesska`?e.say(t.name,`plav pryč z vody, nebo se braň štítem a úskokem`):e.say(t.name,`rychlé rány a střely zastaví štít, před velkým nápřahem uskoč`)):void 0;case`bossDefeated`:return i.chime([392,523,659,784,1047,1319]),t.name===void 0?e.say(`Golem poražen!`,`Golemův meč, nejsilnější ve hře, držíš v ruce`,6):e.say(`${t.name}: vítězství!`,`zdraví máte doplněné`,6);case`bossGone`:return e.say(t.name===void 0?`Golem zase usnul`:t.name===`Loch Nesska`?`${t.name} se ponořila`:`${t.name} je pryč`,``);case`nightFell`:return i.gloom(),e.say(`Padá noc`,`drž se u ohně a luceren, nebo bojuj o XP`);case`dayBroke`:return i.chime([523,784]),e.say(`Svítá`,``,2);case`chestOpened`:i.dig(!1),r&&e.found(t.loot);break;case`blocksChanged`:h&&Math.random()<.15&&i.dig(!0);return;default:return}r&&h&&l.gamepad.rumble(.35,70)}function ut({pick:e,step:t},n){n.hand!==M&&(D=ee[n.hand]),M=n.hand;let r=bt.flatMap(({id:e},t)=>n.spells.includes(e)?[cE.length+t]:[]),i=[...cE.keys(),...r];e!==null&&i.includes(e)?D=e:t!==0&&(D=i[lH(i.indexOf(D)+t,i.length)]),ee[D<cE.length?`tool`:`weapon`]=D}function ft(){ue||(ue=!0,location.reload())}function pt(){return se.update&&!function(e,t,n){return n!==null&&n.ended===null&&e.protocol!==t}(se.update,25,d)?se.update:null}function mt(t){requestAnimationFrame(mt);let n=t-x>1e3,r=Math.min(.1,(t-x)/1e3);x=t;let a=l.pollAnyPress();if(a&&!h&&(l.device=a.device===`gamepad`?`gamepad`:`keyboard`),j.isOpen)j.steer(l.gamepad.readMenu(r)),l.device=j.device;else if(de.isOpen)de.steer(l.gamepad.readMenu(r));else if(ge.isOpen){let e=l.gamepad.readMenu(r);e.erase&&!ge.isWriting?ye():ge.steer(e)}else a?.meaning===`mute`?st():a?.meaning===`news`&&!(h&&a.device===`gamepad`)?ye():e.atStart?function(e,t){let{x:n}=l.gamepad.readMenu(t);n!==0&&(l.device=`gamepad`),e?.meaning===`use`||e?.meaning===`figure`&&e.device!==`gamepad`?ve(e.device):e&&ot(e)!==0?at(ot(e)):_e.steer(n,e)}(a,r):!h&&a&&ot(a)!==0?at(ot(a)):!h&&a?.meaning===`camera`&&p.storyteller!==`taken`?z(a.device):a&&!N&&(a.meaning===`figure`||a.meaning===`use`&&!h)?ve(a.device):!h&&a?be(a.device):a&&(i.unlock(),a.device===`mouse`&&!l.keyboard.locked&&l.keyboard.lock());let{device:o}=l;if(e.setDevice(o),de.setDevice(o),h&&j.isOpen){let e=tt();!xe(p.state,e)||e.respawnIn>0?L(l.device===`gamepad`?`gamepad`:`key`):j.update(e),p.submit({...rO(y,b),slot:D,craft:A}),A=0}else if(h){let n=l.read(r);n.camera&&!F&&p.storyteller===`you`&&R(),F=n.camera,N?(N.update(p.state.world,n,r),p.fly(N.eye),function(t,n,r){let{state:a}=p,o=ae.update(t,r),{order:s}=ae,c=s&&yi(a.world,n),l=s&&ho(a,s,c);if(m.foes=s&&l&&{order:s,plan:l,at:c},e.showFoes(ae,l,()=>function(e){let t=new nC({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setSize(144,144);let n=new pb(36,1,.1,50),r=e.map(e=>{let r=new d0,i=new vb(0xffffff,2.2);i.position.set(-2,3,-4);let{height:a}=nc[e],o=aT[e]??a,s=e===`shark`?.6:o*.52,c=o*1.35+1.15;n.position.set(-c*.42,s+c*.2,-c),n.lookAt(0,s,0);let l=new iT;l.update([{id:1,kind:e,x:0,y:0,z:0,facing:0,health:1,maxHealth:1,action:`idle`,time:.1,speed:0}],[],.016,n),r.add(new tb(0xffffff,8952234,2.4),i,l.group),t.render(r,n);let u=t.domElement.toDataURL();return l.update([],[],0,n),u});return t.dispose(),t.forceContextLoss(),r}(ae.kinds)),o===`remove`){let t=function(e,t){let n=gt(t.yaw,t.pitch),r=gi(e.world,t)+1.5,i=null,a=1/0;for(let o of e.adventure.mobs){if(o.health<=0)continue;let{halfWidth:e,height:s}=B(o);for(let c of[.15,.5,.85]){let l={x:o.x-t.x,y:o.y+s*c-t.y,z:o.z-t.z},u=l.x*n.x+l.y*n.y+l.z*n.z;if(u<=0||u-e>r)continue;let d=Math.hypot(l.x-n.x*u,l.y-n.y*u,l.z-n.z*u)-e;d>.35+u*.02||d>=a||(i=o,a=d)}}return i}(a,n);if(!t)return;if(!_o(t))return e.say(`Strážce svatyně odebrat nejde`,`patří k jejímu boji`,2);p.removeFoe(t.id),i.loudness=.6,i.mobDied()}else if(o&&s&&l){if(l.refused)return;p.placeFoes(s,n),i.loudness=1,i.place()}}(n,N.eye,r),et(n.mark||n.markFlying,N.eye,r),p.submit(rO(N.eye.yaw,0))):(function(t){y+=t.turnLeft,b=Math.min(c.maxPitch,Math.max(c.minPitch,b+t.lookUp));let{moveRight:n,moveForward:r,jump:a,sprint:o,dodge:s,block:u}=t;p.submit({moveRight:n,moveForward:r,jump:a,sprint:o,dodge:s,block:u,yaw:y,pitch:b,...function(t){let{state:n}=p,r=tt(),a=t.use&&!te;te=t.use;let o=t.swap&&!re;return re=t.swap,ut(t,r),a&&!dt(r,p.getPlayers())&&TI(n,r)?.type===`flame`&&(l.keyboard.release(),j.open(tt(),l.device),l.gamepad.ignoreUntilReleased()),{action:t.action,use:t.use,place:t.place,craft:0,hand:o?function(t){if(t.respawnIn>0)return null;if(t.weapon===0)return e.say(`Zatím nemáš žádný meč`,`Kamenný si vyrobíš u ohniště`,2),null;let n=t.hand===`weapon`?`tool`:`weapon`;return i.loudness=1,i.draw(n===`weapon`),n}(r):null}}(t),slot:D})}(n),et(n.mark,function(e,t,n,r){return{..._t(e,t,n),yaw:n,pitch:r}}(p.state.world,tt(),y,b),r),function(e){let t=l.lookLog.frame(e,y,b,l.padLook);if(!t)return;let n=JSON.stringify({...t,raw:l.keyboard.raw,pad:l.gamepad.name,window:[innerWidth,innerHeight,devicePixelRatio],browser:navigator.userAgent,build:105});console.warn(`The view jumped`,n),p.report(n)}(t))}else p.submit(rO(y,b));(d||h)&&p.advance(r),h&&f?.advance(r);for(let e of p.drainEvents())lt(e,n);N&&!p.flying&&(N=null),P&&!ge.isOpen&&(p.storyteller===`taken`&&(P=!1,e.say(`Vypravěč už tu je`,`tenhle svět vypráví někdo jiný, hraješ za postavu`)),p.storyteller===`you`&&(P=!1,j.isOpen&&L(l.device===`gamepad`?`gamepad`:`key`),N=new hT(m.eye),p.fly(N.eye),ae.empty(),oe.ignoreUntilReleased())),e.setRole(p.storyteller,N!==null),e.atStart&&_e.show(p.storyteller,!d,o);let{eye:s}=N??{};e.update(p.state,s?{...tt(),x:s.x,z:s.z}:tt(),p.getPlayers(),{slot:D,menuOpen:j.isOpen},s?.yaw??y,r),d?(vt(d),ht(d)):he&&(e.setMode(oH[he.refused]),e.setAlone(sH[he.refused])),function(e,t,n){let r=(d?d.ended:he?.refused)===`outdated`;se.tick(e,r);let i=ge.isOpen||de.isOpen||j.isOpen?null:pt();l.updateOffered=i!==null;let a=ce.progress(i!==null&&l.updateHeld,e);le.show(i,n,h,a,t,r),a===1&&ft()}(t,r,o);let _=h&&!N&&tt().respawnIn<=0;m.render(r,g?y:Math.sin(t/9e3)*.5,b,_,!j.isOpen&&D<cE.length?D:null,s??null);let v=m.eye;e.coverWithLava(_&&p.state.world.get(Math.floor(v.x),Math.floor(v.y),Math.floor(v.z))===J.Lava),function(t){S++;let n=t-C;if(n<1e3)return;let r=Math.round(S*1e3/n),{calls:i,triangles:a}=m.renderer.info.render,o=d?` · ${d.session.playerCount} online · ${d.session.pingMs} ms`:``;e.setStats(`${EB(105)} · ${r} FPS · ${i} draw calls · ${Math.round(a/1e3)}k tris · Q${u.level}${o}`),S=0,C=t,h&&n<2e3&&u.report(r)&&m.setQuality(u.level)}(t)}function ht({session:t}){let n=t.getPlayers().filter(({id:e,name:n})=>e!==t.localPlayerId&&n!==``);for(let{id:e,name:t}of n)g&&!pe.has(e)&&me.push(t),pe.set(e,t);for(let e of pe.keys())t.isHere(e)||pe.delete(e);h&&!e.saying&&me.length>0&&e.say(`${me.splice(0).join(`, `)} – právě ve hře`,``,2.5)}function vt({connected:t,ended:n,refused:r}){let i=p.getPlayers().filter(({id:e})=>e!==p.localPlayerId).map(({name:e})=>e||`nováček`);e.setMode(i.length===0?`Společný svět – zatím jsi tu sám`:`Společný svět – hrají: ${i.join(`, `)}`),t?e.setNotice(``):n===`replaced`?e.setNotice(`Hra se připojila odjinud, tady skončila`):n===`outdated`?e.setNotice(`Tahle verze hry už nejde dohromady se serverem, obnov ji. Chodit můžeš dál`):r===`ahead`?e.setNotice(`Server má ještě starší verzi hry, připojím se, až ji dostane`):r===`full`?e.setNotice(`Společný svět je plný, připojím se, až se uvolní místo`):e.setNotice(`Spojení vypadlo, připojuji znovu. Chodit můžeš dál`)}l.keyboard.onUnlock(Te),addEventListener(`gamepaddisconnected`,()=>{l.device===`gamepad`&&(Te(),l.device=we())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Te()}),addEventListener(`pagehide`,()=>f?.save()),e.setMode(``),e.setAlone(d?null:``),e.setOwnName(t.chosen?t.profile.name:``),e.onOpenFigure(()=>ve(`mouse`)),e.onOpenNews(ye),e.onVolume(at,st),it(),e.onStoryteller(()=>{p.storyteller!==`taken`&&z(`mouse`)}),p.setProfile(t.shown),l.device=we(),e.showOverlay(`start`),fe.waiting&&ye(),requestAnimationFrame(mt)}var lH=(e,t)=>(e%t+t)%t;xd(),async function(){if(aH.has(`mereni`))return(await iH(async()=>{let{measure:e}=await import(`./measure-OqLxamHa.js`);return{measure:e}},__vite__mapDeps([0,1]),import.meta.url)).measure(aH.get(`mereni`)===`pocty`);ae({userAgent:navigator.userAgent,touch:navigator.maxTouchPoints>0,finePointer:matchMedia(`(any-pointer: fine)`).matches,xboxInput:`gamepadInputEmulation`in navigator})&&await lV();let e=new oV,t=new dR;if(aH.has(`solo`)||aH.has(`seed`))return cH(e,t,null);e.showOverlay(`connecting`);let n=new EV(e);cH(e,t,await cR(()=>iR.join(aH.get(`server`),()=>t.shown),e=>n.show(e)))}().catch(e=>{console.error(e),new oV().showError(`Hru se nepodařilo spustit: prohlížeč nepodporuje WebGL 2.`)});export{go as a,lp as i,cL as n,i as o,_P as r,EB as t};