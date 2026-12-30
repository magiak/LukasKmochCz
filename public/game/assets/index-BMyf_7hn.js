(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c_=class{context=null;output;noise;loudness=1;unlock(){if(!this.context){this.context=new AudioContext,this.output=this.context.createGain(),this.output.gain.value=.5,this.output.connect(this.context.destination),this.noise=this.context.createBuffer(1,this.context.sampleRate*2,this.context.sampleRate);let e=this.noise.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;this.startWaves()}this.context.state!==`running`&&this.context.resume().catch(()=>{})}suspend(){this.context?.suspend().catch(()=>{})}swing(){this.playNoise({filter:`bandpass`,frequency:1400,seconds:.14,volume:.12})}blocked(e){e&&(this.playTone({type:`triangle`,from:2100,to:1900,seconds:.5,volume:.35}),this.playTone({type:`sine`,from:3150,to:3e3,seconds:.35,volume:.15})),this.playTone({type:`triangle`,from:320,to:120,seconds:.12,volume:.6})}cast(e){if(e===`bolt`)return this.playTone({type:`triangle`,from:1100,to:420,seconds:.14,volume:.22});if(e===`frost`)return this.playTone({type:`sine`,from:2400,to:1300,seconds:.3,volume:.2}),this.playNoise({filter:`highpass`,frequency:5e3,seconds:.25,volume:.15});this.playTone({type:`sawtooth`,from:e===`fire`?180:90,to:e===`fire`?60:240,seconds:.4,volume:.25}),this.playNoise({filter:`lowpass`,frequency:1100,seconds:.45,volume:.5})}burst(){this.playTone({type:`sine`,from:130,to:40,seconds:.35,volume:.6}),this.playNoise({filter:`lowpass`,frequency:900,seconds:.4,volume:.6})}draw(e){e&&this.playTone({type:`triangle`,from:1500,to:2600,seconds:.16,volume:.12}),this.playNoise({filter:`bandpass`,frequency:e?4200:900,seconds:.13,volume:.25})}chop(){this.playTone({type:`triangle`,from:260,to:90,seconds:.12,volume:.6}),this.playNoise({filter:`bandpass`,frequency:1900,seconds:.07,volume:.5})}dig(e){e&&this.playTone({type:`square`,from:950,to:420,seconds:.06,volume:.09}),this.playNoise({filter:`lowpass`,frequency:e?2600:900,seconds:.12,volume:.5})}knock(){this.playTone({type:`sine`,from:150,to:95,seconds:.09,volume:.6}),this.playNoise({filter:`lowpass`,frequency:420,seconds:.06,volume:.5})}button(){this.playTone({type:`square`,from:620,to:380,seconds:.05,volume:.12}),this.playTone({type:`sine`,from:160,to:110,seconds:.12,volume:.6},.05)}door(){this.playTone({type:`sine`,from:70,to:48,seconds:.9,volume:.7}),this.playNoise({filter:`lowpass`,frequency:380,seconds:.9,volume:.8}),this.playTone({type:`sine`,from:90,to:35,seconds:.25,volume:.8},.85)}breakBlock(){this.playTone({type:`sine`,from:170,to:55,seconds:.18,volume:.5}),this.playNoise({filter:`lowpass`,frequency:1500,seconds:.25,volume:.6})}treeCrack(){for(let e=0;e<6;e++)this.playNoise({filter:`bandpass`,frequency:700+e*130,seconds:.06,volume:.4},e*.13)}treeLanded(){this.playTone({type:`sine`,from:95,to:32,seconds:.5,volume:.9}),this.playNoise({filter:`lowpass`,frequency:700,seconds:.7,volume:.7})}jump(){this.playTone({type:`sine`,from:210,to:370,seconds:.12,volume:.12})}land(e){this.playNoise({filter:`lowpass`,frequency:420,seconds:.14,volume:Math.min(.7,e/24)})}footstep(){this.playNoise({filter:`lowpass`,frequency:520+Math.random()*260,seconds:.06,volume:.16})}place(){this.playTone({type:`sine`,from:140,to:200,seconds:.09,volume:.45}),this.playNoise({filter:`lowpass`,frequency:1100,seconds:.07,volume:.4})}dodge(){this.playNoise({filter:`bandpass`,frequency:700,seconds:.22,volume:.25})}hitMob(){this.playTone({type:`square`,from:210,to:95,seconds:.09,volume:.16}),this.playNoise({filter:`bandpass`,frequency:1200,seconds:.08,volume:.5})}mobDied(){this.playTone({type:`triangle`,from:420,to:60,seconds:.32,volume:.35}),this.playNoise({filter:`lowpass`,frequency:1800,seconds:.25,volume:.35})}mobAttack(){this.playTone({type:`sawtooth`,from:120,to:70,seconds:.2,volume:.18})}shark(){this.playTone({type:`triangle`,from:82,to:80,seconds:.3,volume:.6}),this.playTone({type:`triangle`,from:88,to:87,seconds:.35,volume:.7},.34)}roar(){this.playTone({type:`sawtooth`,from:90,to:46,seconds:.9,volume:.3}),this.playNoise({filter:`lowpass`,frequency:420,seconds:.9,volume:.5})}hurt(){this.playTone({type:`sawtooth`,from:300,to:110,seconds:.18,volume:.25}),this.playNoise({filter:`lowpass`,frequency:600,seconds:.16,volume:.6})}sizzle(){this.playNoise({filter:`highpass`,frequency:2800,seconds:.5,volume:.35})}shot(){this.playTone({type:`sine`,from:760,to:320,seconds:.25,volume:.2})}slam(){this.playTone({type:`sine`,from:110,to:28,seconds:.6,volume:1}),this.playNoise({filter:`lowpass`,frequency:500,seconds:.6,volume:.8})}chime(e){e.forEach((e,t)=>{this.playTone({type:`triangle`,from:e,to:e*.995,seconds:.45,volume:.28},t*.11)})}gloom(){this.playTone({type:`sawtooth`,from:98,to:73,seconds:1.1,volume:.22}),this.playTone({type:`sine`,from:65,to:49,seconds:1.4,volume:.5},.12)}playTone({type:e,from:t,to:n,seconds:r,volume:i},a=0){if(this.context?.state!==`running`)return;let o=this.context.currentTime+a,s=this.context.createOscillator();s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(n,o+r),s.connect(this.envelope(o,r,i)),s.start(o),s.stop(o+r)}playNoise({filter:e,frequency:t,seconds:n,volume:r},i=0){if(this.context?.state!==`running`)return;let a=this.context.currentTime+i,o=this.context.createBufferSource();o.buffer=this.noise;let s=this.context.createBiquadFilter();s.type=e,s.frequency.value=t,o.connect(s).connect(this.envelope(a,n,r)),o.start(a,Math.random(),n)}envelope(e,t,n){let r=this.context.createGain();return r.gain.setValueAtTime(Math.max(.002,n*this.loudness),e),r.gain.exponentialRampToValueAtTime(.001,e+t),r.connect(this.output),r}startWaves(){let e=this.context,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=380;let r=e.createGain();r.gain.value=.05;let i=e.createOscillator();i.frequency.value=.13;let a=e.createGain();a.gain.value=.03,i.connect(a).connect(r.gain),t.connect(n).connect(r).connect(this.output),t.start(),i.start()}};function Sy({userAgent:e,touch:t,finePointer:n,xboxInput:r}){return r||/Xbox|Windows/.test(e)?!1:/iPhone|iPod|Android.*Mobile/.test(e)?!0:t&&!n}var X={Air:0,Grass:1,Dirt:2,Stone:3,Sand:4,Snow:5,Brick:6,Bedrock:7,Log:8,Leaves:9,Pine:10,Birch:11,BirchLeaves:12,Planks:13,Lantern:14,Flame:15,Shrine:16,ShrineLit:17,Altar:18,Checkpoint:19,CheckpointEnd:20,Door:21,BlackStone:32,Water:33,Fire:34,Rail:35,DiamondOre:36,Lava:37,Cobblestone:40,MossyStone:41,Marble:42,Plaster:43,DarkPlanks:44,RoofRed:45,RoofSlate:46,Thatch:47,Gold:48,Window:49,ClothRed:50,ClothBlue:51},n6={[X.Air]:{color:0,hits:1/0,drops:`soil`},[X.Grass]:{color:7319109,hits:2,drops:`soil`},[X.Dirt]:{color:9068348,hits:2,drops:`soil`},[X.Stone]:{color:9146262,hits:3,drops:`stone`},[X.Sand]:{color:0xe2cf93,hits:1,drops:`soil`},[X.Snow]:{color:0xf2f6fa,hits:1,drops:`soil`},[X.Brick]:{color:0xa79c8b,hits:3,drops:`stone`},[X.Bedrock]:{color:3882308,hits:1/0,drops:`stone`},[X.Log]:{color:7227948,hits:3,drops:`wood`},[X.Leaves]:{color:5083456,hits:1,drops:`wood`},[X.Pine]:{color:3107658,hits:1,drops:`wood`},[X.Birch]:{color:0xd9d4c4,hits:3,drops:`wood`},[X.BirchLeaves]:{color:0xc9a53a,hits:1,drops:`wood`},[X.Planks]:{color:0xb98a52,hits:2,drops:`wood`},[X.Lantern]:{color:0xffd27a,hits:1,drops:`wood`},[X.Flame]:{color:0xff8a3c,hits:4,drops:`wood`},[X.Shrine]:{color:9068496,hits:1/0,drops:`stone`},[X.ShrineLit]:{color:0xffe08a,hits:1/0,drops:`stone`},[X.Altar]:{color:4165514,hits:1/0,drops:`stone`},[X.Checkpoint]:{color:5219327,hits:1/0,drops:`stone`},[X.CheckpointEnd]:{color:8118394,hits:1/0,drops:`stone`},[X.Door]:{color:6112308,hits:1/0,drops:`wood`},[X.BlackStone]:{color:4473679,hits:4,drops:`stone`},[X.Water]:{color:3116984,hits:1/0,drops:`soil`},[X.Fire]:{color:0xff8a2a,hits:1/0,drops:`soil`},[X.Rail]:{color:9277336,hits:1/0,drops:`stone`},[X.DiamondOre]:{color:7332842,hits:5,drops:`diamond`},[X.Lava]:{color:0xff5a14,hits:1/0,drops:`stone`},[X.Cobblestone]:{color:9276036,hits:3,drops:`stone`},[X.MossyStone]:{color:8356728,hits:3,drops:`stone`},[X.Marble]:{color:0xe6e2da,hits:3,drops:`stone`},[X.Plaster]:{color:0xe9dcc0,hits:2,drops:`soil`},[X.DarkPlanks]:{color:7689279,hits:2,drops:`wood`},[X.RoofRed]:{color:0xb86a55,hits:2,drops:`stone`},[X.RoofSlate]:{color:6713738,hits:2,drops:`stone`},[X.Thatch]:{color:0xc4aa6c,hits:1,drops:`wood`},[X.Gold]:{color:0xe3bd58,hits:4,drops:`stone`},[X.Window]:{color:8017462,hits:1,drops:`wood`},[X.ClothRed]:{color:0xb04a48,hits:1,drops:`wood`},[X.ClothBlue]:{color:4877734,hits:1,drops:`wood`}},i=e=>e===X.Air||e===X.Water||e===X.Lava||e===X.Fire||e===X.Rail,a=e=>e===X.Water||e===X.Lava,o=25;function s(e,t,n){return{clock:o,rng:e,nextId:1,spawnTimer:5,mobs:[],designs:[],shots:[],blows:[],shrines:t.map((e,t)=>({id:t,...e,state:`dormant`})),altar:n,checkpoints:[],puzzles:[],bossesDefeated:0,story:null,scars:[]}}function c(e){e.rng=e.rng+0x6d2b79f5>>>0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function l(e,[t,n]){return Math.round(t+(c(e)+c(e))/2*(n-t))}function u(e,t,n,r,i){let a=Math.floor(t.x),o=Math.floor(t.y),s=Math.floor(t.z),c=null,l=1/0;for(let u=o-r;u<=o+r;u++)for(let r=s-n;r<=s+n;r++)for(let o=a-n;o<=a+n;o++){if(e.get(o,u,r)!==i)continue;let a=Math.hypot(o+.5-t.x,u+.5-t.y,r+.5-t.z);a<=n&&a<l&&(c={x:o,y:u,z:r},l=a)}return c}var d=6.8,f={full:50,gone:55},p=1/60,m={halfWidth:.3,height:1.75,eyeHeight:1.55,walkSpeed:4.8,sprintSpeed:7.6,swimSpeed:3.2,gravity:28,jumpSpeed:11.2,lavaJumpSpeed:14,maxFallSpeed:40,safeFallSpeed:20,stepHeight:1.02,ledgeSeconds:.1,jumpWaitSeconds:.13},h={shoulder:.6,reach:4.6,minPitch:-1.35,maxPitch:1.1},g={duration:.32,cooldown:.9,speed:11.5,inWater:.75},_={duration:.42,impactAt:.17,pickPace:2.2},v=[10,18,30,36],y=[`stoneSword`,`runeSword`,`golemBlade`];function b({hand:e,weapon:t,pick:n},r=e){return r===`weapon`&&t>0?y[t-1]:n>0?`pick`:`axe`}function x(e){return y.some(t=>t===e)}function S(e,t){(t===`tool`||e.weapon>0)&&(e.hand=t)}function C({hand:e,weapon:t}){return v[e===`weapon`?t:0]}var w=[1,.72,.5],T=[{id:`stoneSword`,gear:`weapon`,level:1,cost:{wood:10,stone:15}},{id:`pick`,gear:`pick`,level:1,cost:{wood:10,stone:5}},{id:`woodArmor`,gear:`armor`,level:1,cost:{wood:25,essence:5}},{id:`runeSword`,gear:`weapon`,level:2,cost:{stone:30,essence:20}},{id:`stoneArmor`,gear:`armor`,level:2,cost:{stone:30,essence:25}}];function E(e,t){return e[t.gear]>=t.level?`owned`:e[t.gear]<t.level-1?`locked`:D(e,t.cost)?`ready`:`poor`}function D(e,t){return Object.entries(t).every(([t,n])=>e.inventory[t]>=n)}function O(e,t){for(let[n,r]of Object.entries(t))e.inventory[n]-=r}var k=4;function A(e,t){return u(e.world,{x:t.x,y:t.y+.5,z:t.z},k,2,X.Flame)!==null}var j=2.5;function M(e,t){e.energy=Math.min(100,e.energy+t)}var N=e=>M(e,j*p),P=[`health`,`strength`,`fitness`,`gathering`],ee=[10,20,35,55,80];function te(e,t){return ee[e.skills[t]]??null}var ne=({skills:e})=>1+P.reduce((t,n)=>t+e[n],0),re=({skills:e})=>100+20*e.health,ie=({skills:e})=>1+.15*e.strength,ae=({skills:e})=>1+.3*e.fitness,F=({skills:e})=>1-.12*e.fitness,I=e=>1+.05*(e-1),oe=({skills:e})=>.2*e.gathering;function se(e,t,n,r=``){for(let i of e.players.values())(i.respawnIn<=0&&Math.hypot(i.x-n.x,i.z-n.z)<30||i.id===r)&&(i.inventory.essence+=t)}var ce=1.5,le=2.6,ue=30,de=.4,fe=.5,pe=60;function me(e,t){if(e.respawnIn>0||e.boat>=0)return null;let n=null,r=le;for(let i of t){if(!i.down||i.id===e.id||Math.abs(i.y-e.y)>m.height)continue;let t=Math.hypot(i.x-e.x,i.z-e.z);t>=r||(n=i,r=t)}return n}function he({adventure:e,players:t}){for(let n of e.mobs){if(!ms(n)||n.health>=n.maxHealth||n.health<=0)continue;let e=[...t.values()].filter(e=>Math.hypot(e.x-n.x,e.z-n.z)<pe);e.length===0||e.some(e=>e.respawnIn<=0)||(n.health=n.maxHealth,n.calls=0)}}var ge=.5,_e={oak:{trunkHeight:3.5,health:4,wood:5},pine:{trunkHeight:4.5,health:4,wood:6},birch:{trunkHeight:4,health:3,wood:4}},ve=ge/2,ye=Math.floor(d),be=class{alongX=new Int32Array(256);alongZ=new Int32Array(256);known;add(e,t,n){this.alongX[e]+=n,this.alongZ[t]+=n,this.known=void 0}get area(){return this.known===void 0&&(this.known=this.measure()),this.known}measure(){let e=e=>e>0,t=this.alongX.findIndex(e);return t<0?null:{minX:t,maxX:this.alongX.findLastIndex(e)+1,minZ:this.alongZ.findIndex(e),maxZ:this.alongZ.findLastIndex(e)+1}}};function xe({world:e,spawn:t}){let n=Math.floor(t.x),r=Math.floor(t.z),{minX:i,maxX:a,minZ:o,maxZ:s}=e.builtArea()??{minX:n,maxX:n+1,minZ:r,maxZ:r+1};return{minX:i-25,maxX:a+25,minZ:o-25,maxZ:s+25}}function L(e,t,n,r){let i=xe(e),[a,o]=t===`x`?[i.minX,i.maxX]:[i.minZ,i.maxZ];return Math.max(Math.min(n,a),Math.min(Math.max(n,o),r))}var Se=class{blocks=new Uint8Array(4194304);built=null;get(e,t,n){return we(e,t,n)?this.blocks[R(e,t,n)]:t<3?X.Bedrock:X.Air}set(e,t,n,r){if(!we(e,t,n))return;let i=R(e,t,n);if(this.built&&t>=ye){let t=Number(Ce(r))-Number(Ce(this.blocks[i]));t!==0&&this.built.add(e,n,t)}this.blocks[i]=r}blocksReplaced(){this.built=null}builtArea(){if(!this.built){this.built=new be;for(let e=R(0,ye,0);e<this.blocks.length;e++)Ce(this.blocks[e])&&this.built.add(e%256,Math.floor(e/256)%256,1)}return this.built.area}isSolid(e,t,n){return!i(this.get(e,t,n))}liquidSurface(e,t,n){let r=Math.floor(t);if(a(this.get(e,r,n))||r++,!a(this.get(e,r,n)))return d;for(;a(this.get(e,r+1,n));)r++;return Math.max(d,r+.8)}inLava({x:e,y:t,z:n}){let r=Math.floor(e),i=Math.floor(n);return this.get(r,Math.floor(t+.2),i)===X.Lava||this.get(r,Math.floor(t+1),i)===X.Lava}surfaceHeight(e,t){if(!we(e,0,t))return 3;let n=64;for(let r=R(e,n-1,t);n>0&&i(this.blocks[r]);r-=65536)n--;return n}},Ce=e=>e!==X.Air&&e!==X.Water;function we(e,t,n){return e>=0&&t>=0&&n>=0&&e<256&&t<64&&n<256}function R(e,t,n){return e+n*256+t*256*256}function Te(e){return{x:e%256,y:Math.floor(e/65536),z:Math.floor(e%65536/256)}}function z(e,t,n,r,i,a,o,s){let c=Math.floor(t),l=Math.floor(n),u=Math.floor(r),d=Math.sign(i),f=Math.sign(a),p=Math.sign(o),m=i===0?1/0:Math.abs(1/i),h=a===0?1/0:Math.abs(1/a),g=o===0?1/0:Math.abs(1/o),_=i===0?1/0:(i>0?c+1-t:t-c)*m,v=a===0?1/0:(a>0?l+1-n:n-l)*h,y=o===0?1/0:(o>0?u+1-r:r-u)*g,b=0;for(;b<=s;){if(e.isSolid(c,l,u))return{x:c,y:l,z:u,distance:b};_<=v&&_<=y?(c+=d,b=_,_+=m):v<=y?(l+=f,b=v,v+=h):(u+=p,b=y,y+=g)}return null}function B(e,t){let n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}function Ee(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=t.y+m.eyeHeight,o=z(e,t.x,a,t.z,r,0,i,h.shoulder+.25),s=o?Math.max(0,o.distance-.25):h.shoulder;return{x:t.x+r*s,y:a,z:t.z+i*s}}function et(e,t,n,r){let i=Ee(e.world,t,n),a=B(n,r),o=z(e.world,i.x,i.y,i.z,a.x,a.y,a.z,h.reach),s=o?o.distance:h.reach,c=null;for(let n of e.trees){if(n.health<=0||Math.abs(n.x-t.x)>6||Math.abs(n.z-t.z)>6)continue;let e=tt(i,a,n);e!==null&&e<s&&(s=e,c=n)}if(c)return{type:`tree`,tree:c};let l=r>-.6?function(e,t,n,r){let i=null,a=r;for(let r of e.trees){if(r.health<=0||Math.abs(r.y-t.y)>2)continue;let e=r.x-t.x,o=r.z-t.z,s=Math.hypot(e,o);if(s>=a)continue;let c=s<1.4?.3:.8;(e*-Math.sin(n)+o*-Math.cos(n))/s<c||(i=r,a=s)}return i}(e,t,n,Math.min(2.4,s)):null;return l?{type:`tree`,tree:l}:o&&we(o.x,o.y,o.z)?{type:`block`,x:o.x,y:o.y,z:o.z}:null}function tt(e,t,n){let r=-1/0,i=1/0,a=(e,t,n,a)=>{if(t===0){(e<n||e>a)&&(i=-1/0);return}let o=(n-e)/t,s=(a-e)/t;r=Math.max(r,Math.min(o,s)),i=Math.min(i,Math.max(o,s))};return a(e.x,t.x,n.x-.45,n.x+.45),a(e.y,t.y,n.y,n.y+_e[n.kind].trunkHeight),a(e.z,t.z,n.z-.45,n.z+.45),r>i||i<0?null:r>=0?r:(n.x-e.x)*t.x+(n.z-e.z)*t.z>0?0:null}var nt=[{id:`bolt`,energy:0,wait:.55,xp:0,damage:[7,11]},{id:`frost`,energy:25,wait:.7,xp:15,damage:[10,16]},{id:`fire`,energy:40,wait:.9,xp:30,damage:[34,50]},{id:`wave`,energy:50,wait:1,xp:45,damage:[18,28]}],rt=nt.filter(e=>e.xp>0),it=34,at={bolt:26,frost:22,fire:19};function ot(e,t){return e.spells.includes(t.id)?`owned`:e.inventory.essence>=t.xp?`ready`:`poor`}var st=(e,t)=>e.spells.includes(t.id)&&e.energy>=t.energy;function ct(e,t,n){let r=Math.hypot(n.x,n.y,n.z)||1;return z(e.world,t.x,t.y,t.z,n.x/r,n.y/r,n.z/r,r)===null}var lt=.6,ut=.2,dt=2.5,ft=6,pt=1.5,mt=.15,ht=4,gt=[`slime`,`wisp`,`custom`],_t=7.5,vt=9.5,yt=16,bt=14,xt=2.4;function St(e,t,n,r,i){if(e.respawnIn>0||e.risen>0||e.dodge>0||e.hurt>0)return!1;if(Ct(e,Math.max(1,Math.round(t*w[e.armor])),n,!1,i))return!0;if(r>0){let t=e.x-n.x,i=e.z-n.z,a=Math.hypot(t,i)||1;e.vx=t/a*r*1.6,e.vz=i/a*r*1.6,e.vy=Math.max(e.vy,r*.8),e.onGround=!1}return!0}function Ct(e,t,n,r,i){return e.health=Math.max(0,e.health-t),e.hurt=lt,e.calm=0,i.push({type:`playerHurt`,playerId:e.id,amount:t,x:n.x,z:n.z,...r&&{lava:r}}),e.health>0?!1:(e.respawnIn=4,e.helpLeft=12,e.rescue=0,e.swing=e.guard=-1,e.vx=e.vz=0,i.push({type:`playerDied`,playerId:e.id,...r&&{lava:r}}),!0)}function wt(e,t,n,r,i,a,o=7){if(t.health<=0||t.action===`rise`||t.action===`asleep`)return;let s=t.action===`stunned`?Math.round(n*pt):n;t.health=Math.max(0,t.health-s);let{x:c,y:l,z:u}=t;if(a.push({type:`mobHurt`,playerId:r,mobId:t.id,amount:s,x:c,y:l+V(t).height*.6,z:u}),!vs(t)&&s>=t.maxHealth*mt){let e=c-i.x,n=u-i.z,r=Math.hypot(e,n)||1;t.vx=e/r*o,t.vz=n/r*o,!gs(t)&&!_s(t)&&(t.vy=Math.max(t.vy,4)),t.action!==`stunned`&&(t.action=t.kind===`husk`?`recover`:`idle`,t.time=t.kind===`husk`?.3:0,t.cooldown=Math.max(t.cooldown,.5))}t.health>0||(a.push({type:`mobDied`,playerId:r,...mc(t)}),se(e,Cs(t).essence,t,r))}function Tt(e,t){let n=Math.round(C(e)*ie(e));return gt.includes(t.kind)||t.level===1?n:Math.min(n,Math.ceil(t.maxHealth/ht))}function Et(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a);return o-n>dt||t.y>e.y+m.height+1.5||t.y+r<e.y-1.2?!1:o<n+.5||(i*-Math.sin(e.yaw)+a*-Math.cos(e.yaw))/o>.5}function en({adventure:e},t){let n=({x:e,y:n,z:r})=>Math.hypot(e-t.x,n-t.y,r-t.z)<ft;return t.hand===`tool`&&!e.mobs.some(e=>e.health>0&&n(e))&&!e.shots.some(e=>e.returnedBy===null&&n(e))}var tn=(e,t)=>en(e,t)?I(ne(t))*(t.pick>0?_.pickPace:1):1;function nn(e,t,n,r){let i=null,a=24;for(let n of e.adventure.mobs){let e=Math.hypot(n.x-t.x,n.z-t.z);n.health<=0||e>=a||(i=n,a=e)}let o=Math.max(.1,a/yt);t.vx=i?(i.x-t.x)/o+i.vx:-t.vx,t.vy=i?(i.y+V(i).height/2-t.y)/o+i.vy:-t.vy,t.vz=i?(i.z-t.z)/o+i.vz:-t.vz,Object.assign(t,{returnedBy:n.id,damage:Math.max(30,t.damage),life:4}),r.push({type:`shotReturned`,playerId:n.id,kind:t.kind,x:t.x,y:t.y,z:t.z})}function rn(e,t,n,r,i,a){let o=r.x-n.x,s=r.y-n.y,c=r.z-n.z,l=Math.hypot(o,s,c)||1,u=t===`rock`?Math.min(1.5,Math.max(.55,l/15)):l/(t===`orb`?_t:vt);e.adventure.shots.push({id:e.adventure.nextId++,kind:t,...n,vx:o/u,vz:c/u,vy:s/u+(t===`rock`?bt*u/2:0),life:4,damage:i,returnedBy:null}),a.push({type:`shotFired`,playerId:``,kind:t,...n})}var an={exact:.2,grace:.2,rest:.45,through:.25,speed:.5},on=25,sn=1.8,cn=(e,{x:t,z:n})=>Math.hypot(t-e.x,n-e.z)<e.radius;function ln(e,t,n,r){if(t.respawnIn>0||t.risen>0||t.hurt>0)return;let i={mobId:null,shot:null,...n,playerId:t.id,wait:an.grace},{blows:a}=e.adventure;a.some(e=>e.playerId===t.id&&e.mobId!==null&&e.mobId===i.mobId)||un(e,t,i,r)||a.push(i)}function un(e,t,n,r){if(n.counters.includes(`dodge`)&&t.dodge>0||n.area&&!cn(n.area,t))return!0;if(t.guard<0||!n.counters.includes(`block`)||!function(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);return i<.5||(-Math.sin(e.yaw)*n-Math.cos(e.yaw)*r)/i>.2}(t,n))return!1;if(t.guard>an.exact)return r.push({type:`blocked`,playerId:t.id,exact:!1,x:t.x,y:t.y+1.1,z:t.z}),St(t,n.amount*an.through,n,n.push*.3,r),!0;t.hurt=Math.max(t.hurt,.35),M(t,on),r.push({type:`blocked`,playerId:t.id,exact:!0,x:t.x,y:t.y+1.1,z:t.z});let i=e.adventure.mobs.find(e=>e.id===n.mobId);return n.shot?(nn(e,n.shot,t,r),e.adventure.shots.includes(n.shot)||e.adventure.shots.push(n.shot)):i&&(H(i,`stunned`),i.cooldown=sn),!0}var dn=450;function fn(e){return e%dn>=300}function pn(e){return Math.floor(e/dn)+1}function mn(e){let t=e%dn;return t<300?t/300*Math.PI:Math.PI+(t-300)/150*Math.PI}function hn(e){return Math.min(1,Math.max(0,(Math.sin(mn(e))+.12)/.4))}var gn={biped:{least:.8,usual:1.8,most:6,halfWidth:.18},quadruped:{least:.6,usual:1.5,most:4,halfWidth:.4},flyer:{least:.5,usual:1.2,most:4,halfWidth:.4},slime:{least:.4,usual:.8,most:4,halfWidth:.55},giant:{least:3,usual:4.4,most:8,halfWidth:.25}},_n={spitter:{name:`spitter`,body:`quadruped`,size:1.6,health:[180,230],damage:[14,20],speed:2.9,essence:6,attacks:[`breath`,`swipe`,`fireball`],colors:{body:9190190,trim:3810850,eyes:0xffc23c},boxes:[{on:`head`,at:[.35,.6,-.3],size:[.16,.5,.16],color:0xe0dcc8,both:!0},{on:`body`,at:[0,.6,.3],size:[.12,.35,.18],color:3810850},{on:`body`,at:[0,.62,0],size:[.12,.45,.18],color:3810850},{on:`body`,at:[0,.6,-.3],size:[.12,.35,.18],color:3810850}]},knight:{name:`knight`,body:`biped`,size:2.1,health:[220,280],damage:[16,22],speed:3.2,essence:6,attacks:[`swipe`,`smash`],colors:{body:7173763,trim:3488582,eyes:0xff5a3c},boxes:[{on:`head`,at:[0,.75,-.05],size:[.2,.5,1],color:0xa8323a},{on:`body`,at:[.62,.42,0],size:[.4,.3,1.3],color:9279397,both:!0},{on:`hand`,at:[0,0,2.6],size:[.35,.8,4.4],color:0xc3ccd6},{on:`hand`,at:[0,0,.5],size:[1.6,.5,.4],color:3488582}]},drake:{name:`drake`,body:`flyer`,size:1.2,health:[150,190],damage:[13,19],speed:4.4,essence:7,attacks:[`dive`,`fireball`],colors:{body:4160860,trim:2379837,eyes:0xffd24a},boxes:[{on:`head`,at:[.3,.6,-.4],size:[.16,.3,.6],color:0xe0dcc8,both:!0}]}},vn=Math.ceil(d);function yn(e,t,n,r){let i=Math.floor(t),o=Math.floor(r);for(let t=Math.floor(n+.1);!e.isSolid(i,t,o);t--)if(t<vn||a(e.get(i,t,o)))return!0;return!1}function bn(e,t,n,r){let i=n=>e.get(Math.floor(t),n,Math.floor(r)),o=n=>!e.isSolid(Math.floor(t),n,Math.floor(r)),s=Math.max(vn,Math.floor(n));for(;a(i(s));)s++;for(let e=0;e<4&&!o(s);e++)s++;if(!o(s))return null;for(;s>vn&&o(s-1)&&!a(i(s-1));)s--;return s}function xn(e,t,n){let r=e.surfaceHeight(Math.floor(t),Math.floor(n));return Math.max(r,e.liquidSurface(Math.floor(t),r,Math.floor(n)))}function Sn(e,{x:t,y:n,z:r},i){let a=null,o=null,s=64;for(let c=0;c<=s;c++)for(let[l,u]of Cn(c)){let c=Math.hypot(l,u);if(c>=s)continue;let d=Math.floor(t)+l+.5,f=Math.floor(r)+u+.5;if(d<1||f<1||d>255||f>255)continue;let p=bn(e,d,n,f)??e.surfaceHeight(Math.floor(d),Math.floor(f)),m={x:d,y:p,z:f};!yn(e,d,p,f)&&i(m)&&([[2,0],[-2,0],[0,2],[0,-2]].some(([t,n])=>yn(e,d+t,p,f+n))?a??=m:(o=m,s=c))}return o??a}function*Cn(e){e===0&&(yield[0,0]);for(let t=-e;t<e;t++)yield[t,-e],yield[e,t],yield[-t,e],yield[-e,-t]}var wn={half:.42,height:.75};function Tn(e,t,n,r,i,a){let o=i+wn.half;for(let i of e.objects.values())if(i.kind===`chest`&&Math.abs(i.x-t)<o&&Math.abs(i.z-r)<o&&n<i.y+wn.height&&n+a>i.y)return!0;return!1}var En=d-.3,er=.1;function tr(e,t,n,r,i=m){let a=i.halfWidth;if(n<0)return!0;let o=Math.floor(t+a),s=Math.floor(n+i.height),c=Math.floor(r+a);for(let i=Math.floor(n);i<=s;i++)for(let n=Math.floor(r-a);n<=c;n++)for(let r=Math.floor(t-a);r<=o;r++)if(e.world.isSolid(r,i,n))return!0;let l=a+ve;for(let a of e.trees)if(!(a.health<=0)&&Math.abs(a.x-t)<l&&Math.abs(a.z-r)<l&&n<a.y+_e[a.kind].trunkHeight&&n+i.height>a.y)return!0;return Tn(e,t,n,r,a,i.height)}function nr(e,t,n,r,i){let a=t[r],o=i=>!tr(e,r===`x`?i:t.x,r===`y`?i:t.y,r===`z`?i:t.z,n);if(o(a+i))return t[r]=a+i,!1;let s=0,c=1;for(let e=0;e<8;e++){let e=(s+c)/2;o(a+i*e)?s=e:c=e}return t[r]=a+i*s,!0}function rr(e,t,n,r,i,a){if(i===0)return;let o=t[r],s=L(e,r,o,o+i),c=s===o+i?i:s-o;if(c!==i&&(t[r===`x`?`vx`:`vz`]=0),c===0||!nr(e,t,n,r,c))return;let l=r===`x`?o+c:t.x,u=r===`z`?o+c:t.z;if(a&&!tr(e,r===`x`?l:l+t.vx*er,t.y,r===`z`?u:u+t.vz*er,n))return;let d=t.y+m.stepHeight;a&&!tr(e,t.x,d,t.z,n)&&!tr(e,l,d,u,n)?(t.x=l,t.z=u,t.y=d,nr(e,t,n,`y`,-m.stepHeight)):r===`x`?t.vx=0:t.vz=0}function ir(e,t,n,r=m){let i=t.onGround||t.inWater;rr(e,t,r,`x`,t.vx*n,i),rr(e,t,r,`z`,t.vz*n,i);let a=t.vy<=0,o=nr(e,t,r,`y`,t.vy*n);t.onGround=o&&a,o&&(t.vy=0)}var ar={shark:{draft:.95,depth:1.5},nessie:{draft:2.2,depth:2.8}},or=Math.floor(d);function sr(e,t,n,r){let i=Math.floor(t),a=Math.floor(r),o=t=>{let n=e.get(i,t,a);return n===X.Water||n===X.Air&&t<=or},s=Math.floor(n);for(e.isSolid(i,s,a)&&(s=e.surfaceHeight(i,a));s>or&&e.get(i,s,a)===X.Air;)s--;if(!o(s))return null;let c=e.liquidSurface(i,s,a);if(e.get(i,Math.floor(c),a)===X.Lava)return null;let l=s;for(;o(l-1);)l--;return{surface:c,depth:c-l}}function cr(e,t,n,r,i){let a=sr(e.world,n,r,i),{draft:o,depth:s}=ar[t];if(!a||a.depth<s)return null;let{surface:c}=a,l=V({kind:t}),{halfWidth:u}=l;for(let t of[-u,0,u])for(let r of[-u,0,u]){let a=sr(e.world,n+t,c-.1,i+r);if(!a||a.depth<s||Math.abs(a.surface-c)>.5)return null}return tr(e,n,c-o,i,l)?null:{x:n,y:c,z:i}}function lr(e,t,{x:n,y:r,z:i},a=64){let o=cr(e,t,n,r,i);if(o)return o;let s=null,c=a;for(let a=0;a<=c;a++)for(let[o,l]of Cn(a)){let a=Math.hypot(o,l);if(a>=c)continue;let u=cr(e,t,Math.floor(n)+o+.5,r,Math.floor(i)+l+.5);u&&(s=u,c=a)}return s}var ur={swipe:{windup:.55,recover:.65,from:0,to:1,power:1,counters:[`block`,`dodge`]},smash:{windup:.95,recover:1.1,from:0,to:1.3,power:1.7,counters:[`dodge`]},slam:{windup:1.35,recover:1.1,from:0,to:2.2,power:1.2,counters:[`dodge`]},charge:{windup:.9,recover:1.4,from:4,to:16,power:1.2,counters:[`dodge`]},dive:{windup:.8,recover:1.7,from:2,to:16,power:1.1,counters:[`block`,`dodge`]},breath:{windup:.85,recover:.9,from:0,to:5,power:.6,counters:[`block`,`dodge`]},orb:{windup:.7,recover:.4,from:3,to:18,power:.8,counters:[`block`,`dodge`],returns:!0},volley:{windup:.95,recover:.8,from:3,to:16,power:.6,counters:[`block`,`dodge`],returns:!0},fireball:{windup:.85,recover:.6,from:4,to:20,power:1.2,counters:[`block`,`dodge`],returns:!0},rock:{windup:.95,recover:.8,from:5,to:24,power:1,counters:[`block`,`dodge`]},summon:{windup:1.4,recover:.6,from:0,to:30,power:0,counters:[]}};Object.keys(ur);var dr=e=>ur[e],fr=.55,pr=.3,mr=.8,hr=3.4,gr={reach:3.4,speed:7.5,turnRate:2.4,halfWidth:.95,seatY:En+.25,passengerAhead:1.25,seats:2};function _r(e,t,n){let r=gr.halfWidth;for(let i=Math.floor(n-r);i<=Math.floor(n+r);i++)for(let n=Math.floor(t-r);n<=Math.floor(t+r);n++)for(let t=Math.floor(En);t<=Math.floor(d+m.height);t++)if(e.world.isSolid(n,t,i))return!1;return!tr(e,t,gr.seatY,n)}function vr(e){return{x:e.x-Math.sin(e.facing)*gr.passengerAhead,z:e.z-Math.cos(e.facing)*gr.passengerAhead}}function yr(e,t,n,r){t.seat=Sr(e,n.id).length,t.boat=n.id,t.checkpoint=null,t.vx=t.vy=t.vz=0,Object.assign(t,t.seat===0?{x:n.x,z:n.z}:vr(n),{y:gr.seatY,facing:n.facing}),r.push({type:`boarded`,playerId:t.id,objectId:n.id})}function br(e,t,n){let r=e.objects.get(t.boat);xr(e,t),r&&(Object.assign(t,function(e,t){let n=null,r=4.5;for(let i=-4;i<=4;i++)for(let a=-4;a<=4;a++){let o=Math.floor(t.x)+a+.5,s=Math.floor(t.z)+i+.5,c=Math.hypot(o-t.x,s-t.z),l=e.world.surfaceHeight(Math.floor(o),Math.floor(s))+.01;c>=r||l<6.8||l>9.8||tr(e,o,l,s)||(n={x:o,y:l,z:s},r=c)}if(n)return n;let i=d-1.2;for(let n of[1,-1]){let r=t.x+Math.cos(t.facing)*1.7*n,a=t.z-Math.sin(t.facing)*1.7*n;if(!tr(e,r,i,a))return{x:r,y:i,z:a}}return{x:t.x,y:gr.seatY,z:t.z}}(e,r)),t.fallFrom=t.y,n.push({type:`boatLeft`,playerId:t.id,objectId:r.id,x:r.x,z:r.z,facing:r.facing}))}function xr(e,t){let n=Sr(e,t.boat).filter(e=>e!==t);t.boat=-1,t.seat=0,t.vx=t.vy=t.vz=0,n.forEach((e,t)=>e.seat=t)}function Sr(e,t){return[...e.players.values()].filter(e=>e.boat===t).sort((e,t)=>e.seat-t.seat)}var Cr=400,wr=20;function Tr(e,{x:t,y:n,z:r,yaw:i,pitch:a}){let o=B(i,a),s=e=>({x:t+o.x*e,y:n+o.y*e,z:r+o.z*e}),c=0;for(let t=s(0);c<Cr&&e.isSolid(Math.floor(t.x),Math.floor(t.y),Math.floor(t.z));t=s(c))c+=.5;let l=s(c),u=z(e,l.x,l.y,l.z,o.x,o.y,o.z,Cr),f=l.y>6.8&&o.y<0?(l.y-d)/-o.y:1/0,p=Math.min(u?.distance??1/0,f);return p<Cr?c+p:Cr}function Er({x:e,y:t,z:n,yaw:r,pitch:i},a){let o=B(r,i);return{x:e+o.x*a,y:t+o.y*a,z:n+o.z*a}}function ei(e,t){let n=Tr(e,t);return n<Cr?Er(t,n):{x:t.x-Math.sin(t.yaw)*wr,y:t.y,z:t.z-Math.cos(t.yaw)*wr}}function ti(e,t){let n=Tr(e,t);return n<Cr?Er(t,n-.05):null}function ni(e,t,n){let r=xe(e),i=Math.min(r.maxX,Math.max(r.minX,n.x)),a=Math.min(r.maxZ,Math.max(r.minZ,n.z)),o=n.y-m.eyeHeight;if(tr(e,i,o,a))for(o=e.world.surfaceHeight(Math.floor(i),Math.floor(a))+.01;o<64&&tr(e,i,o,a);)o+=.5;Object.assign(t,{x:i,y:o,z:a,vx:0,vy:0,vz:0,yaw:n.yaw,facing:n.yaw,onGround:!1,inWater:!1,ledge:0,jumpWaits:0,swing:-1,dodge:0,fallFrom:o,softFall:!0,checkpoint:null}),t.respawnIn>0&&Object.assign(t,{respawnIn:0,helpLeft:0,rescue:0,health:re(t)}),e.players.set(t.id,t)}function ri(e,t,n,r,a){let o=e.world.get(t,n,r);if(i(o)||o===X.Door)return;let s=R(t,n,r);e.adventure.scars.push([s,o]),e.damage.delete(s),e.world.set(t,n,r,X.Air),a.push({type:`blockBroken`,playerId:``,x:t,y:n,z:r,block:o})}var ii=32,ai=(e,{halfWidth:t,height:n},r,i,a)=>e.x+t>r&&e.x-t<r+1&&e.z+t>a&&e.z-t<a+1&&e.y+n>i&&e.y<i+1;function oi(e,t,n,r){return[...e.players.values()].some(e=>ai(e,m,t,n,r))||e.adventure.mobs.some(e=>ai(e,V(e),t,n,r))||Tn(e,t+.5,n,r+.5,.5,1)}var si={windup:1.45,radius:6},ci=2.6,li=11,ui=60;function di({adventure:e},{x:t,z:n}){let r=e=>Math.hypot(e.x-t,e.z-n);return e.mobs.filter(e=>ms(e)&&e.action!==`asleep`&&r(e)<ui).sort((e,t)=>r(e)-r(t))[0]}var fi=45,pi=8,mi=new Set([X.Bedrock,X.Flame,X.Shrine,X.ShrineLit,X.Altar,X.Door]),hi=.6;function gi(e,t,n,r=!1,i=2){let{adventure:a}=e;if(a.mobs.some(e=>e.kind===`golem`))return null;let o=ac(e,`golem`,t.x+.5,t.z+.5,t.y+1,i);return r&&a.bossesDefeated===0&&(o.maxHealth*=hi),o.maxHealth*=(1+.6*(Math.max(1,e.players.size)-1))*(1+.35*a.bossesDefeated),o.health=o.maxHealth=Math.round(o.maxHealth),r&&(o.wokenByPlayers=!0),H(o,`rise`),n.push({type:`bossSpawned`,playerId:``}),o}function _i(e,t,n){let r=sc(e,t,fi);if(t.stuck=r?0:t.stuck+p,t.wokenByPlayers&&t.stuck>pi){t.health=0,n.push({type:`mobGone`,playerId:``,...mc(t)},{type:`bossGone`,playerId:``});return}let i=t.health<t.maxHealth/2,a=i?.72:1,o=r?Cc(t,r):null,s={x:0,z:0};switch(t.action){case`rise`:t.time>ci&&H(t,`walk`);break;case`slam`:o&&t.time<.6&&Sc(t,o.x,o.z,5),t.time>=si.windup&&(yi(e,t,n),vi(t,i?.8:1.2));break;case`throw`:o&&Sc(t,o.x,o.z),r&&t.time>=.95*a&&(rn(e,`rock`,{x:t.x-Math.sin(t.facing)*1.6,y:t.y+4.6,z:t.z-Math.cos(t.facing)*1.6},{x:r.x+r.vx*.4,y:r.y+.5,z:r.z+r.vz*.4},ws(e,t,.8),n),vi(t,i?.5:.9));break;case`aim`:o&&(Sc(t,o.x,o.z,8),t.dirX=o.x,t.dirZ=o.z),t.time>=.9*a&&(n.push({type:`mobAttack`,playerId:``,...mc(t)}),H(t,`charge`));break;case`charge`:s={x:t.dirX*li,z:t.dirZ*li};for(let r of e.players.values())Math.hypot(r.x-t.x,r.z-t.z)<1.9&&r.y<t.y+4&&r.y>t.y-2&&ln(e,r,{amount:ws(e,t,.9),x:t.x,z:t.z,push:9,mobId:t.id,counters:[`dodge`]},n);t.time>1.15&&vi(t,i?1:1.5);break;case`recover`:t.cooldown===0&&H(t,`walk`);break;default:if(!o||(Sc(t,o.x,o.z,5),s={x:o.x*us.golem.speed*(i?1.35:1),z:o.z*us.golem.speed*(i?1.35:1)},t.calls<2&&t.health<t.maxHealth*(t.calls===0?.6:.3)&&(t.calls++,bi(e,t)),t.time<.5*a))break;if(o.distance<3.4)H(t,`slam`),n.push({type:`mobAttack`,playerId:``,...mc(t)});else if(t.time>1.1*a&&o.distance<fi){let n=c(e.adventure);o.distance>16||n<.5?H(t,`throw`):n<.85?H(t,`aim`):t.time=.6*a}}xc(t,s.x===0?0:s.x,s.z===0?0:s.z,1,t.action===`charge`?14:6),Math.hypot(s.x,s.z)>.1&&xi(e,t,s,n),yc(e,t)}function vi(e,t){H(e,`recover`),e.cooldown=t}function yi(e,t,n){let r={x:t.x,z:t.z,radius:si.radius};n.push({type:`slam`,playerId:``,y:t.y,...r});for(let i of e.players.values()){let a=i.y-t.y;cn(r,i)&&a>-3&&a<us.golem.height&&ln(e,i,{amount:ws(e,t),x:t.x,z:t.z,push:8,mobId:t.id,counters:[`dodge`],area:r},n)}}function bi(e,t){for(let n=0;n<3;n++){let r=n/3*Math.PI*2+t.facing,i=ac(e,`slime`,t.x+Math.cos(r)*4,t.z+Math.sin(r)*4,void 0,t.level);i&&Object.assign(i,{stays:!1,...t.home&&{home:t.home}})}}function xi(e,t,n,r){let{halfWidth:i,height:a}=V(t),o=Math.hypot(n.x,n.z),s=t.x+n.x/o*.5,c=t.z+n.z/o*.5;for(let n=Math.floor(t.y+1.05);n<=Math.floor(t.y+a+1);n++)for(let a=Math.floor(Math.min(c,t.z)-i);a<=Math.floor(Math.max(c,t.z)+i);a++)for(let o=Math.floor(Math.min(s,t.x)-i);o<=Math.floor(Math.max(s,t.x)+i);o++){let t=e.world.get(o,n,a);t!==X.Air&&!mi.has(t)&&ri(e,o,n,a,r)}let l=i+ve+.3;for(let i of e.trees)i.health<=0||Math.abs(i.x-s)>l||Math.abs(i.z-c)>l||i.y>t.y+a||i.y+_e[i.kind].trunkHeight<t.y||(i.health=0,i.felledAt=e.adventure.clock,r.push({type:`treeFelled`,playerId:``,treeId:i.id,dirX:n.x/o,dirZ:n.z/o}))}var Si={forgetAfter:8,shark:{first:[10,20],next:[14,20],most:6,from:12,to:18,leavesAfter:3,circle:6,circling:[2,4],windup:.9,dart:.95,dartSpeed:9.5,retreat:1.6},nessie:{after:60,from:11,to:15,leavesAfter:9,perPlayer:.5,near:7,far:11,throwsTo:22,windup:1.4,throwEvery:.2,rockPower:.8,whipWindup:1.1,whipReach:4.6,whipPower:1.3,rest:2.4,angryRest:1.5}},Ci=`Loch Nesska`,wi=1.9,Ti=2.9,Ei=2.4,ea=2.5,ta=2.2,na=12,ra=(e,t)=>t.inWater&&t.boat<0&&t.respawnIn<=0&&!e.world.inLava(t);function ia(e,t){let{mobs:n}=e.adventure,r=[...e.players.values()].filter(t=>ra(e,t)).length,i=n.filter(e=>e.kind===`shark`&&!e.stays).length;if(n.length>=40||i>=Math.min(Si.shark.most,r+1)||di(e,t))return!1;let a=sa(e,t,`shark`,Si.shark.from,Si.shark.to),o=a&&ac(e,`shark`,a.x,a.z,a.y);return o?(o.stays=!1,o.y=Math.max(a.y-sr(e.world,a.x,a.y,a.z).depth,o.y-1.5),!0):!1}function aa(e,t,n){if(e.adventure.mobs.length>=40||di(e,t))return!1;let r=sa(e,t,`nessie`,Si.nessie.from,Si.nessie.to),i=r&&oa(e,r,n);return i&&(i.stays=!1),!!i}function oa(e,t,n,r=2){if(e.adventure.mobs.some(({kind:e})=>e===`nessie`))return null;let i=ac(e,`nessie`,t.x,t.z,t.y,r);return i?(i.health=i.maxHealth=Math.round(i.maxHealth*(1+Si.nessie.perPlayer*(Math.max(1,e.players.size)-1))),H(i,`rise`),n.push({type:`bossSpawned`,playerId:``,name:Ci}),i):null}function sa(e,t,n,r,i){for(let a=0;a<na;a++){let a=c(e.adventure)*Math.PI*2,o=r+c(e.adventure)*(i-r),s=t.x+Math.cos(a)*o,l=t.z+Math.sin(a)*o;if(L(e,`x`,t.x,s)!==s||L(e,`z`,t.z,l)!==l)continue;let u=cr(e,n,s,t.y+1,l);if(u&&ca(e,n,u,t))return u}return null}function ca(e,t,n,r){let i=Math.hypot(r.x-n.x,r.z-n.z),a=t===`nessie`?Si.nessie.near:2;for(let o=1;o<i-a;o++){let a=o/i;if(!cr(e,t,n.x+(r.x-n.x)*a,n.y,n.z+(r.z-n.z)*a))return!1}return!0}function la(e,t,n){if((e.tick+t.id)%30==0&&!cr(e,t.kind,t.x,t.y+ar[t.kind].draft,t.z)){let r=lr(e,t.kind,{x:t.x,y:t.y+ar[t.kind].draft,z:t.z},t.stays?void 0:8);if(!r||!va(t,r.x,r.z))return hc(t,n);Object.assign(t,{x:r.x,y:r.y-ar[t.kind].draft,z:r.z,vx:0,vy:0,vz:0})}t.action===`stunned`?(xc(t,0,0,0),ya(e,t),t.cooldown===0&&H(t,`walk`)):t.kind===`shark`?function(e,t,n){let{shark:r}=Si,i=ua(e,t);if(t.stuck=i?0:t.stuck+p,t.action===`dive`){let r=sc(e,t,1/0),i=r?Cc(t,r):{x:0,z:1};xc(t,-i.x,-i.z,fs(t).speed,3),Sc(t,-i.x,-i.z,5),ya(e,t,t.time*.8),t.time>2.5&&hc(t,n);return}if(!i)return!t.stays&&t.stuck>r.leavesAfter?H(t,`dive`):pa(e,t,t.stays?sc(e,t,1/0)??t.home??null:null,fs(t).speed*.6);let a=Cc(t,i);switch(t.action){case`windup`:if(xc(t,0,0,0,5),Sc(t,a.x,a.z,9),ya(e,t,-.3),t.time<r.windup)return;H(t,`charge`),t.dirX=a.x,t.dirZ=a.z;return;case`charge`:{xc(t,t.dirX,t.dirZ,r.dartSpeed,16);let i=ya(e,t,-.2),a=[...e.players.values()].find(n=>ra(e,n)&&nl(t,n,.3));a&&ln(e,a,{amount:ws(e,t),x:t.x,z:t.z,push:4,mobId:t.id,counters:[`block`,`dodge`]},n),(a||i&&t.time>.2||t.time>r.dart)&&H(t,`recover`);return}case`idle`:case`recover`:if(t.action===`idle`&&t.health===t.maxHealth)return fa(e,t);xc(t,-a.x,-a.z,fs(t).speed,2.5),Sc(t,t.vx,t.vz,6),ya(e,t),(t.time>r.retreat||a.distance>r.circle+1)&&fa(e,t);return;default:if(pa(e,t,i,fs(t).speed),t.cooldown>0||a.distance>r.circle+1||!ca(e,t.kind,da(t),i))return;H(t,`windup`),n.push({type:`mobAttack`,playerId:``,...mc(t)})}}(e,t,n):function(e,t,n){let{nessie:r}=Si,i=ua(e,t),a=i??sc(e,t,r.throwsTo),o=a&&Cc(t,a);switch(t.stuck=i?0:t.stuck+p,t.action!==`dive`&&t.action!==`rise`&&!t.stays&&t.stuck>r.leavesAfter&&H(t,`dive`),(t.action!==`walk`&&t.action!==`idle`||!o)&&xc(t,0,0,0,3),o&&t.action!==`dive`&&Sc(t,o.x,o.z,3),t.action){case`rise`:t.time>2.4&&ma(t,.8);break;case`dive`:if(t.time>2.5)return hc(t,n);break;case`windup`:if(t.time<r.windup)break;H(t,`throw`),t.calls=0;break;case`throw`:for(;t.calls<6&&t.time>=t.calls*r.throwEvery;)a&&_a(e,t,a,t.calls,n),t.calls++;t.calls===6&&t.time>6*r.throwEvery+.3&&ma(t,ha(t));break;case`slam`:if(t.time<r.whipWindup)break;for(let i of e.players.values())Math.hypot(i.x-t.x,i.z-t.z)>r.whipReach||ln(e,i,{amount:ws(e,t,r.whipPower),x:t.x,z:t.z,push:8,mobId:t.id,counters:[`block`,`dodge`],area:{x:t.x,z:t.z,radius:r.whipReach}},n);H(t,`recover`);break;case`recover`:t.time>.5&&ma(t,ha(t));break;default:{let e=!o&&t.home&&Cc(t,t.home);if(e&&e.distance>2&&(xc(t,e.x,e.z,fs(t).speed,2),Sc(t,e.x,e.z,3)),!o)break;let i=o.distance>r.far?1:o.distance<r.near?-.5:0,a=(t.id%2==0?1:-1)*(i===0?.6:0);if(xc(t,o.x*i-o.z*a,o.z*i+o.x*a,fs(t).speed,2),t.cooldown>0)break;let s=o.distance<r.whipReach-.4;if(!s&&o.distance>r.throwsTo)break;H(t,s?`slam`:`windup`),n.push({type:`mobAttack`,playerId:``,...mc(t)})}}ya(e,t)}(e,t,n)}var ua=(e,t)=>sc(e,t,fs(t).sight,t=>ra(e,t)),da=e=>({x:e.x,y:e.y+ar[e.kind].draft,z:e.z});function fa(e,t){H(t,`walk`),t.cooldown=Si.shark.circling[0]+c(e.adventure)*(Si.shark.circling[1]-Si.shark.circling[0])}function pa(e,t,n,r){t.action!==`walk`&&fa(e,t),Math.abs(t.dirX)!==1&&(t.dirX=t.id%2==0?1:-1);let i=n?Cc(t,n):{x:Math.sin(t.time*.4+t.id),z:Math.cos(t.time*.4+t.id),distance:Si.shark.circle},a=Math.max(-1,Math.min(1,(i.distance-Si.shark.circle)/2)),o=(1-Math.abs(a)*.85)*t.dirX,s=i.x*a-i.z*o,c=i.z*a+i.x*o,l=Math.hypot(s,c)||1;xc(t,s/l,c/l,r,4),Sc(t,t.vx,t.vz,8),ya(e,t)&&(t.dirX=-t.dirX)}function ma(e,t){H(e,`walk`),e.cooldown=t}var ha=e=>e.health<e.maxHealth/2?Si.nessie.angryRest:Si.nessie.rest;function ga(e){let t=(e+.5)/6*Math.PI*2;return{x:Math.sin(t)*wi,z:Math.cos(t)*wi}}function _a(e,t,n,r,i){let{x:a,z:o}=ga(r),s=Math.sin(t.facing),l=Math.cos(t.facing),u={x:t.x+a*l+o*s,y:t.y+ar.nessie.draft+Ti,z:t.z-a*s+o*l},d=r%2==0?0:.8,f=()=>(c(e.adventure)-.5)*2.4;rn(e,`rock`,u,{x:n.x+n.vx*d+f(),y:n.y+m.height/2,z:n.z+n.vz*d+f()},ws(e,t,Si.nessie.rockPower),i)}function va({home:e,x:t,z:n},r,i){if(!e)return!0;let a=Math.hypot(r-e.x,i-e.z);return a<=e.radius||a<=Math.hypot(t-e.x,n-e.z)}function ya(e,t,n=0){let{draft:r}=ar[t.kind],i=sr(e.world,t.x,t.y+r,t.z);if(!i)return!0;let{surface:a}=i;t.inWater=!0;let o=L(e,`x`,t.x,t.x+t.vx*p),s=L(e,`z`,t.z,t.z+t.vz*p),c=Math.abs(t.vx)>Math.abs(t.vz)?[[o,t.z],[t.x,s]]:[[t.x,s],[o,t.z]],l=[[o,s],...c].find(([n,r])=>va(t,n,r)&&cr(e,t.kind,n,a,r)),u=!l||l[0]!==t.x+t.vx*.016666666666666666||l[1]!==t.z+t.vz*.016666666666666666;l&&l[0]===o||(t.vx=0),l&&l[1]===s||(t.vz=0),l&&([t.x,t.z]=l);let d=a-r-Math.min(n,ta);return t.vy+=((d-t.y)*14-t.vy*7)*p,t.y=Math.max(a-i.depth,Math.min(a-r+.3,t.y+t.vy*p)),u}var ba=90,xa=1.1,Sa=({x:e,z:t})=>e>=1&&t>=1&&e<=255&&t<=255;function Ca(e,{kind:t,design:n,count:r},i){let{adventure:{mobs:a},world:o}=e,s=e=>({spots:[],refused:e});if(!i||!Sa(i))return s(`nowhere`);if(t===`golem`&&a.some(e=>e.kind===`golem`))return s(`golem`);if(t===`nessie`&&a.some(e=>e.kind===`nessie`))return s(`nessie`);if(a.length>=40)return s(`full`);let c={kind:t,design:n},l=_s(c)?c.kind:null,u=l?i.y:bn(o,i.x,i.y,i.z);if(u===null)return s(`crowded`);let{halfWidth:d}=V(c),f=Math.max(xa,d*2.2),p=e=>!gs(c)&&yn(o,e.x,e.y,e.z),m=({x:t,y:n,z:r})=>ys(c)||!tr(e,t,rc(c,n),r,V(c)),h={x:i.x,y:u,z:i.z},g=l?lr(e,l,h):p(h)?Sn(o,h,m):h;if(!g)return s(l?`dry`:`sea`);let _=[];if(t===`golem`||t===`nessie`)_.push(g);else{let t=Math.min(r,40-a.length);for(let n=0;n<ba&&_.length<t;n++){let t=Math.sqrt(n)*f,r=g.x+Math.cos(n*2.4)*t,i=g.z+Math.sin(n*2.4)*t,s=l?cr(e,l,r,g.y,i)?.y??null:bn(o,r,g.y,i);s===null||Math.abs(s-g.y)>4||!Sa({x:r,y:s,z:i})||(l||!p({x:r,y:s,z:i})&&m({x:r,y:s,z:i}))&&(a.some(e=>Math.hypot(e.x-r,e.z-i)<d+V(e).halfWidth&&Math.abs(e.y-rc(c,s))<2)||_.push({x:r,y:s,z:i}))}}return _.length===0?s(`crowded`):{spots:_,refused:null}}var wa=e=>e.shrineId===null,Ta=({designs:e},t)=>e.find((e=>t=>t?.name.toLowerCase()===e.toLowerCase())(t)),Ea=2.4,eo=13,to=1.3,no=2.8,ro=.75,io=34,ao=3,oo=4;function so(e,t,n){let r=ps(t);if(!r)return void yc(e,t);let i=sc(e,t,t.shrineId===null?fs(t).sight:io),a=ms(t)&&t.health<t.maxHealth/2?ro:1,o=i&&Cc(t,i),s=t.attack&&dr(t.attack);switch(t.action){case`rise`:return t.time>2.4&&H(t,`walk`),ho(e,t);case`windup`:{if(!s)return H(t,`walk`);let r=s.windup*(t.attack===`slam`?1:a);return o&&t.time<r*.8&&Sc(t,o.x,o.z,9),t.time>=r&&co(e,t,t.attack,i,a,n),ho(e,t)}case`breath`:o&&Sc(t,o.x,o.z,1.6);for(let r of fo(e,t,ur.breath.to+fr,mr))uo(e,t,r,`breath`,1.5,n);return t.time>1.4&&lo(t,s.recover*a),ho(e,t);case`charge`:xc(t,t.dirX,t.dirZ,11,14);for(let r of e.players.values())nl(t,r,.5)&&uo(e,t,r,`charge`,9,n);ys(t)&&xi(e,t,{x:t.dirX,z:t.dirZ},n),gs(t)?bc(e,t):yc(e,t),t.action===`charge`&&t.time>1&&lo(t,s.recover*a);return;case`dive`:{let{x:r,z:i}=t,{vy:o}=t;bc(e,t);let c=t.y<d;c&&(t.vy=0);let l=o!==0&&(t.vy===0||Math.hypot(t.x-r,t.z-i)<eo*.016666666666666666*.1);for(let r of e.players.values())nl(t,r,.4)&&uo(e,t,r,`dive`,7,n);t.action===`dive`&&(l||c||t.time>to)&&lo(t,s.recover*a);return}case`recover`:return t.cooldown===0&&(H(t,`walk`),t.cooldown=(.3+c(e.adventure)*.8)*a),t.attack===`dive`&&gs(t)?ho(e,t,.2):ho(e,t)}if(!i||!o)return function(e,t){if(t.time>2.8){let n=c(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),H(t,t.action===`walk`?`idle`:`walk`)}let n=t.action===`walk`&&!ms(t)?fs(t).speed*.3:0;n>0&&Sc(t,t.dirX,t.dirZ),xc(t,t.dirX,t.dirZ,n),gs(t)?go(e,t,0):yc(e,t)}(e,t);if(Sc(t,o.x,o.z),t.cooldown===0){let n=function(e,t,n,r,i){let{halfWidth:a,height:o}=V(t),s=r-a-m.halfWidth,l=i.y<t.y+o+.6&&i.y+m.height>t.y-.6,u=n.filter(n=>{let{from:r,to:a}=dr(n);return s<r||s>a?!1:n===`summon`?e.adventure.mobs.filter(e=>e.calledBy===t.id).length<oo:n===`swipe`||n===`smash`||n===`slam`||n===`charge`?l:dl(e,t,i)}),d=u.filter(e=>e!==t.attack),f=d.length>0?d:u;return f[Math.floor(c(e.adventure)*f.length)]??null}(e,t,r.attacks,o.distance,i);if(n)return t.attack=n,H(t,`windup`),ho(e,t)}(function(e,t,n,r,i,a){let{speed:o}=fs(t),{halfWidth:s}=V(t),c=t.id%2==0?.6:-.6,l=r.distance-s;if(gs(t)){let a=i.includes(`breath`)?3:6,s=l>a+4||!dl(e,t,n)?1:l<a?-1:0;return xc(t,r.x*s-r.z*c,r.z*s+r.x*c,o,3),go(e,t,Math.max(n.y+no,s>0?ul(t):0),2,n)}let u=Math.min(...i.filter(e=>e!==`summon`).map(e=>dr(e).from),4),d=u>=2,f=d&&!dl(e,t,n),p=f?1:d?l>11?1:l<u+2?-1:0:+(l>.9);if(!ys(t)&&(p>0||!d)){f&&(t.detour=!0);let r=tl(e,t,n,!0);if(r.jump>0&&t.onGround&&(t.vy=r.jump),t.detour)return Sc(t,r.x,r.z),mo(e,t,r.x,r.z,o,a)}mo(e,t,r.x*p-(d?r.z*c:0),r.z*p+(d?r.x*c:0),o,a)})(e,t,i,o,r.attacks,n)}function co(e,t,n,r,i,a){let{recover:o,power:s,to:c}=dr(n),l={x:-Math.sin(t.facing),z:-Math.cos(t.facing)},{halfWidth:u,height:d}=V(t);switch(a.push({type:`mobAttack`,playerId:``,...mc(t)}),n){case`charge`:return t.dirX=l.x,t.dirZ=l.z,H(t,`charge`);case`breath`:return H(t,`breath`);case`dive`:{let e=r?r.y+.4-t.y:-2.8,n=r?Math.max(1,Cc(t,r).distance):5,i=Math.hypot(n,e)/eo;return t.vx=l.x*(n/i),t.vz=l.z*(n/i),t.vy=e/i,H(t,`dive`)}case`swipe`:case`smash`:for(let r of fo(e,t,c+fr,pr))uo(e,t,r,n,n===`smash`?10:6,a);n===`smash`&&a.push({type:`slam`,playerId:``,x:t.x+l.x*(u+.8),y:t.y,z:t.z+l.z*(u+.8),radius:1.4});break;case`slam`:{let n={x:t.x,z:t.z,radius:u+m.halfWidth+hr};a.push({type:`slam`,playerId:``,y:t.y,...n});for(let r of fo(e,t,hr,-1))uo(e,t,r,`slam`,8,a,n);break}case`summon`:po(e,t);break;default:{if(!r)break;let i={x:t.x+l.x*(u+.3),y:t.y+d*.8,z:t.z+l.z*(u+.3)},o={x:r.x,y:r.y+.9,z:r.z};if(n===`volley`)for(let n of[-.28,0,.28]){let r=o.x-i.x,c=o.z-i.z;rn(e,`orb`,i,{x:i.x+r*Math.cos(n)-c*Math.sin(n),y:o.y,z:i.z+r*Math.sin(n)+c*Math.cos(n)},ws(e,t,s),a)}else n===`rock`&&Object.assign(o,{x:o.x+r.vx*.4,z:o.z+r.vz*.4}),rn(e,n===`fireball`?`fire`:n===`rock`?`rock`:`orb`,i,o,ws(e,t,s),a)}}t.action===`windup`&&lo(t,o*i)}function lo(e,t){e.action!==`stunned`&&(H(e,`recover`),e.cooldown=t)}function uo(e,t,n,r,i,a,o){let{power:s,counters:c}=dr(r);ln(e,n,{amount:ws(e,t,s),x:t.x,z:t.z,push:i,mobId:t.id,counters:c,area:o},a)}function fo(e,t,n,r){let{halfWidth:i,height:a}=V(t);return[...e.players.values()].filter(e=>{let o=Cc(t,e);if(o.distance>i+m.halfWidth+n||e.respawnIn>0)return!1;let s=gs(t)?4.3:1;return e.y>t.y+a+1||e.y+m.height<t.y-s?!1:o.distance<i||-Math.sin(t.facing)*o.x-Math.cos(t.facing)*o.z>r})}function po(e,t){let n=ps(t)?.summons??`slime`,r=Ta(e.adventure,n),i=r?`custom`:is.find(e=>e===n)??`slime`,a=V(t).halfWidth+2;for(let n=0;n<ao&&e.adventure.mobs.length<40;n++){let o=n/ao*Math.PI*2+t.facing,s=ac(e,i,t.x+Math.cos(o)*a,t.z+Math.sin(o)*a,void 0,t.level,r);s&&Object.assign(s,{stays:!1,calledBy:t.id,...t.home&&{home:t.home}})}}function mo(e,t,n,r,i,a){let o=n!==0||r!==0;if(ps(t)?.body===`slime`){t.onGround?(xc(t,0,0,0,12),o&&t.time>.5&&(t.vy=8,t.time=0)):o&&xc(t,n,r,i*1.2,14),yc(e,t);return}xc(t,n,r,i),o&&ys(t)&&xi(e,t,{x:n,z:r},a);let{x:s,z:c}=t,l=yc(e,t);t.stuck=o&&Math.hypot(t.x-s,t.z-c)<i*.016666666666666666*.25?t.stuck+p:Math.max(0,t.stuck-p*2),l||(t.stuck>.25&&t.stuck<1.4&&t.onGround&&(t.vy=9),t.stuck>1.6&&(t.stuck=.9,sl(e,t,{x:n,z:r},a)))}function ho(e,t,n){xc(t,0,0,0),gs(t)?go(e,t,n===void 0?t.y:0,n):yc(e,t)}function go(e,t,n,r=2,i=null){let a=xn(e.world,t.x,t.z),o=a>t.y+2?t.y:a,s=Math.max(o+r,n)+Math.sin(e.adventure.clock*1.7+t.id)*.3;t.vy+=((s-t.y)*6-t.vy*4)*p,ll(e,t,i)}var _o=32,vo=65,yo=6,bo=60,xo=256,So=65536,Co=[1,-1,xo,-xo],wo=[[1,xo],[1,-xo],[-1,xo],[-1,-xo]],To=[...Co,...wo.map(([e,t])=>e+t)],Eo=new Uint8Array(256),es=new Uint8Array(256);for(let e of Object.keys(n6)){let t=Number(e);Eo[t]=i(t)&&!a(t)?1:0,es[t]=+!i(t)}Eo[X.Air]=1;var ts=new WeakMap;function ns(e,t,n,{halfWidth:r,height:i}){let a=Math.max(2,Math.ceil(i)),o=r>.5,s=ts.get(e);s||ts.set(e,s={ways:new Map,countedAt:-1});let c=`${a} ${o} ${n.id}`,l=s.ways.get(c);if(e.tick!==s.countedAt&&(!l||Math.abs(e.tick-l.tick)>=bo)&&(s.countedAt=e.tick,s.ways.set(c,l=function(e,t,n,r){let{blocks:i}=e.world,a=Math.floor(t.x),o=Math.floor(t.z),s=a-_o,c=o-_o,l=new Int32Array(270400),u=new Uint16Array(l.length),d={tick:e.tick,x:s,z:c,next:l,steps:u},f=Math.floor(t.y+.1);for(let t=0;t<yo&&f>1&&!e.world.isSolid(a,f-1,o);t++)f--;if(!e.world.isSolid(a,f-1,o))return d;let p=new Set;for(let{x:t,z:n,health:r}of e.trees)r>0&&p.add(Math.floor(t)+Math.floor(n)*xo);for(let t of e.objects.values())t.kind===`chest`&&p.add(Math.floor(t.x)+Math.floor(t.z)*xo);let m=(e,t)=>{for(let n=0;n<t;n++)if(!Eo[i[e+n*So]])return!1;return!0},h=e=>{for(let t of To)if(!m(e+t+So,n-1))return!1;return!0},g=e=>es[i[e-So]]===1&&m(e,n)&&!p.has(e%So)&&(!r||h(e)),_=R(a,f,o),v=[_],y=e=>{let{x:t,y:n,z:r}=Te(e);return t-s+(r-c)*vo+n*vo*vo};l[y(_)]=_;for(let e=0;e<v.length;e++){let t=v[e],{x:r,y:d,z:f}=Te(t);if(r<=Math.max(1,s)||f<=Math.max(1,c)||r>=Math.min(254,a+_o)||f>=Math.min(254,o+_o)||d<2||d>64-yo-n-2)continue;let p=y(t),m=u[p]+1,h=(e,n)=>{!l[n]&&g(e)&&(l[n]=t,u[n]=m,v.push(e))};for(let e of Co){let r=p+(e===1||e===-1?e:e>0?vo:-65);Eo[i[t+e+(n-1)*So]]&&h(t+e-So,r-4225),h(t+e,r);for(let a=1;a<=yo&&Eo[i[t+(n+a-1)*So]];a++)h(t+e+a*So,r+a*vo*vo)}for(let[e,n]of wo)g(t+e)&&g(t+n)&&h(t+e+n,p+e+(n>0?vo:-65))}return d}(e,n,a,o))),!l)return null;let u=Math.floor(t.x)-l.x,d=Math.floor(t.z)-l.z;if(u<0||d<0||u>=vo||d>=vo)return null;let f=Math.floor(t.y+.1),p=(e,t)=>{if(u+e<0||d+t<0||u+e>=vo||d+t>=vo)return-1;for(let n=f,r=Math.max(1,n-3);n>=r;n--){let r=u+e+(d+t)*vo+n*vo*vo;if(l.next[r])return r}return-1},m=p(0,0);if(m>=0){let e=Te(l.next[m]);return{x:e.x+.5,y:e.y,z:e.z+.5,steps:l.steps[m]}}let h=null;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=p(t,e);n<0||h&&h.steps<=l.steps[n]||(h={x:l.x+u+t+.5,y:Math.floor(n/vo/vo),z:l.z+d+e+.5,steps:l.steps[n]})}return h}function rs(e){for(let t of ts.get(e)?.ways.values()??[])t.tick=-1/0}var is=[`slime`,`husk`,`wisp`,`spitter`,`knight`,`drake`,`golem`,`shark`,`nessie`],as=[1,2,3],os={1:9425258,2:0xe8553f,3:0xb45cff},ss=24,cs=45,ls=({body:e,size:t,health:n,damage:r,speed:i,essence:a,boss:o})=>({halfWidth:t*gn[e].halfWidth,height:t,health:n,damage:r,speed:i,essence:a,sight:o?cs:ss,nocturnal:!1}),us={slime:{halfWidth:.4,height:.7,health:[24,36],speed:4.2,damage:[6,10],sight:10,essence:1,nocturnal:!1},husk:{halfWidth:.32,height:1.8,health:[90,120],speed:3.5,damage:[12,18],sight:ss,essence:2,nocturnal:!0},wisp:{halfWidth:.3,height:.6,health:[24,34],speed:3,damage:[10,14],sight:22,essence:3,nocturnal:!0},spitter:ls(_n.spitter),knight:ls(_n.knight),drake:ls(_n.drake),golem:{halfWidth:1.1,height:4.4,health:[5e3,5e3],speed:3.1,damage:[34,44],sight:45,essence:50,nocturnal:!1},shark:{halfWidth:.6,height:1.05,health:[32,44],speed:5,damage:[9,13],sight:40,essence:3,nocturnal:!1},nessie:{halfWidth:1.3,height:5.4,health:[1200,1200],speed:2.4,damage:[11,15],sight:cs,essence:25,nocturnal:!1},custom:{halfWidth:.4,height:1.5,health:[50,50],speed:3,damage:[10,10],sight:ss,essence:1,nocturnal:!1}},ds=new WeakMap;function fs({kind:e,design:t}){if(!t)return us[e];let n=ds.get(t);return n||ds.set(t,n=ls(t)),n}var ps=({kind:e,design:t})=>t??_n[e]??null,V=e=>fs(e),ms=({kind:e,design:t})=>e===`golem`||e===`nessie`||t?.boss===!0,hs=({kind:e,design:t})=>t?{name:t.name}:e===`nessie`?{name:Ci}:{},gs=e=>e.kind===`wisp`||ps(e)?.body===`flyer`,_s=e=>e.kind in ar,vs=e=>ms(e)||e.level===3||fs(e).height>=2.1,ys=e=>e.kind===`golem`||fs(e).halfWidth>=.9&&!_s(e),bs={common:{1:{health:.6,damage:.6,essence:.6},2:{health:1,damage:1,essence:1},3:{health:5,damage:2.5,essence:4}},boss:{1:{health:.6,damage:.6,essence:.6},2:{health:1,damage:1,essence:1},3:{health:2.2,damage:1.5,essence:1.8}}},xs=(e,t)=>Math.max(1,Math.round(e*t)),Ss=([e,t],n)=>[xs(e,n),xs(t,n)];function Cs({kind:e,design:t,level:n=2}){let{health:r,damage:i,essence:a}=fs({kind:e,design:t}),o=bs[ms({kind:e,design:t})?`boss`:`common`][n];return{health:Ss(r,o.health),damage:Ss(i,o.damage),essence:xs(a,o.essence)}}var ws=({adventure:e},t,n=1)=>Math.max(1,Math.round(l(e,Cs(t).damage)*n)),Ts=28,Es=30,ec=.45,tc=[X.Planks,X.Brick,X.Log,X.Lantern],nc=new Set([...tc,X.Dirt]),rc=(e,t)=>_s(e)?t-ar[e.kind].draft:gs(e)?t+2:t+.01,ic=e=>!ms(e)&&!gs(e)&&!_s(e);function ac(e,t,n,r,i,a=2,o){let{adventure:s,world:u}=e,d={kind:t,design:o},f=i??(gs(d)?xn(u,n,r):u.surfaceHeight(Math.floor(n),Math.floor(r))),p=_s(d)?cr(e,d.kind,n,f,r):null;if(_s(d)&&!p)return null;let m=rc(d,p?.y??f);if(ys(d))for(;tr(e,n,m,r,{halfWidth:V(d).halfWidth,height:.9});)m++;if(!ys(d)&&tr(e,n,m,r,V(d))||ic(d)&&yn(u,n,f,r))return null;let h=l(s,Cs({kind:t,design:o,level:a}).health),g={id:s.nextId++,kind:t,x:n,y:m,z:r,vx:0,vy:0,vz:0,onGround:!1,inWater:!1,facing:c(s)*Math.PI*2,health:h,maxHealth:h,action:`idle`,time:0,cooldown:1,stuck:0,stays:!0,shrineId:null,dirX:0,dirZ:0,calls:0,...a!==2&&{level:a},...o&&{design:o}};return s.mobs.push(g),g}function H(e,t){e.action=t,e.time=0}var oc=({stays:e,shrineId:t,wokenByPlayers:n})=>e&&t===null&&!n;function sc(e,t,n,r=()=>!0){let{home:i}=t;return i?pc(e,t,1/0,e=>r(e)&&uc(i,e,0))??pc(e,t,1/0,n=>r(n)&&uc(i,n,cc)&&dl(e,t,n)):pc(e,t,oc(t)?1/0:n,r)}var cc=14,lc=12,uc=(e,t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<=e.radius+n&&t.y>e.y-3&&t.y<e.y+lc;function dc(e,t,n){let{home:r}=t;if(!r)return;let i=e=>Math.hypot(e.x-r.x,e.z-r.z),a=Math.max(r.radius,i(n)),o=i(t);if(o<=a)return;let s=r.x+(t.x-r.x)*a/o,c=r.z+(t.z-r.z)*a/o;Object.assign(t,tr(e,s,t.y,c,V(t))?{x:n.x,z:n.z}:{x:s,z:c})}function fc(e,t){let{home:n}=t;if(!n||t.action!==`idle`&&t.action!==`walk`)return!1;let r=Cc(t,n);if(r.distance<Math.max(2,n.radius*.3)||sc(e,t,0))return!1;let{speed:i}=fs(t),a=gs(t)||ys(t)?{...r,jump:0}:tl(e,t,{...n,id:`home ${n.x} ${n.z}`},!1);t.action!==`walk`&&H(t,`walk`),Sc(t,a.x,a.z),xc(t,a.x,a.z,i*.7),a.jump>0&&t.onGround&&(t.vy=a.jump);let{x:o,z:s}=t;return gs(t)?(t.vy=(n.y+3-t.y)*1.5,bc(e,t)):yc(e,t),t.stuck=Math.hypot(t.x-o,t.z-s)<i*.7*.016666666666666666*.25?t.stuck+p:Math.max(0,t.stuck-p*2),!0}function pc(e,t,n,r){let i=null,a=n;for(let n of e.players.values()){if(n.respawnIn>0||r&&!r(n))continue;let e=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z);e<a&&(i=n,a=e)}return i}var mc=({id:e,kind:t,design:n,x:r,y:i,z:a})=>({mobId:e,kind:t,...n&&{design:n.name},x:r,y:i,z:a});function hc(e,t){e.health=0,t.push({type:`mobGone`,playerId:``,...mc(e)}),ms(e)&&e.action!==`asleep`&&t.push({type:`bossGone`,playerId:``,...hs(e)})}function gc(e,t){if(!yn(e.world,t.x,t.y,t.z))return;let n=Sn(e.world,t,({x:n,y:r,z:i})=>ys(t)||!tr(e,n,rc(t,r),i,V(t)));n&&Object.assign(t,{...n,y:rc(t,n.y),vx:0,vy:0,vz:0})}function _c(e,t){xc(t,0,0,0),yc(e,t),t.cooldown===0&&H(t,`walk`)}function vc(e,t,n){return n&&fs(t).nocturnal?!0:pc(e,t,48)===null}function yc(e,t){let n=d-t.y,{height:r}=V(t);return t.inWater=n>r*.5,t.inWater?t.vy+=((n-r*.65)*14-t.vy*4)*p:t.vy=Math.max(-m.maxFallSpeed,t.vy-Ts*p),bc(e,t)}function bc(e,t){let{x:n,z:r}=t,i=n=>ic(t)&&yn(e.world,n.x,n.y,n.z),a=i(t),o=e=>!a&&i(e);if(ir(e,t,p,V(t)),!o(t))return!1;let{x:s,y:c,z:l}=t,u=Math.abs(s-n)>Math.abs(l-r)?[[s,r],[n,l],[n,r]]:[[n,l],[s,r],[n,r]];for(let[n,r]of u)if(!(o({x:n,y:c,z:r})||tr(e,n,c,r,V(t)))){n!==s&&(t.vx=0),r!==l&&(t.vz=0),t.x=n,t.z=r;break}return!0}function xc(e,t,n,r,i=8){let a=1-Math.exp(-i*p),o=r*(e.chill?ec:1);e.vx+=(t*o-e.vx)*a,e.vz+=(n*o-e.vz)*a}function Sc(e,t,n,r=10){let i=Math.atan2(-t,-n),a=Math.atan2(Math.sin(i-e.facing),Math.cos(i-e.facing));e.facing+=a*(1-Math.exp(-r*p))}function Cc(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);return i<.01?{x:0,z:1,distance:i}:{x:n/i,z:r/i,distance:i}}var wc=.5,Tc=2.5,Ec=3,el=(e,t)=>Math.abs(t.y-e.y)>1.7;function tl(e,t,n,r){let i=Cc(t,n),{x:a,z:o,distance:s}=i,c=V(t);t.onGround&&(s<Tc&&!el(t,n)?delete t.detour:(t.stuck>wc||s<Tc)&&(r&&ol(e,t,i)?ns(e,t,n,c)?.steps??1/0:0)<s+5&&(t.detour=!0));let l=t.detour?ns(e,t,n,c):null;if(!l)return t.onGround&&delete t.detour,{x:a,z:o,jump:t.stuck>1.2?function(e,t,n){let r=Math.floor(t.x+n.x*.95),i=Math.floor(t.y+.1),a=Math.floor(t.z+n.z*.95);if(!e.world.isSolid(r,i,a)||ol(e,t,n))return 0;for(let t=1;t<=Ec;t++)if(!e.world.isSolid(r,i+t,a))return Math.sqrt(56*(t+.4));return 0}(e,t,i):0};let u=Cc(t,l);return{x:u.x,z:u.z,jump:l.y>t.y+m.stepHeight?9:0}}function nl(e,t,n){let{halfWidth:r,height:i}=V(e);return Math.hypot(t.x-e.x,t.z-e.z)<r+m.halfWidth+n&&t.y<e.y+i+.3&&t.y+m.height>e.y}function rl(e,t,n){let r=sc(e,t,t.shrineId===null?us.slime.sight:30);if(t.onGround||t.inWater){t.onGround&&xc(t,0,0,0,12),t.action===`walk`&&t.time>.1&&H(t,`idle`);let n=r?.55:2.2;if(t.action===`idle`&&t.time>n){let n=c(e.adventure)*Math.PI*2,i=r?tl(e,t,r,!1):{x:Math.cos(n),z:Math.sin(n),jump:0};t.dirX=i.x,t.dirZ=i.z,t.vy=r?Math.max(8,i.jump):6.5,H(t,`walk`)}}if(t.action===`walk`){if(r&&t.detour){let{x:n,z:i}=tl(e,t,r,!1);Object.assign(t,{dirX:n,dirZ:i})}let n=us.slime.speed*(r?1:.5)*(t.chill?ec:1);t.vx=t.dirX*n,t.vz=t.dirZ*n,Sc(t,t.dirX,t.dirZ)}let{x:i,z:a}=t;yc(e,t),t.action===`walk`&&(t.stuck=r&&Math.hypot(t.x-i,t.z-a)<us.slime.speed*.016666666666666666*.25?t.stuck+p:Math.max(0,t.stuck-p)),r&&t.cooldown===0&&nl(t,r,.12)&&(ln(e,r,{amount:ws(e,t),x:t.x,z:t.z,push:5,mobId:t.id,counters:[`block`,`dodge`]},n),t.cooldown=1.1)}function il(e,t,n){let r=sc(e,t,t.shrineId===null?us.husk.sight:34);if(!r){if(t.time>2.5){let n=c(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),H(t,t.action===`walk`?`idle`:`walk`)}let n=t.action===`walk`?us.husk.speed*.35:0;xc(t,t.dirX,t.dirZ,n),n>0&&Sc(t,t.dirX,t.dirZ),yc(e,t);return}let i=Cc(t,r),a=i.distance<1.55&&Math.abs(r.y-t.y)<1.7;if(Sc(t,i.x,i.z),t.action===`windup`){xc(t,0,0,0),t.time>=.5&&(n.push({type:`mobAttack`,playerId:``,...mc(t)}),i.distance<2&&Math.abs(r.y-t.y)<1.8&&ln(e,r,{amount:ws(e,t),x:t.x,z:t.z,push:6,mobId:t.id,counters:[`block`,`dodge`]},n),t.action===`windup`&&H(t,`recover`)),yc(e,t);return}if(t.action===`recover`){xc(t,0,0,0),t.time>.65&&H(t,`walk`),yc(e,t);return}if(a){H(t,`windup`),yc(e,t);return}t.action!==`walk`&&H(t,`walk`);let o=tl(e,t,r,!0);t.detour&&Sc(t,o.x,o.z),xc(t,o.x,o.z,i.distance<.8&&!t.detour?0:us.husk.speed),o.jump>0&&t.onGround&&(t.vy=o.jump);let{x:s,z:l}=t,u=yc(e,t),d=Math.hypot(t.x-s,t.z-l);t.stuck=(i.distance>.8||t.detour)&&d<us.husk.speed*.016666666666666666*.25?t.stuck+p:Math.max(0,t.stuck-p*2),u||(t.stuck>.25&&t.stuck<1.4&&t.onGround&&(t.vy=9),t.stuck>1.6&&(t.stuck=.9,sl(e,t,o,n)))}var al=(e,t)=>[1,0].map(n=>({x:Math.floor(e.x+t.x*.95),y:Math.floor(e.y)+n,z:Math.floor(e.z+t.z*.95)})),ol=({world:e},t,n)=>al(t,n).some(({x:t,y:n,z:r})=>tc.includes(e.get(t,n,r)));function sl(e,t,n,r){r.push({type:`mobAttack`,playerId:``,...mc(t)});for(let{x:i,y:a,z:o}of al(t,n)){let t=e.world.get(i,a,o);if(!nc.has(t))continue;let n=R(i,a,o),s=(e.damage.get(n)??0)+1;s<n6[t].hits+1?(e.damage.set(n,s),r.push({type:`blockHit`,playerId:``,x:i,y:a,z:o,block:t,hits:s})):(ri(e,i,a,o,r),rs(e));return}}function cl(e,t,n){let r=sc(e,t,t.shrineId===null?us.wisp.sight:34),i=xn(e.world,t.x,t.z)+2+Math.sin(e.adventure.clock*1.7+t.id)*.4;if(r){let a=Cc(t,r);i=Math.max(i,r.y+2);let o=t.id%2==0?1:-1,s=!dl(e,t,r),l=a.distance>10||s?1:a.distance<6?-1:0;xc(t,a.x*l-a.z*o*.6,a.z*l+a.x*o*.6,us.wisp.speed,3),Sc(t,a.x,a.z),t.action===`windup`?t.time>=.7&&(rn(e,`orb`,{x:t.x+a.x*.5,y:t.y+.3,z:t.z+a.z*.5},{x:r.x,y:r.y+1,z:r.z},ws(e,t),n),H(t,`walk`),t.cooldown=2.4+c(e.adventure)):t.cooldown===0&&a.distance<15&&!s&&H(t,`windup`),l>0&&(i=Math.max(i,ul(t)))}else{if(t.time>3){let n=c(e.adventure)*Math.PI*2;t.dirX=Math.cos(n),t.dirZ=Math.sin(n),H(t,`walk`)}xc(t,t.dirX,t.dirZ,1,2)}t.vy+=((i-t.y)*6-t.vy*4)*p,ll(e,t,r)}function ll(e,t,n){let r=n&&Cc(t,n).distance;bc(e,t),t.stuck=n&&r-Cc(t,n).distance<fs(t).speed*.016666666666666666*.1?Math.min(1,t.stuck+p):Math.max(0,t.stuck-p)}var ul=e=>e.stuck>wc?e.y+2:0;function dl(e,t,n){let r=n.x-t.x,i=t.y+V(t).height*.8,a=n.y+1-i,o=n.z-t.z,s=Math.hypot(r,a,o)||1;return z(e.world,t.x,i,t.z,r/s,a/s,o/s,s)===null}var fl=[1,3,5,10],pl=.45,ml=.3,hl=[`foeLevel`,`foeCount`,`placeFoe`,`removeFoe`],gl=class{kinds;level=2;count=fl[0];chosen=-1;held=new Set(hl);moreIn=0;constructor(e){this.kinds=e}get order(){let e=this.kinds[this.chosen];return e?{kind:e,level:this.level,count:this.count}:null}empty(){this.chosen=-1,hl.forEach(e=>this.held.add(e))}update(e,t){let n=new Set(this.held),r=t=>e[t]&&!n.has(t);this.held.clear();for(let t of hl)e[t]&&this.held.add(t);let{foe:i,foeStep:a}=e;i!==null&&i<this.kinds.length&&(this.chosen=i===this.chosen?-1:i);let o=this.kinds.length+1;return this.chosen=(this.chosen+1+a+o)%o-1,r(`foeLevel`)&&(this.level=_l(as,this.level)),r(`foeCount`)&&(this.count=_l(fl,this.count)),r(`removeFoe`)?`remove`:r(`placeFoe`)?(this.moreIn=pl,this.order&&`place`):(e.placeFoe||(this.moreIn=0),this.moreIn<=0||(this.moreIn-=t,this.moreIn>0)?null:(this.moreIn=ml,this.order&&`more`))}},_l=(e,t)=>e[(e.indexOf(t)+1)%e.length],vl=.6,yl=class{pressed=null;waitForRelease=!1;ignoreUntilReleased(){this.pressed=null,this.waitForRelease=!0}update(e,t,n){if(!e){let{pressed:e}=this;return this.pressed=null,this.waitForRelease=!1,e&&{type:`place`,eye:e.eye}}if(this.waitForRelease||(this.pressed??={eye:{...t},seconds:0},this.pressed.seconds+=n,this.pressed.seconds<vl))return null;let r={type:`remove`,eye:this.pressed.eye};return this.ignoreUntilReleased(),r}},bl=.18,xl=3,Sl=2,Cl=0,wl=[2,7],Tl=10,El=11,eu=0,tu=4,nu=6,ru=7,iu=9,au=3,ou=5,su=ou,cu=tu,lu=6,uu=12,du=uu,fu=uu,pu=13,mu=pu,hu=2,gu=14,_u=15,vu=2,yu=3,bu=uu,xu=pu,Su=.35,Cu=0,wu=2,Tu=3,Eu=4,ed=5,td=.38,nd=.11;function rd(){`gamepadInputEmulation`in navigator&&(navigator.gamepadInputEmulation=`gamepad`)}var id=class{updateOffered=!1;wasPressed=!1;sprinting=!1;sprintHeld=!1;stepHeld=!1;levelHeld=0;menuDirection=``;repeatIn=0;menuHeld=[Cu,wu,Tu];waitForRelease=!1;get connected(){return this.current()!==null}get name(){return this.current()?.id??null}get updateHeld(){return this.current()?.buttons[uu]?.pressed??!1}ignoreUntilReleased(){this.levelHeld=0,this.waitForRelease=!0}pollAnyPress(){let e=this.current()?.buttons,t=e?.some((e,t)=>e.pressed&&!(this.updateOffered&&t===uu))??!1,n=t&&!this.wasPressed;return this.wasPressed=t,n?e[mu]?.pressed?`figure`:e[au]?.pressed?`use`:e[El]?.pressed?`camera`:e[hu]?.pressed?`news`:`other`:null}readMenu(e){let t={x:0,y:0,tab:0,confirm:!1,erase:!1,shuffle:!1},n=this.current();if(!n)return t;let r=e=>n.buttons[e]?.pressed??!1;if(this.waitForRelease){if(n.buttons.some(e=>e.pressed))return t;this.waitForRelease=!1,this.menuHeld=[]}let i=e=>r(e)&&!this.menuHeld.includes(e);t.confirm=i(Cu),t.erase=i(wu),t.shuffle=i(Tu),t.tab=Number(i(ed))-Number(i(Eu)),this.menuHeld=[Cu,wu,Tu,Eu,ed].filter(r);let a=Number(r(_u))-Number(r(gu)),o=Number(r(pu))-Number(r(du)),s=ad(n.axes[0],n.axes[1]);a===0&&o===0&&Math.hypot(s.x,s.y)>.5&&(Math.abs(s.x)>Math.abs(s.y)?a=Math.sign(s.x):o=Math.sign(s.y));let c=a===0&&o===0?``:`${a},${o}`;if(this.repeatIn-=e,c!==this.menuDirection)this.repeatIn=td;else if(this.repeatIn<=0)this.repeatIn=nd;else return t;return this.menuDirection=c,{...t,x:a,y:o}}read(e,t){let n=this.current();if(!n)return!1;let r=e=>n.buttons[e]?.pressed??!1;if(this.waitForRelease){if(n.buttons.some(e=>e.pressed))return!0;this.waitForRelease=!1}let i=ad(n.axes[0],n.axes[1]),a=ad(n.axes[2],n.axes[3]),o=r(Cl),s=wl.some(r);r(Tl)&&!this.sprintHeld&&(this.sprinting=!this.sprinting),this.sprintHeld=r(Tl),i.x===0&&i.y===0&&(this.sprinting=!1),e.moveRight+=i.x,e.moveForward-=i.y,e.turnLeft-=od(a.x)*xl*t,e.lookUp-=od(a.y)*Sl*t,e.jump||=o,e.action||=s,e.sprint||=this.sprinting,e.use||=r(au),e.dodge||=r(ou),e.block||=r(cu),e.place||=r(lu),e.swap||=r(fu),e.rise||=r(eu),e.sink||=r(tu),e.camera||=r(El),e.markFlying||=r(su),e.zoom+=((n.buttons[nu]?.value??0)-(n.buttons[ru]?.value??0))*iu*t;let c=Number(r(_u))-Number(r(gu));return this.stepHeld||(e.step+=c,e.foeStep+=c),this.stepHeld=c!==0,e.placeFoe||=r(vu),e.removeFoe||=r(yu),e.foeCount||=r(xu),r(bu)?this.levelHeld+=t:(e.foeLevel||=this.levelHeld>0&&(!this.updateOffered||this.levelHeld<Su),this.levelHeld=0),o||s||r(El)||r(xu)||r(au)||r(ou)||r(cu)||r(lu)||r(fu)||c!==0||i.x!==0||i.y!==0||a.x!==0||a.y!==0}rumble(e,t){this.current()?.vibrationActuator?.playEffect(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e}).catch(()=>{})}current(){let e=null;for(let t of navigator.getGamepads?.()??[])t?.connected&&(!e||t.timestamp>e.timestamp)&&(e=t);return e}};function ad(e=0,t=0){let n=Math.hypot(e,t);if(n<bl)return{x:0,y:0};let r=Math.min(1,(n-bl)/.77);return{x:e/n*r,y:t/n*r}}function od(e){return Math.sign(e)*Math.abs(e)**1.7}var sd=350,cd=class{codes;code=null;pressedAt=-1/0;held=!1;constructor(e){this.codes=e}press(e,t){this.codes.includes(e)&&(e===this.code&&t-this.pressedAt<=sd&&(this.held=!0),this.held&&e!==this.code||(this.code=e,this.pressedAt=t))}release(e){e===this.code&&(this.held=!1)}reset(){this.held=!1,this.pressedAt=-1/0}},ld=100,ud=6,dd=40,fd=4,pd=60,md=2,hd=250,gd=class{onMove=null;pending=[];recent=[];last=null;droppedInRow=0;add(e,t,n){if(e===0&&t===0)return;let r=Math.hypot(e,t);this.recent=this.recent.filter(e=>n-e.time<pd);let i=Math.max(0,...this.recent.map(e=>Math.hypot(e.x,e.y))),a=this.last===null?1/0:r/Math.min(dd,Math.max(1,n-this.last)),o=r>=ld&&a>ud&&r>fd*i&&this.droppedInRow<md;this.droppedInRow=o?this.droppedInRow+1:0,this.last=n;let s={x:e,y:t,time:n,dropped:o};this.onMove?.(s),o||(this.recent.push(s),this.pending.push(s))}take(e){let t={x:0,y:0};for(let{x:n,y:r,time:i}of this.pending)e-i>hd||(t.x+=n,t.y+=r);return this.pending=[],t}reset(){this.pending=[],this.recent=[],this.last=null,this.droppedInRow=0}},_d=.0024,vd=50,yd=100,bd=`KeyR`,xd=200,Sd=2e3,Cd=50,wd=new Set([`SecurityError`,`NotAllowedError`,`WrongDocumentError`,`InUseAttributeError`]),Td=new Set(`KeyW.KeyA.KeyS.KeyD.ArrowUp.ArrowDown.ArrowLeft.ArrowRight.Space.KeyE.KeyF.KeyQ.KeyC.KeyV.ShiftLeft.Tab.Digit1.Digit2.Digit3.Digit4.Digit5.Digit6.Digit7.Digit8.Digit9.Digit0`.split(`.`)),Ed=class{canvas;updateOffered=!1;keys=new Set;run=new cd([`KeyW`,`ArrowUp`]);tapped=new Set;look=new gd;raw=!1;wheel=0;zoom=0;digit=null;anyPress=null;catching=new Set;wanted=!1;attempt=0;releasing=!1;escapeOver=0;enabled=!0;constructor(e){this.canvas=e,addEventListener(`keydown`,e=>{e.code===`Escape`&&(this.escapeOver=1/0)},{capture:!0}),addEventListener(`keyup`,e=>{e.code===`Escape`&&(this.escapeOver=performance.now()+Cd)},{capture:!0}),addEventListener(`keydown`,e=>{if(!this.enabled||e.ctrlKey||e.metaKey||e.altKey||(Td.has(e.code)&&e.preventDefault(),e.repeat))return;this.press(e.code),this.run.press(e.code,e.timeStamp);let t=/^Digit([0-9])$/.exec(e.code);t&&(this.digit=(Number(t[1])+9)%10),e.code!==`Escape`&&!(this.updateOffered&&e.code===bd)&&(this.anyPress={device:`key`,meaning:e.code===`KeyP`?`figure`:e.code===`KeyF`?`use`:e.code===`KeyV`?`camera`:e.code===`KeyN`?`news`:`other`})}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),this.run.release(e.code)}),addEventListener(`mousedown`,e=>{if(!this.enabled||e.target.closest?.(`button`))return;this.anyPress={device:`mouse`,meaning:`other`};let t=`Mouse${e.button}`;this.locked?this.catching.delete(t):this.catching.add(t),this.press(t)}),addEventListener(`mouseup`,e=>this.keys.delete(`Mouse${e.button}`)),addEventListener(`wheel`,e=>{if(!this.locked)return;let t=e.deltaY*(e.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:35);this.wheel+=t,this.zoom+=t/yd},{passive:!0}),addEventListener(`pointermove`,e=>{if(!this.locked||e.pointerType!==`mouse`)return;let t=e.getCoalescedEvents?.()??[],n=t.reduce((e,t)=>e+t.movementX,0)===e.movementX&&t.reduce((e,t)=>e+t.movementY,0)===e.movementY,r=this.raw?1/devicePixelRatio:1;for(let{movementX:i,movementY:a,timeStamp:o}of n&&t.length>0?t:[e])this.look.add(i*r,a*r,o)}),addEventListener(`pointerlockchange`,()=>this.look.reset()),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`blur`,()=>{this.escapeOver=0,this.reset()})}get locked(){return document.pointerLockElement===this.canvas&&!this.releasing}get updateHeld(){return this.keys.has(bd)}async lock(){this.wanted=!0;let e=++this.attempt,t=()=>e===this.attempt,n=performance.now()+Sd;for(;t();){if(this.locked)return`caught`;if(this.releasing||performance.now()<this.escapeOver)n=performance.now()+Sd,await ef(20);else{try{if(!this.canvas.requestPointerLock)return`missing`;await this.catchMouse()}catch(e){if(t()&&!wd.has(e.name))return`missing`}if(!this.locked&&t()){if(performance.now()>n)return`refused`;await ef(xd)}}}return`cancelled`}release(){this.wanted=!1,this.attempt++,this.locked&&(this.releasing=!0,document.exitPointerLock())}async catchMouse(){let e=!1,t={get unadjustedMovement(){return e=!0,!0}};try{this.raw=!1,await this.canvas.requestPointerLock(t),this.raw=e}catch(e){if(e.name!==`NotSupportedError`)throw e;await this.canvas.requestPointerLock()}}onUnlock(e){document.addEventListener(`pointerlockchange`,()=>{let t=this.releasing;this.releasing=!1,this.locked?this.wanted||this.release():t||(this.wanted=!1,this.attempt++,e())})}takePress(){let e=this.anyPress;return this.anyPress=null,e}reset(){this.keys.clear(),this.run.reset(),this.tapped.clear(),this.wheel=this.zoom=0,this.digit=null,this.look.reset()}press(e){this.keys.add(e),this.tapped.add(e)}read(e){let t=(...e)=>e.some(e=>this.keys.has(e)||this.tapped.has(e));e.moveRight+=Number(t(`KeyD`,`ArrowRight`))-Number(t(`KeyA`,`ArrowLeft`)),e.moveForward+=Number(t(`KeyW`,`ArrowUp`))-Number(t(`KeyS`,`ArrowDown`));let n=this.look.take(performance.now());e.turnLeft-=n.x*_d,e.lookUp-=n.y*_d,e.jump||=t(`Space`),e.action||=t(`Mouse0`),e.sprint||=this.run.held||t(`ShiftLeft`),e.use||=t(`KeyF`),e.dodge||=t(`KeyQ`),e.block||=t(`KeyE`),e.place||=t(`Mouse2`),e.swap||=t(`Tab`),e.rise||=t(`Space`),e.sink||=t(`KeyC`),e.camera||=t(`KeyV`),e.mark||=t(`KeyM`),e.zoom+=this.zoom;let r=Math.abs(this.wheel)>=vd?Math.sign(this.wheel):0;e.step+=r,r!==0&&(this.wheel=0),e.pick=this.digit??e.pick,e.foe=this.digit??e.foe,e.foeLevel||=t(`KeyQ`),e.foeCount||=t(`KeyE`),e.placeFoe||=t(`Mouse0`)&&!this.catching.has(`Mouse0`),e.removeFoe||=t(`Mouse2`)&&!this.catching.has(`Mouse2`);let i=this.keys.size>0||this.tapped.size>0||this.zoom!==0||n.x!==0||n.y!==0;return this.zoom=0,this.digit=null,this.tapped.clear(),i}},ef=e=>new Promise(t=>setTimeout(t,e)),tf=150,nf=.8,rf=1.6,af=300,of=1e4,sf=20,cf=class{moves=[];frames=[];caught=null;quietUntil=0;reports=0;move(e){this.moves=[...this.moves.slice(-59),e],e.dropped&&this.catch(e.time,`dropped`)}frame(e,t,n,r){this.frames=[...this.frames.slice(-29),{time:e,yaw:t,pitch:n,pad:r}];let i=this.frames.filter(t=>e-t.time<=tf),a=i.length>1?i:this.frames.slice(-2);if(a.some(e=>Math.abs(e.pitch-n)>nf)?this.catch(e,`pitch`):a.some(e=>Math.abs(e.yaw-t)>rf)&&this.catch(e,`yaw`),!this.caught||e-this.caught.time<af)return null;let{why:o,time:s}=this.caught;this.caught=null,this.quietUntil=e+of,this.reports++;let c=e=>Math.round(e-s);return{why:o,moves:this.moves.map(({x:e,y:t,time:n,dropped:r})=>[c(n),Math.round(e),Math.round(t),...r?[`dropped`]:[]]),frames:this.frames.map(({time:e,yaw:t,pitch:n,pad:r})=>[c(e),...[t,n,r].map(e=>Number(e.toFixed(3)))])}}forget(){this.frames=[]}catch(e,t){this.caught||e<this.quietUntil||this.reports>=sf||(this.caught={time:e,why:t})}},lf=class{gamepad=new id;keyboard;device=`keyboard`;lookLog=new cf;padLook=0;constructor(e){this.keyboard=new Ed(e),this.keyboard.look.onMove=e=>this.lookLog.move(e)}get updateHeld(){return this.gamepad.updateHeld||this.keyboard.updateHeld}set updateOffered(e){this.gamepad.updateOffered=this.keyboard.updateOffered=e}pollAnyPress(){let e=this.gamepad.pollAnyPress(),t=this.keyboard.takePress();return e?{device:`gamepad`,meaning:e}:t}read(e){let t={moveRight:0,moveForward:0,turnLeft:0,lookUp:0,jump:!1,action:!1,sprint:!1,use:!1,dodge:!1,block:!1,place:!1,swap:!1,step:0,pick:null,rise:!1,sink:!1,zoom:0,camera:!1,foe:null,foeStep:0,foeLevel:!1,foeCount:!1,placeFoe:!1,removeFoe:!1,mark:!1,markFlying:!1};this.keyboard.read(t)&&(this.device=`keyboard`);let n=t.lookUp;return this.gamepad.read(t,e)&&(this.device=`gamepad`),this.padLook=t.lookUp-n,t}},uf={WrongVersion:4001,Full:4002,Replaced:4003,BadMessage:4004,Restored:4005};function df(e){let t=+!!e.jump|(e.action?2:0)|(e.sprint?4:0)|(e.use?8:0)|(e.dodge?16:0)|(e.place?32:0)|(e.hand===`tool`?64:0)|(e.hand===`weapon`?128:0)|(e.block?256:0);return[e.moveRight,e.moveForward,e.yaw,e.pitch,t,e.slot,e.craft]}function ff({x:e,y:t,z:n,vx:r,vy:i,vz:a,facing:o,onGround:s,inWater:c}){return[e,t,n,r,i,a,o,!!s|(c?2:0)]}var pf=({x:e,y:t,z:n,yaw:r,pitch:i})=>[e,t,n,r,i],mf=[{maxPixels:2073600,shadowMap:2048,shadowReach:46,grass:1,grassDistance:60},{maxPixels:144e4,shadowMap:2048,shadowReach:40,grass:.6,grassDistance:45},{maxPixels:921600,shadowMap:1024,shadowReach:30,grass:.35,grassDistance:32},{maxPixels:518400,shadowMap:0,shadowReach:0,grass:0,grassDistance:0}],hf=45,gf=3,_f=class{level;fixed;slowFor=0;constructor(e){let t=e===null||e===``?NaN:Number(e);this.fixed=Number.isInteger(t)&&t>=0&&t<mf.length,this.level=this.fixed?t:0}report(e){return this.slowFor=e<hf?this.slowFor+1:0,this.fixed||this.slowFor<gf||this.level===mf.length-1?!1:(this.slowFor=0,this.level++,!0)}},vf=1e3,yf=1001,bf=1002,xf=1003,Sf=1004,Cf=1005,wf=1006,Tf=1007,Ef=1008,ep=1009,tp=1010,np=1011,rp=1012,ip=1013,ap=1014,op=1015,sp=1016,cp=1017,lp=1018,up=1020,dp=35902,fp=35899,pp=1021,mp=1022,hp=1023,gp=1026,_p=1027,vp=1028,yp=1029,bp=1030,xp=1031,Sp=1033,Cp=33776,wp=33777,Tp=33778,Ep=33779,em=35840,tm=35841,nm=35842,rm=35843,im=36196,am=37492,om=37496,sm=37488,cm=37489,lm=37490,um=37491,dm=37808,fm=37809,pm=37810,mm=37811,hm=37812,gm=37813,_m=37814,vm=37815,ym=37816,bm=37817,xm=37818,Sm=37819,Cm=37820,wm=37821,Tm=36492,Em=36494,eh=36495,th=36283,nh=36284,rh=36285,ih=36286,ah=2300,oh=2301,sh=2302,ch=2303,lh=2400,uh=2401,dh=2402,fh=3200,ph=`srgb`,mh=`srgb-linear`,hh=`linear`,gh=`srgb`,_h=7680,vh=35044,yh=35048,bh=2e3;function xh(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Sh={};function Ch(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wh(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=wh(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=wh(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Th(...e){let t=e.join(` `);t in Sh||(Sh[t]=!0,U(...e))}var Eh={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},eg=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tg=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ng=1234567,rg=Math.PI/180,ig=180/Math.PI;function ag(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tg[e&255]+tg[e>>8&255]+tg[e>>16&255]+tg[e>>24&255]+`-`+tg[t&255]+tg[t>>8&255]+`-`+tg[t>>16&15|64]+tg[t>>24&255]+`-`+tg[n&63|128]+tg[n>>8&255]+`-`+tg[n>>16&255]+tg[n>>24&255]+tg[r&255]+tg[r>>8&255]+tg[r>>16&255]+tg[r>>24&255]).toLowerCase()}function og(e,t,n){return Math.max(t,Math.min(n,e))}function sg(e,t){return(e%t+t)%t}function cg(e,t,n){return(1-n)*e+n*t}function lg(e){return 2**Math.floor(Math.log2(e))}function ug(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dg(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ug(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fg(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ug(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pg={DEG2RAD:rg,RAD2DEG:ig,generateUUID:ag,clamp:og,euclideanModulo:sg,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cg,damp:function(e,t,n,r){return cg(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sg(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ng=e);let t=ng+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rg},radToDeg:function(e){return e*ig},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:lg,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fg,denormalize:dg},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=og(this.x,e.x,t.x),this.y=og(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=og(this.x,e,t),this.y=og(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(og(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(og(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mg=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(og(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=og(this.x,e.x,t.x),this.y=og(this.y,e.y,t.y),this.z=og(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=og(this.x,e,t),this.y=og(this.y,e,t),this.z=og(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(og(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hg.copy(this).projectOnVector(e),this.sub(hg)}reflect(e){return this.sub(hg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(og(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hg=new K,gg=new mg,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Th(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_g.makeScale(e,t)),this}rotate(e){return Th(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_g.makeRotation(-e)),this}translate(e,t){return Th(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_g.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_g=new q,vg=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bg=function(){let e={enabled:!0,workingColorSpace:mh,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xg(e.r),e.g=xg(e.g),e.b=xg(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sg(e.r),e.g=Sg(e.g),e.b=Sg(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hh:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mh]:{primaries:t,whitePoint:r,transfer:hh,toXYZ:vg,fromXYZ:yg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ph},outputColorSpaceConfig:{drawingBufferColorSpace:ph}},[ph]:{primaries:t,whitePoint:r,transfer:gh,toXYZ:vg,fromXYZ:yg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ph}}}),e}();function xg(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sg(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cg,wg=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cg===void 0&&(Cg=xh(`canvas`)),Cg.width=e.width,Cg.height=e.height;let t=Cg.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cg}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xh(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xg(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xg(t[e]/255)*255):t[e]=xg(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tg=0,Eg=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ag(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(e_(r[t].image)):e.push(e_(r[t]))}else e=e_(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function e_(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var t_=0,n_=new K,r_=class e extends eg{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yf,i=yf,a=wf,o=Ef,s=hp,c=ep,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ag(),this.name=``,this.source=new Eg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(n_).x}get height(){return this.source.getSize(n_).y}get depth(){return this.source.getSize(n_).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vf:e.x-=Math.floor(e.x);break;case yf:e.x=e.x<0?0:1;break;case bf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vf:e.y-=Math.floor(e.y);break;case yf:e.y=e.y<0?0:1;break;case bf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};r_.DEFAULT_IMAGE=null,r_.DEFAULT_MAPPING=300,r_.DEFAULT_ANISOTROPY=1;var i_=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=og(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=og(this.x,e.x,t.x),this.y=og(this.y,e.y,t.y),this.z=og(this.z,e.z,t.z),this.w=og(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=og(this.x,e,t),this.y=og(this.y,e,t),this.z=og(this.z,e,t),this.w=og(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(og(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},a_=class extends eg{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wf,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new i_(0,0,e,t),this.scissorTest=!1,this.viewport=new i_(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new r_({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wf,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Eg(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},o_=class extends a_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},s_=class extends r_{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xf,this.minFilter=xf,this.wrapR=yf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends r_{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xf,this.minFilter=xf,this.wrapR=yf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},l_=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/u_.setFromMatrixColumn(e,0).length(),i=1/u_.setFromMatrixColumn(e,1).length(),a=1/u_.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f_,e,p_)}lookAt(e,t,n){let r=this.elements;return g_.subVectors(e,t),g_.lengthSq()===0&&(g_.z=1),g_.normalize(),m_.crossVectors(n,g_),m_.lengthSq()===0&&(Math.abs(n.z)===1?g_.x+=1e-4:g_.z+=1e-4,g_.normalize(),m_.crossVectors(n,g_)),m_.normalize(),h_.crossVectors(g_,m_),r[0]=m_.x,r[4]=h_.x,r[8]=g_.x,r[1]=m_.y,r[5]=h_.y,r[9]=g_.y,r[2]=m_.z,r[6]=h_.z,r[10]=g_.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=u_.set(r[0],r[1],r[2]).length(),o=u_.set(r[4],r[5],r[6]).length(),s=u_.set(r[8],r[9],r[10]).length();i<0&&(a=-a),d_.copy(this);let c=1/a,l=1/o,u=1/s;return d_.elements[0]*=c,d_.elements[1]*=c,d_.elements[2]*=c,d_.elements[4]*=l,d_.elements[5]*=l,d_.elements[6]*=l,d_.elements[8]*=u,d_.elements[9]*=u,d_.elements[10]*=u,t.setFromRotationMatrix(d_),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bh,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bh,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},u_=new K,d_=new l_,f_=new K(0,0,0),p_=new K(1,1,1),m_=new K,h_=new K,g_=new K,__=new l_,v_=new mg,y_=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(og(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-og(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(og(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-og(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(og(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-og(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return __.makeRotationFromQuaternion(e),this.setFromRotationMatrix(__,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return v_.setFromEuler(this),this.setFromQuaternion(v_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};y_.DEFAULT_ORDER=`XYZ`;var b_=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},x_=0,S_=new K,C_=new mg,w_=new l_,T_=new K,E_=new K,e1=new K,t1=new mg,n1=new K(1,0,0),r1=new K(0,1,0),i1=new K(0,0,1),a1={type:`added`},o1={type:`removed`},s1={type:`childadded`,child:null},c1={type:`childremoved`,child:null},l1=!0,u1=!0,d1=class e extends eg{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ag(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new y_,r=new mg,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new l_},normalMatrix:{value:new q}}),this.matrix=new l_,this.matrixWorld=new l_,this.matrixAutoUpdate=l1,this.matrixWorldAutoUpdate=u1,this.matrixWorldNeedsUpdate=!1,this.layers=new b_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return C_.setFromAxisAngle(e,t),this.quaternion.multiply(C_),this}rotateOnWorldAxis(e,t){return C_.setFromAxisAngle(e,t),this.quaternion.premultiply(C_),this}rotateX(e){return this.rotateOnAxis(n1,e)}rotateY(e){return this.rotateOnAxis(r1,e)}rotateZ(e){return this.rotateOnAxis(i1,e)}translateOnAxis(e,t){return S_.copy(e).applyQuaternion(this.quaternion),this.position.add(S_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(n1,e)}translateY(e){return this.translateOnAxis(r1,e)}translateZ(e){return this.translateOnAxis(i1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(w_.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?T_.copy(e):T_.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),E_.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?w_.lookAt(E_,T_,this.up):w_.lookAt(T_,E_,this.up),this.quaternion.setFromRotationMatrix(w_),r&&(w_.extractRotation(r.matrixWorld),C_.setFromRotationMatrix(w_),this.quaternion.premultiply(C_.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a1),s1.child=e,this.dispatchEvent(s1),s1.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o1),c1.child=e,this.dispatchEvent(c1),c1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),w_.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),w_.multiply(e.parent.matrixWorld)),e.applyMatrix4(w_),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a1),s1.child=e,this.dispatchEvent(s1),s1.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E_,e,e1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E_,t1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Th(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),l1}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Th(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),l1=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Th(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),u1}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Th(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),u1=e}};d1.DEFAULT_UP=new K(0,1,0);var f1=class extends d1{constructor(){super(),this.isGroup=!0,this.type=`Group`}},p1={type:`move`},m1=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new f1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new f1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new f1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new f1;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},h1={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},g1={h:0,s:0,l:0},_1={h:0,s:0,l:0};function v1(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ph){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bg.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bg.workingColorSpace){return this.r=e,this.g=t,this.b=n,bg.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bg.workingColorSpace){if(e=sg(e,1),t=og(t,0,1),n=og(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=v1(i,r,e+1/3),this.g=v1(i,r,e),this.b=v1(i,r,e-1/3)}return bg.colorSpaceToWorking(this,r),this}setStyle(e,t=ph){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ph){let n=h1[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xg(e.r),this.g=xg(e.g),this.b=xg(e.b),this}copyLinearToSRGB(e){return this.r=Sg(e.r),this.g=Sg(e.g),this.b=Sg(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ph){return bg.workingToColorSpace(y1.copy(this),e),Math.round(og(y1.r*255,0,255))*65536+Math.round(og(y1.g*255,0,255))*256+Math.round(og(y1.b*255,0,255))}getHexString(e=ph){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bg.workingColorSpace){bg.workingToColorSpace(y1.copy(this),t);let n=y1.r,r=y1.g,i=y1.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bg.workingColorSpace){return bg.workingToColorSpace(y1.copy(this),t),e.r=y1.r,e.g=y1.g,e.b=y1.b,e}getStyle(e=ph){bg.workingToColorSpace(y1.copy(this),e);let t=y1.r,n=y1.g,r=y1.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(g1),this.setHSL(g1.h+e,g1.s+t,g1.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(g1),e.getHSL(_1),g1.s===0&&(g1.h=_1.h),_1.s===0&&(_1.h=g1.h);let n=cg(g1.h,_1.h,t),r=cg(g1.s,_1.s,t),i=cg(g1.l,_1.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},y1=new J;J.NAMES=h1;var b1=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},x1=class extends d1{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new y_,this.environmentIntensity=1,this.environmentRotation=new y_,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},S1=new K,C1=new K,w1=new K,T1=new K,E1=new K,e0=new K,t0=new K,n0=new K,r0=new K,i0=new K,a0=new i_,o0=new i_,s0=new i_,c0=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),S1.subVectors(e,t),r.cross(S1);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){S1.subVectors(r,t),C1.subVectors(n,t),w1.subVectors(e,t);let a=S1.dot(S1),o=S1.dot(C1),s=S1.dot(w1),c=C1.dot(C1),l=C1.dot(w1),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,T1)!==null&&T1.x>=0&&T1.y>=0&&T1.x+T1.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,T1)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,T1.x),s.addScaledVector(a,T1.y),s.addScaledVector(o,T1.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return a0.setScalar(0),o0.setScalar(0),s0.setScalar(0),a0.fromBufferAttribute(e,t),o0.fromBufferAttribute(e,n),s0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(a0,i.x),a.addScaledVector(o0,i.y),a.addScaledVector(s0,i.z),a}static isFrontFacing(e,t,n,r){return S1.subVectors(n,t),C1.subVectors(e,t),S1.cross(C1).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return S1.subVectors(this.c,this.b),C1.subVectors(this.a,this.b),S1.cross(C1).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;E1.subVectors(r,n),e0.subVectors(i,n),n0.subVectors(e,n);let s=E1.dot(n0),c=e0.dot(n0);if(s<=0&&c<=0)return t.copy(n);r0.subVectors(e,r);let l=E1.dot(r0),u=e0.dot(r0);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(E1,a);i0.subVectors(e,i);let f=E1.dot(i0),p=e0.dot(i0);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(e0,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return t0.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(t0,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(E1,a).addScaledVector(e0,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},l0=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(d0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(d0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=d0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,d0):d0.fromBufferAttribute(r,t),d0.applyMatrix4(e.matrixWorld),this.expandByPoint(d0);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),f0.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),f0.copy(e.boundingBox)),f0.applyMatrix4(e.matrixWorld),this.union(f0)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,d0),d0.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(y0),b0.subVectors(this.max,y0),p0.subVectors(e.a,y0),m0.subVectors(e.b,y0),h0.subVectors(e.c,y0),!w0(C0,p0,m0,h0,b0)))return!1;g0.subVectors(m0,p0),_0.subVectors(h0,m0),v0.subVectors(p0,h0);let t=[0,-g0.z,g0.y,0,-_0.z,_0.y,0,-v0.z,v0.y,g0.z,0,-g0.x,_0.z,0,-_0.x,v0.z,0,-v0.x,-g0.y,g0.x,0,-_0.y,_0.x,0,-v0.y,v0.x,0];return w0(t,p0,m0,h0,b0)?(x0.crossVectors(g0,_0),t=[x0.x,x0.y,x0.z],w0(t,p0,m0,h0,b0)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,d0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(d0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(u0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),u0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),u0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),u0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),u0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),u0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),u0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),u0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(u0)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},u0=[new K,new K,new K,new K,new K,new K,new K,new K],d0=new K,f0=new l0,p0=new K,m0=new K,h0=new K,g0=new K,_0=new K,v0=new K,y0=new K,b0=new K,x0=new K,S0=new K,C0=[1,0,0,0,1,0,0,0,1];function w0(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){S0.fromArray(e,a);let o=i.x*Math.abs(S0.x)+i.y*Math.abs(S0.y)+i.z*Math.abs(S0.z),s=t.dot(S0),c=n.dot(S0),l=r.dot(S0);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var T0=new K,E0=new G,ev=0,tv=class extends eg{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ev++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=op,this.version=0,this._normalizationScale=e===void 0?void 0:ug(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)E0.fromBufferAttribute(this,t),E0.applyMatrix3(e),this.setXY(t,E0.x,E0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.applyMatrix3(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.applyMatrix4(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.applyNormalMatrix(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.transformDirection(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dg(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fg(e,this.array):Math.round(e*t)}},nv=class extends tv{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rv=class extends tv{constructor(e,t,n){super(new Uint32Array(e),t,n)}},iv=class extends tv{constructor(e,t,n){super(new Float32Array(e),t,n)}},av=new l0,ov=new K,sv=new K,cv=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?av.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ov.subVectors(e,this.center);let t=ov.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ov,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ov.copy(e.center).add(sv)),this.expandByPoint(ov.copy(e.center).sub(sv)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lv=0,uv=new l_,dv=new d1,fv=new K,pv=new l0,mv=new l0,hv=new K,gv=new K,_v=new K,vv=class e extends eg{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=ag(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?rv:nv)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uv.makeRotationFromQuaternion(e),this.applyMatrix4(uv),this}rotateX(e){return uv.makeRotationX(e),this.applyMatrix4(uv),this}rotateY(e){return uv.makeRotationY(e),this.applyMatrix4(uv),this}rotateZ(e){return uv.makeRotationZ(e),this.applyMatrix4(uv),this}translate(e,t,n){return uv.makeTranslation(e,t,n),this.applyMatrix4(uv),this}scale(e,t,n){return uv.makeScale(e,t,n),this.applyMatrix4(uv),this}lookAt(e){return dv.lookAt(e),dv.updateMatrix(),this.applyMatrix4(dv.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fv).negate(),this.translate(fv.x,fv.y,fv.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new iv(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new l0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pv.setFromBufferAttribute(n),this.morphTargetsRelative?(gv.addVectors(this.boundingBox.min,pv.min),_v.addVectors(this.boundingBox.max,pv.max),this.boundingBox.expandByPoint(gv),this.boundingBox.expandByPoint(_v)):(this.boundingBox.expandByPoint(pv.min),this.boundingBox.expandByPoint(pv.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cv);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(pv.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mv.setFromBufferAttribute(n),this.morphTargetsRelative?(gv.addVectors(pv.min,mv.min),_v.addVectors(pv.max,mv.max),pv.expandByPoint(gv),pv.expandByPoint(_v)):(pv.expandByPoint(mv.min),pv.expandByPoint(mv.max))}pv.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hv.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hv));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hv.fromBufferAttribute(a,t),o&&(fv.fromBufferAttribute(e,t),hv.add(fv)),r=Math.max(r,n.distanceToSquared(hv))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tv(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tv(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hv.fromBufferAttribute(e,t),hv.normalize(),e.setXYZ(t,hv.x,hv.y,hv.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tv(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yv=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=ag()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bv(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ag()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xv=new K,Sv=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ug(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xv.fromBufferAttribute(this,t),xv.applyMatrix4(e),this.setXYZ(t,xv.x,xv.y,xv.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xv.fromBufferAttribute(this,t),xv.applyNormalMatrix(e),this.setXYZ(t,xv.x,xv.y,xv.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xv.fromBufferAttribute(this,t),xv.transformDirection(e),this.setXYZ(t,xv.x,xv.y,xv.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ch(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tv(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ch(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dg(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fg(e,this.data.array):Math.round(e*t)}},Cv=new K,wv=new K,Tv=new q,Ev=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cv.subVectors(n,t).cross(wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cv),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tv.getNormalMatrix(e),r=this.coplanarPoint(Cv).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ey=0,ty=class extends eg{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=ag(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_h,this.stencilZFail=_h,this.stencilZPass=_h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ev().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ny=class extends ty{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ry,iy=new K,ay=new K,oy=new K,sy=new G,cy=new G,ly=new l_,uy=new K,dy=new K,fy=new K,py=new G,my=new G,hy=new G,gy=class extends d1{constructor(e=new ny){if(super(),this.isSprite=!0,this.type=`Sprite`,ry===void 0){ry=new vv;let e=new yv(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ry.setIndex([0,1,2,0,2,3]),ry.setAttribute(`position`,new Sv(e,3,0,!1)),ry.setAttribute(`uv`,new Sv(e,2,3,!1))}this.geometry=ry,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ay.setFromMatrixScale(this.matrixWorld),ly.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oy.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ay.multiplyScalar(-oy.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_y(uy.set(-.5,-.5,0),oy,a,ay,r,i),_y(dy.set(.5,-.5,0),oy,a,ay,r,i),_y(fy.set(.5,.5,0),oy,a,ay,r,i),py.set(0,0),my.set(1,0),hy.set(1,1);let o=e.ray.intersectTriangle(uy,dy,fy,!1,iy);if(o===null&&(_y(dy.set(-.5,.5,0),oy,a,ay,r,i),my.set(0,1),(o=e.ray.intersectTriangle(uy,fy,dy,!1,iy))===null))return;let s=e.ray.origin.distanceTo(iy);s<e.near||s>e.far||t.push({distance:s,point:iy.clone(),uv:c0.getInterpolation(iy,uy,dy,fy,py,my,hy,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _y(e,t,n,r,i,a){sy.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cy.copy(sy):(cy.x=a*sy.x-i*sy.y,cy.y=i*sy.x+a*sy.y),e.copy(t),e.x+=cy.x,e.y+=cy.y,e.applyMatrix4(ly)}var vy=new K,yy=new K,by=new K,xy=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vy)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vy.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vy.copy(this.origin).addScaledVector(this.direction,t),vy.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yy.copy(e).add(t).multiplyScalar(.5),by.copy(t).sub(e).normalize(),xy.copy(this.origin).sub(yy);let i=e.distanceTo(t)*.5,a=-this.direction.dot(by),o=xy.dot(this.direction),s=-xy.dot(by),c=xy.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yy).addScaledVector(by,d),f}intersectSphere(e,t){if(e.radius<0)return null;vy.subVectors(e.center,this.origin);let n=vy.dot(this.direction),r=vy.dot(vy)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vy)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,I=M-ee*N,oe=F*ae-I*ie,se=ne*I-re*F,ce=ie*re-ae*ne;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=te*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cy=class extends ty{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y_,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wy=new l_,Ty=new t,Ey=new cv,e2=new K,t2=new K,n2=new K,r2=new K,i2=new K,a2=new K,o2=new K,s2=new G,c2=new G,l2=new G,u2=new i_,d2=new i_,f2=new K,p2=new K,Y=class extends d1{constructor(e=new vv,t=new Cy){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){d2.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(u2.fromBufferAttribute(a[e],t),o?d2.addScaledVector(u2,r):d2.addScaledVector(u2.sub(n),r))}n.add(d2)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ey.copy(n.boundingSphere),Ey.applyMatrix4(i),Ty.copy(e.ray).recast(e.near),Ey.containsPoint(Ty.origin)===!1&&(Ty.intersectSphere(Ey,e2)===null||Ty.origin.distanceToSquared(e2)>(e.far-e.near)**2)||(wy.copy(i).invert(),Ty.copy(e.ray).applyMatrix4(wy),(n.boundingBox===null||Ty.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ty)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=m2(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=m2(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=m2(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=m2(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function m2(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,t2),e.getVertexAttribute(`position`,c,n2),e.getVertexAttribute(`position`,l,r2);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;p2.copy(s),p2.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(p2);return c<n.near||c>n.far?null:{distance:c,point:p2.clone(),object:e}}(e,t,n,r,t2,n2,r2,f2);if(u){let t=new K;c0.getBarycoord(f2,t2,n2,r2,t),i&&(e.getVertexAttribute(`uv`,s,s2),e.getVertexAttribute(`uv`,c,c2),e.getVertexAttribute(`uv`,l,l2),u.uv=new G().addScaledVector(s2,t.x).addScaledVector(c2,t.y).addScaledVector(l2,t.z)),a&&(e.getVertexAttribute(`uv1`,s,s2),e.getVertexAttribute(`uv1`,c,c2),e.getVertexAttribute(`uv1`,l,l2),u.uv1=new G().addScaledVector(s2,t.x).addScaledVector(c2,t.y).addScaledVector(l2,t.z)),o&&(e.getVertexAttribute(`normal`,s,i2),e.getVertexAttribute(`normal`,c,a2),e.getVertexAttribute(`normal`,l,o2),u.normal=new K().addScaledVector(i2,t.x).addScaledVector(a2,t.y).addScaledVector(o2,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};c0.getNormal(t2,n2,r2,n.normal),u.face=n,u.barycoord=t}return u}var h2=class extends r_{constructor(e=null,t=1,n=1,r,i,a,o,s,c=xf,l=xf,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},g2=class extends tv{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_2=new l_,v2=new l_,y2=[],b2=new l0,x2=new l_,S2=new Y,C2=new cv,w2=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new g2(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,x2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new l0),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_2),b2.copy(e.boundingBox).applyMatrix4(_2),this.boundingBox.union(b2)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cv),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_2),C2.copy(e.boundingSphere).applyMatrix4(_2),this.boundingSphere.union(C2)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(S2.geometry=this.geometry,S2.material=this.material,S2.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),C2.copy(this.boundingSphere),C2.applyMatrix4(n),e.ray.intersectsSphere(C2)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_2),v2.multiplyMatrices(n,_2),S2.matrixWorld=v2,S2.raycast(e,y2);for(let e=0,n=y2.length;e<n;e++){let n=y2[e];n.instanceId=i,n.object=this,t.push(n)}y2.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new g2(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new h2(new Float32Array(r*this.count),r,this.count,vp,op));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},T2=new cv,E2=new G(.5,.5),e4=new K,t4=class{constructor(e=new Ev,t=new Ev,n=new Ev,r=new Ev,i=new Ev,a=new Ev){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bh,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),T2.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),T2.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(T2)}intersectsSprite(e){return T2.center.set(0,0,0),T2.radius=.7071067811865476+E2.distanceTo(e.center),T2.applyMatrix4(e.matrixWorld),this.intersectsSphere(T2)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(e4.x=r.normal.x>0?e.max.x:e.min.x,e4.y=r.normal.y>0?e.max.y:e.min.y,e4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(e4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n4=new l_,r4=class e{constructor(){this.coordinateSystem=bh,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];n4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new t4),n[e].setFromProjectionMatrix(n4,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new t4),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},i4=class extends ty{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},a4=new K,o4=new K,s4=new l_,c4=new t,l4=new cv,u4=new K,d4=new K,f4=class extends d1{constructor(e=new vv,t=new i4){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)a4.fromBufferAttribute(t,e-1),o4.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=a4.distanceTo(o4);e.setAttribute(`lineDistance`,new iv(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),l4.copy(n.boundingSphere),l4.applyMatrix4(r),l4.radius+=i,e.ray.intersectsSphere(l4)===!1)return;s4.copy(r).invert(),c4.copy(e.ray).applyMatrix4(s4);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=p4(this,e,c4,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=p4(this,e,c4,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=p4(this,e,c4,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=p4(this,e,c4,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function p4(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(a4.fromBufferAttribute(s,i),o4.fromBufferAttribute(s,a),n.distanceSqToSegment(a4,o4,u4,d4)>r)return;u4.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(u4);if(!(c<t.near||c>t.far))return{distance:c,point:d4.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var m4=new K,h4=new K,g4=class extends f4{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)m4.fromBufferAttribute(t,e),h4.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+m4.distanceTo(h4);e.setAttribute(`lineDistance`,new iv(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_4=class extends r_{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},v4=class extends r_{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},y4=class extends r_{constructor(e,t,n=ap,r,i,a,o=xf,s=xf,c,l=gp,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},b4=class extends y4{constructor(e,t=ap,n=301,r,i,a=xf,o=xf,s,c=gp){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},x4=class extends r_{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},S4=class e extends vv{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new iv(c,3)),this.setAttribute(`normal`,new iv(l,3)),this.setAttribute(`uv`,new iv(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},C4=class e extends vv{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new iv(u,3)),this.setAttribute(`normal`,new iv(d,3)),this.setAttribute(`uv`,new iv(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},w4=new K,T4=new K,E4=new K,e3=new c0,t3=class extends vv{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(rg*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=e3;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),e3.getNormal(E4),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=e3[s[e]],d=e3[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(E4.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:E4.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;w4.fromBufferAttribute(i,t),T4.fromBufferAttribute(i,n),u.push(w4.x,w4.y,w4.z),u.push(T4.x,T4.y,T4.z)}this.setAttribute(`position`,new iv(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},n3=class e extends vv{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new iv(p,3)),this.setAttribute(`normal`,new iv(m,3)),this.setAttribute(`uv`,new iv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},r3=class e extends vv{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new iv(s,3)),this.setAttribute(`normal`,new iv(c,3)),this.setAttribute(`uv`,new iv(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},i3=class e extends vv{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new iv(p,3)),this.setAttribute(`normal`,new iv(m,3)),this.setAttribute(`uv`,new iv(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function a3(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(o3(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(o3(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=a3(e[n]);for(let e in r)t[e]=r[e]}return t}function o3(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s3(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bg.workingColorSpace}var c3={clone:a3,merge:n},l3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,d3=class extends ty{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l3,this.fragmentShader=u3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=a3(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new i_().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new l_().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},f3=class extends d3{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},p3=class extends ty{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y_,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m3=class extends ty{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},h3=class extends ty{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function g3(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _3(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var v3=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},y3=class extends v3{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:i=e,o=2*t-n;break;case dh:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,s=2*n-t;break;case dh:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},b3=class extends v3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},x3=class extends v3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},S3=class extends v3{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=T3(n,t,g,y,r);i[p]=C3(x,o,_,b,m)}return i}};function C3(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function w3(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function T3(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=C3(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=w3(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var E3=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=g3(t,this.TimeBufferType),this.values=g3(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:g3(e.times,Array),values:g3(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_3(e.settings)&&(n.settings={inTangents:g3(e.settings.inTangents,Array),outTangents:g3(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new x3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new y3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new S3(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ah:t=this.InterpolantFactoryMethodDiscrete;break;case oh:t=this.InterpolantFactoryMethodLinear;break;case sh:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ah;case this.InterpolantFactoryMethodLinear:return oh;case this.InterpolantFactoryMethodSmooth:return sh;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_3(this.settings)&&(e6(this.settings.inTangents,e),e6(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_3(this.settings)&&(t6(this.settings.inTangents,e),t6(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sh,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_3(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function e6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function t6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}E3.prototype.ValueTypeName=``,E3.prototype.TimeBufferType=Float32Array,E3.prototype.ValueBufferType=Float32Array,E3.prototype.DefaultInterpolation=oh;var r=class extends E3{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ah,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var r6=class extends E3{constructor(e,t,n,r){super(e,t,n,r)}};r6.prototype.ValueTypeName=`color`;var i6=class extends E3{constructor(e,t,n,r){super(e,t,n,r)}};i6.prototype.ValueTypeName=`number`;var a6=class extends v3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mg.slerpFlat(i,0,a,c-o,a,c,s);return i}},o6=class extends E3{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new a6(this.times,this.values,this.getValueSize(),e)}};o6.prototype.ValueTypeName=`quaternion`,o6.prototype.InterpolantFactoryMethodSmooth=void 0;var s6=class extends E3{constructor(e,t,n){super(e,t,n)}};s6.prototype.ValueTypeName=`string`,s6.prototype.ValueBufferType=Array,s6.prototype.DefaultInterpolation=ah,s6.prototype.InterpolantFactoryMethodLinear=void 0,s6.prototype.InterpolantFactoryMethodSmooth=void 0;var c6=class extends E3{constructor(e,t,n,r){super(e,t,n,r)}};c6.prototype.ValueTypeName=`vector`;var l6=class extends d1{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},u6=class extends l6{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(d1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},d6=new l_,f6=new K,p6=new K,m6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=ep,this.map=null,this.mapPass=null,this.matrix=new l_,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new t4,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new i_(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;f6.setFromMatrixPosition(e.matrixWorld),t.position.copy(f6),p6.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(p6),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){d6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(d6,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(d6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},h6=new K,g6=new mg,_6=new K,v6=class extends d1{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new l_,this.projectionMatrix=new l_,this.projectionMatrixInverse=new l_,this.coordinateSystem=bh,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(h6,g6,_6),_6.x===1&&_6.y===1&&_6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(h6,g6,_6.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(h6,g6,_6),_6.x===1&&_6.y===1&&_6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(h6,g6,_6.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},y6=new K,b6=new G,x6=new G,S6=class extends v6{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ig*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ig*2*Math.atan(Math.tan(rg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){y6.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(y6.x,y6.y).multiplyScalar(-e/y6.z),y6.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(y6.x,y6.y).multiplyScalar(-e/y6.z)}getViewSize(e,t){return this.getViewBounds(e,b6,x6),t.subVectors(x6,b6)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rg*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},C6=class extends m6{constructor(){super(new S6(90,1,.5,500)),this.isPointLightShadow=!0}},w6=class extends l6{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new C6}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},T6=class extends v6{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},E6=class extends m6{constructor(){super(new T6(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eb=class extends l6{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(d1.DEFAULT_UP),this.updateMatrix(),this.target=new d1,this.shadow=new E6}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tb=-90,nb=1,rb=class extends d1{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new S6(tb,nb,e,t);r.layers=this.layers,this.add(r);let i=new S6(tb,nb,e,t);i.layers=this.layers,this.add(i);let a=new S6(tb,nb,e,t);a.layers=this.layers,this.add(a);let o=new S6(tb,nb,e,t);o.layers=this.layers,this.add(o);let s=new S6(tb,nb,e,t);s.layers=this.layers,this.add(s);let c=new S6(tb,nb,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ib=class extends S6{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ab=RegExp(`[\\[\\]\\.:\\/]`,`g`),ob=`[^\\[\\]\\.:\\/]`,sb=`((?:WC+[\\/:])*)`.replace(`WC`,ob),cb=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ob),lb=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ob),ub=RegExp(`^`+sb+`([^\\[\\]:\\/]+)?`+cb+lb+`$`),db=[`material`,`materials`,`bones`,`map`],fb=[`__proto__`,`constructor`,`prototype`],pb=class{constructor(e,t,n){let r=n||mb.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mb=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ab,``)}static parseTrackName(e){let t=ub.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);db.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(fb.includes(r)||fb.includes(n.objectIndex)||fb.includes(i)||fb.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hb(e,t,n,r){let i=function(e){switch(e){case ep:case tp:return{byteLength:1,components:1};case rp:case np:case sp:return{byteLength:2,components:1};case cp:case lp:return{byteLength:2,components:4};case ap:case ip:case op:return{byteLength:4,components:1};case dp:case fp:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case pp:return e*t;case vp:case yp:return e*t/i.components*i.byteLength;case bp:case xp:return e*t*2/i.components*i.byteLength;case mp:return e*t*3/i.components*i.byteLength;case hp:case Sp:return e*t*4/i.components*i.byteLength;case Cp:case wp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tp:case Ep:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tm:case rm:return Math.max(e,16)*Math.max(t,8)/4;case em:case nm:return Math.max(e,8)*Math.max(t,8)/2;case im:case am:case sm:case cm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case om:case lm:case um:case dm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fm:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pm:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mm:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hm:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gm:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _m:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vm:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ym:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bm:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xm:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sm:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cm:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wm:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tm:case Em:case eh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case th:case nh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rh:case ih:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mb.Composite=pb,mb.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mb.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mb.prototype.GetterByBindingType=[mb.prototype._getValue_direct,mb.prototype._getValue_array,mb.prototype._getValue_arrayElement,mb.prototype._getValue_toArray],mb.prototype.SetterByBindingTypeAndVersioning=[[mb.prototype._setValue_direct,mb.prototype._setValue_direct_setNeedsUpdate,mb.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mb.prototype._setValue_array,mb.prototype._setValue_array_setNeedsUpdate,mb.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mb.prototype._setValue_arrayElement,mb.prototype._setValue_arrayElement_setNeedsUpdate,mb.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mb.prototype._setValue_fromArray,mb.prototype._setValue_fromArray_setNeedsUpdate,mb.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gb(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _b(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},vb=class extends o_{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _4(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new S4(5,5,5),i=new d3({name:`CubemapFromEquirect`,uniforms:a3(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=wf),new rb(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yb=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rb(1,10,null),this._boxMesh=new Y(new S4(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cb(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sb(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cb(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sb(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bb(e,t,n){return new vb(e,{minFilter:Ef,generateMipmaps:t,type:sp,colorSpace:mh,depthBuffer:n})}function xb(e,t,n){return new d3({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sb(e){return xb(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cb(e){return xb(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wb=256,Tb=256,Eb=512,e8=class{constructor(e){this._cubeMapGenerator=new yb(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(lg(6/i),16),wb),o=Math.min(2*a,Tb),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bb(a,!1,!1),n.texture.minFilter=wf);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xb(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lg(n),Tb),Eb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bb(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},t8={basic:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:n([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:n([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new J(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:n([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:n([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:n([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:n([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:n([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:n([Q.lights,Q.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};t8.physical={uniforms:n([t8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var n8={r:0,b:0,g:0},r8=new l_,i8=new q;i8.set(-1,0,0,0,1,0,0,0,1);function a8(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new e8(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(n8,s3(e)),n.buffers.color.setClear(n8.r,n8.g,n8.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new S4(1,1,1),new d3({name:`BackgroundCubeMaterial`,uniforms:a3(t8.backgroundCube.uniforms),vertexShader:t8.backgroundCube.vertexShader,fragmentShader:t8.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(r8.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(i8),l.material.toneMapped=bg.getTransfer(i.colorSpace)!==gh,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new n3(2,2),new d3({name:`BackgroundMaterial`,uniforms:a3(t8.background.uniforms),vertexShader:t8.background.vertexShader,fragmentShader:t8.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bg.getTransfer(i.colorSpace)!==gh,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function o8(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function s8(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function c8(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function l8(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ev,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var u8=256,d8=3,f8=20,p8=256,m8=16,h8=3,g8=new K,_8=new J,v8=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yb(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=g8}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_8));let h=new rb(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u8,lg(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?u8:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bb(e,!1,!1),n=Math.log2(e)-d8;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bb(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xb(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p8}u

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
	`),this._integrationMaterial=xb(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m8}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/m8);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-h8)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(p8*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xb(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f8}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function y8(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new v8(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new v8(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vb(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function b8(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Th(`WebGLRenderer: `+e+` extension not supported.`),t}}}function x8(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rv:nv)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function S8(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function C8(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function w8(e,t,n){let r=new WeakMap,i=new i_;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new s_(h,p,m,u);g.type=op,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function T8(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var E8={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ex(e,t,n,r,i,a){let o=new o_(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vv;u.setAttribute(`position`,new iv([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new iv([0,2,0,0,2,0],2));let d=new f3({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new T6(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new o_(t,n,{type:sp,depthBuffer:!1,stencilBuffer:!1}),c=new o_(t,n,{type:sp,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new y4(t,n),a===!0&&(l.format=_p,l.type=up)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bg.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=E8[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var tx=new r_,nx=new y4(1,1),rx=new b4(1),ix=new s_,ax=new e,ox=new _4,sx=[],cx=[],lx=new Float32Array(16),ux=new Float32Array(9),dx=new Float32Array(4);function fx(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sx[i];if(a===void 0&&(a=new Float32Array(i),sx[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function px(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mx(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hx(e,t){let n=cx[t];n===void 0&&(n=new Int32Array(t),cx[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _x(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(px(n,t))return;e.uniform2fv(this.addr,t),mx(n,t)}}function vx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(px(n,t))return;e.uniform3fv(this.addr,t),mx(n,t)}}function yx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(px(n,t))return;e.uniform4fv(this.addr,t),mx(n,t)}}function bx(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(px(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mx(n,t)}else{if(px(n,r))return;dx.set(r),e.uniformMatrix2fv(this.addr,!1,dx),mx(n,r)}}function xx(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(px(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mx(n,t)}else{if(px(n,r))return;ux.set(r),e.uniformMatrix3fv(this.addr,!1,ux),mx(n,r)}}function Sx(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(px(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mx(n,t)}else{if(px(n,r))return;lx.set(r),e.uniformMatrix4fv(this.addr,!1,lx),mx(n,r)}}function Cx(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(px(n,t))return;e.uniform2iv(this.addr,t),mx(n,t)}}function Tx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(px(n,t))return;e.uniform3iv(this.addr,t),mx(n,t)}}function Ex(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(px(n,t))return;e.uniform4iv(this.addr,t),mx(n,t)}}function e5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(px(n,t))return;e.uniform2uiv(this.addr,t),mx(n,t)}}function n5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(px(n,t))return;e.uniform3uiv(this.addr,t),mx(n,t)}}function r5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(px(n,t))return;e.uniform4uiv(this.addr,t),mx(n,t)}}function i5(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i5(nx):tx,n.setTexture2D(t||a,i)}function o5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ax,i)}function s5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i5(rx):ox,n.setTextureCube(t||a,i)}function c5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ix,i)}function l5(e,t){e.uniform1fv(this.addr,t)}function u5(e,t){let n=fx(t,this.size,2);e.uniform2fv(this.addr,n)}function d5(e,t){let n=fx(t,this.size,3);e.uniform3fv(this.addr,n)}function f5(e,t){let n=fx(t,this.size,4);e.uniform4fv(this.addr,n)}function p5(e,t){let n=fx(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m5(e,t){let n=fx(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h5(e,t){let n=fx(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g5(e,t){e.uniform1iv(this.addr,t)}function _5(e,t){e.uniform2iv(this.addr,t)}function v5(e,t){e.uniform3iv(this.addr,t)}function y5(e,t){e.uniform4iv(this.addr,t)}function b5(e,t){e.uniform1uiv(this.addr,t)}function x5(e,t){e.uniform2uiv(this.addr,t)}function S5(e,t){e.uniform3uiv(this.addr,t)}function C5(e,t){e.uniform4uiv(this.addr,t)}function w5(e,t,n){let r=this.cache,i=t.length,a=hx(n,i),o;px(r,a)||(e.uniform1iv(this.addr,a),mx(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i5(nx):tx;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T5(e,t,n){let r=this.cache,i=t.length,a=hx(n,i);px(r,a)||(e.uniform1iv(this.addr,a),mx(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ax,a[e])}function E5(e,t,n){let r=this.cache,i=t.length,a=hx(n,i),o;px(r,a)||(e.uniform1iv(this.addr,a),mx(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i5(rx):ox;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e7(e,t,n){let r=this.cache,i=t.length,a=hx(n,i);px(r,a)||(e.uniform1iv(this.addr,a),mx(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ix,a[e])}var t7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gx;case 35664:return _x;case 35665:return vx;case 35666:return yx;case 35674:return bx;case 35675:return xx;case 35676:return Sx;case 5124:case 35670:return Cx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return e5;case 36294:return t5;case 36295:return n5;case 36296:return r5;case 35678:case 36198:case 36298:case 36306:case 35682:return a5;case 35679:case 36299:case 36307:return o5;case 35680:case 36300:case 36308:case 36293:return s5;case 36289:case 36303:case 36311:case 36292:return c5}}(t.type)}},n7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l5;case 35664:return u5;case 35665:return d5;case 35666:return f5;case 35674:return p5;case 35675:return m5;case 35676:return h5;case 5124:case 35670:return g5;case 35667:case 35671:return _5;case 35668:case 35672:return v5;case 35669:case 35673:return y5;case 5125:return b5;case 36294:return x5;case 36295:return S5;case 36296:return C5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return T5;case 35680:case 36300:case 36308:case 36293:return E5;case 36289:case 36303:case 36311:case 36292:return e7}}(t.type)}},r7=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i7=/(\w+)(\])?(\[|\.)?/g;function a7(e,t){e.seq.push(t),e.map[t.id]=t}function o7(e,t,n){let r=e.name,i=r.length;for(i7.lastIndex=0;;){let a=i7.exec(r),o=i7.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a7(n,l===void 0?new t7(s,e,t):new n7(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r7(s),a7(n,e)),n=e}}}var s7=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o7(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c7(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l7=37297,u7=0,d7=new q;function f7(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p7={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m7=new K;function h7(e){return e!==``}function g7(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _7(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v7=/^[ \t]*#include +<([\w\d./]+)>/gm;function y7(e){return e.replace(v7,b7)}function b7(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y7(n)}var x7=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S7(e){return e.replace(x7,C7)}function C7(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w7(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var T7={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E7={302:`ENVMAP_MODE_REFRACTION`},e9={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t9(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T7[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E7[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e9[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h7).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h7).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h7).join(`
`)).length>0&&(g+=`
`)):(h=[w7(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h7).join(`
`),g=[w7(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p7[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){bg._getMatrix(d7,bg.workingColorSpace,e);let t=`mat3( ${d7.elements.map(e=>e.toFixed(4))} )`;switch(bg.getTransfer(e)){case hh:return[t,`LinearTransferOETF`];case gh:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bg.getLuminanceCoefficients(m7),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m7.x.toFixed(4)}, ${m7.y.toFixed(4)}, ${m7.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h7).join(`
`)),o=y7(o),o=g7(o,n),o=_7(o,n),s=y7(s),s=g7(s,n),s=_7(s,n),o=S7(o),s=S7(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c7(i,i.VERTEX_SHADER,v),x=c7(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f7(i,b,`vertex`),n=f7(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s7(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l7)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u7++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n9=0,r9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i9(e),t.set(e,n)),n}},i9=class{constructor(e){this.id=n9++,this.code=e,this.usedTimes=0}};function a9(e,t,n,r,i,a){let o=new b_,s=new r9,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=t8[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bg.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&bg.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&bg.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=t8[t];n=c3.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t9(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o9(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l9(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s9),r.length>1&&r.sort(t||c9),i.length>1&&i.sort(t||c9)}}}function u9(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l9,e.set(t,[i])):n>=r.length?(i=new l9,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d9(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var f9=0;function p9(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m9(e){let t=new d9,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new l_,o=new l_;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p9);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f9++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h9(e){let t=new m9(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g9(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h9(e),t.set(n,[a])):r>=i.length?(a=new h9(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _9=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v9=`uniform sampler2D shadow_pass;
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
}`,y9=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],b9=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],x9=new l_,S9=new K,C9=new K;function w9(e,t,n){let r=new t4,i=new G,a=new G,o=new i_,s=new m3,c=new h3,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new d3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:_9,fragmentShader:v9}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vv;m.setAttribute(`position`,new tv(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new o_(i.x,i.y,{format:bp,type:sp,minFilter:wf,magFilter:wf,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new y4(i.x,i.y,op),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gp,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xf,d.map.depthTexture.magFilter=xf}else l.isPointLight?(d.map=new vb(i.x),d.map.depthTexture=new b4(i.x,ap)):(d.map=new o_(i.x,i.y),d.map.depthTexture=new y4(i.x,i.y,ap)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gp,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=wf,d.map.depthTexture.magFilter=wf):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xf,d.map.depthTexture.magFilter=xf);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S9.setFromMatrixPosition(l.matrixWorld),e.position.copy(S9),C9.copy(e.position),C9.add(y9[t]),e.up.copy(b9[t]),e.lookAt(C9),e.updateMatrixWorld(),n.makeTranslation(-S9.x,-S9.y,-S9.z),x9.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x9,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new o_(i.x,i.y,{format:bp,type:sp}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T9(e,t){let n=new function(){let t=!1,n=new i_,r=null,i=new i_(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Eh[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new i_().fromArray(ee),re=new i_().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),F(e.CULL_FACE),ce(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E9(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xh(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hh:bg.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=bg.getPrimaries(bg.workingColorSpace),r=o.colorSpace===``?null:bg.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_p,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ee={[vf]:e.REPEAT,[yf]:e.CLAMP_TO_EDGE,[bf]:e.MIRRORED_REPEAT},te={[xf]:e.NEAREST,[Sf]:e.NEAREST_MIPMAP_NEAREST,[Cf]:e.NEAREST_MIPMAP_LINEAR,[wf]:e.LINEAR,[Tf]:e.LINEAR_MIPMAP_NEAREST,[Ef]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Th(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=xf,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Sf:xf),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=bg.getPrimaries(bg.workingColorSpace),r=o.colorSpace===``?null:bg.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===_p,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hb(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hb(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bg.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=I,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function eS(e,t){return{convert:function(n,r=``){let i,a=bg.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,rS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new x4(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new d3({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new n3(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iS=class extends eg{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new rS,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new S6;T.viewport=new i_;let E=new S6;E.viewport=new i_;let D=[T,E],O=new ib,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new m1,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new m1,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new m1,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_p:gp,a=_.stencil?up:ap);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new o_(d.textureWidth,d.textureHeight,{format:hp,type:ep,depthTexture:new y4(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new o_(f.framebufferWidth,f.framebufferHeight,{format:hp,type:ep,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ig*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new gb;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new S6,o.layers.enable(n),o.viewport=new i_,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new x4,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},aS=new l_,oS=new q;oS.set(-1,0,0,0,1,0,0,0,1);function sS(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oS),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,s3(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cS(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uS=null,dS=class{constructor(e={}){let{canvas:t=function(){let e=xh(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ep}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sp,xp,yp]),g=new Set([ep,ap,rp,up,cp,lp]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ph;let j=0,M=0,N=null,P=-1,ee=null,te=new i_,ne=new i_,re=null,ie=new J(0),ae=0,F=t.width,I=t.height,oe=1,se=null,ce=null,le=new i_(0,0,F,I),ue=new i_(0,0,F,I),de=!1,fe=new t4,pe=new r4,me=!1,he=!1,ge=new l_,_e=new K,ve=new i_,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?oe:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),W(`WebGLRenderer: `+e.message),e}function gt(){Ce=new b8(L),Ce.init(),pt=new eS(L,Ce),we=new c8(L,Ce,e,pt),R=new T9(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new C8(L),z=new o9,B=new E9(L,Ce,R,z,we,pt,Te),Ee=new y8(T),et=new _b(L),mt=new o8(L,et),tt=new x8(L,et,Te,mt),nt=new T8(L,tt,et,mt,Te),ut=new w8(L,we,B),st=new l8(z),rt=new a9(T,Ee,Ce,we,mt,st),it=new sS(T,z),at=new u9,ot=new g9(Ce),lt=new a8(T,Ee,R,nt,p,s),ct=new w9(T,nt,we),ht=new cS(L,Te,we,R),dt=new s8(L,Ce,Te),ft=new S8(L,Ce,Te),Te.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=Te}m!==1009&&(w=new ex(m,t.width,t.height,o,r,i));let _t=new iS(T,L);function vt(e){e.preventDefault(),Ch(`WebGLRenderer: Context Lost.`),E=!0}function yt(){Ch(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Te.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&e!==oe&&(oe=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){_t.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),w!==null&&w.dispose(),lt.dispose(),at.dispose(),ot.dispose(),B.dispose(),z.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bg.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==ee)){let t=e===ee&&r.id===P;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(uS===null&&(uS=new h2(lS,16,16,bp,sp),uS.name=`DFG_LUT`,uS.minFilter=wf,uS.magFilter=wf,uS.wrapS=yf,uS.wrapT=yf,uS.generateMipmaps=!1,uS.needsUpdate=!0),uS)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}s7.upload(L,cn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s7.upload(L,cn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new gb;function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new o_(1,1,{generateMipmaps:!0,type:e?sp:ep,minFilter:Ef,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bg.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ln(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),ln(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s7.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function un(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,bh,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);be&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),be&&lt.render(e),tn(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(oe).round(),ne.copy(ue).multiplyScalar(oe).round(),re=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=un(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=un(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bg._getDrawingBufferColorSpace(e),t.unpackColorSpace=bg._getUnpackColorSpace()}},fS=new K;function pS(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;fS.copy(t),fS[r]=0,fS.normalize();let l=.5*o/(o+s),u=1-fS.angleTo(e)/c;return Math.sign(fS[n])===1?u*l:s/(o+s)+l+l*(1-u)}var mS=class e extends S4{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=pS(m,c,`z`,`y`,i,n),f[a+1]=1-pS(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-pS(m,c,`z`,`y`,i,n),f[a+1]=1-pS(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-pS(m,c,`x`,`z`,i,e),f[a+1]=pS(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-pS(m,c,`x`,`z`,i,e),f[a+1]=1-pS(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-pS(m,c,`x`,`y`,i,e),f[a+1]=1-pS(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=pS(m,c,`x`,`y`,i,e),f[a+1]=1-pS(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function hS(e,{group:t,size:n,middle:r},{at:i,size:a,color:o,glow:s},c){e.box(t,e.material(o,+!!s),[a[0]*n[0],a[1]*n[1],a[2]*n[2]],[r[0]+i[0]*n[0]*c,r[1]+i[1]*n[1],r[2]-i[2]*n[2]])}var gS={lean:0,left:0,right:0,head:0,twist:0,asleep:!1};function _S({action:e,attack:t,time:n}){if(e===`asleep`)return{...gS,lean:-.22,head:-.55,asleep:!0};if(e===`breath`)return{...gS,lean:-.15,head:-.12+Math.sin(n*30)*.03,left:-.5,right:-.5};if(e===`charge`)return{...gS,lean:-.4,left:-.9,right:-.9};if(e===`dive`)return{...gS,lean:-.5,left:-1.2,right:-1.2};if(e===`recover`){let e=Math.max(0,1-n*2.6);return{...gS,left:t===`swipe`?0:.9*e,right:.9*e,lean:-.28*e,twist:t===`swipe`?.6*e:0}}if(e!==`windup`||!t)return gS;let r=Math.min(1,n/(dr(t).windup*.6)),i=Math.sin(n*40)*.03*r;switch(t){case`swipe`:return{...gS,right:2.2*r,twist:-.6*r,lean:.08*r};case`smash`:return{...gS,left:2.4*r,right:2.4*r,lean:.2*r};case`slam`:return{...gS,left:3*r,right:3*r,head:.35*r,lean:.2*r+.24*Math.min(1,n/dr(t).windup)+i};case`rock`:return{...gS,left:2.7*r,right:2.7*r,lean:.1*r};case`charge`:return{...gS,left:-.7*r,right:-.7*r,lean:-.3*r+i};case`dive`:return{...gS,left:1.1*r,right:1.1*r,lean:.35*r+i};case`breath`:return{...gS,head:.6*r,lean:.12*r,left:-.4*r,right:-.4*r};case`summon`:return{...gS,left:2.8*r+i*4,right:2.8*r-i*4,head:.4*r};default:return{...gS,right:1.7*r,head:.15*r}}}function vS(e,t,n,r=0){let i=new f1;return i.position.set(t,n,r),e.add(i),i}function yS(e,t,n,[r,i,a],o){let s=vS(n,0,0),c=e.material(t.colors.eyes,1);for(let t of[-1,1])e.box(s,c,[r*.2,i*.16,a*.08],[o[0]+t*r*.25,o[1]+i*.08,o[2]-a*.52]);return s}var bS={biped:{leg:.4,torso:[.28,.36,.16],head:[.21,.21,.21],arm:[.09,.3,.1],hand:[.08,.1,.09]},giant:{leg:.32,torso:[.5,.46,.32],head:[.22,.2,.21],arm:[.16,.36,.18],hand:[.2,.22,.21]}};function xS(e,t){let n=e.size,r=bS[e.body===`giant`?`giant`:`biped`],[i,a,o,s]=[r.torso,r.head,r.arm,r.hand].map(e=>[e[0]*n,e[1]*n,e[2]*n]),c=t.material(e.colors.body),l=t.material(e.colors.trim),u=r.leg*n,d=vS(t.body,0,u);t.box(d,c,i,[0,i[1]/2,0]),t.box(d,l,[i[0]*1.08,i[1]*.2,i[2]*1.12],[0,i[1]*.08,0]);let f=vS(d,0,i[1],-i[2]*.12),p=[0,a[1]*.52,0];t.box(f,c,a,p);let m=yS(t,e,f,a,p),h=[],g=[-1,1].map(e=>{let n=vS(d,e*(i[0]+o[0])*.52,i[1]*.92);t.box(n,l,o,[0,-o[1]*.45,0]);let r=[0,-o[1]*.95-s[1]*.3,0];return t.box(n,c,s,r),h.push({group:n,size:s,middle:r}),n}),_=[-1,1].map(e=>{let n=vS(t.body,e*i[0]*.27,u);return t.box(n,l,[i[0]*.4,u,i[2]*.8],[0,-u/2,0]),n});return{eyes:m,parts:{head:{group:f,size:a,middle:p},body:{group:d,size:i,middle:[0,i[1]/2,0]},hand:h[1],otherHand:h[0]},move(e,t){_[0].rotation.x=t*.75,_[1].rotation.x=-t*.75,g[0].rotation.x=e.left||-t*.5,g[1].rotation.x=e.right||t*.5,d.rotation.set(e.lean,e.twist,0),f.rotation.x=e.head}}}var SS={biped:xS,giant:xS,quadruped:function(e,t){let n=e.size,r=t.material(e.colors.body),i=t.material(e.colors.trim),a=[n*.56,n*.46,n*1.02],o=[n*.4,n*.36,n*.44],s=[n*.18,n*.12,n*.22],c=n*.4,l=vS(t.body,0,c,n*.3),u=[0,a[1]/2,-n*.3];t.box(l,r,a,u),t.box(l,i,[a[0]*.7,a[1]*.2,a[2]*.96],[0,a[1]*.98,-n*.3]),t.box(l,i,[n*.12,n*.12,n*.5],[0,a[1]*.72,n*.42]);let d=vS(l,0,a[1]*.82,-n*.76),f=[0,n*.06,-o[2]*.42];t.box(d,r,o,f),t.box(d,i,[o[0]*.7,o[1]*.45,o[2]*.4],[0,f[1]-o[1]*.2,f[2]-o[2]*.6]);let p=yS(t,e,d,o,f),m=[],h=(e,o,l,u)=>{let d=vS(e,o*a[0]*.36,l,u);t.box(d,i,[n*.16,c,n*.18],[0,-c/2,0]);let f=[0,-c+s[1]/2,-n*.03];return t.box(d,r,s,f),m.push({group:d,size:s,middle:f}),d},g=[-1,1].map(e=>h(l,e,.02,-n*.68)),_=[-1,1].map(e=>h(t.body,e,c,n*.62-n*.3+n*.02));return{eyes:p,parts:{head:{group:d,size:o,middle:f},body:{group:l,size:a,middle:u},hand:m[1],otherHand:m[0]},move(e,t){let n=Math.max(0,Math.min(e.left,e.right))/2.4;l.rotation.x=n*.6+(e.asleep?0:e.lean*.35),g[0].rotation.x=e.left?e.left*.35:t*.8,g[1].rotation.x=e.right?e.right*.5:-t*.8,_[0].rotation.x=-t*.8,_[1].rotation.x=t*.8,d.rotation.set(e.head,e.twist*.5,0)}}},flyer:function(e,t){let n=e.size,r=t.material(e.colors.body),i=t.material(e.colors.trim),a=[n*.42,n*.4,n*.9],o=[n*.34,n*.32,n*.42],s=[n*.1,n*.16,n*.14],c=vS(t.body,0,n*.5);t.box(c,r,a,[0,0,0]),t.box(c,i,[n*.14,n*.12,n*.55],[0,n*.04,n*.68]),t.box(c,i,[n*.3,n*.05,n*.22],[0,n*.04,+n]);let l=vS(c,0,n*.14,-n*.42),u=[0,n*.06,-n*.16];t.box(l,r,o,u),t.box(l,i,[o[0]*.6,o[1]*.4,o[2]*.5],[0,u[1]-o[1]*.2,u[2]-o[2]*.6]);let d=yS(t,e,l,o,u),f=[-1,1].map(e=>{let o=vS(c,e*a[0]*.45,n*.12);t.box(o,r,[n*.6,n*.06,n*.5],[e*n*.3,0,0]);let s=vS(o,e*n*.6,0);return t.box(s,i,[n*.55,n*.05,n*.36],[e*n*.27,0,n*.04]),{side:e,inner:o,outer:s}}),p=[-1,1].map(e=>{let r=[e*n*.14,-n*.26,n*.1];return t.box(c,i,s,r),{group:c,size:s,middle:r}});return{eyes:d,parts:{head:{group:l,size:o,middle:u},body:{group:c,size:a,middle:[0,0,0]},hand:p[1],otherHand:p[0]},move(e,t,n,r){let i=e.asleep||n.action===`recover`&&n.attack===`dive`?-.35:Math.sin(r*9+n.id)*.5,a=n.action===`dive`?1:n.action===`windup`&&n.attack===`dive`?.9:i;for(let{side:e,inner:t,outer:n}of f)t.rotation.z=e*a,n.rotation.z=e*a*.7;c.rotation.x=e.lean,l.rotation.x=e.head}}},slime:function(e,t){let n=e.size,r=n*gn.slime.halfWidth*2,i=t.material(e.colors.body,.12);Object.assign(i,{transparent:!0,opacity:.85});let a=[r,n*.86,r],o=[0,n*.43,0],s=vS(t.body,0,0);t.box(s,i,a,o),t.box(s,i,[r*.75,n*.16,r*.75],[0,n*.92,0]),t.box(s,t.material(e.colors.trim),[r*.45,n*.4,r*.45],[0,n*.4,0]);let c=yS(t,e,s,[r,n*1.1,r],[0,n*.5,0]),l={group:s,size:a,middle:o},u=e=>({group:s,size:[r*.22,n*.22,r*.22],middle:[e*r*.62,n*.35,0]});return{eyes:c,parts:{head:l,body:l,hand:u(1),otherHand:u(-1)},move(e,t,n,r){let i=n.action===`windup`?Math.min(1,n.time/.5):0,a=e.asleep?.75:n.action===`windup`?1-i*.32:n.action===`recover`?1+Math.sin(n.time*14)*.12*Math.max(0,1-n.time):1-Math.sin(r*5+n.id)*.06;s.scale.set(1/Math.sqrt(a),a,1/Math.sqrt(a))}}}},CS={full:1/0,gone:1/0},wS=1e6,TS={zenith:{value:new J},horizon:{value:new J},glow:{value:new J},sun:{value:new K(0,1,0)},night:{value:0},hazeCentre:{value:new G},hazeRange:{value:new G(wS,wS*2)},hazeTint:{value:1}},ES=CS;function eC(e,t,n){ES=e,TS.hazeCentre.value.set(t.x,t.z),TS.hazeRange.value.set(Math.min(wS,ES.full),Math.min(wS*2,ES.gone)),TS.hazeTint.value=+!n}function tC(e,t){let{x:n,y:r}=TS.hazeCentre.value,i=Math.hypot(e-n,t-r);if(i<=ES.full)return 1;if(i>=ES.gone)return 0;let a=(i-ES.full)/(ES.gone-ES.full);return 1-a*a*(3-2*a)}function nC(e,t,n){let{x:r,y:i}=TS.hazeCentre.value;return Math.hypot(Math.max(e-r,0,r-e-n),Math.max(t-i,0,i-t-n))<ES.gone}var rC=`
  uniform vec2 hazeCentre;
  uniform vec2 hazeRange;
`,iC=`
  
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
`,aC=`
  ${iC}
  ${rC}
  uniform float hazeTint;
`,oC=`
  attribute vec4 pattern;
  ${rC}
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
    ${aC}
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
`,ty.prototype.onBeforeCompile=e=>{Object.assign(e.uniforms,TS)};function sC(e){return e.defines={...e.defines,HAZE_CUT:``},e}function cC(e){return e.defines={...e.defines,HAZE_NONE:``},e}var lC=new S4(1,1,1),uC=[0xffb52e,0xff6a14,0xe83a0c].map(e=>new Cy({color:e,transparent:!0,opacity:.8,depthWrite:!1})),dC=26,fC=class{group=new f1;sparks=[];hide(){for(let e of this.sparks)e.visible=!1}update(e,t){let n=e.action===`breath`;n&&this.sparks.length===0&&(this.sparks=Array.from({length:dC},(e,t)=>new Y(lC,uC[t%uC.length])),this.group.add(...this.sparks));let{height:r,halfWidth:i}=V(e),a=dr(`breath`).to;this.sparks.forEach((o,s)=>{if(o.visible=n,!n)return;let c=(t*1.9+s/dC)%1;c*a>e.time*14&&(o.visible=!1);let l=Math.sin(s*2.4)*Math.tan(Math.acos(mr))*.85,u=r*.75,d=gs(e)?-1.6:.7;o.position.set(l*c*a,u+(d-u)*c+Math.sin(s*5+t*9)*.25*c,-i-c*a),o.scale.setScalar(.16+c*.5),o.rotation.set(t*5+s,t*4+s,0)})}};function pC(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vv;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=mC(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=mC(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function mC(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?op:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new tv(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var hC=e=>pg.smoothstep(e,0,1),gC={};function _C(e,t,{material:n}){let r=Object.assign(n(0xffffff),{vertexColors:!0}),i=[];t.traverse(e=>{let t=e.children.filter(e=>e instanceof Y&&!e.material.userData.glow);e instanceof f1&&t.length>1&&i.push({group:e,boxes:t})});let a=gC[e]??=i.map(({boxes:e})=>pC(e.map(e=>{e.updateMatrix();let t=e.geometry.clone().applyMatrix4(e.matrix),{r:n,g:r,b:i}=e.material.color,a=Array.from({length:t.getAttribute(`position`).count},()=>[n,r,i]).flat();return t.setAttribute(`color`,new iv(a,3))})));i.forEach(({group:e,boxes:t},n)=>{let i=new Y(a[n],r);i.castShadow=t[0].castShadow,e.remove(...t),e.add(i)})}function vC(e,t,n,r){let i=new f1;return i.position.set(t,n,r),e.add(i),i}function yC(e,{material:t,box:n}){let r=t(5663098),i=t(3885914),a=t(0xdfe6e8),o=t(1119771);n(e,r,[.72,.5,1.3],[0,.6,-.15]),n(e,a,[.62,.22,1.25],[0,.32,-.15]),n(e,r,[.6,.4,.6],[0,.63,-.98]),n(e,r,[.42,.26,.36],[0,.68,-1.36]);for(let t of[-.31,.31]){n(e,o,[.05,.1,.1],[t,.7,-1.08]);let r=vC(e,t,.38,-.35);r.rotation.set(0,t>0?-.5:.5,t>0?-.35:.35),n(r,i,[.7,.08,.32],[Math.sign(t)*.35,0,0])}let s=vC(e,0,.45,-.75);n(s,a,[.48,.12,.6],[0,-.06,-.32]);for(let e of[-.16,0,.16])n(s,t(0xffffff),[.07,.1,.05],[e,.03,-.58]);let c=vC(e,0,.8,-.05);n(c,i,[.13,.36,.52],[0,.12,0]),n(c,i,[.11,.3,.3],[0,.38,.12]);let l=vC(e,0,.58,.48);n(l,r,[.46,.38,.6],[0,0,.26]);let u=vC(l,0,0,.55);return n(u,r,[.26,.24,.4],[0,0,.15]),n(u,i,[.1,.55,.26],[0,.27,.4]),n(u,i,[.1,.34,.22],[0,-.17,.38]),({action:t,time:n},r,i)=>{let a=t===`windup`,o=a?Math.sin(i*26)*.22:Math.sin(r*1.1+i*1.5)*(t===`charge`?.55:.38);l.rotation.y=o,u.rotation.y=o*.9,e.rotation.y=-o*.18,e.rotation.x=a?hC(n/(Si.shark.windup*.7))*.3:t===`dive`?-.35:t===`charge`?.08:0,s.rotation.x=t===`charge`?-.75:a?-.3*hC(n/Si.shark.windup):-.04}}var bC=5,xC=.74,SC=5.8;function CC(e,{material:t,box:n}){let r=t(3109992),i=t(2051917),a=t(0xa9cfa8),o=t(0xffd84a,1);n(e,r,[2.3,1.5,2.7],[0,1.75,.1]),n(e,i,[1.5,.4,2],[0,2.6,.2]);for(let t of[-.5,.2,.9])n(e,a,[.16,.36,.4],[0,2.92,t]);let s=[],c=vC(e,0,2.3,-.75);for(let e=0;e<4;e++){let t=.92-e*.1;n(c,r,[t,.82,t],[0,.36,0]),n(c,a,[t*.6,.7,.12],[0,.36,-t/2]),n(c,i,[.14,.42,.26],[0,.42,t/2+.06]),s.push(c),c=vC(c,0,.7,0)}let l=c;n(l,r,[.92,.6,1],[0,.22,-.2]),n(l,r,[.7,.36,.6],[0,.14,-.9]);let u=vC(l,0,-.04,-.35);n(u,a,[.64,.16,.95],[0,-.06,-.38]);for(let e of[-.3,.3])n(l,o,[.24,.22,.12],[e,.4,-.68]),n(l,t(1055258),[.1,.14,.06],[e,.4,-.75]),n(l,i,[.16,.42,.16],[e,.7,.06]);let d=t(sw.rock),f=Array.from({length:6},(t,o)=>{let{x:s,z:c}=ga(o),l=[],u=vC(e,s*.75,1.75,c*.75);u.rotation.order=`YXZ`,u.rotation.y=Math.atan2(s,c)+Math.PI;for(let e=0;e<bC;e++){let t=.56-e*.075;n(u,e%2==0?r:i,[t,.84,t],[0,xC/2,0]),n(u,a,[t*.55,xC*.6,.07],[0,xC/2,t/2]),l.push(u),u=vC(u,0,xC,0)}return{segments:l,block:n(u,d,[.85,.85,.85],[0,.35,0])}});return({action:t,time:n},r,i)=>{e.position.y=t===`rise`?(hC(n/Ei)-1)*SC:t===`dive`?-hC(n/ea)*SC:Math.sin(i*1.3)*.07;let a=t===`throw`,o=t===`windup`?hC(n/(Si.nessie.windup*.7)):+!!a,c=t===`slam`?hC(n/(Si.nessie.whipWindup*.7)):0,d=t===`recover`?Math.max(0,1-n/.5):0;s.forEach((e,t)=>{e.rotation.x=[-.34,.16,.2,.1][t]+Math.sin(i*1.1+t*.6)*.05+(o+c)*.1-d*.16,e.rotation.z=Math.sin(i*.8+t*.7)*.06}),l.rotation.x=-.12-(o+c)*.35,u.rotation.x=-.08-Math.max(o,c,d)*.5,f.forEach(({segments:e,block:t},r)=>{let s=a?n-r*Si.nessie.throwEvery:-1,l=s<0?o:1-hC(s/.8),u=s>=0?Math.sin(Math.min(1,s/.35)*Math.PI)*.3:0;t.visible=l>.25&&s<0&&o>0,e.forEach((e,t)=>{let n=Math.sin(i*1.7+r*1.35-t*.8)*.13,a=(t===0?-.25:-.42)+n,o=-.09+Math.sin(i*30+r)*.012,s=.24+Math.sin(i*34+r)*.015,f=pg.lerp(pg.lerp(a,o,l),s,c);e.rotation.x=f-u-d*.2})})}}var wC=new mS(1,1,1,2,.09),TC=.16,EC=e=>pg.smoothstep(e,0,1),ew=class{ghost;group=new f1;body=new f1;materials=[];limbs=[];bar=new f1;barFill;breath=null;kind;design;boss;move=null;stars=new f1;stride=0;hurt=0;lastHealth;constructor(e,t){this.ghost=t;let{kind:n,level:r=2}=e;if(this.kind=n,this.design=e.design,this.boss=ms(e),this.lastHealth=e.health,this.group.add(this.body),n===`slime`)this.buildSlime();else if(n===`husk`)this.buildHusk();else if(n===`wisp`)this.buildWisp();else if(n===`golem`)this.buildGolem();else{let t=ps(e),n={body:this.body,material:(e,t)=>this.material(e,t),box:(...e)=>this.box(...e)};_s(e)?this.move=function(e,t){let n=new f1;t.body.add(n);let r=(e===`shark`?yC:CC)(n,t);return _C(e,n,t),r}(e.kind,n):t&&(this.move=function(e,t){let{parts:n,eyes:r,move:i}=SS[e.body](e,t);for(let r of e.boxes)hS(t,n[r.on],r,1),r.both&&hS(t,r.on===`hand`?n.otherHand:n[r.on],r,-1);return(n,a,o)=>{let{body:s}=t;i(_S(n),Math.sin(a)*Math.min(1,n.speed/2),n,o),n.action===`rise`?s.position.y=(Math.min(1,n.time/Ea)-1)*e.size*1.05:s.position.y=0,r.visible=n.action!==`asleep`}}(t,n))}let i=new Y(wC,nw);i.scale.set(1,.13,.01),this.barFill=new Y(wC,iw[r]),this.barFill.position.z=.01,this.bar.add(i,this.barFill),this.bar.visible=!1,this.group.add(this.bar);let{height:a,halfWidth:o}=V(e);this.bar.position.y=a+.45;for(let e=0;e<4;e++){let t=new Y(wC,aw);t.scale.setScalar(.13),t.position.set(Math.cos(e*Math.PI/2)*(o+.15),a+.15,Math.sin(e*Math.PI/2)*(o+.15)),this.stars.add(t)}this.group.add(this.stars),t||(this.breath=new fC,this.group.add(this.breath.group))}dispose(){this.materials.forEach(e=>e.dispose())}update(e,t,n,r){this.group.position.set(e.x,e.y,e.z),this.body.rotation.y=e.facing,e.health<this.lastHealth&&(this.hurt=TC),this.lastHealth=e.health,this.hurt=Math.max(0,this.hurt-t);for(let t of this.materials)t.emissiveIntensity=this.hurt>0?1:e.chilled?.7:t.userData.glow;for(let t of this.materials)t.emissive.copy(this.hurt>0?tw:e.chilled?ow:t.userData.emissive);if(this.stride+=t*e.speed*(this.kind===`golem`?1.1:2.6),this.kind===`slime`?this.moveSlime(e,r):this.kind===`husk`?this.moveHusk(e):this.kind===`wisp`?this.moveWisp(e,r):this.kind===`golem`?this.moveGolem(e):this.move?.(e,this.stride/Math.max(1,V(e).height*.55),r),this.breath&&(this.breath.group.rotation.y=e.facing,this.breath.update(e,r)),this.stars.visible=e.action===`stunned`,this.stars.rotation.y=r*5,this.stars.visible?this.body.rotation.z=Math.sin(e.time*9)*.12:this.body.rotation.z=0,this.bar.visible=!this.boss&&!this.ghost&&(e.health<e.maxHealth||(e.level??2)!==2),!this.bar.visible)return;let i=Math.max(.001,e.health/e.maxHealth);this.barFill.scale.set(i*.94,.08,.01),this.barFill.position.x=(i-1)*.47,this.bar.quaternion.copy(n.quaternion)}moveSlime(e,t){let n=e.action===`walk`?1.18:1-Math.sin(t*5+e.id)*.07-(e.action===`idle`&&e.time>.35?.16:0);this.body.scale.set(1/Math.sqrt(n),n,1/Math.sqrt(n))}moveHusk(e){let[t,n,r,i]=this.limbs,a=Math.sin(this.stride)*Math.min(1,e.speed/2);r.rotation.x=a*.8,i.rotation.x=-a*.8;let o=e.action===`windup`?1.4+Math.min(1,e.time/.5)*1.5:e.action===`recover`?Math.max(.2,1.2-e.time*3):1.25+a*.15;t.rotation.x=n.rotation.x=o,this.body.rotation.x=e.action===`windup`?.18:-.12}moveWisp(e,t){let n=e.action===`windup`?Math.min(1,e.time/.7):0;this.limbs.forEach((e,r)=>{let i=t*(1.6+n*7)+r/this.limbs.length*Math.PI*2,a=.52-n*.18;e.position.set(Math.cos(i)*a,.3+Math.sin(t*3+r*2)*.13,Math.sin(i)*a),e.rotation.set(i,i*.7,0)}),this.body.scale.setScalar(1+n*.35)}moveGolem(e){let[t,n,r,i]=this.limbs,a=Math.sin(this.stride)*Math.min(1,e.speed/2);r.rotation.x=a*.5,i.rotation.x=-a*.5;let o=-a*.4,s=a*.4,c=0,l=0,u=0,d=e.action===`rise`?Math.min(1,e.time/2.4):1;if(e.action===`slam`){let t=Math.sin(Math.min(1,e.time/.3)*Math.PI),n=EC((e.time-.15)/.5),a=Math.min(1,e.time/si.windup),d=EC((e.time-si.windup+.14)/.14),f=n*(1-d);o=s=n*2.9-d*2,l=f*.5,c=f*(.2+a*.22+Math.sin(e.time*45)*.02)-t*.2-d*.4,u=f*.55-t*.35-d*.3,r.rotation.x=f*-.35,i.rotation.x=f*.3}else if(e.action===`throw`)s=Math.min(1,e.time/.6)*3;else if(e.action===`aim`)[o,s,c]=[-.7,-.7,-.35+Math.sin(e.time*40)*.03];else if(e.action===`charge`)[o,s,c]=[-1,-1,-.5];else if(e.action===`recover`){let t=Math.max(0,1-e.time*2.5);o=s=.9*t,c=-.3*t}t.rotation.set(o,0,-l),n.rotation.set(s,0,l),this.body.rotation.x=c,this.body.position.y=(d-1)*4.6+u}material(e,t=0){let n=new p3({color:e,emissive:e,emissiveIntensity:t});return this.ghost&&Object.assign(n,{transparent:!0,opacity:.72,depthWrite:!1}),n.userData={glow:t,emissive:new J(e)},this.materials.push(n),n}box(e,t,n,r){let i=new Y(wC,t);return i.scale.set(...n),i.position.set(...r),i.castShadow=!this.ghost,e.add(i),i}limb(e,t,n=0){let r=new f1;return r.position.set(e,t,n),this.body.add(r),this.limbs.push(r),r}buildSlime(){let e=this.material(7327884,.12);e.transparent=!0,e.opacity=.82;let t=this.material(1915690);this.box(this.body,e,[.8,.6,.8],[0,.3,0]),this.box(this.body,e,[.6,.12,.6],[0,.66,0]),this.box(this.body,this.material(4168291),[.36,.28,.36],[0,.28,0]);for(let e of[-.17,.17])this.box(this.body,t,[.11,.15,.04],[e,.4,-.41]);this.box(this.body,t,[.2,.05,.04],[0,.24,-.41])}buildHusk(){let e=this.material(5917278),t=this.material(8361080),n=this.material(0xff5a3c,1);this.box(this.body,e,[.5,.62,.28],[0,1.03,0]),this.box(this.body,this.material(4601929),[.56,.16,.34],[0,.78,0]),this.box(this.body,t,[.38,.38,.38],[0,1.54,-.04]);for(let e of[-.1,.1])this.box(this.body,n,[.08,.06,.03],[e,1.57,-.24]);for(let n of[-.33,.33]){let r=this.limb(n,1.27);this.box(r,e,[.16,.3,.2],[0,-.12,0]),this.box(r,t,[.13,.4,.15],[0,-.45,0]);for(let e of[-.04,.04])this.box(r,this.material(0xe0dcc8),[.03,.14,.04],[e,-.7,-.03])}for(let t of[-.13,.13])this.box(this.limb(t,.72),e,[.2,.72,.22],[0,-.36,0])}buildWisp(){this.box(this.body,this.material(0x9fe8ff,1),[.34,.34,.34],[0,.3,0]).castShadow=!1;let e=this.material(5926872,.6);for(let t=0;t<5;t++)this.box(this.limb(0,.3),e,[.12,.26,.12],[0,0,0]).castShadow=!1}buildGolem(){let e=this.material(9077880),t=this.material(6249300),n=this.material(6064707),r=this.material(5562576,1);this.box(this.body,e,[2.3,1.7,1.4],[0,2.75,0]),this.box(this.body,t,[1.6,.6,1.1],[0,1.7,0]),this.box(this.body,n,[1.9,.22,1.25],[0,3.68,.05]),this.box(this.body,e,[.95,.85,.9],[0,4.05,-.25]),this.box(this.body,n,[.98,.16,.7],[0,4.5,-.12]);for(let e of[-.22,.22])this.box(this.body,r,[.2,.12,.06],[e,4.1,-.72]);this.box(this.body,r,[.5,.5,.08],[0,2.85,-.72]);for(let e of[-1.1,1.1])this.box(this.body,n,[.5,.18,.9],[e*1.1,3.65,0]);for(let n of[-1.5,1.5]){let i=this.limb(n,3.35);this.box(i,t,[.6,1.2,.7],[0,-.45,0]),this.box(i,e,[.85,1.25,.9],[0,-1.6,0]),this.box(i,r,[.88,.1,.5],[0,-1.35,0])}for(let n of[-.55,.55]){let r=this.limb(n,1.45);this.box(r,t,[.65,.7,.75],[0,-.3,0]),this.box(r,e,[.85,.75,1],[0,-1.05,-.05])}}},tw=new J(0xffffff),nw=new Cy({color:1842982,fog:!1}),rw=e=>new Cy({color:os[e],fog:!1}),iw={1:rw(1),2:rw(2),3:rw(3)},aw=new Cy({color:0xffe27a}),ow=new J(4169696),sw={orb:0x9fe8ff,rock:9077880,bolt:0xffe27a,frost:9427199,fire:0xff7a3c},cw={orb:.38,rock:1.1,bolt:.2,frost:.3,fire:.42},lw=e=>({orb:e(`orb`),rock:e(`rock`),bolt:e(`bolt`),frost:e(`frost`),fire:e(`fire`)}),uw=lw(e=>e===`rock`?new p3({color:sw.rock}):new Cy({color:sw[e]})),dw=lw(e=>cC(new Cy({color:sw[e],transparent:!0,opacity:.35,blending:2,depthWrite:!1}))),fw=new Cy({color:0xffd76a}),pw=class{ghost;group=new f1;creatures=new Map;shots=new Map;time=0;constructor(e=!1){this.ghost=e}clear(){for(let e of this.creatures.values())e.dispose();this.creatures.clear(),this.shots.clear(),this.group.clear()}update(e,t,n,r){this.time+=n;for(let t of e){let e=this.creatures.get(t.id);e&&e.design!==t.design&&(this.group.remove(e.group),e.dispose(),e=void 0),e||(e=new ew(t,this.ghost),this.creatures.set(t.id,e),this.group.add(e.group));let i=tC(t.x,t.z);e.group.visible=i>0,e.group.scale.setScalar(i),e.update(t,n,r,this.time)}for(let[t,n]of this.creatures)e.some(e=>e.id===t)||(this.group.remove(n.group),n.dispose(),this.creatures.delete(t));for(let e of t){let t=this.shots.get(e.id);if(!t){if(t=new Y(wC),e.kind!==`rock`){let n=new Y(wC,dw[e.kind]);n.scale.setScalar(2),t.add(n)}this.shots.set(e.id,t),this.group.add(t)}t.material=e.kind===`orb`&&e.returnedBy!==null?fw:uw[e.kind];let n=tC(e.x,e.z);t.visible=n>0,t.scale.setScalar(cw[e.kind]*n),t.position.set(e.x,e.y,e.z),t.rotation.set(this.time*6,this.time*4.3,0)}for(let[e,n]of this.shots)t.some(t=>t.id===e)||(this.group.remove(n),this.shots.delete(e))}},mw={shark:1.9,nessie:6.6},hw=40,gw=-Math.PI/2,_w=1,vw=60,yw=11,bw=2.5,xw=.14,Sw=3,Cw=.25,ww=class{eye;look;velocity={x:0,y:0,z:0};zoomLeft=0;constructor(e){this.look=e.pitch,this.eye={...e},this.bend()}update(e,t,n){let{eye:r,velocity:i}=this;r.yaw+=t.turnLeft,this.look=Math.min(-gw,Math.max(gw,this.look+t.lookUp));let a=yw*(1+Math.max(0,r.y-20)/30)*(t.sprint?bw:1),o=Math.max(1,Math.hypot(t.moveRight,t.moveForward)),s=t.moveRight/o*a,c=t.moveForward/o*a,l=Math.sin(r.yaw),u=Math.cos(r.yaw),d=1-Math.exp(-9*n);i.x+=(s*u-c*l-i.x)*d,i.z+=(-s*l-c*u-i.z)*d,i.y+=((Number(t.rise)-Number(t.sink))*a-i.y)*d,r.x+=i.x*n,r.y+=i.y*n,r.z+=i.z*n,this.bend(),this.zoomLeft+=t.zoom;let f=this.zoomLeft*(1-Math.exp(-10*n));this.zoomLeft-=f,Math.abs(f)>1e-4&&this.zoom(e,f);let p=e=>Math.min(256+vw,Math.max(-60,e));r.x=p(r.x),r.z=p(r.z)}zoom(e,t){let{eye:n}=this,r=n.pitch<0?ei(e,n).y:d,i=Math.max(Sw,n.y-r)*Math.exp(t*xw);if(i<Sw)return;let a=()=>Math.max(0,n.y-r)/Math.tan(Math.min(-gw,Math.max(Cw,-n.pitch))),o=a();n.y=r+i,this.bend();let s=a()-o;n.x+=Math.sin(n.yaw)*s,n.z+=Math.cos(n.yaw)*s}bend(){let{eye:e}=this;e.y=Math.min(120,Math.max(_w,e.y));let t=Math.max(0,(e.y-hw)/80);e.pitch=this.look+(gw-this.look)*t*t*(3-2*t)}},Tw=[0xe8b793,0xf3d3b8,0xc98f68,9067068,6044200],Ew=[`short`,`long`,`none`],eT=[5912608,2038296,0xc98a3a,0xe6cf8a,0xa8472a,0xd8d4cc],tT=[`none`,`straw`,`beanie`,`cap`,`wizard`,`crown`,`viking`],nT=[4157347,0xb23b3b,0xc9772b,0xd9c34a,5999674,3120277,8014492,0xc75b86,0xe6e0d0,5922672,2830138],rT=[null,...nT],iT={skin:Tw.length,hair:Ew.length,hairColor:eT.length,hat:tT.length,hatColor:nT.length,tunic:nT.length,cape:rT.length,trousers:nT.length},aT=/[^\p{L}\p{N} _-]/gu;function oT(e){return typeof e==`string`?pT(e.slice(0,200).normalize(`NFC`).replace(aT,``).replace(/ +/g,` `).trim(),16):``}function sT(e){let{name:t,look:n}=e??{},r=Object.entries(iT).map(([e,t])=>{let r=n?.[e];return[e,Number.isInteger(r)&&r>=0&&r<t?r:0]});return{name:oT(t),look:Object.fromEntries(r)}}function cT(e,t){return e===t||Object.keys(iT).every(n=>e[n]===t[n])}var lT={first:[`Rychlý`,`Tichý`,`Veselý`,`Statečný`,`Chytrý`,`Divoký`,`Lesní`,`Mořský`,`Kamenný`,`Zlatý`],second:[`Bobr`,`Krtek`,`Jezevec`,`Rys`,`Čáp`,`Sysel`,`Medvěd`,`Sokol`,`Ježek`,`Vlk`]};function uT(){return`${fT(lT.first)} ${fT(lT.second)}`}function dT(){return Object.fromEntries(Object.entries(iT).map(([e,t])=>[e,Math.floor(Math.random()*t)]))}var fT=e=>e[Math.floor(Math.random()*e.length)],pT=(e,t)=>[...e].slice(0,t).join(``).trimEnd(),mT={NoBuild:1,NoBreak:2};function hT(e,t,n,r,i){return!gT(e,t,n,r,i,mT.NoBuild)}function gT(e,t,n,r,i,a){return t.id!==e.storyteller&&we(n,r,i)&&(e.protection[R(n,r,i)]&a)!==0}var _T=[{id:`soil`,block:X.Dirt,cost:{soil:1}},{id:`planks`,block:X.Planks,cost:{wood:1}},{id:`brick`,block:X.Brick,cost:{stone:1}},{id:`lantern`,block:X.Lantern,cost:{wood:2,stone:1}},{id:`flame`,block:X.Flame,cost:{wood:10}},{id:`brew`,block:null,cost:{essence:3}}],vT=.2,yT=1,bT=.5,xT=2;function ST(e,t,n,r){let i=Ee(e.world,t,n),a=B(n,r),o=z(e.world,i.x,i.y,i.z,a.x,a.y,a.z,h.reach);if(!o||o.distance===0)return null;let s=o.distance-1e-4,c=Math.floor(i.x+a.x*s),l=Math.floor(i.y+a.y*s),u=Math.floor(i.z+a.z*s);return!we(c,l,u)||l>=62||e.world.isSolid(c,l,u)||oi(e,c,l,u)||e.trees.some(e=>e.health>0&&Math.floor(e.x)===c&&Math.floor(e.z)===u&&l+1>e.y&&l<e.y+_e[e.kind].trunkHeight)?null:{x:c,y:l,z:u}}var CT=4.4,wT=.3,TT=.2,ET=12,eE=6,tE=class{distance=CT;position={x:0,y:0,z:0};shoulder=0;update(e,t,n,r,i,a){let o=B(r,i),s=Math.cos(r),c=-Math.sin(r),l=Ee(e,t,r),u=z(e,l.x,l.y,l.z,-o.x,-o.y,-o.z,4.7),d=u?Math.max(TT,u.distance-wT):CT;this.distance+=(d-this.distance)*(1-Math.exp(-(d<this.distance?ET:eE)*a));let f=(l.x-t.x)*s+(l.z-t.z)*c;this.shoulder+=(f-this.shoulder)*(1-Math.exp(-12*a));let p=l.y-t.y+n,m=n=>(this.position.x=t.x+s*this.shoulder-o.x*n,this.position.y=p-o.y*n,this.position.z=t.z+c*this.shoulder-o.z*n,nE(e,this.position)),h=this.distance;for(;!m(h)&&h>d;)h=Math.max(d,h-.1);this.distance=h,m(h)||(this.shoulder=f,m(h))}};function nE(e,{x:t,y:n,z:r}){for(let i of[-.12,.12])for(let a of[-.12,.12])for(let o of[-.12,.12])if(e.isSolid(Math.floor(t+i),Math.floor(n+a),Math.floor(r+o)))return!1;return!0}var rE=256,iE=[3,8],aE=class{state;group=new f1;stages=iE.map(e=>{let t=new Cy({map:function(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.strokeStyle=`rgb(20 14 10 / .8)`,n.lineWidth=2.5;for(let t=0;t<e;t++){let r=t/e*Math.PI*2+.6,i=32,a=32;n.beginPath(),n.moveTo(i,a);for(let e=1;e<=4;e++)r+=Math.sin(t*7.3+e*4.1)*.7,i+=Math.cos(r)*64*.13,a+=Math.sin(r)*64*.13,n.lineTo(i,a);n.stroke()}return new v4(t)}(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new w2(new S4(1.004,1.004,1.004),t,rE);return n.count=0,n.frustumCulled=!1,this.group.add(n),n});constructor(e){this.state=e,this.update()}update(){let e=new l_;for(let e of this.stages)e.count=0;for(let[t,n]of[...this.state.damage].slice(-256)){let{x:r,y:i,z:a}=Te(t),o=this.stages[+(n/n6[this.state.world.get(r,i,a)].hits>.5)];o.setMatrixAt(o.count++,e.makeTranslation(r+.5,i+.5,a+.5))}for(let e of this.stages)e.instanceMatrix.needsUpdate=!0}},oE=220,sE=class{world;mesh=new w2(new S4(1,1,1),new p3,oE);pieces=Array.from({length:oE},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:0,life:0}));next=0;matrix=new l_;color=new J;constructor(e){this.world=e,this.mesh.instanceMatrix.setUsage(yh),this.mesh.frustumCulled=!1;for(let e=0;e<oE;e++)this.mesh.setColorAt(e,this.color)}burst(e,t,n,r,i,a=.4){if(tC(e,n)!==0){for(let o=0;o<i;o++){let i=this.next;this.next=(this.next+1)%oE;let o=()=>Math.random()*2-1;Object.assign(this.pieces[i],{x:e+o()*a,y:t+o()*a,z:n+o()*a,vx:o()*2.4,vy:1.5+Math.random()*3,vz:o()*2.4,size:.07+Math.random()*.12,life:.6+Math.random()*.6}),this.mesh.setColorAt(i,this.color.set(r).multiplyScalar(.8+Math.random()*.35))}this.mesh.instanceColor.needsUpdate=!0}}update(e){this.pieces.forEach((t,n)=>{if(t.life-=e,t.life>0){t.vy-=16*e;let n=t.y+t.vy*e;this.world.isSolid(Math.floor(t.x),Math.floor(n),Math.floor(t.z))?(t.vy*=-.3,t.vx*=.6,t.vz*=.6):t.y=n,t.x+=t.vx*e,t.z+=t.vz*e}let r=t.life>0?t.size*Math.min(1,t.life*4):0;this.matrix.makeScale(r,r,r).setPosition(t.x,t.y,t.z),this.mesh.setMatrixAt(n,this.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}};function cE(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function lE(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return r=Math.imul(r^r>>>13,0x41c64e6d),(((r=Math.imul(r^r>>>16,0x85ebca77))^r>>>13)>>>0)/4294967296}var uE=e=>e*e*(3-2*e);function dE(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=uE(e-r),o=uE(t-i),s=lE(r,i,n),c=lE(r+1,i,n),l=lE(r,i+1,n),u=lE(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}function fE(e,t,n,r=3){let i=0,a=1,o=0;for(let s=0;s<r;s++)i+=dE(e,t,n+s*101)*a,o+=a,a*=.5,e*=2,t*=2;return i/o}var pE=[{x:0,z:0,width:.42,height:.95,color:0xff7a1a},{x:-.22,z:.12,width:.28,height:.6,color:0xff4d12},{x:.2,z:-.16,width:.28,height:.68,color:0xff5a14},{x:.03,z:.02,width:.22,height:.55,color:0xffe07a}],mE=1500,hE=1500,gE=8,_E=8,vE=.7,yE=class{world;group=new f1;places=new Map;dirty=!0;time=0;fires=[];flames=pE.map(({color:e})=>SE(new S4(1,1,1).translate(0,.5,0),sC(new Cy({color:e})),mE));bars=SE(new S4(1,1,1),sC(new p3({color:0x9a9da6})),hE*2);ties=SE(new S4(1,1,1),sC(new p3({color:6111271})),hE*2);stream=function(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=lE(n,3,77),i=Math.sin((t/64+r)*Math.PI*2)*.5+.5,a=fE(n/2.5,1,5)*.6+i*r*.7,o=Math.min(1,Math.max(0,(a-.5)*2.2));e.set([70+o*175,170+o*80,215+o*40,255],(n+t*64)*4)}return bE(e,64)}();water=new Y(new vv,sC(new p3({map:this.stream,transparent:!0,opacity:.85,depthWrite:!1})));melt=function(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=9,i=9,a=Math.floor(n/64*5),o=Math.floor(t/64*5);for(let e=o-1;e<=o+1;e++)for(let o=a-1;o<=a+1;o++){let a=(o+5)%5,s=(e+5)%5,c=Math.hypot(o+lE(a,s,11)-n/64*5,e+lE(a,s,12)-t/64*5);c<r?[i,r]=[r,c]:c<i&&(i=c)}let s=Math.max(0,1-(i-r)*1.7);e.set([205+s*50,50+s*s*165,10+s**4*80,255],(n+t*64)*4)}return bE(e,64)}();lava=new Y(new vv,sC(new Cy({map:this.melt,side:2})));constructor(e){this.world=e,this.water.frustumCulled=this.lava.frustumCulled=!1,this.group.add(...this.flames,this.bars,this.ties,this.water,this.lava),this.redraw()}redraw(){this.places.clear(),this.world.blocks.forEach((e,t)=>{e!==X.Air&&i(e)&&this.places.set(t,e)}),this.dirty=!0}blockChanged(e){let t=this.world.blocks[e],n=t!==X.Air&&i(t);n&&this.places.set(e,t),(n||this.places.delete(e)||this.places.size>0)&&(this.dirty=!0)}update(e){this.time+=e,this.dirty&&this.rebuild(),this.stream.offset.y=this.time*vE%1,this.melt.offset.set(Math.sin(this.time*.13)*.3,this.time*.03%1),this.flicker()}rebuild(){this.dirty=!1,this.fires.length=0,this.bars.count=this.ties.count=0;let e={positions:[],uvs:[]},t={positions:[],uvs:[]};for(let[n,r]of this.places){let{x:i,y:o,z:s}=Te(n);r===X.Fire&&this.fires.length<mE?this.fires.push({index:n,x:i,y:o,z:s}):r===X.Rail&&this.bars.count<hE*2?this.addRail(i,o,s):a(r)&&this.addLiquid(i,o,s,r,r===X.Lava?t:e)}this.bars.instanceMatrix.needsUpdate=this.ties.instanceMatrix.needsUpdate=!0,xE(this.water,e),xE(this.lava,t)}flicker(){let e=new l_;this.flames.forEach((t,n)=>{let{x:r,z:i,width:a,height:o}=pE[n];t.count=this.fires.length,this.fires.forEach((s,c)=>{let l=this.time*(7+n*1.7)+s.index*1.3+n*2,u=o*(.8+.25*Math.sin(l)+.12*Math.sin(l*2.3)),d=a*(1+.12*Math.sin(l*1.4));e.makeScale(d,u,d).setPosition(s.x+.5+r+Math.sin(l*.7)*.04,s.y,s.z+.5+i),t.setMatrixAt(c,e)}),t.instanceMatrix.needsUpdate=!0})}addRail(e,t,n){let r=(r,i)=>[-1,0,1].some(a=>this.world.get(e+r,t+a,n+i)===X.Rail),i=(r(1,0)||r(-1,0))&&!(r(0,1)&&r(0,-1)),a=new l_;for(let r of[-.3,.3])a.makeScale(i?1.02:.08,.1,i?.08:1.02).setPosition(e+.5+(i?0:r),t+.13,n+.5+(i?r:0)),this.bars.setMatrixAt(this.bars.count++,a),a.makeScale(i?.16:.86,.08,i?.86:.16).setPosition(e+.5+(i?r*.85:0),t+.04,n+.5+(i?0:r*.85)),this.ties.setMatrixAt(this.ties.count++,a)}addLiquid(e,t,n,r,{positions:a,uvs:o}){let s=(r,i,a)=>this.world.blocks[R(e+r,t+i,n+a)],c=s(0,1,0)===r?1:.8,l=e=>i(e)&&e!==r,u=(...i)=>{let s=i.every(([,e])=>e===c);for(let c of[0,1,2,0,2,3]){let[l,u,d]=i[c];a.push(e+l,t+u,n+d),s&&r===X.Lava?o.push((e+l)/gE,(n+d)/gE):o.push((e+l+n+d)/gE,s?0:(t+u)/_E)}};c<1&&u([0,c,0],[0,c,1],[1,c,1],[1,c,0]);let d=(e,t)=>l(s(e,0,t))?0:c===1&&s(e,0,t)===r&&l(s(e,1,t))?.8:null,[f,p,m,h]=[d(1,0),d(-1,0),d(0,1),d(0,-1)];f!==null&&u([1,f,0],[1,c,0],[1,c,1],[1,f,1]),p!==null&&u([0,p,0],[0,p,1],[0,c,1],[0,c,0]),m!==null&&u([0,m,1],[1,m,1],[1,c,1],[0,c,1]),h!==null&&u([0,h,0],[0,c,0],[1,c,0],[1,h,0])}};function bE(e,t){let n=new h2(e,t,t);return n.wrapS=n.wrapT=vf,n.magFilter=n.minFilter=wf,n.colorSpace=ph,n.needsUpdate=!0,n}function xE(e,{positions:t,uvs:n}){let r=new vv;r.setAttribute(`position`,new tv(new Float32Array(t),3)),r.setAttribute(`uv`,new tv(new Float32Array(n),2)),r.computeVertexNormals(),e.geometry.dispose(),e.geometry=r}function SE(e,t,n){let r=new w2(e,t,n);return r.count=0,r.frustumCulled=!1,r}var CE=e=>Math.max(1.6,e*.05),wE=76,TE=`700 42px system-ui, "Segoe UI", sans-serif`,EE={fill:`#ffc93c`,edge:`#5c3d00`,text:`#2b1c00`,pole:0xffc93c},eD={fill:`rgb(18 34 52 / .82)`,edge:`#fff`,text:`#fff`,pole:0xffffff},tD={transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1},nD=new C4(.5,.5,1,8).translate(0,.5,0),rD=new r3(.72,1,32).rotateX(-Math.PI/2);function iD(e,{fill:t,edge:n,text:r}){let i=document.createElement(`canvas`),a=i.getContext(`2d`);return a.font=TE,i.width=Math.max(wE,Math.ceil(a.measureText(e).width)+44),i.height=wE,a.font=TE,a.beginPath(),a.roundRect(4,4,i.width-8,68,wE/2-4),a.fillStyle=t,a.fill(),a.lineWidth=5,a.strokeStyle=n,a.stroke(),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=r,a.fillText(e,i.width/2,40),i}var aD=class{mark;group=new f1;label;aspect;pole;ring;material;constructor(e){this.mark=e;let{id:t,name:n,x:r,y:i,z:a}=e,o=e.here?EE:eD,s=iD(n===void 0?String(t):`${t} · ${n}`,o);this.aspect=s.width/s.height;let c=new v4(s);c.colorSpace=ph,c.generateMipmaps=!1,c.minFilter=wf,this.label=new gy(new ny({map:c,...tD})),this.label.center.set(.5,0),this.material=new Cy({color:o.pole,opacity:.85,...tD}),this.pole=new Y(nD,this.material),this.ring=new Y(rD,this.material),this.ring.position.y=.06,this.pole.renderOrder=this.ring.renderOrder=e.here?12:10,this.label.renderOrder=e.here?13:11,this.group.position.set(r,i,a),this.group.add(this.pole,this.ring,this.label)}update(e){let t=this.group.position.distanceTo(e.position),n=Math.max(.5,t*.052),r=Math.max(.03,t*.0035),i=CE(t);this.pole.scale.set(r,i,r),this.ring.scale.setScalar(Math.max(.7,t*.02)),this.label.position.y=i,this.label.scale.set(n*this.aspect,n,1)}dispose(){this.material.dispose(),this.label.material.map.dispose(),this.label.material.dispose()}},oD=class{group=new f1;shown=[];posts=new Map;update(e,t){e!==this.shown&&this.rebuild(e);for(let e of this.posts.values())e.update(t)}rebuild(e){this.shown=e;for(let[t,n]of this.posts){let r=e.find(e=>e.id===t);r&&r.name===n.mark.name&&r.here===n.mark.here||(this.group.remove(n.group),n.dispose(),this.posts.delete(t))}for(let t of e){if(this.posts.has(t.id))continue;let e=new aD(t);this.posts.set(t.id,e),this.group.add(e.group)}}},sD=is,cD=0xffd76a,lD=0xff4a3c,uD=class{group=new f1;creatures=new pw(!0);ring=new r3(.86,1,32).rotateX(-Math.PI/2);material=new Cy({transparent:!0,opacity:.9,depthTest:!1});rings=[];constructor(){this.group.add(this.creatures.group)}update(e,t,n,r){let{order:i,plan:a,at:o}=e??{},s=a?.spots??[];this.creatures.update(i?s.map((e,n)=>({id:sD.indexOf(i.kind)*100+n,kind:i.kind,level:i.level,x:e.x,y:rc(i,e.y),z:e.z,facing:t+Math.PI,health:1,maxHealth:1,action:`idle`,time:.1,speed:0})):[],[],n,r);let c=s.length>0||!o?s:[o];for(;this.rings.length<c.length;){let e=new Y(this.ring,this.material);e.renderOrder=9,this.rings.push(e),this.group.add(e)}this.material.color.set(a?.refused?lD:cD),this.rings.forEach((e,t)=>{let n=c[t];e.visible=n!==void 0,n&&i&&(e.position.set(n.x,n.y+.06,n.z),e.scale.setScalar(V(i).halfWidth+.18))})}},dD=[`oak`,`pine`,`birch`];function fD(e=0,t=0){return{moveRight:0,moveForward:0,yaw:e,pitch:t,jump:!1,action:!1,sprint:!1,use:!1,dodge:!1,block:!1,place:!1,slot:0,craft:0,hand:null}}var $={Plain:0,Grass:1,GrassSide:2,Dirt:3,Stone:4,Sand:5,Snow:6,Brick:7,Bark:8,Rings:9,BirchBark:10,Leaves:11,Needles:12,Planks:13,Cobble:14,MossyCobble:15,Marble:16,Tiles:17,Thatch:18,Metal:19,Window:20,Cloth:21,Plaster:22},pD=(e,t)=>({pattern:e,color:new J(t)});function mD(e,t){let n=pD(e,t);return{top:n,side:n,bottom:n}}var hD={[X.Grass]:9417562,[X.Dirt]:0x9a7350,[X.Leaves]:7315278,[X.Pine]:5013603,[X.BirchLeaves]:0xe0ad4a,[X.Planks]:0xa98660},gD=new Set([X.Flame,X.Lantern]),_D=e=>hD[e]??n6[e].color,vD=pD($.Dirt,_D(X.Dirt)),yD=new Map([[X.Grass,{top:pD($.Grass,_D(X.Grass)),side:pD($.GrassSide,_D(X.Dirt)),bottom:vD}],[X.Dirt,{top:vD,side:vD,bottom:vD}],[X.Stone,mD($.Stone,_D(X.Stone))],[X.Sand,mD($.Sand,_D(X.Sand))],[X.Snow,mD($.Snow,_D(X.Snow))],[X.Brick,mD($.Brick,_D(X.Brick))],[X.Bedrock,mD($.Stone,_D(X.Bedrock))],[X.Log,{top:pD($.Rings,0xb98b58),side:pD($.Bark,_D(X.Log)),bottom:pD($.Rings,0xb98b58)}],[X.Birch,{top:pD($.Rings,0xd9c79c),side:pD($.BirchBark,0xe9e4d6),bottom:pD($.Rings,0xd9c79c)}],[X.Planks,mD($.Planks,_D(X.Planks))],[X.BlackStone,mD($.Brick,_D(X.BlackStone))],[X.DiamondOre,mD($.Stone,_D(X.DiamondOre))],[X.Leaves,mD($.Leaves,_D(X.Leaves))],[X.Pine,mD($.Needles,_D(X.Pine))],[X.BirchLeaves,mD($.Leaves,_D(X.BirchLeaves))],[X.Cobblestone,mD($.Cobble,_D(X.Cobblestone))],[X.Door,mD($.Planks,6112308)],[X.MossyStone,mD($.MossyCobble,_D(X.MossyStone))],[X.Marble,mD($.Marble,_D(X.Marble))],[X.Plaster,mD($.Plaster,_D(X.Plaster))],[X.DarkPlanks,mD($.Planks,_D(X.DarkPlanks))],[X.RoofRed,mD($.Tiles,_D(X.RoofRed))],[X.RoofSlate,mD($.Tiles,_D(X.RoofSlate))],[X.Thatch,mD($.Thatch,_D(X.Thatch))],[X.Gold,mD($.Metal,_D(X.Gold))],[X.Window,{top:pD($.Planks,_D(X.Window)),side:pD($.Window,_D(X.Window)),bottom:pD($.Planks,_D(X.Window))}],[X.ClothRed,mD($.Cloth,_D(X.ClothRed))],[X.ClothBlue,mD($.Cloth,_D(X.ClothBlue))]]);function bD(e){let t=yD.get(e);return t||yD.set(e,t=mD($.Plain,n6[e]?.color??0xff00ff)),t}var xD=[{normal:[1,0,0],u:[0,1,0],v:[0,0,1]},{normal:[-1,0,0],u:[0,0,1],v:[0,1,0]},{normal:[0,1,0],u:[0,0,1],v:[1,0,0]},{normal:[0,-1,0],u:[1,0,0],v:[0,0,1]},{normal:[0,0,1],u:[1,0,0],v:[0,1,0]},{normal:[0,0,-1],u:[0,1,0],v:[1,0,0]}],SD=[[0,0],[1,0],[1,1],[0,1]],CD=[.5,.7,.86,1],wD=1.1,TD=.11,ED=1-1/Math.SQRT2,eO=1-1/Math.sqrt(3),tO=[],nO=[[],[],[]];for(let e=0;e<256;e++){let t=[[!1,!1],[!1,!1],[!1,!1]];for(let n=0;n<3;n++)for(let r=0;r<2;r++){let i=[0,1,2,3,4,5,6,7].filter(t=>(t>>n&1)===r&&e>>t&1),a=[0,0,0];if(i.length===1)for(let e=0;e<3;e++){if(e===n)continue;let r=i[0]>>e&1;a[e]=r?1:-1,t[e][r]=!0}r===1&&nO[n].push(a)}tO.push(t.map(([e,t])=>Number(t)-Number(e)))}var rO=e=>e[0]===0&&e[1]===0&&e[2]===0;function iO(e,{from:t,to:n,origin:r,scale:i,bevel:a=TD}){let o=[],s=[],c=[],l=[],u=[],d=n[0]-t[0]+2,f=n[1]-t[1]+2,p=n[2]-t[2]+2,m=[1,d*p,d],h=new Uint8Array(d*f*p);for(let n=0,r=0;n<f;n++)for(let i=0;i<p;i++)for(let a=0;a<d;a++)h[r++]=e(t[0]+a-1,t[1]+n-1,t[2]+i-1);let g=e=>e[0]*m[0]+e[1]*m[1]+e[2]*m[2],_=e=>h[e]===X.Air?0:1,v=e=>{let t=0;for(let n=0;n<8;n++){let r=e+((n&1)-1)+((n>>1&1)-1)*m[1]+((n>>2&1)-1)*m[2];h[r]!==X.Air&&(t|=1<<n)}return t},y=xD.map(({normal:e,u:t,v:n})=>({n:g(e),u:g(t),v:g(n)}));for(let e=t[1];e<n[1];e++)for(let d=t[2];d<n[2];d++)for(let f=t[0];f<n[0];f++){let n=f-t[0]+1+(e-t[1]+1)*m[1]+(d-t[2]+1)*m[2],p=h[n];if(p!==X.Air)for(let t=0;t<6;t++){let{n:m,u:g,v:b}=y[t],x=n+m;if(h[x]!==X.Air)continue;let{normal:S,u:C,v:w}=xD[t],T=bD(p),{pattern:E,color:D}=S[1]>0?T.top:S[1]<0?T.bottom:T.side,O=(.95+.1*sO(f,e,d))*255,k=f+Math.max(0,S[0]),A=e+Math.max(0,S[1]),j=d+Math.max(0,S[2]),M=n+Math.max(0,m),N=SD.map(([e,t])=>{let n=e?g:-g,r=t?b:-b,i=_(x+n),a=_(x+r);return CD[i&&a?0:3-i-a-_(x+n+r)]}),P=(e,n,a,u)=>{let d=(N[0]*(1-e)+N[1]*e)*(1-n)+(N[3]*(1-e)+N[2]*e)*n;o.push((k+C[0]*e+w[0]*n+a[0]*u-r[0])*i,(A+C[1]*e+w[1]*n+a[1]*u-r[1])*i,(j+C[2]*e+w[2]*n+a[2]*u-r[2])*i);let f=u>0&&a[0]*S[0]+a[1]*S[1]+a[2]*S[2]<0,p=f?-Math.hypot(...a):1,m=f?a:S;s.push(m[0]/p*127,m[1]/p*127,m[2]/p*127,0);let h=d*O*(f?wD:1);c.push(oO(D.r*h),oO(D.g*h),oO(D.b*h),255);let g=t===0||t===4||t===3?t===0?n:e:t===1?e:n,_=t===0?e:t===1||t===4?n:t===5||t===2?e:n,v=t=>Number(Math.max(0,S[t])+C[t]*e+w[t]*n>.5);return l.push(g*255,_*255,E,i===1?v(0)+v(1)*2+v(2)*4:8),o.length/3-1},ee=SD.map(([e,t])=>v(M+e*g+t*b)),te=ee.map(e=>tO[e]),ne=C.indexOf(1),re=w.indexOf(1),ie=[nO[ne][ee[0]],nO[re][ee[1]],nO[ne][ee[3]],nO[re][ee[0]]],ae=ie.map((e,t)=>!rO(e)||!rO(te[t])||!rO(te[(t+1)%4])),F=SD.map(([e,t],n)=>{let r=te[n],i=Math.abs(r[0])+Math.abs(r[1])+Math.abs(r[2]);return P(e,t,r,i===0?0:a*(i===3?eO:ED))});if(a===0||!ae.includes(!0)){aO(u,F,N);continue}let I=SD.map(([e,t])=>P(e?1-a:a,t?1-a:a,te[0],0));aO(u,I,N);for(let e=0;e<4;e++){let t=(e+1)%4;if(!ae[e]){u.push(F[e],F[t],I[t],F[e],I[t],I[e]);continue}let[n,r]=SD[e],[i,o]=SD[t],s=rO(ie[e])?0:a*ED,c=P(n+(i-n)*a,r+(o-r)*a,ie[e],s),l=P(i+(n-i)*a,o+(r-o)*a,ie[e],s);u.push(F[e],c,I[e],c,l,I[t],c,I[t],I[e],l,F[t],I[t])}}}let b=new vv;return b.setAttribute(`position`,new tv(new Float32Array(o),3)),b.setAttribute(`normal`,new tv(new Int8Array(s),4,!0)),b.setAttribute(`color`,new tv(new Uint8Array(c),4,!0)),b.setAttribute(`pattern`,new tv(new Uint8Array(l),4)),b.setIndex(new tv(o.length/3>65535?new Uint32Array(u):new Uint16Array(u),1)),b}function aO(e,[t,n,r,i],a){a[0]+a[2]>=a[1]+a[3]?e.push(t,n,r,t,r,i):e.push(n,r,i,n,i,t)}var oO=e=>Math.min(255,Math.round(e));function sO(e,t,n){let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)}var cO=16,lO=6,uO=48,dO=4,fO=24,pO=class{world;onRedrawn;group=new f1;chunks=[];details=[];dirty=new Set;started=!1;constructor(e,t,n,r=()=>{}){this.world=e,this.onRedrawn=r;for(let e=0;e<cO*cO;e++){let r=new Y(new vv,t);r.position.set(e%cO*16,0,Math.floor(e/cO)*16),r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=n,r.matrixAutoUpdate=!1,r.updateMatrix(),r.visible=!1,this.chunks.push(r),this.details.push(`none`),this.group.add(r)}}blockChanged(e,t){for(let n of[e-1,e+1])for(let e of[t-1,t+1])n<0||e<0||n>=256||e>=256||this.dirty.add(Math.floor(n/16)+Math.floor(e/16)*cO)}redraw(){this.chunks.forEach((e,t)=>this.dirty.add(t))}update(e,t){let n=[];this.chunks.forEach((r,i)=>{let{x:a,z:o}=r.position;if(!nC(a,o,16)){r.visible=!1,nC(a-fO,o-fO,64)||this.replace(i,new vv,`none`);return}let s=a+8,c=o+8,l=Math.hypot(s-e.x,c-e.z);r.visible=r.geometry.index!==null;let u=this.detailAt(i,hO(s,c,t));(u!==this.details[i]||this.dirty.has(i))&&n.push({index:i,away:l,detail:u})}),n.sort((e,t)=>e.away-t.away);let r=performance.now();for(let{index:e,detail:t}of n){let n=this.dirty.delete(e);if((n||this.details[e]===`none`||this.chunks[e].geometry.index)&&(this.replace(e,this.build(e,t),t),n&&this.onRedrawn(e)),this.details[e]=t,this.started&&performance.now()-r>lO)return}this.started=!0}detailAt(e,t){return t<uO+(this.details[e]===`round`?dO:this.details[e]===`sharp`?-4:0)?`round`:`sharp`}replace(e,t,n){if(n===`none`&&this.details[e]===`none`)return;let r=this.chunks[e];r.geometry.dispose(),r.geometry=t,r.visible=t.index!==null,this.details[e]=n}build(e,t){let n=e%cO*16,r=Math.floor(e/cO)*16;return this.isOpenSea(n,r)?new vv:iO((e,t,n)=>{let r=this.world.get(e,t,n);return this.world.isSolid(e,t,n)&&!gD.has(r)?r:X.Air},{from:[n,0,r],to:[n+16,64,r+16],origin:[n,0,r],scale:1,bevel:t===`round`?TD:0})}isOpenSea(e,t){for(let n=Math.max(0,t-1);n<=Math.min(255,t+16);n++)for(let t=Math.max(0,e-1);t<=Math.min(255,e+16);t++)if(this.world.surfaceHeight(t,n)!==3)return!1;return!0}},mO=20,hO=(e,t,n)=>Math.hypot(e-n.x,Math.max(0,n.y-mO),t-n.z),gO=.35,_O=1.3,vO=3,yO=.24,bO=36,xO=50,SO=4,CO=class{trees;material;shadow;group=new f1;stands=[];slots=new Map;shaking=new Map;falling=[];sortedAt={focus:new K(1/0),eye:new K(1/0),sight:0};constructor(e,t,n){this.trees=e,this.material=t,this.shadow=n;for(let e of dD)for(let t=0;t<vO;t++)this.plant(e,t)}plant(e,t){let n=this.trees.filter(n=>n.kind===e&&n.id%vO===t);if(n.length===0)return;let r=(r,i)=>{let a=new w2(TO(e,t,r),this.material,n.length);return a.castShadow=i,a.receiveShadow=!0,a.customDepthMaterial=this.shadow,a.frustumCulled=!1,this.group.add(a),a};this.stands.push({members:n,round:r(yO,!0),sharp:r(0,!0),far:r(0,!1)})}sort(e,t){let{sortedAt:n}=this,r=TS.hazeRange.value.y;if(!(n.sight===r&&n.focus.distanceTo(e)<SO&&n.eye.distanceTo(t)<SO)){n.sight=r,n.focus.copy(e),n.eye.copy(t),this.slots.clear();for(let{members:n,...r}of this.stands){let i=Object.values(r);for(let e of i)e.count=0;for(let i of n){if(i.health<=0||!nC(i.x-SO,i.z-SO,8))continue;let n=Math.hypot(i.x-e.x,i.z-e.z),a=hO(i.x,i.z,t)<bO?r.round:n<xO?r.sharp:r.far;this.slots.set(i.id,{mesh:a,slot:a.count}),a.setMatrixAt(a.count++,EO(i,1))}for(let e of i)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}}hit(e){this.shaking.set(e,gO)}fell(e,t,n){let r=this.trees[e];this.shaking.delete(e),this.place(r,EO(r,0));let i=new Y(TO(r.kind,r.id%vO,yO),this.material);i.scale.setScalar(ek(r)),i.castShadow=!0,i.position.set(r.x,r.y,r.z),this.group.add(i),this.falling.push({mesh:i,tree:r,axis:new K(n,0,-t),dirX:t,dirZ:n,time:0})}update(e,t,n,r){this.sort(t,n);for(let[t,n]of this.shaking){let r=n-e,i=r>0?Math.sin(r*45)*.07*(r/gO):0,a=EO(this.trees[t],1);this.place(this.trees[t],a.multiply(new l_().makeRotationX(i))),r>0?this.shaking.set(t,r):this.shaking.delete(t)}let i=new mg;this.falling=this.falling.filter(t=>{t.time+=e;let n=Math.min(1,t.time/_O);if(i.setFromAxisAngle(new K(0,1,0),t.tree.turn*Math.PI/2),t.mesh.quaternion.setFromAxisAngle(t.axis,n**3*1.45).multiply(i),n<1)return!0;let{x:a,y:o,z:s,kind:c}=t.tree,l=_e[c].trunkHeight+1.5;return r([.2,.4,.6,.8,1].map(e=>new K(a+t.dirX*l*e,o+.8,s+t.dirZ*l*e)),c),this.group.remove(t.mesh),!1})}grow(){this.sortedAt.focus.setScalar(1/0)}dispose(){for(let{round:e,sharp:t,far:n}of this.stands)for(let r of[e,t,n])r.dispose()}place(e,t){let n=this.slots.get(e.id);n&&(n.mesh.setMatrixAt(n.slot,t),n.mesh.instanceMatrix.needsUpdate=!0)}},wO=new Map;function TO(e,t,n){let r=`${e} ${t} ${n}`,i=wO.get(r);return i||wO.set(r,i=function(e,t,n){let r=_e[e].trunkHeight/ge,i=cE(t*7+5),a=e=>(i()-.5)*2*e,o=tk(t,[[0,r+1.5,0,3.3],[2.2,r+a(.6),a(1.5),2.3],[-2.1,r+a(.8),a(1.5),2.4],[a(1.5),r+a(.8),2.2,2.2],[a(1),r+.4,-2.2,2.3],[a(1),r+3.6,a(1),2.1]]),s=tk(t+10,[[0,r,0,2.3],[a(.8),r+2.6,a(.8),2.2],[a(.5),r+4.8,a(.5),1.5],[1.3,r-.6,a(1),1.7],[-1.3,r+.8,a(1),1.7]]),c=11+t,l={oak:(e,n,i)=>e===0&&i===0&&n<r||n===0&&Math.abs(e)+Math.abs(i)===1&&(e+2*i+t)%4!=0?X.Log:o(e,n,i)?X.Leaves:X.Air,pine:(e,n,i)=>{let a=n-3;if(e===0&&i===0&&n<Math.max(r,c))return X.Log;if(a<0||a>c)return X.Air;let o=a%3==0?1.15:a%3==1?.35:-.35,s=Math.max(a===c?0:.5,(c-a)*.3+o);return Math.hypot(e,i)<=s-(lE(e*5+a,i,t)>.8?.5:0)?X.Pine:X.Air},birch:(e,t,n)=>e===0&&n===0&&t<r?X.Birch:s(e,t,n)?X.BirchLeaves:X.Air},u=iO((t,n,r)=>n<0?X.Air:l[e](t,n,r),{from:[-5,0,-5],to:[6,18,6],origin:[.5,0,.5],scale:ge,bevel:n});return function(e){let{position:t,color:n,pattern:r}=e.attributes;for(let e=0;e<t.count;e++){if(r.getZ(e)!==$.Leaves&&r.getZ(e)!==$.Needles)continue;let i=.72+.45*Math.min(1,Math.max(0,(t.getY(e)-2)/5));n.setXYZ(e,...[n.getX(e),n.getY(e),n.getZ(e)].map(e=>Math.min(1,e*i)))}}(u),u}(e,t,n)),i}function EO(e,t){return new l_().compose(new K(e.x,e.y,e.z),new mg().setFromAxisAngle(new K(0,1,0),e.turn*Math.PI/2),new K().setScalar(t*ek(e)))}var ek=e=>.92+lE(e.id,3,503)*.22;function tk(e,t){return(n,r,i)=>t.some(([t,a,o,s])=>Math.hypot(n-t,(r-a)*1.12,i-o)<s-(lE(n*31+r,i*17-r,e)>.72?.75:0))}function nk(e,t=!1){let n=e.map(([e,n,r,i=0])=>{let a=t?new S4(...n).toNonIndexed():new mS(...n,2,Math.min(.045,Math.min(...n)*.35));a.rotateY(i).translate(...r);let{r:o,g:s,b:c}=new J(e),l=a.getAttribute(`position`).count;return a.setAttribute(`color`,new tv(new Float32Array(l*3).map((e,t)=>[o,s,c][t%3]),3)),a}),r=pC(n);return n.forEach(e=>e.dispose()),r}var rk=7227948,ik=3882308,ak={body:nk([...Array.from({length:8},(e,t)=>{let n=t/8*Math.PI*2;return[t%2?9146262:7764610,[.26,.18+t%3*.03,.2],[Math.sin(n)*.38,.09,Math.cos(n)*.38],n]}),[0xc8451c,[.42,.06,.42],[0,.03,0]],[rk,[.62,.12,.13],[0,.13,.06],.5],[rk,[.62,.12,.13],[0,.2,0],1.7],[rk,[.58,.12,.13],[0,.26,-.03],2.7]]),light:nk([[0xff7a26,[.3,.42,.3],[0,.46,0],.4],[0xffa23a,[.2,.36,.2],[.05,.68,.03],.9],[0xffdf7a,[.15,.3,.15],[-.03,.42,.13],.2],[0xffb04a,[.12,.2,.12],[-.12,.62,-.05],.6]])},ok=[[ik,[.56,.1,.56],[0,.05,0]],[ik,[.56,.1,.56],[0,.76,0]],[ik,[.34,.1,.34],[0,.85,0]],...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([e,t])=>[ik,[.08,.64,.08],[e*.22,.4,t*.22]])],sk=[[0xffd98a,[.36,.56,.36],[0,.4,0]]],ck=new p3({vertexColors:!0}),lk=new Cy({vertexColors:!0});function uk(e,t){let n=e.children[1];n.scale.set(1-t*.08,1+t*.16,1-t*.08),n.rotation.y=t*.12}var dk=24,fk=class{group=new f1;near=new pk(this.group,!1);far=new pk(this.group,!0);show(e,{x:t,y:n,z:r}){let i=e=>Math.hypot(e.x-t,e.y-n,e.z-r)<dk;this.near.show(e.filter(i)),this.far.show(e.filter(e=>!i(e)))}},pk=class{group;shapes;meshes=[];room=0;constructor(e,t){this.group=e,this.shapes=[nk(ok,t),nk(sk,t)]}show(e){e.length>this.room&&this.make(e.length*2);let t=new l_;for(let n of this.meshes)e.forEach(({x:e,y:r,z:i,scale:a},o)=>n.setMatrixAt(o,t.makeScale(a,a,a).setPosition(e,r,i))),n.count=e.length,n.visible=e.length>0,n.instanceMatrix.needsUpdate=!0}make(e){this.room=e;for(let e of this.meshes)this.group.remove(e),e.dispose();this.meshes=this.shapes.map((t,n)=>new w2(t,n===0?ck:lk,e)),this.meshes[0].castShadow=this.meshes[0].receiveShadow=!0;for(let e of this.meshes)e.frustumCulled=!1;this.group.add(...this.meshes)}},mk={[X.Flame]:{color:0xff8a3c,size:3,light:20,flicker:.16},[X.Fire]:{color:0xff8a3c,size:2.6,light:16,flicker:.16},[X.Lava]:{color:0xff5a1c,size:0,light:22,flicker:.05},[X.Lantern]:{color:0xffc56a,size:2.4,light:16,flicker:.03},[X.Shrine]:{color:0x9a6cff,size:2.2,light:8,flicker:.08},[X.ShrineLit]:{color:0xffdf8a,size:3,light:16,flicker:.03},[X.Checkpoint]:{color:5219327,size:2.2,light:9,flicker:.05},[X.CheckpointEnd]:{color:8118394,size:2.2,light:9,flicker:.05},[X.Altar]:{color:5562576,size:2,light:7,flicker:.08}},hk=60,gk=.25,_k=class{state;group=new f1;sources=new Map;lanterns=new fk;lanternsAt=new K(1/0);lanternsSight=0;lights=Array.from({length:4},()=>new w6(0xffffff,0,13,1.6));texture=vk();materials=new Map;beams=[];rings=[];time=0;constructor(e){this.state=e,this.group.add(...this.lights,this.lanterns.group),this.rescan()}rescan(){for(let e of[...this.sources.keys()])this.remove(e);let{blocks:e}=this.state.world;for(let t=0;t<e.length;t++)e[t]>=X.Lantern&&this.changed(Te(t))}changed({x:e,y:t,z:n}){this.place(e,t,n),t>0&&this.state.world.get(e,t-1,n)===X.Lava&&this.place(e,t-1,n)}place(e,t,n){let r=R(e,t,n);this.remove(r);let i=this.state.world.get(e,t,n),a=mk[i];if(!a||i===X.Lava&&!this.lavaGlows(e,t,n))return;let o=this.materials.get(i);o||(o=cC(new ny({map:this.texture,color:a.color,blending:2,transparent:!0,depthWrite:!1})),this.materials.set(i,o));let s=new gy(o);s.position.set(e+.5,t+.6,n+.5),this.group.add(s);let c=i===X.Flame?function(){let e=new Y(ak.body,ck);e.castShadow=e.receiveShadow=!0;let t=new f1;return t.add(e,new Y(ak.light,lk)),t}():null;c&&(c.position.set(e+.5,t,n+.5),this.group.add(c)),this.sources.set(r,{x:e+.5,y:t+.9,z:n+.5,block:i,sprite:s,prop:c}),i===X.Lantern&&this.lanternsAt.setScalar(1/0)}lavaGlows(e,t,n){return(e+n*2)%5==0&&this.state.world.get(e,t+1,n)===X.Air}shock(e,t,n,r,i=0xffb070){let a=new Y(new r3(.72,1,40),new Cy({color:i,transparent:!0,side:2,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e,t+.15,n),this.group.add(a),this.rings.push({mesh:a,radius:r,age:0})}update(e,t,n){this.time+=e;let r=[];for(let e of this.sources.values()){let i=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),{size:a,flicker:o}=mk[e.block],s=tC(e.x,e.z);e.sprite.visible=a>0&&i<hk&&s>0,e.prop&&(e.prop.visible=i<120&&s>0,e.prop.scale.setScalar(s)),i>=hk||(e.prop&&uk(e.prop,this.wave(e)),r.push({source:e,distance:i}),e.sprite.scale.setScalar(a*s*(1+o*this.wave(e))*(.6+.4*(1-n))))}(this.lanternsAt.distanceTo(t)>=gk||this.lanternsSight!==TS.hazeRange.value.y)&&this.showLanterns(t),r.sort((e,t)=>e.distance-t.distance),this.lights.forEach((e,t)=>{let i=r[t];if(e.intensity=0,!i||i.distance>34)return;let{color:a,light:o,flicker:s}=mk[i.source.block];e.color.set(a),e.position.set(i.source.x,i.source.y+.4,i.source.z),e.intensity=tC(i.source.x,i.source.z)*o*(.25+.75*(1-n))*(1+s*this.wave(i.source))}),this.updateBeams(),this.updateRings(e)}showLanterns(e){this.lanternsAt.copy(e),this.lanternsSight=TS.hazeRange.value.y;let t=[];for(let{x:n,y:r,z:i,block:a}of this.sources.values()){let o=a===X.Lantern&&e.distanceTo({x:n,y:r,z:i})<120?tC(n,i):0;o>0&&t.push({x:n,y:r-.9,z:i,scale:o})}this.lanterns.show(t,e)}wave({x:e,z:t}){return Math.sin(this.time*9+e*3)*.6+Math.sin(this.time*17+t*5)*.4}updateBeams(){let{shrines:e,altar:t}=this.state.adventure,n=e.every(e=>e.state===`lit`),r=[...e.map(e=>({...e,color:e.state===`lit`?0xffdf8a:0x9a6cff,strength:e.state===`lit`?.16:.4})),{...t,color:5562576,strength:n?.5:0}];for(;this.beams.length<r.length;){let e=new Y(new C4(.45,.45,70,10,1,!0),new Cy({transparent:!0,depthWrite:!1,fog:!1}));this.beams.push(e),this.group.add(e)}this.beams.forEach((e,t)=>{let n=r[t],i=n?n.strength*tC(n.x,n.z):0;e.visible=i>0,e.visible&&(e.position.set(n.x+.5,n.y+35,n.z+.5),e.material.color.set(n.color),e.material.opacity=i*(.85+.15*Math.sin(this.time*2+t)))})}updateRings(e){for(let t of[...this.rings]){t.age+=e;let n=t.age/.45;t.mesh.scale.setScalar(Math.max(.01,t.radius*Math.min(1,n))),t.mesh.material.opacity=Math.max(0,1-n)*.9*tC(t.mesh.position.x,t.mesh.position.z),n<1||(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.rings.splice(this.rings.indexOf(t),1))}}remove(e){let t=this.sources.get(e);t&&(this.group.remove(t.sprite),t.prop&&this.group.remove(t.prop),t.block===X.Lantern&&this.lanternsAt.setScalar(1/0),this.sources.delete(e))}};function vk(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32),r=new J(0xffffff).getStyle();return n.addColorStop(0,r),n.addColorStop(.25,`rgb(255 255 255 / .45)`),n.addColorStop(1,`rgb(255 255 255 / 0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new v4(e)}var yk=128,bk=(e,t)=>(e%t+t)%t,xk=(e,t,n)=>e+(t-e)*n,Sk=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Ck(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=(e,t)=>lE(bk(e,n),bk(t,n),r),l=Sk(0,1,i-o),u=Sk(0,1,a-s);return xk(xk(c(o,s),c(o+1,s),l),xk(c(o,s+1),c(o+1,s+1),l),u)}function wk(e,t,n,r,i){let a=e*n,o=t*r,s=1/0,c=1/0,l=0;for(let e=Math.floor(o)-1;e<=Math.floor(o)+1;e++)for(let t=Math.floor(a)-1;t<=Math.floor(a)+1;t++){let u=bk(t,n),d=bk(e,r),f=Math.hypot(t+.15+.7*lE(u,d,i)-a,e+.15+.7*lE(u,d,i+1)-o);f<s?(c=s,s=f,l=lE(u,d,i+2)):f<c&&(c=f)}return{id:l,border:c-s}}var Tk=(e,t)=>{let n=wk(e,t,5,5,31),r=wk(e+.13,t+.4,4,4,37),i=r.id>.72?Sk(.42,.55,r.border):0;return{shade:xk(.88+n.id*.2+(Ck(e,t,16,3)-.5)*.1,1.28,i*.8)}},Ek=(e,t)=>{let n=wk(e+(Ck(e,t,5,141)-.5)*.05,t,4,4,143);return xk(.5,.86+n.id*.26+Sk(.1,.6,n.border)*.08+(Ck(e,t,14,145)-.5)*.08,Sk(.04,.16,n.border))},eA={[$.Plain]:(e,t)=>({shade:.95+Ck(e,t,5,1)*.07+Ck(e,t,14,2)*.04}),[$.Grass]:(e,t)=>{let n=wk(e+t*1,t,9,6,11);return{shade:.9+n.id*.16+(Ck(e,t,4,12)-.5)*.1+Sk(.3,0,n.border)*-.03}},[$.GrassSide]:(e,t)=>{let n=.74-.2*Ck(e,.5,6,21)-.1*Ck(e,.5,17,22),r=Sk(n-.012,n+.012,t),i=1-.34*Sk(n-.11,n-.01,t)*(1-r),a=.88+Ck(e,.5,17,23)*.18+(t-n)*.25;return{shade:xk(Tk(e,t).shade*i,a,r),accent:r}},[$.Dirt]:Tk,[$.Stone]:(e,t)=>{let n=wk(e+(Ck(e,t,6,51)-.5)*.06,t,3,3,53),r=wk(e,t,9,9,57);return{shade:.86+n.id*.24-Sk(.07,0,n.border)*.17+(r.id>.85?.05:0)}},[$.Sand]:(e,t)=>({shade:.98+Math.sin((t*4+(Ck(e,t,3,61)-.5)*1.3)*Math.PI*2)*.025+(Ck(e,t,32,62)-.5)*.1}),[$.Snow]:(e,t)=>({shade:.97+Ck(e,t,3,71)*.05+(lE(e*yk,t*yk,72)>.985?.05:0)}),[$.Brick]:(e,t)=>{let n=Math.floor(t*3),r=n===1?.25:n===2?.6:0,i=Math.floor(bk(e+r,1)*2),a=(Ck(e,t,7,81)-.5)*.035,o=bk(e+r,1)*2-i,s=t*3-n,c=Sk(.012,.035,Math.min(Math.min(o,1-o)/2,Math.min(s,1-s)/3)+a*.5),l=Sk(.75,.95,s)*.08-Sk(.28,.05,s)*.12;return{shade:xk(.55,.92+lE(i,n,82)*.2+l+(Ck(e,t,12,83)-.5)*.1,c)}},[$.Planks]:(e,t)=>{let n=Math.floor(t*4),r=t*4-n,i=Math.abs(bk(e-lE(n,7,131),1)-.5),a=Math.min(Math.min(r,1-r)/4,i),o=Ck(e,t,3,132)*.06+(lE(Math.floor(t*32),n,133)-.5)*.07;return{shade:xk(.5,.88+lE(n,3,134)*.2+o,Sk(.004,.022,a))}},[$.Bark]:(e,t)=>({shade:.7+Sk(0,.4,wk(e+(Ck(e,t,3,41)-.5)*.14,t,7,2,43).border)*.42}),[$.Rings]:(e,t)=>{let n=Math.hypot(e-.5,t-.5)+(Ck(e,t,4,91)-.5)*.05;return{shade:(.95+Math.sin(n*58)*.08)*(n>.46?.6:1)}},[$.BirchBark]:(e,t)=>{let n=wk(e,t,3,7,101);return{shade:.95+Ck(e,t,5,102)*.08,accent:n.id>.6?Sk(.42,.62,n.border):0}},[$.Leaves]:(e,t)=>{let n=wk(e,t,6,6,111);return{shade:.74+n.id*.36+Sk(0,.5,n.border)*.12}},[$.Needles]:(e,t)=>{let n=wk(e,t,10,4,121);return{shade:.76+n.id*.32+Sk(0,.4,n.border)*.12}},[$.Cobble]:(e,t)=>({shade:Ek(e,t)}),[$.MossyCobble]:(e,t)=>{let n=Sk(.52,.68,Ck(e,t,4,154)*.6+Ck(e,t,13,152)*.4);return{shade:xk(Ek(e,t),.85+Ck(e,t,18,153)*.25,n),accent:n*.9}},[$.Marble]:(e,t)=>{let n=Math.abs(Ck(e,t,3,161)+(Ck(e,t,8,162)-.5)*.35-.5),r=Math.min(e,1-e,t,1-t);return{shade:(1.02-Sk(.05,0,n)*.13)*xk(.78,1,Sk(.004,.02,r))}},[$.Plaster]:(e,t)=>({shade:.95+wk(e+t*1,t,4,7,221).id*.05+Ck(e,t,4,222)*.05}),[$.Tiles]:(e,t)=>{let n=Math.floor(t*4),r=t*4-n,i=e*4+n%2*.5,a=bk(i,1)-.5,o=r-.32*(4*a*a);return{shade:xk(.52,.86+lE(bk(Math.floor(i),4),n,171)*.22+r*-.08+Sk(.2,.05,o)*.08,Sk(0,.07,o))*xk(.82,1,Sk(.5,.45,Math.abs(a)))}},[$.Thatch]:(e,t)=>{let n=bk(t*3+(Ck(e,.5,9,181)-.5)*.35,1);return{shade:xk(.6,.86+(lE(Math.floor(e*42),Math.floor(t*3),182)*.24+Ck(e,t,7,183)*.08),Sk(0,.22,n))}},[$.Metal]:(e,t)=>{let n=Math.min(e,1-e,t,1-t),r=Sk(.12,0,Math.abs(bk(e+t,1)-.5))*.14;return{shade:n<.07?e<.07||t>.93?1.2:.74:.98+r+Ck(e,t,5,191)*.05}},[$.Window]:(e,t)=>{if(Math.min(e,1-e,t,1-t)<.11||Math.abs(e-.5)<.035||Math.abs(t-.5)<.035)return{shade:.9+Ck(e,t,9,201)*.2};let n=Sk(.09,.05,Math.abs(bk(e+t,.5)-.25));return{shade:.84+t*.16+n*.16,accent:1}},[$.Cloth]:(e,t)=>{let n=Math.sin(e*Math.PI*6)*.07,r=(Math.floor(e*32)+Math.floor(t*32))%2*.05;return{shade:.94+n+r+Ck(e,t,6,211)*.05}}},tA={value:0},nA=`
  vec3 grassTint(vec2 p) {
    float patchy = sin(p.x * 0.13 + sin(p.y * 0.09) * 1.7) * 0.5 + sin(p.y * 0.15 + sin(p.x * 0.07) * 2.0) * 0.5;
    return 1.0 + patchy * vec3(0.17, 0.05, -0.14);
  }
`,rA=Array.from({length:23},()=>new J(0xffffff));rA[$.GrassSide].copy(bD(X.Grass).top.color),rA[$.BirchBark].set(3880754),rA[$.MossyCobble].set(8229973),rA[$.Window].set(0x9fd0e6);function iA(){let e=new m3;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,TS),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${oC}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = shrunk(transformed);`)},e}var aA=bD(X.Grass).top.color,oA=new J(0xf2b632),sA=[0xfff6ea,0xf7d25c,0xef7f8e,0xb7a2f0].map(e=>new J(e)),cA=3,lA=class{world;group=new f1;distance={value:0};density=0;material=function(e){let t=new p3({vertexColors:!0,side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,TS,{time:tA,fadeDistance:e}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 sway;
        uniform float time;
        uniform float fadeDistance;
        uniform vec2 hazeCentre;
        uniform vec2 hazeRange;
        ${nA}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 place = (modelMatrix * vec4(position, 1.0)).xyz;
        float gust = sin(time * 1.7 + place.x * 0.45 + place.z * 0.3) * 0.7 + sin(time * 3.1 + place.x * 1.3 - place.z) * 0.3;
        transformed.xz += vec2(gust, gust * 0.5) * sway.x * sway.x * 0.55;
        // In the ground before the blocks below start to shrink.
        float sunk = smoothstep(hazeRange.x - 4.0, hazeRange.x, distance(place.xz, hazeCentre));
        transformed.y -= sway.x * max(sunk, smoothstep(0.65, 1.0, distance(place, cameraPosition) / fadeDistance));
        vColor.rgb *= mix(vec3(1.0), grassTint(place.xz), sway.y);`),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`)},t}(this.distance);patches=new Map;stale=new Set;growing=null;constructor(e){this.world=e}setQuality(e,t){this.density=e,this.distance.value=t,this.group.visible=e>0}chunkChanged(e){this.patches.has(e)&&this.stale.add(e),this.growing?.index===e&&(this.growing=null)}update(e){if(this.density===0)return;let t=-1,n=this.distance.value+11.2;for(let r=0;r<cO*cO;r++){let i=r%cO*16,a=Math.floor(r/cO)*16,o=Math.hypot(i+8-e.x,a+8-e.z),s=this.patches.get(r);s&&o>this.distance.value+32?this.remove(r,s):(!s||this.stale.has(r))&&o<n&&(n=o,t=r)}!this.growing&&t>=0&&(this.growing=this.start(t)),this.growing&&this.grow(this.growing);for(let t of this.patches.values())this.thin(t,e)}start(e){return this.stale.delete(e),{index:e,work:uA(this.world,e%cO*16,Math.floor(e/cO)*16,16)}}grow({index:e,work:t}){let n=performance.now()+cA,r=t.next();for(;!r.done&&performance.now()<n;)r=t.next();if(!r.done)return;this.growing=null;let i=this.patches.get(e);i&&this.remove(e,i);let a=new Y(r.value,this.material);a.position.set(e%cO*16,0,Math.floor(e/cO)*16),a.receiveShadow=!0,this.patches.set(e,a),this.group.add(a)}thin(e,t){let n=Math.hypot(e.position.x+8-t.x,e.position.z+8-t.z),r=Math.min(1,Math.max(.25,1.35-n/this.distance.value))*this.density,{count:i}=e.geometry.getAttribute(`position`);e.geometry.setDrawRange(0,Math.floor(i*r/3)*3)}remove(e,t){t.geometry.dispose(),this.group.remove(t),this.patches.delete(e),this.stale.delete(e)}};function*uA(e,t,n,r){let i=[],a=[],o=[],s=(e,r,s,c,l,u,d)=>{i.push(e-t,r,s-n),a.push(...[l.r,l.g,l.b].map(e=>Math.min(255,e*u*255)),255),o.push(c,d)},c=(e,t,n,r,i,a=aA,o=1)=>{let c=.035+r*.05,l=Math.cos(i),u=Math.sin(i),d=r*.35,f=(i,f,p)=>s(e+l*c*i-u*d*f*f,t+r*f,n+u*c*i+l*d*f*f,r*f,a,p,o);f(-1,0,.9),f(1,0,.9),f(.7,.55,1.12),f(-1,0,.9),f(.7,.55,1.12),f(-.7,.55,1.12),f(-.7,.55,1.12),f(.7,.55,1.12),f(0,1,1.4)},l=(e,t,n,r,i,a)=>{c(e,t,n,r,a,aA);let o=t+r;for(let t=0;t<5;t++){let c=a+t/5*Math.PI*2,l=(t,a,l,u,d=i)=>s(e+Math.cos(c+a)*t,o+l,n+Math.sin(c+a)*t,r,d,u,0);l(.015,0,0,.8),l(.075,.5,.03,1),l(.075,-.5,.03,1),l(.075,.5,.03,1),l(.105,0,.02,1.1),l(.075,-.5,.03,1),l(0,0,.045,1.1,oA),l(.03,.63,.03,.9,oA),l(.03,-.63,.03,.9,oA)}},u=[];for(let i=n;i<n+r;i++)for(let n=t;n<t+r;n++)for(let t=1;t<64;t++)e.get(n,t-1,i)===X.Grass&&e.get(n,t,i)===X.Air&&u.push({x:n,y:t,z:i});let d=e=>lE(e.x,e.z,91);u.sort((e,t)=>d(e)-d(t));for(let{x:e,y:t,z:n}of u){yield;let r=fE(e/7,n/7,401),i=Math.floor(r*5.5-.7+lE(e,n,402));for(let a=0;a<i;a++){let i=t=>lE(e*8+a,n,410+t),o=e+.12+i(0)*.76,s=n+.12+i(1)*.76,l=3+Math.floor(i(2)*3);for(let e=0;e<l;e++){let n=i(3+e)*Math.PI*2;c(o+Math.cos(n)*.07,t-.01,s+Math.sin(n)*.07,.16+i(10+e)*.24*(.5+r),n+1.2)}}if(fE(e/5,n/5,421)>.6&&lE(e,n,422)>.45){let r=sA[Math.floor(fE(e/11,n/11,423)*8)%sA.length];for(let i=0;i<2;i++)l(e+.15+lE(e,n,430+i)*.7,t-.01,n+.15+lE(e,n,440+i)*.7,.26+lE(e,n,450+i)*.2,r,i*2+e)}}let f=i.length/3,p=new vv;p.setAttribute(`position`,new tv(new Float32Array(i),3));let m=new Int8Array(f*4);for(let e=1;e<m.length;e+=4)m[e]=127;return p.setAttribute(`normal`,new tv(m,4,!0)),p.setAttribute(`color`,new tv(new Uint8Array(a),4,!0)),p.setAttribute(`sway`,new tv(new Float32Array(o),2)),p}var dA=18,fA=3.5,pA=class{x=NaN;y=NaN;z=NaN;offset=0;speed=0;get height(){return this.y+this.offset}update(e,t){let n=e.y-this.y;if(Math.hypot(e.x-this.x,n,e.z-this.z)>fA)this.offset=this.speed=0;else{let r=e.onGround?n:n-m.jumpSpeed*t;r>0&&(this.offset-=r)}this.x=e.x,this.y=e.y,this.z=e.z;let r=this.speed+dA*this.offset,i=Math.exp(-18*t);this.offset=(this.offset+r*t)*i,this.speed=(this.speed-dA*r*t)*i}},mA=0xc9d2da;function hA(e,t,n,r,i){return[[5913122,[.07,.07,.26],[0,0,.03]],[n,[.11,.11,.09],[0,0,.19]],[n,[.38,.09,.08],[0,0,-.13]],[e,[i,.055,r],[0,0,-.16-r/2]],[t,[i*.36,.085,r*.86],[0,0,-.16-r*.43]],[e,[i*.62,.053,.12],[0,0,-.2-r]],[e,[i*.28,.05,.1],[0,0,-.29-r]]]}var gA={axe:{parts:[[8016432,[.065,.065,.84],[0,0,-.27]],[mA,[.08,.2,.17],[0,-.03,-.58]],[mA,[.05,.12,.3],[0,-.17,-.58]],[0xeef3f6,[.035,.06,.36],[0,-.25,-.58]]]},pick:{parts:[[8016432,[.065,.065,.9],[0,0,-.3]],[9146262,[.1,.24,.12],[0,0,-.68]],...[-1,1].flatMap(e=>[[9146262,[.08,.2,.1],[0,e*.2,-.66]],[mA,[.06,.16,.08],[0,e*.35,-.61]]])]},stoneSword:{parts:hA(0xa9b0b8,0xd6dce2,0xe0b64a,.9,.2)},runeSword:{parts:hA(9067760,0xe3d3ff,4935523,1,.22),glow:3809136},golemBlade:{parts:hA(0xffc94a,0xfff2b8,7304832,1.12,.28),glow:8014336}};function _A(e){e.geometry.dispose(),e.material.dispose()}var vA=new p3({vertexColors:!0});function yA(e,t){let n=new Y(nk(t),vA);n.castShadow=n.receiveShadow=!0,e.add(n)}function bA(e,t,n,r=0){let i=new f1;return i.position.set(t,n,r),e.add(i),i}var xA=7227948,SA=5059360,CA=0xe0b64a,wA=0xc9d2da,TA=2237998,EA=0xe2c26a,ej=0xf1ede2,tj=0xefe6cf,nj=9069110,rj={none:()=>[],straw:e=>[[EA,[.82,.05,.82],[0,1.73,0]],[EA,[.5,.18,.5],[0,1.83,0]],[e,[.52,.06,.52],[0,1.78,0]]],beanie:e=>[[e,[.5,.22,.5],[0,1.77,.01]],[ej,[.54,.1,.54],[0,1.68,.01]],[ej,[.16,.15,.16],[0,1.94,.01]]],cap:e=>[[e,[.5,.18,.5],[0,1.77,.01]],[e,[.42,.045,.28],[0,1.705,-.36]]],wizard:e=>[[e,[.82,.05,.82],[0,1.73,0]],[e,[.5,.2,.5],[0,1.83,0]],[CA,[.52,.06,.52],[0,1.78,0]],[e,[.35,.2,.35],[0,1.99,.03]],[e,[.2,.18,.2],[0,2.14,.08]]],crown:e=>[[CA,[.53,.11,.53],[0,1.76,.01]],...[-.22,0,.22].flatMap(e=>[-.21,.23].map(t=>[CA,[.09,.13,.08],[e,1.86,t]])),...[-.22,.22].map(e=>[CA,[.08,.13,.09],[e,1.86,.01]]),[e,[.09,.08,.03],[0,1.76,-.26]]],viking:e=>[[wA,[.5,.22,.5],[0,1.78,.01]],[e,[.54,.08,.54],[0,1.69,.01]],...[-1,1].flatMap(e=>[[tj,[.16,.1,.11],[e*.32,1.79,.01]],[tj,[.09,.2,.09],[e*.38,1.9,.01]]])]},ij=.95,aj=-.42,oj=.35,sj=class{look;group=new f1;body=new f1;cape;leftArm;rightArm;leftLeg;rightLeg;stride=0;glide=new pA;hand;held=null;plates=new f1;plateMaterial=new p3;fallen=0;shield;raised=0;casting=0;glow=new Y(new i3(1,20,14),new Cy({color:0xffe07a,transparent:!0,depthWrite:!1}));glowing=0;constructor(e){this.look=e;let t=Tw[e.skin],n=nT[e.tunic],r=rT[e.cape],i=nT[e.trousers];this.group.add(this.body,this.glow),this.glow.scale.set(.75,1.15,.75),this.glow.position.y=.95,this.glow.visible=!1,yA(this.body,[[n,[.5,.58,.3],[0,1.03,0]],[n,[.54,.2,.34],[0,.68,0]],[xA,[.53,.09,.33],[0,.8,0]],[CA,[.11,.1,.04],[0,.8,-.165]],[r??n,[.46,.13,.4],[0,1.31,.01]],[t,[.42,.38,.39],[0,1.54,0]],[t,[.07,.07,.05],[0,1.49,-.205]],[TA,[.06,.09,.03],[-.1,1.55,-.19]],[TA,[.06,.09,.03],[.1,1.55,-.19]],...function(e,t){if(e===`none`)return[];let n=[[t,[.47,.15,.46],[0,1.72,.01]],[t,[.47,.3,.14],[0,1.59,.17]],[t,[.2,.09,.08],[-.12,1.66,-.2]],[t,[.05,.16,.2],[-.215,1.62,.05]],[t,[.05,.16,.2],[.215,1.62,.05]]];return e===`short`?n:[...n,[t,[.09,.48,.26],[-.225,1.45,.06]],[t,[.09,.48,.26],[.225,1.45,.06]],[t,[.5,.5,.13],[0,1.42,.24]]]}(Ew[e.hair],eT[e.hairColor]),...rj[tT[e.hat]](nT[e.hatColor])]),this.cape=bA(this.body,0,1.33,.18),r!==null&&yA(this.cape,[[r,[.46,.42,.06],[0,-.21,.01]],[r,[.52,.46,.06],[0,-.58,.03]]]),this.leftArm=bA(this.body,-.34,1.27),this.rightArm=bA(this.body,.34,1.27);let a=[[n,[.2,.36,.23],[0,-.13,0]],[xA,[.18,.12,.2],[0,-.36,0]],[t,[.15,.16,.17],[0,-.48,0]]];yA(this.leftArm,a),yA(this.rightArm,a),this.shield=bA(this.leftArm,-.13,-.38,-.02),this.shield.rotation.y=-Math.PI/2,yA(this.shield,[[nj,[.56,.62,.07],[0,0,0]],[nj,[.36,.14,.07],[0,-.36,0]],[wA,[.62,.08,.09],[0,.31,0]],...[-1,1].map(e=>[wA,[.07,.62,.09],[e*.29,0,0]]),[nT[e.tunic],[.44,.13,.09],[0,.04,0]],[CA,[.18,.18,.12],[0,.04,0]]]),this.hand=bA(this.rightArm,0,-.5,-.02);for(let[e,t,n,r,i]of[[.57,.42,.37,0,1.12],[.27,.13,.31,-.35,1.33],[.27,.13,.31,.35,1.33]]){let a=new Y(new mS(e,t,n,2,.045),this.plateMaterial);a.position.set(r,i,0),a.castShadow=a.receiveShadow=!0,this.plates.add(a)}this.body.add(this.plates),this.leftLeg=bA(this.body,-.13,.72),this.rightLeg=bA(this.body,.13,.72);for(let e of[this.leftLeg,this.rightLeg])yA(e,[[i,[.21,.5,.23],[0,-.25,0]],[SA,[.23,.2,.26],[0,-.52,0]],[SA,[.23,.13,.34],[0,-.655,-.04]]])}sit(e,t){if(this.body.position.y=-.42,this.body.rotation.x=0,this.leftLeg.rotation.x=this.rightLeg.rotation.x=1.45,e.swing>=0)return;this.stride+=t*(1+e.speed);let n=e.seat===0?1+Math.sin(this.stride)*Math.min(.5,e.speed*.12):.4;this.leftArm.rotation.x=this.rightArm.rotation.x=n}dispose(){this.held&&_A(this.held.model),this.group.traverse(e=>{e instanceof Y&&e.geometry.dispose()}),this.plateMaterial.dispose(),this.glow.material.dispose()}get smoothY(){return this.glide.height}wear(e){e.held!==this.held?.item&&(this.held&&(this.hand.remove(this.held.model),_A(this.held.model)),this.held={item:e.held,model:function(e){let{parts:t,glow:n=0}=gA[e],r=new Y(nk(t),new p3({vertexColors:!0,emissive:n}));return r.castShadow=r.receiveShadow=!0,r}(e.held)},this.hand.add(this.held.model)),this.plates.visible=e.armor>0,this.plateMaterial.color.set(e.armor>1?0x9aa3ad:9069110)}cast(){this.casting=oj}useLeftArm(e,t){this.raised+=(Number(e.guard)-this.raised)*(1-Math.exp(-26*t)),this.casting=Math.max(0,this.casting-t),this.shield.visible=e.guard||x(e.held);let n=Math.sin(this.casting/oj*Math.PI)*(1-this.raised),{rotation:r}=this.leftArm;r.x+=(1.35-r.x)*this.raised+(1.75-r.x)*n,r.y=-.75*this.raised,this.shield.rotation.x=-1.35*this.raised,this.shield.rotation.y=-Math.PI/2*(1-this.raised)}update(e,t){var n;this.glide.update(e,t),this.group.position.set(e.x,this.smoothY,e.z),this.group.rotation.y=e.facing,this.wear(e);let r=(e.onGround||e.inWater)&&e.speed>.4,i=Math.floor(this.stride/Math.PI);r&&(this.stride+=t*(3+e.speed*1.5));let a=r&&e.onGround&&Math.floor(this.stride/Math.PI)!==i,o=r?Math.sin(this.stride)*Math.min(1,e.speed/5):0;this.leftLeg.rotation.x=e.onGround||e.inWater?o*.8:.5,this.rightLeg.rotation.x=e.onGround||e.inWater?-o*.8:-.3,this.leftArm.rotation.x=e.onGround?-o*.7:e.inWater?1.6-o:.9,this.rightArm.rotation.x=e.swing>=0?(n=e.swing)<_.impactAt*.5?n/(_.impactAt*.5)*2.7:n<_.impactAt?2.7-(n/_.impactAt*2-1)*1.9:.8*(1-(n-_.impactAt)/(_.duration-_.impactAt)):e.onGround?o*.5:.5;let s=e.swing>=0?Math.sin(Math.min(1,e.swing/_.duration)*Math.PI):0;this.hand.rotation.x=ij+-1.2999999999999998*s,this.hand.rotation.y=aj*(1-s),this.held&&x(this.held.item)&&(this.held.model.rotation.z=s*Math.PI/2);let c=Math.sin(this.stride*2)*.05,l=e.onGround?Math.min(.75,e.speed*.085):e.inWater?.2:.9;return this.cape.rotation.x+=(-.06-l+c-this.cape.rotation.x)*(1-Math.exp(-9*t)),this.body.rotation.y=e.swing>=0?Math.sin(e.swing/_.duration*Math.PI)*.35:0,this.body.rotation.x=e.inWater?-.5:-Math.min(.14,e.speed*.016),e.dodge>0&&(this.body.rotation.x=-(1-e.dodge/g.duration)*Math.PI*2),this.fallen+=(+!!e.down-this.fallen)*(1-Math.exp(-9*t)),this.group.rotation.x=0,this.body.rotation.z=this.fallen*Math.PI/2,this.body.position.y=(e.dodge>0?.35:0)+this.fallen*.25,e.boat>=0&&this.sit(e,t),this.useLeftArm(e,t),this.glow.visible=e.risen,this.glowing=e.risen?this.glowing+t:0,this.glow.material.opacity=.32+.16*Math.sin(this.glowing*12),a&&e.boat<0}},cj=44,lj=64,uj=.36,dj=.036,fj=class{name;sprite;texture;aspect;constructor(e){this.name=e;let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=`700 ${cj}px system-ui, "Segoe UI", sans-serif`;n.font=r,t.width=Math.ceil(n.measureText(e).width)+24,t.height=lj,this.aspect=t.width/lj,n.font=r,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=10,n.strokeStyle=`rgb(12 28 44 / .85)`,n.strokeText(e,t.width/2,lj/2),n.fillStyle=`#fff`,n.fillText(e,t.width/2,lj/2),this.texture=new v4(t),this.texture.colorSpace=ph,this.texture.generateMipmaps=!1,this.texture.minFilter=wf,this.sprite=new gy(new ny({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1})),this.sprite.center.set(.5,0),this.sprite.renderOrder=10}update(e,t,n,r){this.sprite.position.set(e,t,n);let i=this.sprite.position.distanceTo(r.position),a=Math.max(uj,i*dj);this.sprite.scale.set(a*this.aspect,a,1),this.sprite.material.opacity=(i>40?.7:1)*tC(e,n),this.sprite.visible=this.sprite.material.opacity>0}dispose(){this.texture.dispose(),this.sprite.material.dispose()}},pj={h:X.Log,p:X.Planks,b:X.Birch,k:X.BlackStone,g:X.Lantern,d:X.DiamondOre};function mj(e,t,n){let r=e[0][0].length,i=e[0].length,a=new Y(iO((t,n,r)=>pj[e[n]?.[r]?.[t]]??X.Air,{from:[0,0,0],to:[r,e.length,i],origin:[r/2,0,i/2],scale:t}),n);return a.castShadow=a.receiveShadow=!0,a}var hj=[[`kppppk`,`pppppp`,`pppppp`,`kppppk`],[`kppppk`,`p....p`,`p....p`,`kppppk`],[`kkggkk`,`k....k`,`k....k`,`kkkkkk`]],gj=[[`kpggpk`,`pppppp`,`pppppp`,`kppppk`],[`kppppk`,`kppppk`,`kppppk`,`kppppk`]],_j=.2,vj=class{state;group=new f1;drawn=new Map;boat;chest;lid;time=0;constructor(e,t){this.state=e,this.boat=mj(function(){let e=[1,2,3,3,4,4,4,4,4,4,4,4,4,4,3,3],t=t=>e.map((e,n)=>Array.from({length:8},(r,i)=>{let a=i<4?4-i:i-3;return a>e?`.`:t(e-a,n)}).join(``)),n=t=>t<=1||t===e.length-1;return[t(e=>e===0?`h`:`p`),t((e,t)=>e===0||n(t)?`h`:[3,4,9,10].includes(t)?`b`:`.`),t((e,t)=>e===0||n(t)?`b`:`.`),t((e,t)=>t===0?`b`:`.`)]}(),.25,t),this.chest=mj(hj,.15,t),this.lid=mj(gj,.15,t)}clear(){this.drawn.clear(),this.group.clear()}update(e,t){this.time+=e;for(let[e,{group:t}]of this.drawn)this.state.objects.has(e)||(this.group.remove(t),this.drawn.delete(e));for(let n of this.state.objects.values()){let r=this.drawn.get(n.id);if(!r){if(r={group:new f1,lid:null,open:+!!n.open},r.group.add((n.kind===`boat`?this.boat:this.chest).clone()),n.kind===`chest`){r.lid=new f1,r.lid.position.set(0,.45,.3);let e=this.lid.clone();e.position.set(0,0,-.3),r.lid.add(e),r.group.add(r.lid)}this.drawn.set(n.id,r),this.group.add(r.group)}let{x:i,z:a,facing:o}=(n.kind===`boat`?t.find(e=>e.boat===n.id&&e.seat===0):void 0)??n,s=n.kind===`boat`?Math.sin(this.time*1.3+n.id)*.04:0;r.group.position.set(i,n.y+s+(n.kind===`boat`?_j:0),a),r.group.rotation.set(0,o,s*.6),r.open+=(+!!n.open-r.open)*(1-Math.exp(-7*e)),r.lid&&(r.lid.rotation.x=r.open*1.9)}}};function yj(e){let t=[];for(let n=0;n<e.length;){let r=n+1;for(;r<e.length&&e[r]===e[n];)r++;t.push(r-n,e[n]),n=r}return t}function bj(e,t){let n=0;for(let r=0;r<e.length;r+=2)t.fill(e[r+1],n,n+e[r]),n+=e[r];if(n!==t.length)throw Error(`The world has ${n} cells instead of ${t.length}`)}function xj(e,t){switch(t.type){case`blocksChanged`:{let{adventure:n}=e;for(let n=0;n<t.cells.length;n+=2){let{x:r,y:i,z:a}=Te(t.cells[n]);e.world.set(r,i,a,t.cells[n+1]),e.damage.delete(t.cells[n])}if(n.scars.length>0){let e=new Set(t.cells.filter((e,t)=>t%2==0));n.scars=n.scars.filter(([t])=>!e.has(t))}break}case`protectionChanged`:bj(t.protection,e.protection);break;case`treesChanged`:for(let n of t.trees)e.trees[n.id]={...n};break;case`objectPlaced`:e.objects.set(t.object.id,{...t.object});break;case`objectRemoved`:e.objects.delete(t.objectId)}}var Sj={north:{x:0,z:-1},east:{x:1,z:0},south:{x:0,z:1},west:{x:-1,z:0}},Cj=2e4,wj=2,Tj=3,Ej=e=>e.closing===!0,eM=e=>new Set(e.flatMap(({then:e})=>e.flatMap(({cells:e})=>e))),tM=({cells:e,axis:t},n)=>e.map(e=>{let{x:r,y:i,z:a}=Te(e);return t===`x`?{x:r+n,y:i,z:a}:{x:r,y:i,z:a+n}});function nM(e,t,n){let r=(t,r,a)=>r>=64||we(t,r,a)&&!n.has(R(t,r,a))&&i(e.get(t,r,a)),o=(e,t,n)=>r(e,t,n)&&r(e,t+1,n),s=(t,n,i,o)=>{let s=e.get(t,n,i);return s===X.Lava?Tj:a(s)||n<6||!r(t,n-1,i)?wj:o},c=new Map,l=[],u=(e,t,n,r)=>{if(!we(e,t,n))return!1;let i=s(e,t,n,r),a=R(e,t,n);return(c.get(a)??-1)>=i||(c.set(a,i),l.push({x:e,y:t,z:n,rise:i}),c.size<=Cj)};for(let{x:e,y:n,z:r}of t)if(o(e,n,r)&&!u(e,n,r,0))return null;for(;l.length>0;){let{x:e,y:t,z:n,rise:i}=l.pop();if(t>0&&r(e,t-1,n)&&!u(e,t-1,n,0)||i>0&&r(e,t+2,n)&&!u(e,t+1,n,i-1))return null;for(let{x:r,z:a}of Object.values(Sj))if(!we(e+r,t,n+a)||o(e+r,t,n+a)&&!u(e+r,t,n+a,i))return null}return new Set(c.keys())}var rM=({when:e},{cells:t})=>e.every(e=>e.type===`button`&&t.has(R(e.x,e.y,e.z))),iM=(e,t,n,r)=>function(e,t,n){let r=new Set([...n,...t.cells]),a=[];for(let n of[1,-1]){let o=nM(e,tM(t,n),r);if(!o||o.size===0)continue;if(tM(t,-n).some(({x:e,y:t,z:n})=>o.has(R(e,t,n))))return[];let s=!1,c=new Set;for(let t of o){let{x:n,y:r,z:a}=Te(t),o=r;for(;o<64&&i(e.get(n,o,a))&&!c.has(R(n,o,a));)c.add(R(n,o++,a));s||=o===64}a.push({side:n,cells:c,openAbove:s})}return a}(e,n,r).filter(e=>!rM(t,e)),aM=({x:e,y:t,z:n})=>R(Math.floor(e),Math.floor(t+.01),Math.floor(n));function oM(e,t,n){let{puzzles:r}=e.adventure,i=n.cells.map(Te),a=iM(e.world,t,n,eM(r)),o=[...e.players.values()].filter(e=>a.some(t=>t.cells.has(aM(e)))||i.some(({x:t,y:n,z:r})=>ai(e,m,t,n,r))).map(({id:e})=>e);return{players:o,doorway:o.length===0&&i.some(({x:t,y:n,z:r})=>oi(e,t,n,r))}}function sM(e,{name:t},n,r,i,a=!1){if(delete n.closing,n.open===r)return;n.open=r;let o={type:`blocksChanged`,playerId:``,cells:n.cells.flatMap(e=>[e,r?X.Air:X.Door])};xj(e,o),i.push(o),rs(e),a||i.push({type:r?`doorOpened`:`doorClosed`,playerId:``,name:t,cells:n.cells})}function cM(e,t,{side:n}){for(let r of[2,1,3])for(let{x:i,y:a,z:o}of tM(t,-n*r))for(let t of[a,a-1,a-2]){let n={x:i+.5,y:t+.01,z:o+.5};if(e.world.isSolid(i,t-1,o)&&!tr(e,n.x,n.y,n.z))return n}return null}function lM({cells:e}){let t=e.map(Te),n=e=>t.reduce((t,n)=>t+n[e],0)/t.length+.5;return{x:n(`x`),y:Math.min(...t.map(({y:e})=>e)),z:n(`z`)}}var uM=0xffb52e,dM=3882308,fM=6112308,pM=.9,mM={south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2},hM=nk([[4869461,[.7,.7,.12],[0,0,-.44]],[9277593,[.56,.56,.12],[0,0,-.4]]]),gM=nk([[0xffffff,[.34,.34,.24],[0,0,0]]]),_M=class{state;group=new f1;buttons=new Map;doors=new Map;metal=new p3({vertexColors:!0});waiting=new Cy({color:uM});pressed=new Cy({color:8118394});glow=vk();halos=[uM,8118394].map(e=>cC(new ny({map:this.glow,color:e,blending:2,transparent:!0,depthWrite:!1})));time=0;constructor(e){this.state=e}clear(){for(let e of[...this.buttons.keys()])this.removeButton(e);for(let e of[...this.doors.keys()])this.removeDoor(e)}update(e,t){this.time+=e;let n=new Set;for(let{id:r,when:i,then:a,solved:o}of this.state.adventure.puzzles)i.forEach((i,a)=>{n.add(`${r}/${a}`),this.updateButton(`${r}/${a}`,i,i.pressed||o,e,t)}),a.forEach((t,i)=>{n.add(`${r}:${i}`),this.updateDoor(`${r}:${i}`,t,e)});for(let e of[...this.buttons.keys()])n.has(e)||this.removeButton(e);for(let e of[...this.doors.keys()])n.has(e)||this.removeDoor(e)}updateButton(e,{x:t,y:n,z:r,side:i},a,o,s){let c=[t,n,r,i].join(),l=this.buttons.get(e);l&&l.key!==c&&(this.removeButton(e),l=void 0);let u=a?.02:.14;if(!l){let a=new f1;a.position.set(t+.5,n+.5,r+.5),a.rotation.y=mM[i];let o=new Y(hM,this.metal);o.castShadow=o.receiveShadow=!0;let s=new Y(gM,this.waiting),d=new gy(this.halos[0]);d.position.z=-.1,a.add(o,s,d),this.group.add(a),l={group:a,knob:s,halo:d,depth:u,key:c},this.buttons.set(e,l)}let d=tC(t+.5,r+.5);l.group.visible=d>0,l.group.scale.setScalar(Math.max(d,.001)),l.depth+=(u-l.depth)*Math.min(1,o*14),l.knob.position.z=-.4+l.depth,l.knob.material=a?this.pressed:this.waiting,l.halo.material=this.halos[+!!a];let f=a?.8:1.15+.15*Math.sin(this.time*3);l.halo.scale.setScalar(f*(.7+.5*(1-s)))}updateDoor(e,t,n){let r=t.cells.join(),i=this.doors.get(e);if(i&&i.key!==r&&(this.removeDoor(e),i=void 0),!i){let{x:n,y:a,z:o}=lM(t),s=Math.max(...t.cells.map(e=>Te(e).y))+1-a,c=new Y(nk(vM(t,{x:n,y:a,z:o},s),!0),this.metal);c.castShadow=c.receiveShadow=!0;let l=new f1;l.position.set(n,a,o),l.add(c),this.group.add(l),i={group:l,mesh:c,key:r,top:s,open:+!!t.open},this.doors.set(e,i)}i.open=t.open?Math.min(1,i.open+n/pM):0;let a=tC(i.group.position.x,i.group.position.z);i.group.visible=a>0&&i.open<1,i.group.scale.setScalar(Math.max(a,.001));let o=1-i.open*i.open;i.mesh.scale.y=Math.max(o,.001),i.mesh.position.y=i.top*(1-o)}removeButton(e){this.group.remove(this.buttons.get(e).group),this.buttons.delete(e)}removeDoor(e){let{group:t,mesh:n}=this.doors.get(e);this.group.remove(t),n.geometry.dispose(),this.doors.delete(e)}};function vM({cells:e,axis:t},n,r){let i=(e,n,r)=>t===`z`?[e,n,r]:[r,n,e],a=[];for(let t of e){let{x:e,y:o,z:s}=Te(t),c=[e+.5-n.x,o+.5-n.y,s+.5-n.z];a.push([fM,i(.98,1,.9),c]);let l=o-n.y;(l===0||l===r-1)&&a.push([dM,i(1,.2,1.08),c])}return a.push([dM,i(.5,.5,1.12),[0,Math.min(r/2,1.6),0]],[uM,i(.12,.22,1.16),[0,Math.min(r/2,1.6),0]]),a}var yM=`
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bM=`
  ${iC}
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
`,xM=class{mesh;constructor(e){this.mesh=new Y(new i3(e,24,16),new d3({uniforms:{...TS,time:tA},vertexShader:yM,fragmentShader:bM,side:1,depthWrite:!1})),this.mesh.renderOrder=-1,this.mesh.frustumCulled=!1}},SM=2,CM=256*SM,wM=class{world;texture;data=new Uint8Array(CM*CM*2);changed=null;constructor(e){this.world=e,this.texture=new h2(this.data,CM,CM,bp,ep),this.texture.magFilter=this.texture.minFilter=wf,this.texture.wrapS=this.texture.wrapT=yf,this.worldChanged(),this.update()}worldChanged(){this.changed={fromX:0,fromZ:0,toX:256,toZ:256}}columnChanged(e,t){if(this.data[(e+t*CM)*SM*2+1]===this.depthAt(e,t))return;let n=this.changed??{fromX:e,fromZ:t,toX:e,toZ:t};this.changed={fromX:Math.max(0,Math.min(n.fromX,e-8)),toX:Math.min(256,Math.max(n.toX,e+8+1)),fromZ:Math.max(0,Math.min(n.fromZ,t-8)),toZ:Math.min(256,Math.max(n.toZ,t+8+1))}}update(){this.changed&&(this.draw(this.changed),this.changed=null,this.texture.needsUpdate=!0)}isShore(e,t){return this.world.isSolid(e,Math.floor(d),t)}depthAt(e,t){let n=Math.floor(d)+1;for(;n>0&&!this.world.isSolid(e,n-1,t);)n--;return Math.floor(Math.min(1,Math.max(0,d-n)/6)*255)}draw({fromX:e,fromZ:t,toX:n,toZ:r}){let i=Math.max(0,e-8),a=Math.max(0,t-8),o=(Math.min(256,n+8)-i)*SM,s=(Math.min(256,r+8)-a)*SM,c=new Float32Array(o*s);for(let e=0;e<c.length;e++){let t=i+Math.floor(e%o/SM),n=a+Math.floor(Math.floor(e/o)/SM);c[e]=this.isShore(t,n)?0:8}{let e=c,t=o,n=s,r=1/SM,i=Math.SQRT2/SM,a=(a,o,s)=>{let c=a+o*t,l=e[c],u=(r,i,a)=>{r>=0&&i>=0&&r<t&&i<n&&(l=Math.min(l,e[r+i*t]+a))};u(a-s,o,r),u(a,o-s,r),u(a-s,o-s,i),u(a+s,o-s,i),e[c]=l};for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n,e,1);for(let e=n-1;e>=0;e--)for(let n=t-1;n>=0;n--)a(n,e,-1)}for(let s=t;s<r;s++)for(let t=e;t<n;t++){let e=this.depthAt(t,s);for(let n=0;n<4;n++){let r=t*SM+n%SM,l=s*SM+Math.floor(n/SM),u=c[r-i*SM+(l-a*SM)*o];this.data[(r+l*CM)*2]=Math.min(1,u/8)*255,this.data[(r+l*CM)*2+1]=e}}}},TM=900,EM=`
  varying vec3 vPlace;
  void main() {
    vPlace = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vPlace, 1.0);
  }
`,eN=`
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
  ${aC}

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
`,tN=class{mesh;shore;uniforms;constructor(e){this.shore=new wM(e),this.uniforms={...TS,time:tA,shore:{value:this.shore.texture},shallow:{value:new J},deep:{value:new J},sky:{value:new J},light:{value:new J},lightDirection:{value:new K(0,1,0)},brightness:{value:1},fogRange:{value:[1,2]}},this.mesh=new Y(new n3(TM,TM).rotateX(-Math.PI/2),new d3({uniforms:this.uniforms,vertexShader:EM,fragmentShader:eN,transparent:!0,depthWrite:!1,side:2}))}light(e,t,n){let{uniforms:r}=this;r.shallow.value.copy(e.shallow),r.deep.value.copy(e.deep),r.sky.value.copy(e.sky),r.light.value.copy(e.light),r.lightDirection.value.copy(t),r.brightness.value=n}get murk(){return this.uniforms.deep.value.clone().multiplyScalar(this.uniforms.brightness.value).convertSRGBToLinear()}setFogRange(e,t){this.uniforms.fogRange.value=[e,t]}update(e){this.shore.update(),this.mesh.position.set(e.x,d+Math.sin(tA.value*.9)*.04,e.z)}},nN=128,rN=420,iN=90,aN=70,oN=330,sN=60,cN=2.35,lN=[`zenith`,`horizon`,`glow`,`light`,`ambient`,`ground`,`shallow`,`deep`,`cloud`];function uN(e,t,n,r){return{...Object.fromEntries(lN.map(t=>[t,new J(e[t])])),lightPower:t,ambientPower:n,water:r}}var dN=uN({zenith:4033494,horizon:0xcdeaf2,glow:0xfff0c8,light:0xffedcc,ambient:0xb4d4ff,ground:0xa89c7c,shallow:5821384,deep:1535902,cloud:0xffffff},3.7,2.7,1),fN=uN({zenith:5208253,horizon:0xf8c795,glow:0xffa860,light:0xffb066,ambient:0xb3a9e0,ground:0xa58273,shallow:6273456,deep:2448774,cloud:0xffdcc0},3.8,2.6,.92),pN=uN({zenith:659504,horizon:2768238,glow:0,light:0xb4c6ff,ambient:8229062,ground:4016760,shallow:3112851,deep:1060954,cloud:5925788},1.5,2.3,.5),mN=class{sun=new eb;ambient=new u6;fog=new b1(0xffffff);sky=new xM(480);water;clouds=new f1;cloudMaterial=new p3({vertexColors:!0,fog:!1});now=uN({zenith:0,horizon:0,glow:0,light:0,ambient:0,ground:0,shallow:0,deep:0,cloud:0},0,0,0);seaFloor=new Y(new n3(900,900).rotateX(-Math.PI/2),new Cy({color:4029836}));lightDirection=new K;shadowReach=40;constructor(e,t){e.fog=this.fog,e.background=this.fog.color,this.water=new tN(t);let{shadow:n}=this.sun;n.camera.near=1,n.camera.far=180,n.normalBias=.05,n.radius=1.6,this.seaFloor.position.y=2.95,this.addClouds(),e.add(this.ambient,this.sun,this.sun.target,this.sky.mesh,this.seaFloor,this.water.mesh,this.clouds),this.setTime(cN,1)}setTime(e,t){let n=Math.sin(e),r=_N(.62,.12,n),{now:i}=this;for(let e of lN)i[e].copy(dN[e]).lerp(fN[e],r).lerp(pN[e],1-t);for(let e of[`lightPower`,`ambientPower`,`water`])i[e]=gN(gN(dN[e],fN[e],r),pN[e],1-t);let a=new K(Math.cos(e),n,.5).normalize(),o=n<0;this.lightDirection.set(a.x*(o?-1:1),Math.abs(a.y),a.z),this.lightDirection.y=Math.max(.2,this.lightDirection.y),this.lightDirection.normalize(),this.sun.color.copy(i.light);let s=_N(0,.14,Math.abs(n));this.sun.intensity=i.lightPower*s,this.ambient.color.copy(i.ambient),this.ambient.groundColor.copy(i.ground),this.ambient.intensity=i.ambientPower*(1.4-.4*s),this.cloudMaterial.emissive.copy(i.cloud).multiplyScalar(.42),this.cloudMaterial.color.copy(i.cloud),TS.zenith.value.copy(hN(i.zenith)),TS.horizon.value.copy(hN(i.horizon)),TS.glow.value.copy(hN(i.glow)),TS.sun.value.copy(a),TS.night.value=1-t,this.water.light({shallow:hN(i.shallow),deep:hN(i.deep),sky:hN(i.zenith),light:hN(i.light)},this.lightDirection,i.water)}setHour(e){let t=(e-6)/12*Math.PI;this.setTime(t,_N(-.12,.25,Math.sin(t)))}worldChanged(){this.water.shore.worldChanged()}columnChanged(e,t){this.water.shore.columnChanged(e,t)}update(e,t,n,r){tA.value+=e,this.sky.mesh.position.copy(n),this.water.update(n),this.seaFloor.position.set(n.x,this.seaFloor.position.y,n.z);let i=n.y<this.water.mesh.position.y;eC(r,t,i),this.sky.mesh.visible=!i,this.clouds.visible=!i&&n.y<sN,this.fog.color.copy(i?this.water.murk:this.now.horizon),this.fog.near=i?0:aN,this.fog.far=i?26:oN,this.water.setFogRange(this.fog.near,this.fog.far),this.clouds.position.x=tA.value*.9%rN,this.followShadow(t)}setShadows(e,t){let{shadow:n}=this.sun;this.sun.castShadow=e>0,e!==0&&(this.shadowReach=t,n.camera.left=n.camera.bottom=-t,n.camera.right=n.camera.top=t,n.camera.updateProjectionMatrix(),n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null))}followShadow(e){let{sun:t,lightDirection:n}=this,r=this.shadowReach*2/t.shadow.mapSize.x,i=new K(0,1,0).cross(n).normalize(),a=n.clone().cross(i),o=Math.round(e.dot(i)/r)*r,s=Math.round(e.dot(a)/r)*r;t.target.position.set(0,0,0).addScaledVector(i,o).addScaledVector(a,s).addScaledVector(n,e.dot(n)),t.position.copy(t.target.position).addScaledVector(n,iN)}addClouds(){let e=cE(11);for(let t=0;t<4;t++){let n=new w2(vN(t),this.cloudMaterial,14);for(let t=0;t<7;t++){let r=new l_().makeRotationY(Math.floor(e()*4)*Math.PI/2).setPosition((e()-.5)*rN,78+e()*26,(e()-.5)*rN);n.setMatrixAt(t*2,r),n.setMatrixAt(t*2+1,r.clone().premultiply(new l_().makeTranslation(-420,0,0)))}n.position.set(nN,0,nN),n.frustumCulled=!1,this.clouds.add(n)}}},hN=e=>e.clone().convertLinearToSRGB(),gN=(e,t,n)=>e+(t-e)*n;function _N(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function vN(e){let t=cE(e+77),n=Array.from({length:6},(e,n)=>({x:(n-2.5)*1.9+t(),z:(t()-.5)*3,r:1.4+t()*1.7}));return iO((e,t,r)=>((e,t,r)=>t>=0&&n.some(n=>Math.hypot(e-n.x,t*1.35,r-n.z)<n.r))(e,t,r)?X.Snow:X.Air,{from:[-9,0,-6],to:[10,5,7],origin:[0,0,0],scale:3,bevel:.24})}var yN=0xff3b30,bN=3.4,xN=45,SN=10,CN=Math.atan2(-Math.cos(4/12*Math.PI),-.5),wN={oak:n6[X.Leaves].color,pine:n6[X.Pine].color,birch:n6[X.BirchLeaves].color},TN=[],EN={slime:7327884,husk:5917278,wisp:0x9fe8ff,golem:9077880,shark:5663098,nessie:3109992},eP=class{session;callbacks;renderer;scene=new x1;camera=new S6(65,1,.1,500);terrain;forest;cracks;voxels=function(){let e=new p3({vertexColors:!0}),t={value:function(){let e=new Uint8Array(1507328);for(let t of Object.values($)){let n=t*yk*yk*4;for(let r=0;r<yk;r++)for(let i=0;i<yk;i++,n+=4){let{shade:a,accent:o=0}=eA[t]((i+.5)/yk,(r+.5)/yk);e[n]=Math.min(255,Math.max(0,a*128)),e[n+1]=o*255,e[n+3]=255}}let t=new s_(e,yk,yk,23);return t.format=hp,t.type=ep,t.wrapS=t.wrapT=vf,t.magFilter=wf,t.minFilter=Ef,t.anisotropy=4,t.generateMipmaps=!0,t.needsUpdate=!0,t}()};return e.onBeforeCompile=e=>{Object.assign(e.uniforms,TS,{time:tA,patterns:t,accents:{value:rA}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        ${oC}
        uniform float time;
        uniform vec3 accents[23];
        varying vec3 vPattern;
        varying vec3 vAccent;
        varying vec3 vPlace;
        ${nA}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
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
        float under = ${d.toFixed(2)} - vPlace.y;
        if (under > 0.0) {
          vec2 p = vPlace.xz * 1.1;
          vec2 warp = vec2(sin(p.y * 1.7 + time * 0.9), sin(p.x * 1.5 - time * 0.8));
          float net = abs(sin(p.x * 1.3 + warp.x) + sin(p.y * 1.3 + warp.y));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.92, 0.95), min(1.0, under * 0.6));
          diffuseColor.rgb *= 1.0 + 0.55 * smoothstep(0.28, 0.0, net) * smoothstep(0.0, 0.5, under);
        }`)},e}();treeShadow=iA();cover;debris;creatures=new pw;glow;ghost=new Y(new S4(1,1,1),new Cy({transparent:!0,opacity:.45,depthWrite:!1}));foes=null;foePreview=new uD;marks=new oD;shake=0;sight=f;hour=null;extras;objects;puzzles;scenery;heroes=new Map;nameplates=new Map;portrait=null;portraitTime=0;outline=new g4(new t3(new S4(1.01,1.01,1.01)),new i4({color:0xffffff,transparent:!0,opacity:.75}));focus=new K;rig=new tE;level=0;constructor(e,t,n){this.session=t,this.callbacks=n,this.renderer=new dS({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=7;let{world:r,trees:i}=t.state;this.cover=new lA(r),this.terrain=new pO(r,this.voxels,iA(),e=>this.cover.chunkChanged(e)),this.forest=new CO(i,this.voxels,this.treeShadow),this.cracks=new aE(t.state),this.debris=new sE(r),this.glow=new _k(t.state),this.ghost.visible=!1,this.scene.add(this.creatures.group,this.foePreview.group,this.marks.group,this.glow.group,this.ghost),this.extras=new yE(r),this.objects=new vj(t.state,this.voxels),this.puzzles=new _M(t.state),this.scenery=new mN(this.scene,r),this.outline.visible=!1,this.scene.add(this.terrain.group,this.cover.group,this.forest.group,this.cracks.group,this.debris.mesh,this.outline),this.scene.add(this.extras.group,this.objects.group,this.puzzles.group),this.setQuality(0),addEventListener(`resize`,()=>this.resize())}switchTo(e){this.session=e,this.creatures.clear(),this.objects.clear(),this.puzzles.clear(),this.portrait!==null&&this.setPortrait(!0)}setQuality(e){this.level=e;let{shadowMap:t,shadowReach:n,grass:r,grassDistance:i}=mf[e];this.scenery.setShadows(t,n),this.cover.setQuality(r,i),this.resize()}handle(e){switch(e.type){case`resync`:this.terrain.redraw(),this.scenery.worldChanged(),this.glow.rescan(),this.extras.redraw(),this.cracks.update(),this.replant();break;case`blocksChanged`:for(let t=0;t<e.cells.length;t+=2){let{x:n,y:r,z:i}=Te(e.cells[t]);this.terrain.blockChanged(n,i),this.scenery.columnChanged(n,i),this.extras.blockChanged(e.cells[t]),this.glow.changed({x:n,y:r,z:i});let a=e.cells[t+1];t%40==0&&a!==X.Air&&this.debris.burst(n+.5,r+.5,i+.5,n6[a].color,4,.8)}this.cracks.update();break;case`treesChanged`:this.replant();break;case`blockHit`:this.cracks.update(),this.debris.burst(e.x+.5,e.y+.5,e.z+.5,n6[e.block].color,7,.6);break;case`blockBroken`:this.terrain.blockChanged(e.x,e.z),this.scenery.columnChanged(e.x,e.z),this.glow.changed(e),this.extras.blockChanged(R(e.x,e.y,e.z)),this.cracks.update(),this.debris.burst(e.x+.5,e.y+.5,e.z+.5,n6[e.block].color,20);break;case`blockPlaced`:this.terrain.blockChanged(e.x,e.z),this.scenery.columnChanged(e.x,e.z),this.glow.changed(e),this.extras.blockChanged(R(e.x,e.y,e.z)),this.cracks.update(),e.block!==X.Air&&this.debris.burst(e.x+.5,e.y+.2,e.z+.5,n6[e.block].color,5,.6);break;case`treeGrown`:this.forest.grow();break;case`mobHurt`:this.debris.burst(e.x,e.y,e.z,0xffffff,6,.3);break;case`mobDied`:case`mobGone`:{let t={kind:e.kind,design:this.session.state.adventure.designs.find(({name:t})=>t===e.design)};if(e.type===`mobGone`&&_s(t))break;let{height:n}=V(t),r=EN[e.kind]??ps(t)?.colors.body??9077880;this.debris.burst(e.x,e.y+n/2,e.z,r,n>3?120:22,n/2.5);break}case`shotHit`:this.debris.burst(e.x,e.y,e.z,sw[e.kind],e.kind===`fire`?45:16,e.kind===`fire`?1.6:.4);break;case`cast`:if(this.heroes.get(e.playerId)?.cast(),e.spell!==`wave`)break;this.glow.shock(e.x,e.y,e.z,6,0xc79bff),this.debris.burst(e.x,e.y+.6,e.z,0xc79bff,40,2);break;case`blocked`:this.debris.burst(e.x,e.y,e.z,e.exact?0xffe27a:0xc9d2da,e.exact?22:7,.5),e.exact&&this.glow.shock(e.x,e.y-1,e.z,1.8,0xffe27a);break;case`slam`:this.glow.shock(e.x,e.y,e.z,e.radius),this.debris.burst(e.x,e.y+.3,e.z,9068348,50,3),this.shakeAt(e.x,e.z,.5);break;case`playerHurt`:if(e.playerId===this.session.localPlayerId&&(this.shake=Math.max(this.shake,.22)),e.lava){let t=this.session.state.players.get(e.playerId);t&&this.debris.burst(t.x,t.y+1,t.z,0xff7a1a,24,1)}break;case`treeHit`:case`treeFelled`:{let t=this.session.state.trees[e.treeId];this.debris.burst(t.x,t.y+1.1,t.z,0xc79a63,10,.3),e.type===`treeHit`?this.forest.hit(t.id):this.forest.fell(t.id,e.dirX,e.dirZ),this.debris.burst(t.x,t.y+4,t.z,wN[t.kind],8,1.4)}}}replant(){this.scene.remove(this.forest.group),this.forest.dispose(),this.forest=new CO(this.session.state.trees,this.voxels,this.treeShadow),this.scene.add(this.forest.group)}setPortrait(e){this.portrait=null,this.portraitTime=0;let t=e&&!this.session.flying?this.session.player:void 0;if(!t)return;let n=-1/0;for(let e=0;e<16;e++){let r=CN+Math.PI/8*e,i=this.portraitRoom(t,r)+Math.cos(r-CN);i<=n||(n=i,this.portrait=r)}}portraitOffset(e){let t={x:-Math.sin(e),z:-Math.cos(e)},n=.48*Math.tan(this.camera.fov*Math.PI/360)*this.camera.aspect;return{x:t.x+t.z*n,z:t.z-t.x*n}}portraitRoom({x:e,y:t,z:n},r){let i=this.portraitOffset(r),a=Math.hypot(i.x,i.z),o=z(this.session.state.world,e,t+1.25,n,i.x/a,0,i.z/a,bN*a+.3),s=o?(o.distance-.3)/a:bN;for(let t of this.session.state.trees){if(t.health<=0)continue;let r=((t.x-e)*i.x+(t.z-n)*i.z)/a,o=Math.abs((t.x-e)*i.z-(t.z-n)*i.x)/a;r>0&&o<1&&(s=Math.min(s,(r-1)/a))}return Math.max(.6,s)}shakeAt(e,t,n){let r=Math.hypot(e-this.focus.x,t-this.focus.z);this.shake=Math.max(this.shake,n*Math.max(0,1-r/24))}get eye(){let{x:e,y:t,z:n}=this.camera.position;return{x:e,y:t,z:n,yaw:this.camera.rotation.y,pitch:this.camera.rotation.x}}render(e,t,n,r,i,a){let{clock:o}=this.session.state.adventure;this.portrait===null?this.hour===null?this.scenery.setTime(mn(o),hn(o)):this.scenery.setHour(this.hour):this.scenery.setHour(SN);let s=this.session.getPlayers();this.updateHeroes(s,e),this.debris.update(e),this.extras.update(e),this.objects.update(e,s);let c=s.find(e=>e.id===this.session.localPlayerId);c&&this.portrait!==null?this.film(c,this.portrait):a?this.fly(a):c&&this.follow(c,t,n,e),this.scenery.update(e,this.focus,this.camera.position,this.session.storyteller===`you`?CS:this.sight),this.terrain.update(this.focus,this.camera.position),this.cover.update(this.focus),this.forest.update(e,this.focus,this.camera.position,(e,t)=>{e.forEach((e,n)=>{this.debris.burst(e.x,e.y,e.z,n<2?9069632:wN[t],18,.8)}),this.callbacks.onTreeLanded(e[2].x,e[2].z)}),this.updateNameplates(s),this.creatures.update(this.session.getMobs(),this.session.getShots(),e,this.camera),this.foePreview.update(a&&this.foes,a?.yaw??0,e,this.camera),this.marks.update(this.portrait===null?this.session.marks:TN,this.camera),this.puzzles.update(e,hn(o)),this.glow.update(e,this.focus,hn(o)),this.updateOutline(t,n,r),this.updateGhost(t,n,r?i:null),this.renderer.render(this.scene,this.camera)}updateHeroes(e,t){this.portraitTime+=t;for(let n of e){let e=this.heroes.get(n.id);e&&cT(e.look,n.look)||(e&&this.removeHero(n.id,e),e=new sj(n.look),this.heroes.set(n.id,e),this.scene.add(e.group));let r=n.id===this.session.localPlayerId;if(!r){let t=tC(n.x,n.z);e.group.visible=this.portrait===null&&t>0,e.group.scale.setScalar(t)}let i=this.portrait!==null&&r?{...n,facing:this.portrait+Math.sin(this.portraitTime*.8)*.6,speed:0}:n;e.update(i,t)&&this.callbacks.onFootstep(n)}for(let[t,n]of this.heroes)e.some(e=>e.id===t)||this.removeHero(t,n)}removeHero(e,t){this.scene.remove(t.group),t.dispose(),this.heroes.delete(e)}updateNameplates(e){let t=this.portrait===null?e.filter(e=>e.name!==``&&e.id!==this.session.localPlayerId):[];for(let[e,n]of this.nameplates)t.some(t=>t.id===e&&t.name===n.name)||(this.scene.remove(n.sprite),n.dispose(),this.nameplates.delete(e));for(let e of t){let t=this.nameplates.get(e.id);t||(t=new fj(e.name),this.nameplates.set(e.id,t),this.scene.add(t.sprite)),t.update(e.x,this.heroes.get(e.id).smoothY+(e.down?1:2.3),e.z,this.camera)}}film(e,t){let n=this.portraitRoom(e,t),r=this.heroes.get(e.id);r.group.visible=!0,this.focus.set(e.x,e.y,e.z);let i=this.portraitOffset(t);this.camera.position.set(e.x+i.x*n,r.smoothY+1.25,e.z+i.z*n),this.camera.rotation.set(-.03,t+Math.PI,0,`YXZ`)}fly(e){this.shake=0,this.camera.position.copy(e),this.camera.rotation.set(e.pitch,e.yaw,0,`YXZ`);let t=ei(this.session.state.world,e),n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.min(1,xN/(n||1));this.focus.set(e.x+(t.x-e.x)*r,t.y,e.z+(t.z-e.z)*r)}follow(e,t,n,r){let i=this.heroes.get(e.id);this.rig.update(this.session.state.world,e,i.smoothY,t,n,r),i.group.visible=this.rig.distance>.9,this.focus.set(e.x,e.y,e.z),this.camera.position.copy(this.rig.position),this.shake*=Math.exp(-7*r);let a=()=>(Math.random()-.5)*this.shake;this.camera.position.x+=a(),this.camera.position.y+=a(),this.camera.rotation.set(n+a()*.1,t+a()*.1,0,`YXZ`)}updateGhost(e,t,n){let{state:r,localPlayerId:i}=this.session,a=n===null?null:_T[n].block,o=r.players.get(i),s=a!==null&&o?ST(r,o,e,t):null;this.ghost.visible=s!==null,s&&a!==null&&(this.ghost.material.color.set(hT(r,o,s.x,s.y,s.z)?n6[a].color:yN),this.ghost.position.set(s.x+.5,s.y+.5,s.z+.5))}updateOutline(e,t,n){let{state:r,localPlayerId:i}=this.session,a=r.players.get(i),o=n&&a?et(r,a,e,t):null;this.outline.visible=o!==null,o&&(o.type===`block`?(this.outline.position.set(o.x+.5,o.y+.5,o.z+.5),this.outline.scale.set(1,1,1)):(this.outline.position.set(o.tree.x,o.tree.y+.75,o.tree.z),this.outline.scale.set(.6,1.5,.6)))}resize(){let e=innerWidth,t=innerHeight,n=e*t*devicePixelRatio**2,r=Math.min(1,Math.sqrt(mf[this.level].maxPixels/n));this.renderer.setPixelRatio(devicePixelRatio*r),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}},tP=26;function nP(e,t,n,r=(...t)=>e.set(...t)){let i=Math.min(56,e.surfaceHeight(t,n));for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){for(let e=i;e<Math.min(64,i+6);e++)r(t+o,e,n+a,X.Air);for(let s=i-1;s>=1&&(s===i-1||!e.isSolid(t+o,s,n+a));s--)r(t+o,s,n+a,X.Brick);if(Math.abs(o)===2&&Math.abs(a)===2)for(let e=i;e<i+3;e++)r(t+o,e,n+a,X.Brick)}return r(t,i,n,X.Brick),r(t,i+1,n,X.Shrine),{x:t,y:i+1,z:n}}function rP(e){return e.adventure.shrines.filter(e=>e.state===`lit`).length}function iP(e,t,n){if(t.state!==`dormant`)return;t.state=`fighting`,n.push({type:`shrineWoken`,playerId:``,shrineId:t.id});let r=rP(e)+Math.max(0,e.players.size-1),i=[[`slime`,2+r],[`husk`,1+r],[`wisp`,r]];for(let[n,r]of i)for(let i=0;i<Math.min(8,r);i++)aP(e,t,n)}function aP(e,t,n){for(let r=0;r<20;r++){let r=c(e.adventure)*Math.PI*2,i=5+c(e.adventure)*5,a=t.x+.5+Math.cos(r)*i,o=t.z+.5+Math.sin(r)*i;if(a<1||o<1||a>255||o>255||Math.abs(e.world.surfaceHeight(Math.floor(a),Math.floor(o))-t.y)>6)continue;let s=ac(e,n,a,o);if(s){s.shrineId=t.id;return}}}var oP=3,sP=3,cP=26;function lP(e,t,n,r){let i=function(e,t,n){let r=Math.floor(n.x),i=Math.floor(n.z)-12,a=(n,r)=>uP(e,t,n,r)&&e.surfaceHeight(n,r)>7.8,o={x:r,z:i},s=1/0;for(let e=-12;e<=12;e++)for(let t=-12;t<=12;t++){let c=Math.hypot(t,e);c>=s||Math.hypot(r+t-n.x,i+e-n.z)<6||!a(r+t,i+e)||(o={x:r+t,z:i+e},s=c)}let c=e.surfaceHeight(o.x,o.z);return e.set(o.x,c,o.z,X.Altar),{x:o.x,y:c,z:o.z}}(e,t,r),a=[],o=new Uint8Array(65536);for(let t=0;t<o.length;t++)o[t]=e.surfaceHeight(t%256,Math.floor(t/256));for(;a.length<oP;){let s=dP(e,t,o,n,[r,i,...a]);if(!s)break;for(let e of n)Math.abs(e.x-.5-s.x)<=sP&&Math.abs(e.z-.5-s.z)<=sP&&(e.health=0);a.push(nP(e,s.x,s.z))}return{shrines:a,altar:i}}function uP(e,t,n,r){if(e===t)return!0;let i=t.surfaceHeight(n,r);if(e.surfaceHeight(n,r)!==i)return!1;for(let a=1;a<i;a++)if(e.get(n,a,r)!==t.get(n,a,r))return!1;return!0}function dP(e,t,n,r,i){let a=[];for(let e=8;e<256-sP-5;e+=2)for(let t=8;t<256-sP-5;t+=2){if(n[t+e*256]<=7.8)continue;let o=Math.min(...i.map(n=>Math.hypot(n.x-t,n.z-e)));if(o<14)continue;let s=1/0,c=0;for(let r=-3;r<=sP;r++)for(let i=-3;i<=sP;i++){let a=n[t+i+(e+r)*256];s=Math.min(s,a),c=Math.max(c,a)}if(s<=7.8||c>cP)continue;let l=r.filter(n=>Math.abs(n.x-t)<=4&&Math.abs(n.z-e)<=4).length;a.push({x:t,z:e,score:Math.min(o,34)-(c-s)*4-l*3})}return a.sort((e,t)=>t.score-e.score),a.find(n=>{for(let r=-3;r<=sP;r++)for(let i=-3;i<=sP;i++)if(!uP(e,t,n.x+i,n.z+r))return!1;return!0})??null}var fP=3,pP=60,mP=12,hP=5,gP=4,_P=120,vP=Math.ceil(d),yP=[[1,0],[-1,0],[0,1],[0,-1]];function bP({platforms:e},{x:t,z:n}){return e.some(({minX:e,maxX:r,minZ:i,maxZ:a})=>t>e-fP&&t<r+fP&&n>i-fP&&n<a+fP)}function xP(e,{x:t,y:n,z:r}){let i=new SP(e),a={minX:t,maxX:t+1,minZ:r,maxZ:r+1,minY:n,maxY:n},o=i.platformAt(t,n,r),s=o?[o]:i.near(a,mP);for(let e of s)s.length<_P&&s.push(...i.near(e,hP));return o||s.unshift(function(e,t){let n=({minX:e,minZ:n})=>Math.hypot(e-t.minX,n-t.minZ),[r]=e.toSorted((e,t)=>n(e)-n(t));return r?{minX:Math.min(t.minX,r.minX),maxX:Math.max(t.maxX,r.maxX),minZ:Math.min(t.minZ,r.minZ),maxZ:Math.max(t.maxZ,r.maxZ),minY:Math.min(t.minY,r.minY),maxY:Math.max(t.maxY,r.maxY)}:{...t,minX:t.minX-mP,maxX:t.maxX+mP,minZ:t.minZ-mP,maxZ:t.maxZ+mP}}(s,a)),{platforms:s,level:Math.min(...s.map(({minY:e})=>e))}}var SP=class{world;seen=new Set;land=new Set;constructor(e){this.world=e}near({minX:e,maxX:t,minZ:n,maxZ:r,minY:i,maxY:a},o){let s=[];for(let c=n-o;c<r+o;c++)for(let n=e-o;n<t+o;n++)for(let e=i-gP;e<=a+gP;e++){let t=this.platformAt(n,e,c);t&&s.push(t)}return s}platformAt(e,t,n){if(!this.isFloor(e,t,n)||this.seen.has(R(e,t,n)))return null;let r=new Set([R(e,t,n)]),i={minX:e,maxX:e+1,minZ:n,maxZ:n+1,minY:t,maxY:t},a=!1,o=!1,s=0;for(let e of r){if(this.seen.add(e),a||=r.size>pP||this.land.has(e))continue;let t=Te(e);i.minX=Math.min(i.minX,t.x),i.maxX=Math.max(i.maxX,t.x+1),i.minZ=Math.min(i.minZ,t.z),i.maxZ=Math.max(i.maxZ,t.z+1),i.minY=Math.min(i.minY,t.y),i.maxY=Math.max(i.maxY,t.y),this.world.isSolid(t.x,t.y-2,t.z)&&this.world.isSolid(t.x,t.y-3,t.z)&&s++;for(let[e,n]of yP){o||=this.world.isSolid(t.x+e,t.y,t.z+n)&&this.world.isSolid(t.x+e,t.y+1,t.z+n);for(let i of[0,1,-1])this.isFloor(t.x+e,t.y+i,t.z+n)&&r.add(R(t.x+e,t.y+i,t.z+n))}}return!a&&!(o&&s>r.size/2)?i:(r.forEach(e=>this.land.add(e)),null)}isFloor(e,t,n){let{world:r}=this;return t>=vP&&we(e,t,n)&&r.isSolid(e,t-1,n)&&!r.isSolid(e,t,n)&&!r.isSolid(e,t+1,n)&&!a(r.get(e,t,n))}},CP={on:!1},wP=1.5,TP=2.5,EP=1.5;function eF(e,t){if(!CP.on||t.checkpoint===null)return null;let n=e.adventure.checkpoints.find(({id:e})=>e===t.checkpoint);return n&&aF(e,n)?n:null}function tF(e,{x:t,y:n,z:r}){for(let i=0;i<4;i++){let a={x:t+.5,y:n+i+.01,z:r+.5};if(!tr(e,a.x,a.y,a.z))return a}return null}var nF=new WeakMap;function rF(e,t,n=600){let r=nF.get(e);r||nF.set(e,r=new Map);let i=r.get(t.id);if(i&&e.tick-i.tick<n)return i.course;let a=xP(e.world,t);return r.set(t.id,{course:a,tick:e.tick}),a}var iF=({end:e})=>e?X.CheckpointEnd:X.Checkpoint,aF=({world:e},t)=>e.get(t.x,t.y-1,t.z)===iF(t),oF=2.2,sF=1.3,cF=e=>e.pressed;function lF({x:e,y:t,z:n,side:r}){let{x:i,z:a}=Sj[r];return{x:e+.5-i*.4,y:t+.5,z:n+.5-a*.4}}function uF(e,t,{puzzle:n,button:r},i){r.pressed=!0;let{x:a,y:o,z:s}=r;i.push({type:`buttonPressed`,playerId:t.id,name:n.name,left:n.when.filter(e=>!cF(e)).length,x:a,y:o,z:s}),n.solved||!n.when.every(cF)||function(e,t,n){if(!t.solved){t.solved=!0,n.push({type:`puzzleSolved`,playerId:``,name:t.name});for(let r of t.then)sM(e,t,r,!0,n);t.say&&n.push({type:`story`,playerId:``,text:t.say,to:null})}}(e,n,i)}var dF=1.3,fF=6,pF=13,mF=8,hF=400;function gF({adventure:e,players:t},n){n&&e.bossesDefeated++,e.shots=[];for(let e of t.values())n&&(e.weapon=v.length-1,S(e,`weapon`)),e.respawnIn<=0&&(e.health=re(e))}function _F(e,t,n){if(t.hurt=Math.max(0,t.hurt-p),t.risen=Math.max(0,t.risen-p),t.respawnIn>0){if(function(e,t){return t.rescue=Math.max(0,t.rescue-p*fe),t.rescue>0?!0:t.helpLeft<=0||e.world.inLava(t)?!1:(t.helpLeft=[...e.players.values()].some(e=>e.respawnIn<=0&&Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)<ue)?Math.max(0,t.helpLeft-p):0,t.helpLeft>0)}(e,t))return;t.respawnIn=Math.max(0,t.respawnIn-p),t.respawnIn===0&&(t.inventory.essence=vF(t.inventory.essence),Object.assign(t,yF(e,t),{vx:0,vy:0,vz:0,health:re(t),hurt:0,risen:3,calm:0}),function(e,t){let{puzzles:n}=e.adventure,r=eM(n),i=!1;for(let a=0;a<n.length;a++){let a=n.flatMap(n=>n.then.filter(({open:e})=>!e).map(i=>{let a=iM(e.world,n,i,r).find(({cells:e})=>e.has(aM(t)));return a&&cM(e,i,a)})).find(e=>e);if(!a)break;Object.assign(t,a),i=!0}return i}(e,t),n.push({type:`playerRespawned`,playerId:t.id}));return}if(e.world.inLava(t)&&t.respawnIn<=0&&t.risen<=0&&t.hurt<=0&&Ct(t,Math.ceil(re(t)*ut),t,!0,n),e.tick%30==0){let n=u(e.world,{x:t.x,y:t.y+.5,z:t.z},fF,3,X.Flame);t.warm=n!==null,t.home&&e.world.get(t.home.x,t.home.y,t.home.z)!==X.Flame&&(t.home=null),t.home??=n}t.calm+=p,N(t);let r=t.calm<5?0:t.warm?14:4;t.health=Math.min(re(t),t.health+r*ae(t)*p)}var vF=e=>Math.ceil(e/2);function yF(e,t){let{world:n,spawn:r}=e,i=eF(e,t),a=i&&tF(e,i);if(a&&!n.inLava(a))return a;if(t.home&&n.get(t.home.x,t.home.y,t.home.z)===X.Flame){let{x:r,y:i,z:a}=t.home;for(let[t,o]of[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]])for(let s of[0,1,-1]){let c={x:r+t+.5,y:i+s+.01,z:a+o+.5};if(!tr(e,c.x,c.y,c.z)&&!n.inLava(c))return c}}let o=(e,t)=>({x:e,y:n.surfaceHeight(Math.floor(e),Math.floor(t))+.01,z:t});for(let e=0;e<40;e++)for(let[t,i]of[[0,1],[1,0],[0,-1],[-1,0]]){let a=o(r.x+t*e,r.z+i*e);if(!n.inLava(a))return a}return o(r.x,r.z)}function bF(e,t){let{adventure:n,world:r}=e;if(n.noWildEnemies||t.respawnIn>0||di(e,t))return;let i=fn(n.clock),a=n.mobs.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<40);if(a.some(e=>e.shrineId!==null)||a.length>=(i?3+Math.min(4,pn(n.clock)):3))return;let o=c(n)*Math.PI*2,s=15+c(n)*11,l=t.x+Math.cos(o)*s,d=t.z+Math.sin(o)*s;if(l<2||d<2||l>254||d>254)return;let f=r.surfaceHeight(Math.floor(l),Math.floor(d)),p=r.get(Math.floor(l),f-1,Math.floor(d));if(f<=7.8||!xF.has(p)||[...e.players.values()].some(e=>Math.hypot(e.x-l,e.z-d)<13))return;let m={x:l,y:f,z:d};if(u(r,m,pF,9,X.Flame)||u(r,m,mF,6,X.Lantern))return;let h=c(n),g=ac(e,i?h<.55?`husk`:h<.8?`wisp`:`slime`:`slime`,l,d);g&&(g.stays=!1)}var xF=new Set([X.Grass,X.Dirt,X.Stone,X.Snow]);function SF(e,t,n,r,i){for(let a=0;a<i;a++)for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++)if((a>0||o===0&&i===0)&&e.world.isSolid(t+o,n+a,r+i)||a<2&&oi(e,t+o,n+a,r+i))return!0;return!1}var CF=70,wF=128,TF=wF-48;function EF(e){let t=new Se,n=cE(e);{let n=new Int16Array(65536);for(let t=0;t<256;t++)for(let r=0;r<256;r++)n[r+t*256]=eI(r,t,e);let r=(e,t)=>n[Math.min(255,Math.max(0,e))+Math.min(255,Math.max(0,t))*256];for(let n=0;n<256;n++)for(let i=0;i<256;i++){let a=r(i,n),o=Math.max(Math.abs(a-r(i+1,n)),Math.abs(a-r(i-1,n)),Math.abs(a-r(i,n+1)),Math.abs(a-r(i,n-1))),s=lE(i-TF,n-TF,e+5)*2,c=X.Grass,l=X.Dirt;a<=7.8?c=l=X.Sand:a>24+s?c=X.Snow:(o>2||a>18+s)&&(c=l=X.Stone);for(let e=0;e<a;e++){let r=X.Stone;e===0?r=X.Bedrock:e===a-1?r=c:e>=a-4&&(r=l),t.set(i,e,n,r)}}}let r=function(e){let t={x:wF+.5,y:0,z:wF+.5},n=1/0;for(let r=wF;r<TF+96-12;r+=2)for(let i=wF-16;i<wF+24;i+=2){let a=e.surfaceHeight(i,r);if(e.get(i,a-1,r)!==X.Grass)continue;let o=0;for(let t=-5;t<=5;t++)for(let n=-5;n<=5;n++)o+=Math.abs(e.surfaceHeight(i+n,r+t)-a);let s=o+Math.hypot(i-wF,r-wF-12)*2;s<n&&(n=s,t={x:i+.5,y:a,z:r+.5})}return t}(t);(function(e,t,n){let r=Math.floor(t.x)-3,i=Math.floor(t.z)-15,a=e.surfaceHeight(r+3,i+3);if(!(a<=7.8))for(let t=0;t<7;t++)for(let o=0;o<7;o++){let s=r+o,c=i+t,l=e.surfaceHeight(s,c);for(let t=a;t<l;t++)e.set(s,t,c,X.Air);for(let t=Math.min(l,a-1);t<a;t++)e.set(s,t,c,X.Brick);let u=o===0||o===6,d=t===0||t===6;if(!u&&!d||t===6&&o>=2&&o<=4)continue;let f=u&&d?4+Math.floor(n()*2):1+Math.floor(n()*3);for(let t=a;t<a+f;t++)e.set(s,t,c,X.Brick)}})(t,r,n),r.y=t.surfaceHeight(Math.floor(r.x),Math.floor(r.z));let i=function(e,t,n){let r=[];for(let i=0;i<4e3&&r.length<CF;i++){let i=TF+Math.floor(n()*96),a=TF+Math.floor(n()*96),o=i+.5,s=a+.5,c=e.surfaceHeight(i,a);if(e.get(i,c-1,a)!==X.Grass||Math.hypot(o-t.x,s-t.z)<5||Math.abs(o-t.x)<5&&s<t.z&&s>t.z-17||r.some(e=>Math.hypot(e.x-o,e.z-s)<3.6))continue;let l=c>14?`pine`:dD[Math.floor(n()*dD.length)];r.push({id:r.length,kind:l,x:o,y:c,z:s,turn:Math.floor(n()*4),health:_e[l].health})}return r}(t,r,n),{shrines:a,altar:o}=lP(t,t,i,r);return{seed:e,tick:0,world:t,damage:new Map,trees:i,objects:new Map,spawn:r,players:new Map,protection:new Uint8Array(t.blocks.length),storyteller:null,adventure:s(e,a,o)}}function eI(e,t,n){let r=e-TF,i=t-TF;if(r<0||i<0||r>=96||i>=96)return 3;let a=r/96*2-1,o=i/96*2-1,s=(fE(r/18,i/18,n+7)-.5)*.45,c=1-function(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/.48));return r*r*(3-2*r)}(.5,.98,Math.hypot(a,o)+s),l=fE(r/26,i/26,n),u=Math.hypot(a+.25,o+.3),d=Math.exp(-((u/.27)**2))*(12+7*fE(r/9,i/9,n+31));return Math.floor(3+c*(4.8+l*7+d))}var tI=96,nI=40,rI=80;function iI(e,{seed:t,spawn:n,trees:r}){let{shrines:i,altar:a}=lP(e,EF(t).world,r,n);return s(t,i,a)}function aI({adventure:e},t,n){e.noWildEnemies=t===`none`,t!==`wild`&&function(e,t,n){for(let r of e.mobs)!r.stays&&t(r)&&hc(r,n);e.mobs=e.mobs.filter(e=>e.health>0)}(e,()=>!0,n)}var oI=4,sI=2.2;function cI(e,t){if(t.respawnIn>0)return null;if(t.boat>=0)return{type:`leave`};let n=function(e,t){let n=null,r=oF;for(let i of e.adventure.puzzles)if(!i.solved)for(let a of i.when){if(a.pressed)continue;let o=lF(a),s=o.x-t.x,c=o.y-t.y-sF,l=o.z-t.z,u=Math.hypot(s,l);if(u>=r||Math.abs(c)>sF)continue;let d=Math.hypot(u,c)||1,f=z(e.world,t.x,t.y+sF,t.z,s/d,c/d,l/d,d);f&&f.distance<d||(r=u,n={puzzle:i,button:a})}return n}(e,t);if(n)return{type:`button`,...n};let r=function(e,t){for(let n of e.objects.values())if(n.kind===`chest`&&!n.open&&Math.abs(n.y-t.y)<1.5&&Math.hypot(n.x-t.x,n.z-t.z)<sI)return n;return null}(e,t);if(r)return{type:`chest`,chest:r};let{shrines:i,altar:a,mobs:o,bossesDefeated:s}=e.adventure,c=e=>Math.hypot(e.x+.5-t.x,e.y-t.y,e.z+.5-t.z)<oI,l=i.find(e=>e.state===`dormant`&&c(e));if(l)return{type:`shrine`,shrine:l};if(c(a)&&!o.some(e=>e.kind===`golem`))return{type:`altar`,missing:rP(e)<i.length?`shrines`:s>0&&t.inventory.essence<20?`essence`:null};let d=function(e,t){let n=null,r=gr.reach;for(let i of e.objects.values()){if(i.kind!==`boat`||Math.abs(i.y-t.y)>4)continue;let a=Math.hypot(i.x-t.x,i.z-t.z);a>=r||Sr(e,i.id).length>=gr.seats||(n=i,r=a)}return n}(e,t);if(d)return{type:`boat`,boat:d};let f=u(e.world,{x:t.x,y:t.y+.5,z:t.z},oI,2,X.Flame);return f&&{type:`flame`,cell:f}}function lI(e,t,n){let r=t.loot??{};for(let t of Object.keys(r))e.inventory[t]+=r[t]??0;t.open=!0,delete t.loot,n.push({type:`chestOpened`,playerId:e.id,objectId:t.id,loot:r})}function uI(e,t){let n=[];for(let r of e.players.values())n.push(...dI(e,r,t.get(r.id)??fD(r.yaw,r.pitch)));return n.push(...function(e){let t=[],{adventure:n}=e,r=fn(n.clock);n.clock+=p;let i=fn(n.clock);i!==r&&t.push({type:i?`nightFell`:`dayBroke`,playerId:``});let a=n.mobs.filter(ms);(function(e,t){let{adventure:n,players:r}=e;n.blows=n.blows.filter(n=>{let i=r.get(n.playerId);return!i||i.respawnIn>0||un(e,i,n,t)?!1:(n.wait-=p,n.wait>0||(St(i,n.amount,n,n.push,t),!1))})})(e,t),function(e,t){let{adventure:n}=e,r=!fn(n.clock);for(let i of[...n.mobs]){if(i.health<=0)continue;let a=i.chill?ec:1;if(i.time+=p*a,i.cooldown=Math.max(0,i.cooldown-p*a),i.chill&&=Math.max(0,i.chill-p),i.action===`asleep`){xc(i,0,0,0),yc(e,i);continue}if(_s(i)){la(e,i,t);continue}let o=i.calledBy!==void 0&&n.mobs.some(({id:e})=>e===i.calledBy);if(!i.stays&&!o&&vc(e,i,r)){i.health=0,t.push({type:`mobGone`,playerId:``,...mc(i)});continue}ic(i)&&(e.tick+i.id)%Es===0&&gc(e,i);let{x:s,y:c,z:l}=i;i.action===`stunned`?_c(e,i):fc(e,i)?i.cooldown=Math.max(i.cooldown,.3):i.kind===`slime`?rl(e,i,t):i.kind===`husk`?il(e,i,t):i.kind===`wisp`?cl(e,i,t):i.kind===`golem`?_i(e,i,t):so(e,i,t),dc(e,i,{x:s,y:c,z:l})}(function(e){let{mobs:t}=e.adventure;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let r=t[e],i=t[n],a=V(r).halfWidth+V(i).halfWidth,o=i.x-r.x,s=i.z-r.z,c=Math.hypot(o,s);if(c>=a||c<.001||Math.abs(r.y-i.y)>1.5)continue;let l=(a-c)/c*3;ms(r)||(r.vx-=o*l,r.vz-=s*l),ms(i)||(i.vx+=o*l,i.vz+=s*l)}})(e),n.mobs=n.mobs.filter(e=>e.health>0)}(e,t),function(e,t){let{adventure:n}=e,r=n.noWildEnemies||n.calmWater,i=n.mobs.some(({kind:e})=>e===`nessie`);for(let a of e.players.values()){let{swim:o}=a;if(r||a.respawnIn>0)delete a.swim;else if(!ra(e,a))o&&(o.ashore+=.016666666666666666)>=Si.forgetAfter&&delete a.swim;else{let r=a.swim??={ashore:0,sharkIn:l(n,Si.shark.first),nessieIn:Si.nessie.after};r.ashore=0,r.sharkIn-=p,r.nessieIn=i?Si.nessie.after:r.nessieIn-p,r.sharkIn<=0&&(r.sharkIn=ia(e,a)?l(n,Si.shark.next):1),r.nessieIn<=0&&!aa(e,a,t)&&(r.nessieIn=1)}}}(e,t),function(e,t){let{adventure:n,world:r}=e;n.shots=n.shots.filter(i=>{if(i.kind===`rock`&&(i.vy-=bt*p),i.x+=i.vx*p,i.y+=i.vy*p,i.z+=i.vz*p,i.life-=p,i.life<=0||i.y<0)return!1;let a=r.get(Math.floor(i.x),Math.floor(i.y),Math.floor(i.z))!==X.Air,o=i.kind===`rock`?.7:.3,s=i.returnedBy,c=a;if(i.returnedBy!==null){let r=n.mobs.find(e=>{let{halfWidth:t,height:n}=V(e);return e.health>0&&Math.hypot(e.x-i.x,e.z-i.z)<=t+.5&&i.y>=e.y-.4&&i.y<=e.y+n+.4});(c||=r!==void 0)&&function(e,t,n,r){let i={x:t.x-t.vx,z:t.z-t.vz},a=t.returnedBy;if(t.kind===`fire`)for(let i of e.adventure.mobs){let{halfWidth:o,height:s}=V(i),c=Math.hypot(i.x-t.x,i.y+s/2-t.y,i.z-t.z)-Math.max(o,s/2);i!==n&&c<2.8&&wt(e,i,Math.round(t.damage*.6),a,t,r)}n&&(t.kind===`frost`&&(n.chill=4),wt(e,n,t.damage,a,i,r,t.kind===`bolt`?3:7))}(e,i,r,t)}else{let n=[...e.players.values()].filter(e=>e.respawnIn<=0&&Math.hypot(e.x-i.x,e.z-i.z)<m.halfWidth+o&&i.y>e.y-o&&i.y<e.y+m.height+o);if(c||=n.some(e=>e.dodge<=0)){let r=i.kind===`rock`?[...e.players.values()].filter(e=>Math.hypot(e.x-i.x,e.y+.8-i.y,e.z-i.z)<xt):n;for(let n of r)ln(e,n,{x:i.x-i.vx*.2,z:i.z-i.vz*.2,amount:i.damage,push:i.kind===`rock`?7:3,counters:[`block`,`dodge`],shot:i.kind===`rock`?null:i},t)}}return s!==i.returnedBy||(c&&t.push({type:`shotHit`,playerId:``,kind:i.kind,x:i.x,y:i.y,z:i.z}),!c)})}(e,t),n.mobs=n.mobs.filter(e=>e.health>0);for(let{id:n,kind:r,health:i,design:o}of a)i>0||t.some(e=>e.type===`mobGone`&&e.mobId===n)||(gF(e,r===`golem`),t.push({type:`bossDefeated`,playerId:``,...hs({kind:r,design:o})}));(function(e,t){let{adventure:n,players:r}=e;if(e.tick%15==0)for(let i of n.shrines){if(i.state!==`fighting`)continue;let a=n.mobs.filter(e=>e.shrineId===i.id),o=[...r.values()].filter(e=>e.respawnIn<=0&&Math.hypot(e.x-i.x,e.z-i.z)<tP);if(o.length===0){i.state=`dormant`;for(let e of a)e.health=0,t.push({type:`mobGone`,playerId:``,...mc(e)});n.mobs=n.mobs.filter(e=>e.shrineId!==i.id),t.push({type:`shrineLost`,playerId:``,shrineId:i.id})}else if(a.length===0){i.state=`lit`,e.world.set(i.x,i.y,i.z,X.ShrineLit),se(e,10,i);for(let e of o)e.health=re(e);t.push({type:`blockPlaced`,playerId:``,x:i.x,y:i.y,z:i.z,block:X.ShrineLit},{type:`shrineLit`,playerId:``,shrineId:i.id})}}})(e,t),he(e);for(let n of e.players.values())_F(e,n,t);if(e.tick%30==0&&e.adventure.puzzles.some(({then:e})=>e.some(Ej))&&function(e,t){for(let n of e.adventure.puzzles)for(let r of n.then){if(!Ej(r))continue;let{players:i,doorway:a}=oM(e,n,r);i.length===0&&!a&&sM(e,n,r,!1,t)}}(e,t),e.tick%60==0&&(function(e,t){let{adventure:n,world:r}=e;if(n.scars.length===0||fn(n.clock))return;let i=n.mobs.filter(e=>ys(e)&&e.action!==`asleep`);n.scars=n.scars.filter(([n,a])=>{let{x:o,y:s,z:c}=Te(n);return r.isSolid(o,s,c)?!1:i.some(e=>Math.hypot(e.x-o,e.z-c)<ii)||oi(e,o,s,c)?!0:(r.set(o,s,c,a),t.push({type:`blockPlaced`,playerId:``,x:o,y:s,z:c,block:a}),!1)})}(e,t),function(e){let{adventure:t}=e;t.checkpoints.some(t=>!aF(e,t))&&(t.checkpoints=t.checkpoints.filter(t=>aF(e,t)))}(e),function(e,t){let{adventure:n,world:r}=e;for(let i of e.trees){if(i.health>0||(i.felledAt??=n.clock,n.clock-i.felledAt<hF))continue;let a=Math.floor(i.x),o=Math.floor(i.z),s=r.get(a,i.y-1,o);s!==X.Grass&&s!==X.Dirt||SF(e,a,i.y,o,Math.ceil(_e[i.kind].trunkHeight))||(i.health=_e[i.kind].health,delete i.felledAt,t.push({type:`treeGrown`,playerId:``,treeId:i.id}))}}(e,t)),n.spawnTimer-=p,n.spawnTimer<=0){n.spawnTimer=dF;for(let t of e.players.values())bF(e,t)}return t}(e)),e.tick++,n}function dI(e,t,n,r=!1){let i=[],a=function(e){let t=e=>Number.isFinite(e)?e:0,n=(e,t)=>Number.isInteger(e)&&e>=0&&e<=t?e:0,r=t(e.moveRight),i=t(e.moveForward),a=Math.hypot(r,i);return a>1&&(r/=a,i/=a),{jump:e.jump===!0,action:e.action===!0,sprint:e.sprint===!0,use:e.use===!0,dodge:e.dodge===!0,block:e.block===!0,place:e.place===!0,slot:n(e.slot,_T.length+nt.length-1),craft:n(e.craft,T.length+P.length+rt.length),hand:e.hand===`tool`||e.hand===`weapon`?e.hand:null,moveRight:r,moveForward:i,yaw:t(e.yaw),pitch:Math.min(h.maxPitch,Math.max(h.minPitch,t(e.pitch)))}}(n),o=t.respawnIn>0?fD(a.yaw,a.pitch):a;if(t.yaw=o.yaw,t.pitch=o.pitch,!r&&t.boat>=0&&t.respawnIn>0&&br(e,t,i),function(e,t){!t||e.dodge>0||e.swing>=0?(e.guardRest=e.guard>=0?0:Math.min(an.rest,e.guardRest+p),e.guard=-1):e.guard>=0?e.guard+=p:e.guard=e.guardRest<an.rest?an.exact+p:0}(t,o.block),t.boat>=0?function(e,t,n,r){let i=e.objects.get(t.boat);if(!i)return xr(e,t);t.y=gr.seatY,t.vy=0,t.onGround=!0,t.inWater=!1,t.jumpHeld=n.jump,t.seat===0?function(e,t,n,r){let i=r.moveRight*Math.cos(r.yaw)-r.moveForward*Math.sin(r.yaw),a=-r.moveRight*Math.sin(r.yaw)-r.moveForward*Math.cos(r.yaw),o=Math.hypot(i,a),s=0;if(o>.1){let e=Math.atan2(-i,-a)-t.facing,n=Math.atan2(Math.sin(e),Math.cos(e)),r=gr.turnRate*p;t.facing+=Math.min(r,Math.max(-r,n)),s=Math.max(0,Math.cos(n))*Math.min(1,o)}let c=-Math.sin(t.facing),l=-Math.cos(t.facing),u=t.vx*c+t.vz*l,d=u+(s*gr.speed-u)*(1-Math.exp(-1.4*p));t.vx=c*d,t.vz=l*d;let f=t.x+t.vx*p,m=L(e,`x`,t.x,f);m===f&&_r(e,f,t.z)||(t.vx=0),_r(e,m,t.z)&&(t.x=m);let h=t.z+t.vz*p,g=L(e,`z`,t.z,h);g===h&&_r(e,t.x,h)||(t.vz=0),_r(e,t.x,g)&&(t.z=g),Object.assign(n,{x:t.x,z:t.z,facing:t.facing})}(e,t,i,n):r||Object.assign(t,vr(i),{facing:i.facing,vx:0,vz:0})}(e,t,o,r):function(e,t,n,r,i){let a=Math.sin(n.yaw),o=Math.cos(n.yaw),s=n.moveRight*o-n.moveForward*a,c=-n.moveRight*a-n.moveForward*o,l=e.world.liquidSurface(Math.floor(t.x),t.y,Math.floor(t.z)),u=Math.min(3,l-t.y);t.inWater=u>.8;let d=t.guard>=0,f=(t.inWater?m.swimSpeed:n.sprint&&!d?m.sprintSpeed:m.walkSpeed)*(d?an.speed:1),h=1-Math.exp(-(t.onGround?14:5)*p);t.vx+=(s*f-t.vx)*h,t.vz+=(c*f-t.vz)*h,function(e,t,n,r,i){if(e.dodgeCooldown=Math.max(0,e.dodgeCooldown-p),t.dodge&&e.dodge<=0&&e.dodgeCooldown<=0){let t=Math.hypot(n,r);e.dodgeX=t>.1?n/t:-Math.sin(e.facing),e.dodgeZ=t>.1?r/t:-Math.cos(e.facing),e.dodge=g.duration,e.dodgeCooldown=g.cooldown*F(e),e.swing=-1,e.guard=-1,i.push({type:`dodge`,playerId:e.id})}if(e.dodge<=0)return;e.dodge=Math.max(0,e.dodge-p);let a=g.speed*(e.inWater?g.inWater:1);e.vx=e.dodgeX*a,e.vz=e.dodgeZ*a}(t,n,s,c,r),t.inWater?(t.vy+=((u-1.15)*14-t.vy*4)*p,n.jump&&(t.vy=Math.max(t.vy,e.world.inLava(t)?m.lavaJumpSpeed:4.5))):(t.ledge=t.onGround?m.ledgeSeconds:Math.max(0,t.ledge-p),t.jumpWaits=n.jump&&!t.jumpHeld?m.jumpWaitSeconds:Math.max(0,t.jumpWaits-p),t.jumpWaits>0&&t.ledge>0&&(t.ledge=t.jumpWaits=0,t.vy=m.jumpSpeed,r.push({type:`jump`,playerId:t.id})),t.vy=Math.max(-m.maxFallSpeed,t.vy-m.gravity*p)),t.jumpHeld=n.jump;let _=t.onGround,v=-t.vy;ir(e,t,p);let y=t.softFall;if((t.onGround||t.inWater)&&(t.softFall=!1),t.fallFrom=_||t.inWater?t.y:Math.max(t.fallFrom,t.y),!i&&function(e,t,n){if(!CP.on)return t.checkpoint=null,!1;if(t.respawnIn>0)return t.stood=null,!1;if(t.checkpoint!==null){let r=eF(e,t),i=r?function(e,t,n){if(t.inWater)return e.world.inLava(t)?`on`:`back`;if(!t.onGround)return`on`;let r=t.stood===null?0:t.stood-t.y;if(r>=n.drop)return`back`;let i=rF(e,n);return bP(i,t)||(i=rF(e,n,60)),bP(i,t)?r>=EP&&t.y<i.level-.5?`back`:`on`:`away`}(e,t,r):`away`,a=i===`back`&&tF(e,r);if(a)return Object.assign(t,a,{vx:0,vy:0,vz:0,dodge:0,onGround:!1,inWater:!1,fallFrom:a.y,stood:a.y}),n.push({type:`checkpointReturned`,playerId:t.id}),!0;i===`away`&&(t.checkpoint=null,r&&n.push({type:`checkpointLeft`,playerId:t.id}))}t.onGround&&(t.stood=t.y);let r=e.adventure.checkpoints.find(n=>Math.hypot(n.x+.5-t.x,n.z+.5-t.z)<wP&&t.y>n.y-.5&&t.y<n.y+TP&&aF(e,n));return r&&(r.end?(t.checkpoint!==null&&n.push({type:`checkpointEnd`,playerId:t.id}),t.checkpoint=null):t.checkpoint!==r.id&&(t.checkpoint=r.id,t.stood=r.y,n.push({type:`checkpointReached`,playerId:t.id}))),!1}(e,t,r))return;t.onGround&&!_&&v>4&&(r.push({type:`land`,playerId:t.id,speed:v}),!i&&!y&&v>m.safeFallSpeed&&St(t,(v-m.safeFallSpeed+2)*5,t,0,r));let b=n.place&&n.slot>=_T.length;t.swing>=0||t.guard>=0||b?fI(t,n.yaw,18):Math.hypot(s,c)>.1&&fI(t,Math.atan2(-s,-c),12)}(e,t,o,i,r),o.hand&&S(t,o.hand),function(e,t,n,r,i){if(t.swing<0){if(!n.action||t.dodge>0)return;t.swing=0,!i&&t.hand===`weapon`&&(t.risen=0),r.push({type:`swing`,playerId:t.id});return}let a=t.swing;t.swing+=p*tn(e,t),!i&&a<_.impactAt&&t.swing>=_.impactAt&&function(e,t,n){if(function(e,t,n){let r=!1;for(let i of e.adventure.shots)i.kind!==`rock`&&i.returnedBy===null&&Et(t,i,.8,.3)&&(nn(e,i,t,n),M(t,12),r=!0);let i=!1;for(let a of e.adventure.mobs)a.health<=0||!Et(t,a,V(a).halfWidth,V(a).height)||(wt(e,a,Tt(t,a),t.id,t,n),r=i=!0);return i&&M(t,8),r}(e,t,n)){t.risen=0;return}let r=et(e,t,t.yaw,t.pitch);if(!r)return;if(r.type===`block`&&e.world.get(r.x,r.y,r.z)===X.Door){n.push({type:`refused`,playerId:t.id,doing:`break`,door:!0});return}if(r.type===`block`&&!function(e,t,n,r,i){return!gT(e,t,n,r,i,mT.NoBreak)||e.world.get(n,r,i)===X.DiamondOre}(e,t,r.x,r.y,r.z)){n.push({type:`refused`,playerId:t.id,doing:`break`});return}if(t.hand===`weapon`){n.push({type:`toolNeeded`,playerId:t.id});return}let i=1+t.pick;if(r.type===`tree`){r.tree.health=Math.max(0,r.tree.health-i),r.tree.health===0?pI(e,r.tree,t,n):n.push({type:`treeHit`,playerId:t.id,treeId:r.tree.id,health:r.tree.health});return}let{x:a,y:o,z:s}=r,l=e.world.get(a,o,s),u=R(a,o,s),d=(e.damage.get(u)??0)+i;if(d<n6[l].hits){e.damage.set(u,d),n.push({type:`blockHit`,playerId:t.id,x:a,y:o,z:s,block:l,hits:d});return}e.damage.delete(u),t.inventory[n6[l].drops]+=c(e.adventure)<oe(t)?2:1,e.world.set(a,o,s,X.Air),n.push({type:`blockBroken`,playerId:t.id,x:a,y:o,z:s,block:l});let f=e.trees.find(e=>e.health>0&&Math.floor(e.x)===a&&Math.floor(e.z)===s&&e.y===o+1);f&&pI(e,f,t,n)}(e,t,r),t.swing<_.duration||(n.action&&!n.place&&!n.block&&en(e,t)?(t.swing-=_.duration,r.push({type:`swing`,playerId:t.id})):t.swing=-1)}(e,t,o,i,r),t.placeCooldown=Math.max(0,t.placeCooldown-p),!r){o.place&&o.slot<_T.length?function(e,t,n,r){let i=_T[n];if(!i||t.placeCooldown>0||!D(t,i.cost))return;if(i.block===null){if(t.health>=re(t))return;O(t,i.cost),t.health=Math.min(re(t),t.health+45),t.placeCooldown=xT,r.push({type:`healed`,playerId:t.id});return}let a=ST(e,t,t.yaw,t.pitch);a&&(hT(e,t,a.x,a.y,a.z)?(O(t,i.cost),t.placeCooldown=i.block===X.Flame?yT:vT,e.world.set(a.x,a.y,a.z,i.block),i.block===X.Flame&&(t.home=a),r.push({type:`blockPlaced`,playerId:t.id,...a,block:i.block})):(t.placeCooldown=bT,r.push({type:`refused`,playerId:t.id,doing:`build`})))}(e,t,o.slot,i):o.place&&function(e,t,n,r){if(!n||t.respawnIn>0||t.placeCooldown>0||t.swing>=0||t.dodge>0||!st(t,n))return;t.placeCooldown=n.wait,t.energy-=n.energy,t.risen=0;let i=Math.round(l(e.adventure,n.damage)*ie(t));if(r.push({type:`cast`,playerId:t.id,spell:n.id,x:t.x,y:t.y,z:t.z}),n.id===`wave`)return function(e,t,n,r){let i=(e,n=0)=>Math.hypot(e.x-t.x,e.z-t.z)<6+n&&Math.abs(e.y-t.y-m.height/2)<5;e.adventure.shots=e.adventure.shots.filter(e=>e.returnedBy!==null||!i(e));for(let a of e.adventure.mobs)a.health>0&&i(a,V(a).halfWidth)&&wt(e,a,n,t.id,t,r,12)}(e,t,i,r);let a=Math.cos(t.yaw),o=-Math.sin(t.yaw),s={x:t.x+a*.3,y:t.y+1.2,z:t.z+o*.3},c=at[n.id],u=function(e,t,n,r){let i=Ee(e.world,t,t.yaw),a=B(t.yaw,t.pitch),o=z(e.world,i.x,i.y,i.z,a.x,a.y,a.z,it),s=null,c=1;for(let t of e.adventure.mobs){if(t.health<=0)continue;let{halfWidth:n,height:r}=V(t),o={x:t.x-i.x,y:t.y+r/2-i.y,z:t.z-i.z},l=o.x*a.x+o.y*a.y+o.z*a.z;if(l<.5||l>it)continue;let u=Math.max(0,Math.abs(o.y-a.y*l)-r/2),d=Math.max(0,Math.hypot(o.x-a.x*l,o.z-a.z*l)-n),f=Math.hypot(u,d)/(.5+l*.07);f>=c||!ct(e,i,o)||(s=t,c=f)}if(!s){let e=Math.max(2,o?.distance??it);return{x:i.x+a.x*e,y:i.y+a.y*e,z:i.z+a.z*e}}let{height:l}=V(s),u=Math.hypot(s.x-n.x,s.z-n.z)/r;return{x:s.x+s.vx*u,y:s.y+l*.55,z:s.z+s.vz*u}}(e,t,s,c);{let r=n.id,a=t.id,o=u.x-s.x,l=u.y-s.y,d=u.z-s.z,f=c/(Math.hypot(o,l,d)||1);e.adventure.shots.push({id:e.adventure.nextId++,kind:r,...s,vx:o*f,vy:l*f,vz:d*f,life:it/c,damage:i,returnedBy:a})}}(e,t,nt[o.slot-_T.length],i);let n=o.use&&function(e,t,n){let r=me(t,[...e.players.values()].map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,down:e.respawnIn>0,other:e})))?.other;return r?(r.rescue+=p*1.5,r.rescue<1.5||(Object.assign(r,{respawnIn:0,helpLeft:0,rescue:0,health:Math.round(re(r)*de),hurt:2,calm:0}),n.push({type:`rescued`,playerId:r.id,by:t.id})),!0):!1}(e,t,i);o.use&&!t.useHeld&&!n&&function(e,t,n){let r=cI(e,t);if(r)switch(r.type){case`leave`:return br(e,t,n);case`button`:return uF(e,t,r,n);case`boat`:return yr(e,t,r.boat,n);case`chest`:return lI(t,r.chest,n);case`shrine`:return iP(e,r.shrine,n);case`flame`:t.home=r.cell,n.push({type:`rested`,playerId:t.id});return;case`altar`:if(r.missing!==null)return;e.adventure.bossesDefeated>0&&(t.inventory.essence-=20),gi(e,e.adventure.altar,n,!0)}}(e,t,i),t.respawnIn>0&&a.use&&!t.useHeld&&(t.helpLeft=0),o.craft>T.length+P.length?function(e,t,n,r){ot(t,n)===`ready`&&A(e,t)&&(t.inventory.essence-=n.xp,t.spells=[...t.spells,n.id],r.push({type:`spellLearned`,playerId:t.id,spell:n.id}))}(e,t,rt[o.craft-1-T.length-P.length],i):o.craft>T.length?function(e,t,n,r){let i=te(t,n);i===null||t.inventory.essence<i||!A(e,t)||(t.inventory.essence-=i,t.skills[n]++,n===`health`&&(t.health=re(t)),r.push({type:`learned`,playerId:t.id,skill:n,rank:t.skills[n]}))}(e,t,P[o.craft-1-T.length],i):o.craft>0&&function(e,t,n,r){E(t,n)===`ready`&&A(e,t)&&(O(t,n.cost),t[n.gear]=n.level,n.gear!==`armor`&&S(t,n.gear===`weapon`?`weapon`:`tool`),r.push({type:`crafted`,playerId:t.id,recipe:n.id}))}(e,t,T[o.craft-1],i)}return t.useHeld=a.use,i}function fI(e,t,n){let r=Math.atan2(Math.sin(t-e.facing),Math.cos(t-e.facing));e.facing+=r*(1-Math.exp(-n*p))}function pI(e,t,n,r){t.health=0,t.felledAt=e.adventure.clock,n.inventory.wood+=Math.round(_e[t.kind].wood*(1+oe(n)));let i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a)||1;r.push({type:`treeFelled`,playerId:n.id,treeId:t.id,dirX:i/o,dirZ:a/o})}var mI=[`jump`,`action`,`use`,`dodge`,`block`,`place`],hI=class{command=fD();latched=fD();submit(e){this.command=e;for(let t of mI)this.latched[t]||=e[t];e.craft>0&&(this.latched.craft=e.craft),e.hand&&(this.latched.hand=e.hand)}take(){let{latched:e}=this,t={...this.command,craft:e.craft,hand:e.hand};for(let n of mI)t[n]=e[n],e[n]=this.command[n];return e.craft=0,e.hand=null,t}},gI=`local`,_I=({x:e,y:t,z:n,facing:r})=>({x:e,y:t,z:n,facing:r}),vI=class{state;localPlayerId=gI;canPause=!0;player;storyteller=`free`;flying=null;marks=[];latch=new hI;pending=0;profile=sT(null);events=[];previousPlayer;previousMobs=new Map;constructor(e){let{state:t,players:n}=typeof e==`number`?{state:EF(e),players:[]}:function(e){let t=e.size?e:function(e){let t=new Uint8Array(9216*nI);bj(e.blocks,t);let{world:n}=EF(e.seed),r=e=>R(e%tI+rI,Math.floor(e/tI**2),Math.floor(e%tI**2/tI)+rI);t.forEach((e,t)=>n.blocks[r(t)]=e);let i=e=>({...e,x:e.x+rI,z:e.z+rI});return{...e,blocks:yj(n.blocks),spawn:i(e.spawn),damage:e.damage.map(([e,t])=>[r(e),t]),trees:e.trees.map(i),players:e.players.map(([e,t])=>[e,{...i(t),home:t.home?i(t.home):null}]),adventure:e.adventure&&function(e,t,n){let{altar:r,shrines:i,mobs:a,shots:o,checkpoints:s,scars:c}=e;return{...e,altar:t(r),shrines:i.map(t),mobs:a.map(t),shots:o.map(t),checkpoints:s?.map(t)??[],scars:c.map(([e,t])=>[n(e),t])}}(e.adventure,i,r)}}(e);if(t.format!==1)throw Error(`Unknown world format ${String(t.format)}`);if(t.size&&(t.size.width!==256||t.size.height!==64))throw Error(`Unknown world size`);let n=new Se;bj(t.blocks,n.blocks),n.blocksReplaced();let{seed:r,spawn:i,trees:a}=t;return{state:{seed:r,tick:0,world:n,damage:new Map(t.damage),trees:a,spawn:i,players:new Map,protection:new Uint8Array(n.blocks.length),storyteller:null,objects:new Map(t.objects?.map(e=>[e.id,e])),adventure:t.adventure?{...s(r,[],t.adventure.altar),...t.adventure}:iI(n,t)},players:t.players}}(e);this.state=t,typeof e!=`number`&&e.storyteller!==void 0&&(this.storyteller=`you`);let r=this.player=function(e,t){let n={id:t,...e.spawn,vx:0,vy:0,vz:0,facing:0,yaw:0,pitch:0,onGround:!1,inWater:!1,jumpHeld:!1,ledge:0,jumpWaits:0,fallFrom:e.spawn.y,stood:null,softFall:!1,checkpoint:null,swing:-1,inventory:{wood:0,stone:0,soil:0,essence:0,diamond:0},health:100,hurt:0,calm:0,respawnIn:0,risen:0,helpLeft:0,rescue:0,home:null,warm:!1,dodge:0,dodgeX:0,dodgeZ:0,dodgeCooldown:0,guard:-1,guardRest:an.rest,energy:0,spells:[`bolt`],placeCooldown:0,useHeld:!1,boat:-1,seat:0,hand:`tool`,weapon:0,armor:0,pick:0,skills:{health:0,strength:0,fitness:0,gathering:0}};return e.players.set(t,n),n}(t,gI),i=n[0];i&&function(e,t){let n=t.hand??(t.weapon?`weapon`:`tool`);Object.assign(e,t,{hand:n,inventory:{...e.inventory,...t.inventory},skills:{...e.skills,...t.skills}})}(r,i[1]),this.previousPlayer=_I(r)}save(){return function(e,t,n){let{seed:r,spawn:i,world:a,damage:o,trees:s,adventure:c,objects:l}=e;return{format:1,size:{width:256,height:64},seed:r,spawn:i,blocks:yj(a.blocks),damage:[...o],trees:s,players:t,adventure:c,objects:[...l.values()],...n!==null&&{storyteller:n}}}(this.state,[[gI,function(e,t){let{inventory:n,hand:r,weapon:i,armor:a,pick:o,home:s,checkpoint:c,skills:l,energy:u,spells:d}=t,f=t.respawnIn>0,{x:p,y:m,z:h}=f?yF(e,t):t;return{x:p,y:m,z:h,inventory:{...n,...f&&{essence:vF(n.essence)}},health:f?re(t):t.health,hand:r,weapon:i,armor:a,pick:o,home:s,checkpoint:c,skills:{...l},energy:u,spells:[...d]}}(this.state,this.player)]],this.storyteller===`you`?gI:null)}setEnemies(e){aI(this.state,e,this.events)}becomeStoryteller(){this.storyteller=`you`}fly(e){this.storyteller===`you`&&(e&&!this.flying&&function(e,t,n){(function(e,t,n){let{boat:r}=t;if(r<0)return;xr(e,t);let{x:i,z:a,facing:o}=e.objects.get(r)??t;n.push({type:`boatLeft`,playerId:t.id,objectId:r,x:i,z:a,facing:o})})(e,t,n),e.players.delete(t.id)}(this.state,this.player,this.events),!e&&this.flying&&(ni(this.state,this.player,this.flying),this.previousPlayer=_I(this.player)),this.flying=e&&{...e})}placeFoes(e,t){this.flying&&function(e,t,n,r){let{kind:i,design:a,level:o,staysWithin:s}=t,{spots:c,refused:l}=Ca(e,t,n);if(l)return l;let u=s===void 0?void 0:{...c[0],radius:s},d=e=>u?e.map(e=>Object.assign(e,{home:u})):e;if(i===`golem`)return d(c.flatMap(({x:t,y:n,z:i})=>gi(e,{x:t-.5,y:n-1,z:i-.5},r,!1,o)??[]));if(i===`nessie`)return d(c.flatMap(t=>oa(e,t,r,o)??[]));let f=d(c.flatMap(({x:t,y:n,z:r})=>ac(e,i,t,r,n,o,a)??[]));return a?.boss&&f.length>0&&(f.forEach(e=>H(e,`rise`)),r.push({type:`bossSpawned`,playerId:``,name:a.name})),f}(this.state,e,ti(this.state.world,t),this.events)}mark(){}unmark(){}report(){}removeFoe(e){this.flying&&function(e,t,n){let{adventure:r}=e,i=r.mobs.filter(e=>wa(e)&&t(e));r.mobs=r.mobs.filter(e=>!i.includes(e));for(let e of i)hc(e,n);return i.length}(this.state,t=>t.id===e,this.events)}setProfile(e){this.profile=e}submit(e){this.latch.submit(e)}advance(e){for(this.pending+=e;this.pending>=p;)this.pending-=p,this.previousPlayer=_I(this.player),this.previousMobs=new Map(this.state.adventure.mobs.map(e=>[e.id,_I(e)])),this.events.push(...uI(this.state,new Map([[gI,this.latch.take()]])))}drainEvents(){let e=this.events;return this.events=[],e}getPlayers(){let{player:e}=this;return this.flying?[]:[{id:e.id,...this.profile,...this.blend(this.previousPlayer,e),speed:Math.hypot(e.vx,e.vz),onGround:e.onGround,inWater:e.inWater,swing:e.swing<0?-1:e.swing+this.pending*tn(this.state,e),health:e.health,held:b(e),armor:e.armor,dodge:e.dodge,guard:e.guard>=0,down:e.respawnIn>0,risen:e.risen>0,rescue:e.rescue,boat:e.boat,seat:e.seat}]}getMobs(){return this.state.adventure.mobs.map(e=>({...e,...this.blend(this.previousMobs.get(e.id)??e,e),speed:Math.hypot(e.vx,e.vz),...e.chill&&{chilled:!0}}))}getShots(){let e=p-this.pending;return this.state.adventure.shots.map(t=>({...t,x:t.x-t.vx*e,y:t.y-t.vy*e,z:t.z-t.vz*e}))}blend(e,t){let n=this.pending/p;return{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,facing:e.facing+(t.facing-e.facing)*n}}},yI=`voxel-isle.world`,bI=10,xI=class e{session;key;sinceSave=0;constructor(e,t){this.session=e,this.key=t}static open(t,n){let r=`${yI}.${t}`,i=n?null:function(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}(r),a=null;try{i&&(a=new vI(i))}catch(e){console.error(`The saved world cannot be read`,e),SI(`${r}.broken`,JSON.stringify(i))}return new e(a??new vI(t),r)}advance(e){this.sinceSave+=e,this.sinceSave>=bI&&this.save()}save(){this.sinceSave=0,SI(this.key,JSON.stringify(this.session.save()))}};function SI(e,t){try{localStorage.setItem(e,t)}catch(e){console.error(`The world could not be saved`,e)}}var CI=class{onMessage;stream=new DecompressionStream(`deflate-raw`);writer=this.stream.writable.getWriter();constructor(e,t){this.onMessage=e,this.read().catch(t)}receive(e){this.writer.write(e).catch(()=>{})}async read(){let e=this.stream.readable.getReader(),t=new TextDecoder,n=``;for(;;){let{value:r,done:i}=await e.read();if(i)return;let a=(n+t.decode(r,{stream:!0})).split(`
`);n=a.pop();for(let e of a)this.handle(JSON.parse(e))}}handle(e){try{this.onMessage(e)}catch(e){queueMicrotask(()=>{throw e})}}},wI=7,TI=3,EI=300,eL=6,tL=new Set([`swing`,`jump`,`land`,`dodge`]),nL=sT(null),rL=[`x`,`y`,`z`,`vx`,`vy`,`vz`,`facing`,`yaw`,`pitch`,`onGround`,`inWater`,`jumpHeld`,`ledge`,`jumpWaits`,`fallFrom`,`swing`,`dodge`,`dodgeX`,`dodgeZ`,`dodgeCooldown`,`guard`,`guardRest`],iL={vx:0,vy:0,vz:0,onGround:!1,inWater:!1,cooldown:0,stuck:0,stays:!0,shrineId:null,dirX:0,dirZ:0,calls:0};function aL({seed:e,spawn:t,adventure:n}){let r=new Se;return{seed:e,tick:0,world:r,protection:new Uint8Array(r.blocks.length),storyteller:null,damage:new Map,trees:[],objects:new Map,spawn:t,players:new Map,adventure:n}}var oL=class{send;state;canPause=!1;localPlayerId;player;storyteller;flying=null;marks=[];roster=new Map;look;latch=new hI;pending=0;events=[];previous;offset={x:0,y:0,z:0};seq=0;moves=0;unacknowledged=[];outbox=[];sinceCamera=0;updates=[];viewTick=0;time=0;ping=0;constructor(e,t,n){this.send=t,this.state=n??aL(e),Object.assign(this.state,{seed:e.seed,spawn:e.spawn,storyteller:null}),this.enter(e),n&&(this.events=[{type:`resync`}])}get playerCount(){return(this.updates.at(-1)?.others.size??0)+1}get pingMs(){return Math.round(this.ping*1e3)}disconnect(){this.send=null,this.unacknowledged=[],this.outbox=[]}get place(){let{x:e,y:t,z:n,boat:r,respawnIn:i}=this.player;return!this.flying&&r<0&&i<=0?{x:e,y:t,z:n}:null}isHere(e){return this.roster.has(e)}becomeStoryteller(){this.send?.({type:`storyteller`})}fly(e){if(this.storyteller===`you`&&(e||this.flying)){if(e){let t=!this.flying;this.flying={...e},t&&this.sendCamera()}else ni(this.state,this.player,this.flying),this.previous=cL(this.player),Object.assign(this.offset,{x:0,y:0,z:0}),this.sendCamera(),this.flying=null,this.send?.({type:`camera`,at:null})}}placeFoes(e,t){this.flying&&this.send?.({type:`placeFoes`,...e,at:pf(t)})}removeFoe(e){this.flying&&this.send?.({type:`removeFoe`,id:e})}mark(e){this.storyteller===`you`&&this.send?.({type:`mark`,at:pf(e)})}unmark(e){this.storyteller===`you`&&this.send?.({type:`unmark`,id:e})}report(e){this.send?.({type:`report`,text:e})}sendCamera(){this.outbox.length>0&&this.flush(),this.send?.({type:`camera`,at:pf(this.flying)})}reconnect(e,t){let n=cL(this.player);this.send=t,this.enter(e),this.glideFrom(n),this.events=[{type:`resync`}]}enter(e){let{state:t}=this;bj(e.blocks,t.world.blocks),bj(e.protection,t.protection),t.world.blocksReplaced(),t.tick=e.tick,t.damage.clear();for(let[n,r]of e.damage)t.damage.set(n,r);t.trees.splice(0,1/0,...e.trees),t.adventure=e.adventure,t.objects.clear();for(let n of e.objects)t.objects.set(n.id,n);t.players.clear(),this.localPlayerId=e.playerId,this.setRoster(e.roster),this.look=this.profileOf(e.playerId).look,this.setRole(e.storyteller),this.storyteller!==`you`&&(this.flying=null),this.setBackstage(e.backstage??{marks:[]}),this.player={id:e.playerId,...e.self},t.players.set(e.playerId,this.player),this.previous=cL(this.player),this.seq=0,this.moves=0,this.unacknowledged=[],this.outbox=[],this.updates=[],Object.assign(this.offset,{x:0,y:0,z:0})}setBackstage({marks:e}){this.marks=e}setProfile(e){this.look=e.look,this.send?.({type:`profile`,profile:e})}submit(e){this.latch.submit(e)}advance(e){for(this.time+=e,this.pending+=e;this.pending>=p;){this.pending-=p,this.previous=cL(this.player);let e=this.latch.take();this.flying?++this.sinceCamera%eL===0&&this.sendCamera():(this.events.push(...dI(this.state,this.player,e,!0)),this.send&&(this.unacknowledged.push({seq:++this.seq,command:e,sentAt:this.time}),this.outbox.push(df(e)),this.outbox.length>=2&&this.flush()))}let t=Math.exp(-12*e);this.offset.x*=t,this.offset.y*=t,this.offset.z*=t,this.moveViewTime(e)}receive(e){let{state:t}=this;t.tick=e.tick;for(let t of e.events)this.apply(t),t.playerId===this.localPlayerId&&tL.has(t.type)||this.events.push(t);this.events.length>EI&&(this.events=[{type:`resync`}]);for(let n of e.others){let e=n.seat===0?t.objects.get(n.boat):void 0;e&&Object.assign(e,{x:n.x,z:n.z,facing:n.facing})}let{adventure:n}=t;if(n.clock=e.clock,e.quest){let t=new Map(n.designs.map(e=>[JSON.stringify(e),e]));Object.assign(n,e.quest,{designs:e.quest.designs.map(e=>t.get(JSON.stringify(e))??e)})}let r=e.mobs.map(e=>{let t=e.named===void 0?void 0:n.designs.find(({name:t})=>t===e.named);return t?{...e,design:t}:e});for(n.mobs=r.map(e=>({...iL,...e})),e.roster&&this.setRoster(e.roster),e.storyteller&&this.setRole(e.storyteller),e.backstage&&this.setBackstage(e.backstage),this.updates.push({tick:e.tick,others:new Map(e.others.map(e=>[e.id,e])),mobs:new Map(r.map(e=>[e.id,e])),shots:new Map(e.shots.map(e=>[e.id,e]))}),this.updates.length===1&&(this.viewTick=e.tick-wI);this.updates.length>2&&this.updates[1].tick<=this.viewTick;)this.updates.shift();this.updates.length>60&&this.updates.splice(0,this.updates.length-2),this.reconcile(e)}drainEvents(){let e=this.events;return this.events=[],e}getPlayers(){let{player:e,previous:t,offset:n}=this,r=this.pending/p,i={id:e.id,name:this.profileOf(e.id).name,look:this.look,x:t.x+(e.x-t.x)*r+n.x,y:t.y+(e.y-t.y)*r+n.y,z:t.z+(e.z-t.z)*r+n.z,facing:t.facing+(e.facing-t.facing)*r,speed:Math.hypot(e.vx,e.vz),onGround:e.onGround,inWater:e.inWater,swing:e.swing<0?-1:e.swing+this.pending*tn(this.state,e),health:e.health,held:b(e),armor:e.armor,dodge:e.dodge,guard:e.guard>=0,down:e.respawnIn>0,risen:e.risen>0,rescue:e.rescue,boat:e.boat,seat:e.seat},a=[...this.flying?[]:[i],...this.otherPlayers()];for(let e of a){let t=e.seat>0&&a.find(t=>t.boat===e.boat&&t.seat===0);t&&Object.assign(e,vr(t),{y:t.y,facing:t.facing})}return a}getMobs(){return this.between(e=>e.mobs,(e,t,n)=>({...t,...sL(e,t,n),speed:e.speed+(t.speed-e.speed)*n,time:e.action===t.action&&t.time>=e.time?e.time+(t.time-e.time)*n:t.time}))}getShots(){return this.between(e=>e.shots,(e,t,n)=>({...t,x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n}))}setRole(e){this.storyteller=e,this.state.storyteller=e===`you`?this.localPlayerId:null}setRoster(e){this.roster=new Map(e.map(({id:e,name:t,look:n})=>[e,{name:t,look:n}]))}profileOf(e){return this.roster.get(e)??nL}flush(){this.send?.({type:`commands`,seq:this.seq-this.outbox.length+1,commands:this.outbox,pose:ff(this.player),moves:this.moves}),this.outbox=[]}apply(e){let{state:t}=this;switch(e.type){case`blockHit`:t.damage.set(R(e.x,e.y,e.z),e.hits);break;case`blockBroken`:t.damage.delete(R(e.x,e.y,e.z)),t.world.set(e.x,e.y,e.z,X.Air);break;case`blockPlaced`:t.damage.delete(R(e.x,e.y,e.z)),t.world.set(e.x,e.y,e.z,e.block);break;case`treeGrown`:t.trees[e.treeId].health=_e[t.trees[e.treeId].kind].health;break;case`treeHit`:t.trees[e.treeId].health=e.health;break;case`treeFelled`:t.trees[e.treeId].health=0;break;case`boatLeft`:{let n=t.objects.get(e.objectId);n&&Object.assign(n,{x:e.x,z:e.z,facing:e.facing});break}case`chestOpened`:{let n=t.objects.get(e.objectId);n&&(n.open=!0);break}case`blocksChanged`:case`protectionChanged`:case`treesChanged`:case`objectPlaced`:case`objectRemoved`:xj(t,e)}}reconcile({self:e,ack:t,moves:n}){let{player:r,previous:i}=this,a=cL(r),o=this.unacknowledged.findLast(e=>e.seq<=t);if(o&&(this.ping+=(this.time-o.sentAt-this.ping)*(this.ping===0?1:.1)),this.unacknowledged=this.unacknowledged.filter(e=>e.seq>t),n===this.moves){let t=Object.fromEntries(rL.map(e=>[e,r[e]]));Object.assign(r,e,t);let n=this.unacknowledged.findLast(e=>e.command.hand)?.command.hand;n&&S(r,n)}else{this.moves=n,Object.assign(r,e);for(let{command:e}of this.unacknowledged)dI(this.state,r,e,!0);i.x+=r.x-a.x,i.y+=r.y-a.y,i.z+=r.z-a.z,i.facing+=r.facing-a.facing,this.glideFrom(a)}}glideFrom(e){let{player:t,offset:n}=this;n.x-=t.x-e.x,n.y-=t.y-e.y,n.z-=t.z-e.z,Math.hypot(n.x,n.y,n.z)>TI&&Object.assign(n,{x:0,y:0,z:0})}moveViewTime(e){let t=this.updates.at(-1);if(!t)return;this.viewTick+=e*60;let n=t.tick-wI-this.viewTick;Math.abs(n)>30?this.viewTick+=n:this.viewTick+=n*(1-Math.exp(-2*e))}otherPlayers(){return this.between(e=>e.others,(e,t,n)=>({...e,...sL(e,t,n),speed:e.speed+(t.speed-e.speed)*n,swing:e.swing<0||t.swing<e.swing?e.swing:e.swing+(t.swing-e.swing)*n})).map(e=>({...this.profileOf(e.id),...e}))}between(e,t){let{updates:n,viewTick:r}=this;if(n.length===0)return[];let i=n.findLastIndex(e=>e.tick<=r);i<0&&(i=0);let a=n[i],o=n[i+1]??a,s=o===a?0:Math.min(1,Math.max(0,(r-a.tick)/(o.tick-a.tick)));return[...e(n.at(-1))].map(([n,r])=>{let i=e(a).get(n)??e(o).get(n)??r;return t(i,e(o).get(n)??i,s)})}},sL=(e,t,n)=>({x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,facing:e.facing+(t.facing-e.facing)*n}),cL=({x:e,y:t,z:n,facing:r})=>({x:e,y:t,z:n,facing:r}),lL=class extends Error{reason;constructor(e){super(e),this.reason=e}},uL=6e3,dL=2e3,fL=6e3;async function pL(e){if(e)return e;try{let{url:e}=await(await fetch(`server.json?${Date.now()}`,{cache:`no-store`})).json();return typeof e==`string`?e:null}catch{return null}}var mL=class e{override;profile;takeOver;session;connected=!1;ended=null;refused=null;tab=crypto.randomUUID();constructor(e,t,n){this.override=e,this.profile=t,this.takeOver=n}static async join(t,n,r){let i=await pL(t);if(!i)return null;let a=new e(t,n,r);return await a.connect(i),a}connect(e){return new Promise((t,n)=>{let r=!1,i=!1,a=performance.now(),o=new WebSocket(e);o.binaryType=`arraybuffer`;let s=setInterval(()=>{performance.now()-a>(r?fL:uL)&&u()},1e3),c=e=>{o.readyState===WebSocket.OPEN&&o.send(JSON.stringify(e))};o.onopen=()=>c({type:`hello`,version:25,token:function(){let e=`voxel-isle.player`;try{let t=localStorage.getItem(e);return t||localStorage.setItem(e,t=crypto.randomUUID()),t}catch{return crypto.randomUUID()}}(),tab:this.tab,profile:this.profile(),at:this.session?.place??void 0,camera:this.session?.flying?pf(this.session.flying):void 0});let l=e=>{if(!i){if(e.type===`update`)return this.session.receive(e);r=this.connected=!0,this.refused=null,this.enter(e,c),t()}},u=(e,t=``)=>{if(!i){if(i=!0,clearInterval(s),o.close(),!r)return n(new lL(function(e,t){return e===uf.Full?`full`:e===uf.WrongVersion?Number(t)>25?`outdated`:`ahead`:`unreachable`}(e,t)));this.connected=!1,this.session.disconnect(),e===uf.Replaced?this.ended=`replaced`:setTimeout(()=>void this.reconnect(),dL)}},d=new CI(l,()=>u());o.onmessage=({data:e})=>{a=performance.now(),i||d.receive(e)},o.onclose=({code:e,reason:t})=>u(e,t)})}enter(e,t){this.session?this.session.reconnect(e,t):this.session=new oL(e,t,this.takeOver?.())}async reconnect(){try{let e=await pL(this.override);if(!e)throw new lL(`unreachable`);await this.connect(e)}catch(e){this.refused=e instanceof lL?e.reason:`unreachable`,this.refused===`outdated`?this.ended=`outdated`:setTimeout(()=>void this.reconnect(),dL)}}},hL=2e3,gL=e=>new Promise(t=>setTimeout(t,e));async function _L(e){try{return await e()}catch(e){if(e instanceof lL)return e.reason;throw e}}async function vL(e,t){let n=!1,r=Date.now()+1e4;for(;;){let i=await _L(e);if(i===`full`||typeof i==`object`&&i)return i;if(i===`outdated`||i===`ahead`)n=!0,r=Date.now()+6e4,t(i);else if(i===null&&!n||Date.now()>=r)return`unreachable`;await gL(hL)}}var yL=class{refused;join;isWanted;onJoined;constructor(e,t,n,r){this.refused=e,this.join=t,this.isWanted=n,this.onJoined=r,this.watch()}async watch(){for(;;){if(await gL(hL),!this.isWanted())continue;let e=await _L(this.join);if(typeof e==`object`&&e)return this.onJoined(e);this.refused=e??`unreachable`}}},bL=`voxel-isle.profile`,xL=class{profile;chosen;constructor(){let e=function(){try{let e=sT(JSON.parse(localStorage.getItem(bL)??`null`));return e.name===``?null:e}catch{return null}}();this.chosen=e!==null,this.profile=e??{name:uT(),look:dT()}}get shown(){return this.chosen?this.profile:{...this.profile,name:``}}save(){this.chosen=!0;try{localStorage.setItem(bL,JSON.stringify(this.profile))}catch{}}},SL=`voxel-isle.news-seen`,CL=class{build;news;since;constructor(e,t,n){this.build=e,this.news=t,this.since=function(){try{let e=Number.parseInt(localStorage.getItem(SL)??``,10);return Number.isNaN(e)?null:e}catch{return null}}()??(n?0:e),this.waiting||this.markSeen()}get waiting(){return this.news.some(e=>e.build>this.since)}markSeen(){this.since=Math.max(this.since,this.build);try{localStorage.setItem(SL,String(this.since))}catch{}}},wL={wood:`#a8733f`,stone:`#a3a7ae`,soil:`#8a5f3c`,essence:`#9fe8ff`,diamond:`#6fe3ea`},TL={wood:`dřevo`,stone:`kámen`,soil:`hlína`,essence:`XP`,diamond:`diamanty`},EL={wood:`dřeva`,stone:`kamene`,soil:`hlíny`,essence:`XP`,diamond:`diamantů`},eR={flame:`vyrábět a zlepšovat se u ohniště`,shrine:`probudit svatyni (přijdou strážci)`,chest:`otevřít truhlu`,boat:`nastoupit do lodi`,leave:`vystoupit z lodi`,button:`stisknout tlačítko`},tR={soil:`Hlína`,planks:`Prkna`,brick:`Cihly`,lantern:`Lucerna`,flame:`Ohniště`,brew:`Lektvar`},nR={axe:`Sekyra`,pick:`Krumpáč`,stoneSword:`Kamenný meč`,runeSword:`Runový meč`,golemBlade:`Golemův meč`},rR={tool:`kácí a kope`,weapon:`bojuje`},iR=e=>`zásah ${v[e]} (nástrojem ${v[0]})`,aR=e=>`kopeš o ${oR(e)} % rychleji než na začátku${e>2?` (dosud o ${oR(e-1)} %)`:``}`,oR=e=>Math.round((I(e)-1)*100),sR=oR(2),cR={name:nR.golemBlade,effect:iR(3)},lR={stoneSword:{name:nR.stoneSword,effect:iR(1)},pick:{name:`Krumpáč`,effect:`kope a kácí aspoň dvakrát rychleji`},woodArmor:{name:`Dřevěná zbroj`,effect:`o čtvrtinu menší zranění`},runeSword:{name:nR.runeSword,effect:iR(2)},stoneArmor:{name:`Kamenná zbroj`,effect:`poloviční zranění`}},uR={health:{name:`Výdrž`,effect:`+20 zdraví`},strength:{name:`Síla`,effect:`o 15 % silnější zásah`},fitness:{name:`Kondice`,effect:`rychlejší hojení a častější úskok`},gathering:{name:`Sběr`,effect:`víc dřeva a větší šance na dva bloky místo jednoho`}},dR=e=>nt.find(t=>t.id===e).damage.join(`–`),fR={bolt:{name:`Střela`,effect:`zásah ${dR(`bolt`)}, nic nestojí`,color:`#ffe27a`},frost:{name:`Mráz`,effect:`zásah ${dR(`frost`)}, nepřítele zpomalí`,color:`#8fd8ff`},fire:{name:`Oheň`,effect:`zásah ${dR(`fire`)}, zraní i ty okolo`,color:`#ff7a3c`},wave:{name:`Vlna`,effect:`zásah ${dR(`wave`)} kolem tebe, odhodí a smete střely`,color:`#c79bff`}},pR={wood:(e,t)=>`Pokácej stromy a naber dřevo (${e}/${t})`,flame:()=>`Postav ohniště: vyber ho na opasku a polož ho`,sword:()=>`U ohniště si vyrob kamenný meč`,skill:()=>`Máš dost XP: u ohniště si zlepši první dovednost`,shrines:(e,t)=>`Najdi svatyně pod fialovou září a rozsviť je (${e}/${t})`,summon:()=>`Svatyně září. Probuď golema u oltáře v ruině`,golem:()=>`Poraz kamenného golema`,rematch:e=>`Golem poražen (${e}×). Za 20 XP ho vyzvi znovu: kdo je při tom ve hře, získá Golemův meč`},mR={shrine:{sign:`◆`,color:`#b48cff`},shrineLit:{sign:`◆`,color:`#ffdf8a`},altar:{sign:`▲`,color:`#54e0d0`},home:{sign:`●`,color:`#ff9a4c`},fallen:{sign:`✚`,color:`#ff6b6b`}},hR={gamepad:{use:`Y`,place:`LT`,action:`X`,choose:`křížek ← →`,dodge:`RB`,block:`LB`,swap:`křížek ↑`,update:`křížek ↑`,news:`X`,close:`A`},keyboard:{use:`F`,place:`pravé tlačítko`,action:`levé tlačítko`,choose:`kolečko / 1–9`,dodge:`Q`,block:`E`,swap:`Tab`,update:`R`,news:`N`,close:`Enter`}},gR={gamepad:`<kbd>křížek / LS</kbd> vybrat · <kbd>A</kbd> % · <kbd>LB</kbd> <kbd>RB</kbd> jiná záložka · <kbd>Y</kbd> zavřít`,keyboard:`<kbd>klik</kbd> % · <kbd>Tab</kbd> jiná záložka · <kbd>Esc</kbd> zavřít`},_R={gamepad:`stisk RS`,keyboard:`V`},vR={gamepad:`<b>LS</b> letět · <b>RS</b> rozhlížet se · <b>A</b> výš · <b>LB</b> níž · <b>stisk LS</b> rychleji · <b>LT</b> oddálit · <b>RT</b> přiblížit · <b>RB</b> značka, podržet = smazat · <b>stisk RS</b> zpět do postavy`,keyboard:`<b>WASD</b> letět · <b>myš</b> rozhlížet se · <b>mezerník</b> výš · <b>C</b> níž · <b>2× W</b> nebo <b>Shift</b> rychleji · <b>kolečko</b> oddálit a přiblížit · <b>M</b> značka, podržet = smazat · <b>V</b> zpět do postavy`},yR={slime:`Sliz`,husk:`Nemrtvý`,wisp:`Bludička`,spitter:`Plivač`,knight:`Rytíř`,drake:`Drak`,golem:`Golem`,shark:`Žralok`,nessie:`Nesska`},bR={1:`lehký`,2:`normální`,3:`těžký`},xR={gamepad:{kinds:`křížek ← →`,level:`křížek ↑`,count:`křížek ↓`,hint:`<b>X</b> umístit, držet = další · <b>Y</b> odebrat pod křížkem · <b>křížek ← →</b> jiný nebo nic v ruce`},keyboard:{kinds:`1–9`,level:`Q`,count:`E`,hint:`<b>levé tlačítko</b> umístit, držet = další · <b>pravé</b> odebrat pod křížkem · <b>stejné číslo</b> znovu = nic v ruce`}},SR={nowhere:`Tady není země, namiř na ni křížek`,full:`Ve světě už je 40 nepřátel, víc se jich nevejde`,golem:`Golem může být jen jeden`,nessie:`Nesska může být jen jedna`,crowded:`Tady pro ně není místo`,sea:`V okolí není žádná pevnina`,dry:`V okolí není dost hluboká voda`},CR={gamepad:`<b>LS</b> pohyb · <b>RS</b> kamera · <b>A</b> skok · <b>X / RT</b> bít, sekat, kopat · <b>křížek ↑</b> meč / nástroj · <b>LB</b> štít · <b>RB</b> úskok · <b>LT</b> stavět, kouzlit · <b>křížek ← →</b> co stavět a kouzlit · <b>Y</b> použít · <b>stisk LS</b> běh · <b>křížek ↓</b> tvoje postava`,keyboard:`<b>WASD</b> pohyb · <b>myš</b> kamera · <b>mezerník</b> skok · <b>levé tlačítko</b> bít, sekat, kopat · <b>Tab</b> meč / nástroj · <b>E</b> štít · <b>Q</b> úskok · <b>pravé tlačítko</b> stavět, kouzlit · <b>kolečko / číslice</b> co stavět a kouzlit · <b>F</b> použít · <b>2× W</b> a držet běh (nebo <b>Shift</b>) · <b>P</b> tvoje postava`};function wR(e){return Object.entries(e).map(([e,t])=>`<span class="cost"><i style="background:${wL[e]}"></i>${t}</span>`).join(` `)}function TR(e,t){e.textContent!==t&&(e.textContent=t)}var ER=new WeakMap;function ez(e,t){ER.get(e)===t&&e.childNodes.length>0||(ER.set(e,t),e.innerHTML=t)}var tz=[{title:`Výroba`,verb:`Vyrobit`,entries:function(e){let t=T.map((t,n)=>{let{id:r,cost:i}=t,a=E(e,t),o=T.find(({gear:e,level:n})=>e===t.gear&&n===t.level-1),s=a===`owned`?e[t.gear]>t.level?`máš lepší ✓`:nz:a===`locked`?`nejdřív ${o?lR[o.id].name:`slabší`}`:rz(e,i);return{...lR[r],order:n+1,state:a,note:s,cost:a===`owned`||a===`locked`?null:i,rank:0}}),n=b(e,`weapon`)===`golemBlade`;return[...t,{...cR,order:0,state:n?`owned`:`locked`,note:n?nz:`odměna za golema`,cost:null,rank:0}]}},{title:`Dovednosti`,verb:`Zlepšit`,entries:function(e){return P.map((t,n)=>{let r=te(e,t),i=e.skills[t],a=T.length+n+1;if(r===null)return{...uR[t],order:a,state:`owned`,note:`nejvyšší ✓`,cost:null,rank:i};let o=rz(e,{essence:r});return{...uR[t],effect:`${uR[t].effect}, kopání +${sR} %`,order:a,state:o?`poor`:`ready`,note:o,cost:{essence:r},rank:i}})}},{title:`Kouzla`,verb:`Naučit`,entries:function(e){return rt.map((t,n)=>{let r=ot(e,t),i={essence:t.xp};return{...fR[t.id],order:T.length+P.length+n+1,state:r,rank:0,note:r===`owned`?`umíš ✓`:rz(e,i),cost:r===`owned`?null:i}})}}],nz=`máš ✓`;function rz(e,t){let n=Object.entries(t).filter(([t,n])=>e.inventory[t]<n).map(([t,n])=>`${Math.ceil(n-e.inventory[t])} ${EL[t]}`);return n.length>0?`chybí ${n.join(` a `)}`:``}var iz=e=>tz.map(({entries:t})=>t(e)),az=class{on;device=`keyboard`;root=document.getElementById(`crafting`);tabs;rows=this.root.querySelector(`main`);close=this.root.querySelector(`.close`);buttons=[...this.root.querySelectorAll(`header kbd`)];tab=0;chosen=0;player=null;constructor(e){this.on=e,this.tabs=tz.map(({title:e},t)=>{let n=document.createElement(`button`);return n.type=`button`,n.tabIndex=-1,n.textContent=e,n.addEventListener(`click`,()=>this.showTab(t)),n}),this.root.querySelector(`nav`).replaceChildren(...this.tabs),this.root.addEventListener(`mousedown`,e=>e.stopPropagation()),this.root.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||e.movementX===0&&e.movementY===0)return;this.device=`keyboard`;let t=this.rowOf(e.target);t>=0&&this.choose(t)}),this.root.addEventListener(`click`,e=>{this.device=`keyboard`;let t=this.rowOf(e.target);t>=0?(this.choose(t),this.order()):(e.target===this.root||e.target===this.close)&&this.on.close(`mouse`)}),addEventListener(`keydown`,e=>this.onKey(e),{capture:!0})}get isOpen(){return!this.root.hidden}open(e,t){this.device=t,this.player=e,this.root.hidden=!1,this.showTab(0)}hide(){this.root.hidden=!0}update(e){this.player=e;let t=this.device===`gamepad`,{verb:n}=tz[this.tab];this.root.classList.toggle(`pad`,t),this.tabs.forEach((e,t)=>e.classList.toggle(`chosen`,t===this.tab)),this.buttons.forEach(e=>{e.hidden=!t}),TR(this.close,t?`Y ×`:`×`),TR(this.root.querySelector(`.xp`),`${Math.floor(e.inventory.essence)} XP`),ez(this.root.querySelector(`footer`),gR[this.device].replace(`%`,n.toLowerCase()));let r=iz(e)[this.tab];for(;this.rows.children.length>r.length;)this.rows.lastElementChild.remove();for(;this.rows.children.length<r.length;){let e=document.createElement(`div`);e.innerHTML=`<b></b><small></small><span></span>`,this.rows.append(e)}r.forEach(({name:e,effect:r,state:i,note:a,cost:o,rank:s},c)=>{let l=this.rows.children[c],[u,d,f]=l.children,p=c===this.chosen;l.className=`recipe ${i}${p?` chosen`:``}`,ez(u,`${e}${s>0?` <em>${s}. úroveň</em>`:``}`),TR(d,r),ez(f,[a&&`<span class="note">${a}</span>`,o&&wR(o),p&&i===`ready`&&`<strong>${t?`A&nbsp; `:``}${n}</strong>`].filter(Boolean).join(` `))})}steer(e){if((e.y!==0||e.tab!==0||e.confirm||e.erase||e.shuffle)&&(this.device=`gamepad`),e.shuffle)return this.on.close(`gamepad`);e.tab!==0&&this.showTab(this.tab+e.tab),e.y!==0&&this.choose(this.chosen+e.y),(e.confirm||e.erase)&&this.order()}onKey(e){if(!this.isOpen||e.ctrlKey||e.metaKey||e.altKey)return;e.stopImmediatePropagation();let{code:t,repeat:n}=e,r=t===`ArrowDown`||t===`KeyS`;if(r||t===`ArrowUp`||t===`KeyW`)this.choose(this.chosen+(r?1:-1));else if(t===`Tab`)n||this.showTab(this.tab+(e.shiftKey?-1:1));else if(t===`Enter`||t===`NumpadEnter`)n||this.order();else if(t===`Escape`||t===`KeyF`)n||this.on.close(`key`);else return;this.device=`keyboard`,e.preventDefault()}showTab(e){this.tab=(e+tz.length)%tz.length,this.chosen=0,this.rows.scrollTop=0,this.player&&this.update(this.player)}choose(e){let{length:t}=this.rows.children;this.chosen=(e+t)%t,this.rows.children[this.chosen]?.scrollIntoView({block:`nearest`})}order(){let e=this.player&&iz(this.player)[this.tab][this.chosen];if(e){if(e.state===`ready`)return this.on.order(e.order);this.rows.children[this.chosen].querySelector(`span`).animate({transform:[`none`,`translateX(-.3em)`,`translateX(.3em)`,`none`]},180)}}rowOf(e){let t=e.closest(`.recipe`);return t?[...this.rows.children].indexOf(t):-1}},oz=[`abcdefghij`,`klmnopqrst`,`uvwxyz0123`,`456789-_`],sz=[`áčďéěíňóřš`,`ťúůýžäöüôľ`,`ĺŕßåæøñçàè`,`456789-_`];function cz({capitals:e,accents:t}){let n=(t?sz:oz).map(t=>[...t].map(t=>{let n=e&&t!==`ß`?t.toUpperCase():t;return{type:`write`,text:n,label:n,span:1}}));return n[3].push({type:`write`,text:` `,label:`mezera`,span:2}),n.push([{type:`case`,label:e?`a b c`:`A B C`,span:2},{type:`accents`,label:t?`bez háčků`:`háčky, čárky`,span:3},{type:`erase`,label:`smazat`,span:2},{type:`done`,label:`hotovo`,span:3}]),n}function lz(e,{row:t,index:n},r,i){if(r!==0)return{row:t,index:(n+r+e[t].length)%e[t].length};if(i===0)return{row:t,index:n};let a=uz(e[t],n)+e[t][n].span/2,o=(t+i+e.length)%e.length;return{row:o,index:e[o].findIndex((t,n)=>a<uz(e[o],n)+t.span)}}var uz=(e,t)=>e.slice(0,t).reduce((e,t)=>e+t.span,0),dz={short:`krátké`,long:`dlouhé`,none:`žádné`},fz={none:`žádná`,straw:`slamák`,beanie:`kulich`,cap:`kšiltovka`,wizard:`kouzelnický klobouk`,crown:`koruna`,viking:`vikingská helma`},pz=[{part:`skin`,label:`Pleť`,options:Tw},{part:`hair`,label:`Vlasy`,options:Ew.map(e=>dz[e])},{part:`hairColor`,label:`Barva vlasů`,options:eT},{part:`hat`,label:`Čepice`,options:tT.map(e=>fz[e])},{part:`hatColor`,label:`Barva čepice`,options:nT},{part:`tunic`,label:`Tunika`,options:nT},{part:`cape`,label:`Plášť`,options:rT},{part:`trousers`,label:`Kalhoty`,options:nT}],mz=0,hz=pz.length+1,gz=pz.length+2,_z=pz.length+3,vz={gamepad:`<b>křížek</b> vybrat a změnit · <b>A</b> potvrdit · <b>Y</b> náhodně · <b>X</b> co je nového`,letters:`<b>křížek</b> pohyb · <b>A</b> napsat · <b>X</b> smazat · <b>Y</b> jiný nápad`,key:`Napiš jméno, zbytek myší nebo šipkami · <b>Enter</b> hotovo`},yz=class{callbacks;root=document.getElementById(`figure`);input=xz(`input`,``);rows=[];list=xz(`div`,`rows`);board=xz(`div`,`letters`);written=xz(`div`,`written`);keys=xz(`div`,`keys`);help=xz(`p`,``);look;name=``;suggested=!1;row=mz;device=`key`;letters=null;freshKey=!1;constructor(e){this.callbacks=e,this.input.maxLength=16,this.input.autocomplete=`off`,this.input.spellcheck=!1,this.input.setAttribute(`aria-label`,`Jméno`),this.input.addEventListener(`input`,e=>{e.isComposing||(this.name=this.input.value.replace(aT,``),this.suggested=!1,this.name!==this.input.value&&(this.input.value=this.name))}),this.addRow(`Jméno`,this.input);for(let[e,{label:t,options:n}]of pz.entries())this.addRow(t,this.choices(e,n));this.addButton(`Náhodně`,`shuffle`,()=>this.shuffle()),this.addButton(`Hotovo`,`done`,()=>this.finish(`mouse`)),this.board.append(this.written,this.keys);let t=xz(`div`,`panel`);t.append(xz(`h2`,``,`Tvoje postava`),this.list,this.board,this.help),this.root.append(t),addEventListener(`keydown`,e=>this.onKey(e))}get isOpen(){return!this.root.hidden}get isWriting(){return this.letters!==null}open({name:e,look:t},n,r){this.look={...t},this.name=this.input.value=e,this.suggested=n,this.letters=null,this.row=mz,this.device=r,this.freshKey=!1,this.root.hidden=!1,this.show(),r===`key`&&this.input.select()}steer(e){if(e.x!==0||e.y!==0||e.confirm||e.erase||e.shuffle){if(this.device=`gamepad`,this.letters)return this.steerLetters(this.letters,e);e.shuffle&&this.shuffle(),e.y!==0&&(this.row=bz(this.row+e.y,_z)),e.x!==0&&this.step(e.x),e.confirm?this.confirm():this.show()}}confirm(){if(this.row===gz)return this.finish(`gamepad`);if(this.row===hz)return this.shuffle();this.row===mz?(this.suggested&&(this.name=``),this.letters={page:{capitals:this.name===``,accents:!1},spot:{row:0,index:0}}):this.step(1),this.show()}steerLetters(e,t){let n=cz(e.page);e.spot=lz(n,lz(n,e.spot,t.x,0),0,t.y),t.shuffle&&this.suggest(uT()),t.erase&&this.erase(),t.confirm&&this.type(n[e.spot.row][e.spot.index]),this.show()}type(e){let{page:t}=this.letters;if(e.type===`write`){let n=(this.suggested?``:this.name)+e.text;if(n.length>16)return;this.name=n,this.suggested=!1,t.capitals=e.text===` `}else e.type===`case`?t.capitals=!t.capitals:e.type===`accents`?t.accents=!t.accents:e.type===`erase`?this.erase():(this.letters=null,oT(this.name)===``&&this.suggest(uT()),this.row=1)}erase(){this.name=this.suggested?``:[...this.name].slice(0,-1).join(``),this.suggested=!1,this.name===``&&(this.letters.page.capitals=!0)}suggest(e){this.name=e,this.suggested=!0}shuffle(){this.look=dT(),(this.suggested||this.name===``)&&this.suggest(uT()),this.callbacks.onLook({...this.look}),this.show()}step(e){let t=pz[this.row-1];t&&this.choose(t.part,bz(this.look[t.part]+e,iT[t.part]))}choose(e,t){this.look[e]=t,this.callbacks.onLook({...this.look}),this.show()}finish(e){let t=oT(this.name)||uT();this.input.blur(),this.root.hidden=!0,this.callbacks.onDone({name:t,look:{...this.look}},e)}onKey(e){if(this.isOpen&&!e.isComposing){if(e.repeat&&!this.freshKey)return e.preventDefault();if(this.freshKey=!0,!(e.ctrlKey||e.metaKey||e.altKey)){if(this.device=`key`,this.letters=null,e.key===`Enter`&&this.row===hz)this.shuffle();else if(e.key===`Enter`||e.key===`Escape`)return e.preventDefault(),this.finish(`key`);else if(e.key===`ArrowDown`||e.key===`ArrowUp`)this.row=bz(this.row+(e.key===`ArrowDown`?1:-1),_z);else if(this.row!==mz&&(e.key===`ArrowLeft`||e.key===`ArrowRight`))this.step(e.key===`ArrowLeft`?-1:1);else return this.show();e.preventDefault(),this.show()}}}show(){if(this.list.hidden=this.letters!==null,this.board.hidden=this.letters===null,this.help.innerHTML=this.letters?vz.letters:vz[this.device],this.letters)return this.showLetters(this.letters);this.input.value!==this.name&&(this.input.value=this.name),this.input.readOnly=this.device===`gamepad`,this.device===`key`&&this.row===mz?this.input.focus():this.input.blur(),this.rows.forEach((e,t)=>e.classList.toggle(`chosen`,t===this.row)),this.rows[this.row].scrollIntoView({block:`nearest`}),pz.forEach(({part:e,options:t},n)=>{let r=this.rows[n+1],i=t[this.look[e]];typeof i==`string`&&(r.querySelector(`b`).textContent=i),r.querySelectorAll(`i`).forEach((t,n)=>t.classList.toggle(`chosen`,n===this.look[e])),r.classList.toggle(`idle`,e===`hairColor`&&Ew[this.look.hair]===`none`||e===`hatColor`&&tT[this.look.hat]===`none`)})}showLetters({page:e,spot:t}){this.written.textContent=this.name,this.written.classList.toggle(`idea`,this.suggested),this.keys.replaceChildren(...cz(e).flatMap((e,n)=>e.map((e,r)=>{let i=xz(`button`,n===t.row&&r===t.index?`chosen`:``,e.label);return i.style.gridColumn=`span ${e.span}`,i.addEventListener(`click`,()=>{this.letters.spot={row:n,index:r},this.type(e),this.show()}),i})))}choices(e,t){let{part:n}=pz[e],r=xz(`div`,`options`),i=(t,n)=>{let r=xz(`button`,`arrow`,t);return r.addEventListener(`click`,()=>{this.row=e+1,this.step(n)}),r},a=typeof t[0]==`string`?[xz(`b`,``)]:t.map((t,r)=>{let i=xz(`i`,t===null?`none`:``);return t!==null&&(i.style.background=`#${t.toString(16).padStart(6,`0`)}`),i.addEventListener(`click`,()=>{this.row=e+1,this.choose(n,r)}),i});return r.append(i(`◀`,-1),...a,i(`▶`,1)),r}addRow(e,t){let n=xz(`div`,`row`);n.append(xz(`span`,``,e),t),n.addEventListener(`mousedown`,()=>{this.device=`key`,this.row=this.rows.indexOf(n)}),this.rows.push(n),this.list.append(n)}addButton(e,t,n){let r=xz(`button`,`row ${t}`,e);r.addEventListener(`click`,n),this.rows.push(r),this.list.append(r)}},bz=(e,t)=>(e+t)%t;function xz(e,t,n=``){let r=document.createElement(e);return r.className=t,r.textContent=n,r instanceof HTMLButtonElement&&([r.type,r.tabIndex]=[`button`,-1]),r}var Sz=10,Cz=`#7a5230`,wz=(e,t,n)=>[[Cz,7,12,2,3],[n,4.5,10.8,7,1.6],[e,6.2,1.8,3.6,9],[e,7.2,.6,1.6,1.4],[t,7.5,1.8,1,9]],Tz={axe:[[Cz,7.2,1,1.7,14],[`#c9d2da`,8.4,2,2.6,4.6],[`#eef3f6`,10.6,1.2,1.6,6.2]],pick:[[Cz,7.2,2,1.7,13],[`#8b8f96`,4,1.4,8,2.4],[`#c9d2da`,1.6,2.6,3,1.9],[`#c9d2da`,11.4,2.6,3,1.9]],stoneSword:wz(`#a9b0b8`,`#e4e9ee`,`#e0b64a`),runeSword:wz(`#8a5cf0`,`#e3d3ff`,`#4b4f63`),golemBlade:wz(`#f0a92a`,`#fff2b8`,`#6f7680`)};function Ez(e){return`<svg viewBox="0 0 16 16"><g transform="rotate(40 8 8)">${Tz[e].map(([e,t,n,r,i])=>`<rect fill="${e}" x="${t}" y="${n}" width="${r}" height="${i}" rx=".4"/>`).join(``)}</g></svg>`}var eB=new Set([`Enter`,`NumpadEnter`,`Escape`,`Space`,`KeyN`]),tB=class{build;news;root=document.getElementById(`news`);version=this.root.querySelector(`p`);list=this.root.querySelector(`ol`);done=this.root.querySelector(`button`);onClose=()=>{};constructor(e,t){this.build=e,this.news=t,this.root.addEventListener(`mousedown`,e=>e.stopPropagation()),this.root.addEventListener(`click`,e=>{(e.target===this.root||e.target===this.done)&&this.close(`mouse`)}),addEventListener(`keydown`,e=>this.onKey(e),{capture:!0})}get isOpen(){return!this.root.hidden}open(e,t,n){this.onClose=n,this.version.textContent=`${t?`Vyšla verze ${t.build}, obnov hru. `:``}${this.build>0?`Máš verzi ${this.build}.`:nB(0)}`,this.list.replaceChildren(...(t?.news??[]).map(e=>rB(e,`po obnovení`)),...this.news.map(t=>rB(t,t.build>e?`nové`:``))),this.root.hidden=!1,this.list.scrollTop=0}setDevice(e){let t=`Zavřít (${hR[e].close})`;this.done.textContent!==t&&(this.done.textContent=t)}steer(e){if(e.confirm||e.erase)return this.close(`gamepad`);e.y!==0&&this.scroll(e.y)}onKey(e){if(!(!this.isOpen||e.ctrlKey||e.metaKey||e.altKey)){if(e.stopImmediatePropagation(),e.code===`ArrowDown`||e.code===`ArrowUp`)this.scroll(e.code===`ArrowDown`?1:-1);else if(eB.has(e.code))e.repeat||this.close(`key`);else return;e.preventDefault()}}scroll(e){this.list.scrollBy({top:e*this.list.clientHeight*.3})}close(e){this.root.hidden=!0,this.onClose(e)}};function nB(e){return e>0?`Verze ${e}`:`Vývojová verze`}function rB({build:e,date:t,text:n},r){let i=document.createElement(`li`);i.classList.toggle(`fresh`,r!==``);let[,a,o]=t?.split(`-`).map(Number)??[],s=[`Verze ${e}`,n,[r,o?`${o}. ${a}.`:``].filter(Boolean).join(` · `)];return i.append(...[`b`,`span`,`small`].map((e,t)=>{let n=document.createElement(e);return n.textContent=s[t],n})),i}var iB={start:`Stiskni libovolné tlačítko`,resume:`Pauza – pokračuj libovolným tlačítkem`,resumeOnline:`Svět běží dál – vrať se libovolným tlačítkem`,connecting:`Připojuji se do společného světa…`,waitForServer:`Společný svět se právě aktualizuje…`,waitForPage:`Nová verze hry se právě nahrává…`,refresh:`Je tu nová verze hry – obnov ji libovolným tlačítkem`,returning:`Vracím se do hry…`,click:`Klikni pro pokračování`},aB=e=>document.getElementById(e),oB=(e,t)=>e.querySelector(t),sB=Math.PI*.9,cB=[[`S`,0],[`V`,-Math.PI/2],[`J`,Math.PI],[`Z`,Math.PI/2]],lB=class{overlay=aB(`overlay`);prompt=aB(`prompt`);mode=aB(`mode`);notice=aB(`notice`);alone=aB(`alone`);fps=aB(`fps`);hint=aB(`hint`);counts={wood:aB(`wood`),stone:aB(`stone`),soil:aB(`soil`),essence:aB(`essence`),diamond:aB(`diamond`)};health=aB(`health`);boss=aB(`boss`);goal=aB(`goal`);offer=aB(`offer`);story=aB(`story`);storyTimer=0;toast=aB(`toast`);hurt=aB(`hurt`);melt=aB(`melt`);down=aB(`down`);compass=aB(`compass`);slots;hands;spells;energy=aB(`energy`);marks=[];openFigure=aB(`open-figure`);openNews=aB(`open-news`);storyteller=aB(`storyteller`);flight=aB(`flight`);foes=null;ownName=``;role=`taken`;flying=!1;hurtLeft=0;gain=aB(`gain`);lastXp=null;gained=0;gainLeft=0;toastLeft=0;device=null;constructor(){this.slots=_T.map((e,t)=>{let n=document.createElement(`div`);n.className=`slot`;let r=e.block===null?0x9fe8ff:n6[e.block].color;return n.innerHTML=`<kbd>${t+1}</kbd><i style="background:${uB(r)}"></i>${tR[e.id]}<small>${wR(e.cost)}</small>`,n}),aB(`pieces`).replaceChildren(...this.slots);let e=()=>{let e=document.createElement(`div`);return e.className=`slot`,e};this.hands={tool:e(),weapon:e()},aB(`hands`).replaceChildren(this.hands.tool,this.hands.weapon),this.spells=nt.map(({id:e,energy:t},n)=>{let r=document.createElement(`div`);return r.className=`slot`,r.innerHTML=`<kbd>${(_T.length+n+1)%10}</kbd><i style="background:${fR[e].color}"></i>${fR[e].name}<small>${t||`zdarma`}</small>`,r}),aB(`spells`).replaceChildren(...this.spells)}showOverlay(e){this.prompt.textContent=iB[e],document.body.classList.remove(`playing`),this.overlay.hidden=!1}hideOverlay(e=!0){document.body.classList.toggle(`playing`,e),this.overlay.hidden=!0}setDevice(e){if(e===this.device)return;this.device=e;let{kinds:t,level:n,count:r}=xR[e],i=[t,n,r];this.flight.querySelectorAll(`h2 kbd`).forEach((e,t)=>TR(e,i[t])),TR(oB(aB(`hand`),`kbd`),hR[e].swap),TR(oB(aB(`build`),`kbd`),hR[e].choose),TR(oB(aB(`magic`),`kbd`),hR[e].place),this.showHint(),this.openNews.textContent=`${nB(97)} · co je nového (${hR[e].news})`,this.showOwnName(),this.showRole()}setRole(e,t){(e!==this.role||t!==this.flying)&&(this.role=e,this.flying=t,document.body.classList.toggle(`flying`,t),this.showHint(),this.showRole())}showFoes(e,t,n){if(!this.foes){let t=n(),r=(e,t)=>{let n=t.map(e=>{let t=document.createElement(`div`);return t.className=`slot`,t.innerHTML=e,t});return aB(e).replaceChildren(...n),n};this.foes={kinds:r(`foe-kinds`,e.kinds.map((e,n)=>`<kbd>${n+1}</kbd><img src="${t[n]}" alt="">${yR[e]}`)),levels:r(`foe-levels`,as.map(e=>`<i style="background:${uB(os[e])}"></i>${bR[e]}`)),counts:r(`foe-counts`,fl.map(String))}}this.foes.kinds.forEach((t,n)=>t.classList.toggle(`chosen`,n===e.chosen)),this.foes.levels.forEach((t,n)=>t.classList.toggle(`chosen`,as[n]===e.level)),this.foes.counts.forEach((t,n)=>t.classList.toggle(`chosen`,fl[n]===e.count));let r=this.device??`keyboard`,i=oB(this.flight,`p`);i.classList.toggle(`refused`,!!t?.refused),TR(oB(i,`b`),t?``:`Kamera vypravěče`),ez(oB(i,`span`),t?t.refused?SR[t.refused]:xR[r].hint:vR[r])}onStoryteller(e){this.storyteller.addEventListener(`click`,e)}showHint(){this.hint.innerHTML=(this.flying?vR:CR)[this.device??`keyboard`]}showRole(){let e=_R[this.device??`keyboard`];this.storyteller.hidden=this.role===`taken`;let t=this.role===`free`?`Chci být vypravěč`:this.flying?`Zpět do postavy`:`Kamera vypravěče`;this.storyteller.textContent=`${t} (${e})`}setOwnName(e){this.ownName=e,this.showOwnName()}onOpenFigure(e){this.openFigure.addEventListener(`click`,e)}onOpenNews(e){this.openNews.addEventListener(`click`,e)}showOwnName(){this.openFigure.textContent=`${this.ownName} · změnit jméno a vzhled (${hR[this.device??`keyboard`].use})`}get saying(){return this.toastLeft>0}update(e,t,n,r,i,a){for(let e of Object.keys(this.counts))TR(this.counts[e],String(t.inventory[e]));oB(this.health,`i`).style.width=`${t.health/re(t)*100}%`,TR(oB(this.health,`b`),`${Math.ceil(t.health)} / ${re(t)} · úroveň ${ne(t)}`),this.health.classList.toggle(`warm`,t.warm),this.slots.forEach((e,n)=>{e.classList.toggle(`chosen`,n===r.slot),e.classList.toggle(`poor`,!D(t,_T[n].cost))}),this.spells.forEach((e,n)=>{e.hidden=!t.spells.includes(nt[n].id),e.classList.toggle(`chosen`,_T.length+n===r.slot),e.classList.toggle(`poor`,!st(t,nt[n]))}),oB(this.energy,`i`).style.width=`${t.energy/100*100}%`;for(let e of[`tool`,`weapon`]){let n=this.hands[e],r=e===`weapon`&&t.weapon===0;n.classList.toggle(`chosen`,e===t.hand),n.classList.toggle(`poor`,r);let i=b(t,e);ez(n,r?`${Ez(`stoneSword`)}Bez meče<small>vyrob u ohniště</small>`:`${Ez(i)}${nR[i]}<small>${rR[e]}</small>`)}let o=di(e,t);if(this.boss.hidden=!o,o){TR(oB(this.boss,`b`),hs(o).name??`Kamenný golem`);let{style:e}=oB(this.boss,`.bar i`);e.width=`${o.health/o.maxHealth*100}%`,e.background=uB(os[o.level??2])}let{story:s,clock:c}=e.adventure,{id:l,done:u,total:d}=function(e,t){let{shrines:n,mobs:r,bossesDefeated:i}=e.adventure,a=(e,t=0,n=1)=>({id:e,done:t,total:n});if(r.some(e=>e.kind===`golem`&&e.action!==`asleep`))return a(`golem`);if(t.home===null)return t.inventory.wood<Sz?a(`wood`,t.inventory.wood,Sz):a(`flame`);if(t.weapon===0)return a(`sword`);let o=te(t,`health`);if(ne(t)===1&&o!==null&&t.inventory.essence>=o)return a(`skill`);let s=rP(e);return s<n.length?a(`shrines`,s,n.length):i===0?a(`summon`):a(`rematch`,i,i)}(e,t);if(TR(oB(this.goal,`small`),`Den ${pn(c)}${fn(c)?` · noc`:``}${s?` · úkol vypravěče`:``}`),TR(oB(this.goal,`span`),s??pR[l](u,d)),this.down.hidden=t.respawnIn<=0,!this.down.hidden){let e=t.checkpoint===null?t.home?`u ohniště`:`na začátku`:`na checkpointu`,{use:n}=hR[this.device??`keyboard`];ez(oB(this.down,`span`),t.rescue>0?`Kamarád tě zvedá…`:t.helpLeft>0?`Kamarád tě může zvednout ještě ${Math.ceil(t.helpLeft)} s<small><b>${n}</b> nečekat a vstát ${e} (za půlku XP)</small>`:`Vstaneš ${e} za ${Math.ceil(t.respawnIn)} s`)}this.updateGain(t.inventory.essence,a),this.updateOffer(e,t,n,r),this.updateCompass(e,t,n,i),this.hurtLeft=Math.max(0,this.hurtLeft-a),this.hurt.style.opacity=String(Math.max(this.hurtLeft/.5,t.health<25&&t.respawnIn<=0?.35:0)),this.toastLeft-=a,this.toast.classList.toggle(`shown`,this.toastLeft>0)}coverWithLava(e){this.melt.hidden=!e}flashHurt(){this.hurtLeft=.5}say(e,t=``,n=3){if(this.toast.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,this.toast.append(e)}this.toastLeft=n}setMode(e){TR(this.mode,e)}setAlone(e){this.alone.hidden=e===null,TR(oB(this.alone,`small`),e??``)}setNotice(e){TR(this.notice,e),this.notice.hidden=e===``}tell(e){this.story.textContent=e,this.story.hidden=!1,clearTimeout(this.storyTimer),this.storyTimer=window.setTimeout(()=>this.story.hidden=!0,5e3+e.length*60)}found(e){let t=Object.keys(e).map(t=>`${TL[t]} +${e[t]}`);this.say(t.length>0?`V truhle`:`Truhla je prázdná`,t.join(`, `))}setStats(e){this.fps.textContent=e}showError(e){this.prompt.textContent=e,this.overlay.hidden=!1}updateGain(e,t){let n=e-(this.lastXp??e);this.lastXp=e,this.gainLeft-=t,n>0&&(this.gained=n+(this.gainLeft>0?this.gained:0),this.gainLeft=1.6,TR(this.gain,`+${this.gained} XP`)),this.gain.classList.toggle(`shown`,this.gainLeft>0)}updateOffer(e,t,n,r){let{use:i}=hR[this.device??`keyboard`],a=me(t,n);if(a){this.offer.hidden=!1;let e=a.rescue>0?` ${Math.min(99,Math.round(a.rescue/ce*100))} %`:``;return function(e,t,n){let r=document.createElement(`span`);r.textContent=n,ez(e,`<b>${t}</b> ${r.innerHTML}`)}(this.offer,`drž ${i}`,`zvednout: ${a.name||`kamarád`}${e}`)}let o=r.menuOpen?null:cI(e,t);if(this.offer.hidden=!o,!o)return;let s=o.type===`altar`?o.missing===null?`probudit golema`:null:eR[o.type];s?ez(this.offer,`<b>${i}</b> ${s}`):ez(this.offer,o.type===`altar`&&o.missing===`essence`?`Oltář chce 20 XP`:`Oltář spí, dokud nesvítí všechny svatyně`)}updateCompass(e,t,n,r){let i=[...cB.map(([e,t])=>({sign:e,angle:t,color:`rgb(255 255 255 / .55)`,distance:null})),...[...function(e,t){let{shrines:n,altar:r}=e.adventure,i=n.map(({x:e,y:t,z:n,state:r})=>({x:e,y:t,z:n,kind:r===`lit`?`shrineLit`:`shrine`}));return i.push({...r,kind:`altar`}),t.home&&i.push({...t.home,kind:`home`}),i}(e,t),...n.filter(e=>e.down&&e.id!==t.id).map(({x:e,z:t})=>({kind:`fallen`,x:e,z:t}))].map(({kind:e,x:n,z:r})=>{let i=n+.5-t.x,a=r+.5-t.z;return{...mR[e],angle:Math.atan2(-i,-a),distance:Math.round(Math.hypot(i,a))}})];for(;this.marks.length<i.length;){let e=document.createElement(`span`);this.marks.push(e),this.compass.append(e)}this.marks.forEach((e,t)=>{let n=i[t],a=n?Math.atan2(Math.sin(r-n.angle),Math.cos(r-n.angle)):1/0,o=e=>Math.abs(Math.atan2(Math.sin(e.angle-n.angle),Math.cos(e.angle-n.angle)));if(e.hidden=n?.distance===null&&i.some(e=>e.distance!==null&&o(e)<.14)||Math.abs(a)>sB/2,e.hidden)return;e.style.left=`${50+a/sB*100}%`,e.style.color=n.color;let s=i.some(e=>e!==n&&e.distance!==null&&n.distance!==null&&e.distance<n.distance&&o(e)<.3);ez(e,n.distance===null||s?n.sign:`${n.sign}<small> ${n.distance}</small>`)})}},uB=e=>`#${e.toString(16).padStart(6,`0`)}`,dB=/^(Key|Digit|Numpad|Arrow|Space|Enter|Tab|Escape|Backspace)/;async function fB(){let e=document.getElementById(`mobile`);e.hidden=!1,await new Promise(e=>{let t=({code:e})=>{dB.test(e)&&i()},n=!1,r=setInterval(()=>{let e=navigator.getGamepads?.().some(e=>e?.buttons.some(e=>e.pressed))??!1;n&&!e&&i(),n=e},30),i=()=>{removeEventListener(`keydown`,t),clearInterval(r),e()};addEventListener(`keydown`,t)}),e.hidden=!0}var pB=12,mB=3,hB=class{bar=document.getElementById(`update`);text=this.bar.querySelector(`p`);news=this.bar.querySelector(`ul`);progress=this.bar.querySelector(`i`);build=0;newsLeft=0;shownText=``;constructor(e){this.bar.addEventListener(`mousedown`,e=>e.stopPropagation()),this.bar.addEventListener(`click`,e)}show(e,t,n,r,i,a){if(this.bar.hidden=!e,!e)return;if(e.build!==this.build){this.build=e.build,this.newsLeft=pB;let t=e.news.map(e=>e.text);t.length>mB&&t.splice(mB,1/0,`a další`),this.news.replaceChildren(...t.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t}))}n&&!a&&(this.newsLeft-=i),this.news.hidden=e.news.length===0||n&&this.newsLeft<=0;let o=`<b>Nová verze</b> · podrž <kbd>${hR[t].update}</kbd> ${!n&&t===`keyboard`?`nebo klikni sem`:`a obnov`}`;o!==this.shownText&&(this.text.innerHTML=this.shownText=o),this.progress.style.transform=`scaleX(${r})`}},gB=12e4,_B=15e3,vB=1e3,yB=class{build;load;update=null;checkedAt=-1/0;constructor(e,t=bB){this.build=e,this.load=t}tick(e,t){e-this.checkedAt<(t?_B:gB)||(this.checkedAt=e,this.load().then(e=>this.update=function(e,t){return typeof e?.build!=`number`||typeof e.protocol!=`number`||!Array.isArray(e.news)||e.build<=t?null:{build:e.build,protocol:e.protocol,news:e.news.filter(e=>e.build>t)}}(e,this.build)??this.update,()=>{}))}};async function bB(){return(await fetch(`version.json`,{cache:`no-store`})).json()}var xB=class{since=null;progress(e,t){return e?this.since??=t:this.since=null,this.since===null?0:Math.min(1,(t-this.since)/vB)}},SB=`voxel-isle.refreshed`,CB=class{reload;storage;constructor(e,t=()=>sessionStorage){this.reload=e,this.storage=t}to(e){try{let t=this.storage();if(t.getItem(SB)===String(e))return!1;t.setItem(SB,String(e))}catch{return!1}return this.reload(),!0}},wB={ahead:[`waitForServer`,`Čeká se, až ostatní dohrají. Pak tě připojím sám`],outdated:[`waitForPage`,`Počkej chvilku, hra se obnoví sama`],refresh:[`refresh`,`Společný svět už má novější verzi než tahle stránka`]},TB=class{hud;updates=new yB(97);refresh=new CB(()=>location.reload());isOffered=!1;constructor(e){this.hud=e}show(e){e===`outdated`&&this.updates.tick(performance.now(),!0);let{update:t}=this.updates,n=e===`outdated`&&t!==null&&!this.refresh.to(t.build),[r,i]=wB[n?`refresh`:e];this.hud.showOverlay(r),this.hud.setMode(i),n&&!this.isOffered&&function(){let e=()=>location.reload();addEventListener(`keydown`,e),addEventListener(`pointerdown`,e);let t=!0;setInterval(()=>{let n=navigator.getGamepads().some(e=>e?.buttons.some(({pressed:e})=>e));n&&!t&&e(),t=n},50)}(),this.isOffered||=n}},EB=new URLSearchParams(location.search),eV={unreachable:`Server teď neběží – hraješ sám. Až naběhne, přepnu tě do společného světa`,full:`Společný svět je plný – hraješ sám. Až se uvolní místo, přepnu tě tam`,outdated:`Tahle verze hry je starší než server a nejde s ním dohromady – obnov hru. Teď hraješ sám`,ahead:`Server má ještě starší verzi hry a tahle s ním nejde dohromady – teď hraješ sám, přepnu tě, až ji dostane`},tV={unreachable:`server neběží, připojím tě sám`,full:`společný svět je plný, připojím tě sám`,outdated:`server má novější verzi, obnov hru`,ahead:`server se aktualizuje, připojím tě sám`};function nV(e,t,n){let r=document.querySelector(`canvas`),i=new c_,a=new lf(r),o=new _f(EB.get(`quality`)),s=n instanceof mL?n:null,c=s?null:xI.open(Number(EB.get(`seed`))||7,EB.has(`new`));c?.session.setEnemies(EB.get(`enemies`)===`none`?`none`:`wild`);let l=s?.session??c.session,u=new eP(r,l,{onFootstep:e=>{i.loudness=Se(e.x,e.z),i.footstep()},onTreeLanded:(e,t)=>{let n=Se(e,t);i.loudness=n,i.treeLanded(),d&&n>.3&&a.gamepad.rumble(.8*n,260)}});u.setQuality(o.level),u.sight=function(e){if(e===`off`)return CS;let t=Number(e);return t>0?{full:t,gone:t+f.gone-f.full}:f}(EB.get(`view`)),EB.has(`time`)&&(u.hour=Number(EB.get(`time`)));let d=!1,p=!1,m=0,g=-.12,_=performance.now(),v=0,y=_,b=!1,x=0,S=!1,C=1,w=0,T=new az({order:e=>{w=e},close:ve}),E={tool:1,weapon:_T.length},D=`tool`,O=!1,k=!1,j=null,M=new gl(is),N=new yl,P=!1,ee=!1,te=new yB(97),re=new xB,ie=new hB(et),ae=!1,F=new tB(97,[{build:97,date:`2026-12-30`,text:`Checkpointy jsou vypnuté: nikoho už nevracejí, kdo spadne, vyšplhá zpátky sám, a po smrti vstaneš u ohniště.`},{build:95,date:`2026-12-30`,text:`S každou úrovní kopeš i kácíš rychleji, na nejvyšší dvakrát. Hra u nové úrovně napíše, o kolik.`},{build:94,date:`2026-12-30`,text:`Krumpáč opravdu zrychlí kopání i kácení: každý blok jde aspoň dvakrát rychleji, kámen třikrát. Kdo už ho má, nemusí nic dělat.`},{build:94,date:`2026-12-30`,text:`Po zlepšení dovednosti hra napíše, co přesně dělá.`},{build:93,date:`2026-12-30`,text:`Po oživení ti 3 vteřiny nic neublíží, postava přitom září. Skončí to, jakmile sám zaútočíš.`},{build:92,date:`2026-12-30`,text:`Vypravěč si klávesou M (na ovladači RB) položí značku, a Claude pak staví přesně na ní.`},{build:91,date:`2026-12-30`,text:`Golemův meč je slabší (zásah 36 místo 46), pořád je ale nejlepší`},{build:91,date:`2026-12-30`,text:`Nemrtví, plivači, rytíři a draci vydrží víc ran`},{build:90,date:`2026-12-30`,text:`Kdo plave déle než 10 až 20 vteřin, po tom jdou žraloci`},{build:90,date:`2026-12-30`,text:`Po minutě ve vodě se vynoří Loch Nesska a háže kostky všemi chapadly`},{build:90,date:`2026-12-30`,text:`Vypravěč umí žraloka i Nessku umístit do vody a jejich objevování vypnout`},{build:89,date:`2026-12-30`,text:`Ve světě můžou být tlačítka, která otevírají zamčené dveře.`},{build:89,date:`2026-12-30`,text:`Vypravěč propojí tlačítka s dveřmi jednou větou a pro další skupinu je zase připraví.`},{build:87,date:`2026-12-30`,text:`Vypravěč může nepřítele svázat s arénou, ze které nevyjde`},{build:86,date:`2026-12-30`,text:`Do společného světa se připojíš rychleji a hra spotřebuje mnohem míň dat.`},{build:83,date:`2026-12-30`,text:`Nepřátelé jsou silnější, těžcí a golem jsou skutečný boj i s nejlepší výbavou`},{build:83,date:`2026-12-30`,text:`Silného nepřítele už rychlé údery nezastaví uprostřed nápřahu`},{build:83,date:`2026-12-30`,text:`Značky útoků na zemi zmizely, útok poznáš podle toho, jak se nepřítel napřáhne`},{build:82,date:`2026-12-30`,text:`Vypravěč umí vrátit celý svět k dřívější záloze.`},{build:78,date:`2026-12-30`,text:`Nepřátelé od vypravěče jdou hned po nejbližším hráči, i zdálky, a umějí obejít sráz nebo vyskočit z jámy.`}]),I=new CL(97,[{build:97,date:`2026-12-30`,text:`Checkpointy jsou vypnuté: nikoho už nevracejí, kdo spadne, vyšplhá zpátky sám, a po smrti vstaneš u ohniště.`},{build:95,date:`2026-12-30`,text:`S každou úrovní kopeš i kácíš rychleji, na nejvyšší dvakrát. Hra u nové úrovně napíše, o kolik.`},{build:94,date:`2026-12-30`,text:`Krumpáč opravdu zrychlí kopání i kácení: každý blok jde aspoň dvakrát rychleji, kámen třikrát. Kdo už ho má, nemusí nic dělat.`},{build:94,date:`2026-12-30`,text:`Po zlepšení dovednosti hra napíše, co přesně dělá.`},{build:93,date:`2026-12-30`,text:`Po oživení ti 3 vteřiny nic neublíží, postava přitom září. Skončí to, jakmile sám zaútočíš.`},{build:92,date:`2026-12-30`,text:`Vypravěč si klávesou M (na ovladači RB) položí značku, a Claude pak staví přesně na ní.`},{build:91,date:`2026-12-30`,text:`Golemův meč je slabší (zásah 36 místo 46), pořád je ale nejlepší`},{build:91,date:`2026-12-30`,text:`Nemrtví, plivači, rytíři a draci vydrží víc ran`},{build:90,date:`2026-12-30`,text:`Kdo plave déle než 10 až 20 vteřin, po tom jdou žraloci`},{build:90,date:`2026-12-30`,text:`Po minutě ve vodě se vynoří Loch Nesska a háže kostky všemi chapadly`},{build:90,date:`2026-12-30`,text:`Vypravěč umí žraloka i Nessku umístit do vody a jejich objevování vypnout`},{build:89,date:`2026-12-30`,text:`Ve světě můžou být tlačítka, která otevírají zamčené dveře.`},{build:89,date:`2026-12-30`,text:`Vypravěč propojí tlačítka s dveřmi jednou větou a pro další skupinu je zase připraví.`},{build:87,date:`2026-12-30`,text:`Vypravěč může nepřítele svázat s arénou, ze které nevyjde`},{build:86,date:`2026-12-30`,text:`Do společného světa se připojíš rychleji a hra spotřebuje mnohem míň dat.`},{build:83,date:`2026-12-30`,text:`Nepřátelé jsou silnější, těžcí a golem jsou skutečný boj i s nejlepší výbavou`},{build:83,date:`2026-12-30`,text:`Silného nepřítele už rychlé údery nezastaví uprostřed nápřahu`},{build:83,date:`2026-12-30`,text:`Značky útoků na zemi zmizely, útok poznáš podle toho, jak se nepřítel napřáhne`},{build:82,date:`2026-12-30`,text:`Vypravěč umí vrátit celý svět k dřívější záloze.`},{build:78,date:`2026-12-30`,text:`Nepřátelé od vypravěče jdou hned po nejbližším hráči, i zdálky, a umějí obejít sráz nebo vyskočit z jámy.`}],t.chosen),oe=new Map,se=[],ce=typeof n==`string`?new yL(n,()=>mL.join(EB.get(`server`),()=>t.shown,()=>(c.save(),l.state)),()=>!document.hidden,function(t){s=t,l=t.session,c=null,j=null,P=!1,T.isOpen&&ve(a.device===`gamepad`?`gamepad`:`key`),u.switchTo(l),e.setAlone(null),p&&!d&&!le.isOpen&&!F.isOpen&&e.showOverlay(`resumeOnline`),e.say(`Jsi ve společném světě`,`svět, kde jsi hrál sám, zůstal uložený v tomhle prohlížeči`,5)}):null,le=new yz({onLook:e=>l.setProfile({...t.shown,look:e}),onDone(n,r){t.profile=n,t.save(),l.setProfile(t.shown),e.setOwnName(n.name),u.setPortrait(!1),a.keyboard.enabled=!0,!p&&l.storyteller===`free`?e.showOverlay(`start`):fe(r)}});function ue(n){d=!1,T.hide(),c?.save(),rd(),a.keyboard.enabled=!1,a.keyboard.reset(),a.gamepad.ignoreUntilReleased(),pe(),e.hideOverlay(!1),u.setPortrait(!0),le.open(t.profile,!t.chosen,n===`gamepad`?`gamepad`:`key`)}function de(){let t=d;d=!1,pe(),t&&(T.hide(),c?.save(),e.hideOverlay(!1)),a.keyboard.reset(),a.gamepad.ignoreUntilReleased(),F.open(I.since,tt(),e=>{I.markSeen(),t&&fe(e)})}function fe(t){if(t===`gamepad`||a.keyboard.locked)return ge(t);if(b)return;b=!0;let n=++x;setTimeout(()=>{n===x&&b&&e.showOverlay(`returning`)},150),a.keyboard.lock().then(e=>{n===x&&(b=!1,e===`refused`&&!S?he():e!==`cancelled`&&ge(t))})}function pe(){b=!1,x++,a.keyboard.release()}function he(){S=!0,e.showOverlay(`click`)}function ge(t){t===`gamepad`&&pe(),S=!1,d=p=!0,rd(),i.unlock(),a.keyboard.reset(),a.gamepad.ignoreUntilReleased(),a.device=t===`gamepad`?`gamepad`:`keyboard`,e.hideOverlay(),v=0,y=performance.now()}function _e(){d&&(d=!1,T.hide(),pe(),c?.save(),a.keyboard.takePress(),N.ignoreUntilReleased(),l.canPause&&i.suspend(),e.showOverlay(l.canPause?`resume`:`resumeOnline`))}function ve(e){T.hide(),a.keyboard.reset(),a.gamepad.ignoreUntilReleased(),e!==`gamepad`&&a.keyboard.lock().then(e=>{e===`refused`&&d&&!T.isOpen&&(_e(),he())})}function ye(){if(l.storyteller!==`taken`){if(j)l.fly(null),m=j.eye.yaw,g=Math.min(h.maxPitch,Math.max(h.minPitch,j.eye.pitch)),j=null,a.lookLog.forget(),a.keyboard.reset(),a.gamepad.ignoreUntilReleased(),N.ignoreUntilReleased();else{if(l.storyteller===`free`){if(s&&!s.connected)return e.say(`Teď to nejde`,`nejdřív se musí vrátit spojení se serverem`);l.becomeStoryteller()}P=!0}}}function be(t,n,r){let i=N.update(t,n,r);if(i){if(!s)return e.say(`Značky jsou jen ve společném světě`,`staví na nich Claude a ten do hry pro jednoho nevidí`);if(l.storyteller!==`you`)return e.say(`Značky má jen vypravěč`,l.storyteller===`free`?`tím se staneš klávesou ${_R.keyboard}`:`tenhle svět vypráví někdo jiný`);if(!s.connected)return e.say(`Teď to nejde`,`nejdřív se musí vrátit spojení se serverem`);if(i.type===`remove`){let t=function(e,t){let n=B(t.yaw,t.pitch),r=null,i=1/0;for(let a of e){let e=CE(Math.hypot(a.x-t.x,a.y-t.y,a.z-t.z))*1.5;for(let o of[0,.25,.5,.75,1]){let s={x:a.x-t.x,y:a.y+e*o-t.y,z:a.z-t.z},c=s.x*n.x+s.y*n.y+s.z*n.z;if(c<=0)continue;let l=Math.hypot(s.x-n.x*c,s.y-n.y*c,s.z-n.z*c);l>Math.max(.8,c*.04)||l/c>=i||(r=a,i=l/c)}}return r}(l.marks,i.eye);return t?(l.unmark(t.id),e.say(`Značka ${t.id} smazaná`,``,2)):e.say(`Pod křížkem není značka`,`namiř na ni a tlačítko podrž`,2)}if(l.marks.length>=20)return e.say(`Značek už je 20`,`nějakou nejdřív smaž: namiř na ni a tlačítko podrž`);if(!function(e,t){let n=ti(e,t);return n&&we(Math.floor(n.x),0,Math.floor(n.z))?n:null}(l.state.world,i.eye))return e.say(`Sem značka nejde`,`namiř křížek na zem nebo na moře uvnitř mapy`,2);l.mark(i.eye)}}let xe=()=>l.player,L=()=>j?u.focus:xe();function Se(e,t){let n=L();return Math.max(0,1-Math.hypot(e-n.x,t-n.z)/28)**2}let Ce=()=>l.state.adventure.mobs.some(e=>Math.hypot(e.x-xe().x,e.z-xe().z)<12);function R(t){if(u.handle(t),t.type===`resync`)return;if(t.type===`story`){t.to&&t.to!==l.localPlayerId||e.tell(t.text);return}let n=t.playerId===l.localPlayerId,r=n||t.playerId===``?null:function(e){return`treeId`in e?l.state.trees[e.treeId]:`x`in e?e:e.playerId===``?L():l.getPlayers().find(t=>t.id===e.playerId)??{x:1/0,z:1/0}}(t);switch(i.loudness=r?Se(r.x,r.z):1,t.type){case`swing`:return i.swing();case`jump`:return i.jump();case`land`:return i.land(t.speed);case`treeHit`:i.chop();break;case`treeFelled`:i.chop(),i.treeCrack();break;case`blockHit`:i.dig(n6[t.block].drops===`stone`);break;case`blockBroken`:i.breakBlock();break;case`blockPlaced`:if(t.playerId===``)return;i.place();break;case`dodge`:return i.dodge();case`blocked`:i.blocked(t.exact),n&&a.gamepad.rumble(t.exact?.5:.3,90);return;case`cast`:i.cast(t.spell),n&&a.gamepad.rumble(t.spell===`bolt`?.15:.4,70);return;case`spellLearned`:return n?(i.chime([523,698,880,1175]),e.say(fR[t.spell].name,fR[t.spell].effect)):void 0;case`mobHurt`:i.hitMob();break;case`mobDied`:i.mobDied();break;case`mobAttack`:return t.kind===`shark`?i.shark():t.kind===`nessie`?i.roar():i.mobAttack();case`shotFired`:return i.shot();case`shotReturned`:i.hitMob();break;case`shotHit`:return t.kind===`fire`?i.burst():t.kind===`rock`?i.breakBlock():i.hitMob();case`slam`:return i.loudness>.2&&a.gamepad.rumble(.8,250),i.slam();case`playerHurt`:if(i.hurt(),t.lava&&i.sizzle(),!n)return;t.lava&&xe().respawnIn<=0&&e.say(`Láva pálí!`,`drž skok a vyskoč ven`,1.5),e.flashHurt(),a.gamepad.rumble(.7,160);return;case`playerDied`:n&&i.gloom(),n&&t.lava&&e.say(`Shořel jsi v lávě`);return;case`rescued`:i.chime([392,523,659]),n&&e.say(`Zpátky na nohou`,`XP ti zůstaly`,2);return;case`toolNeeded`:return!n||e.saying||Ce()?void 0:e.say(`Meč nekácí ani nekope`,`nástroj si vezmeš do ruky: ${hR[a.device].swap}`,2.5);case`refused`:if(t.doing===`break`&&i.knock(),!n||Ce()&&xe().hand===`weapon`)return;if(t.door)return e.say(`Zamčeno`,`najdi, co dveře otevírá`,2);e.say(t.doing===`build`?`Tady stavět nejde`:`Tohle nejde rozbít`,`patří to k tomu, co postavil vypravěč`,2);break;case`healed`:return i.chime([523,659]);case`crafted`:i.chime([523,659,784]),n&&e.say(lR[t.recipe].name,lR[t.recipe].effect);return;case`learned`:return n?(i.chime([523,659,784,1047]),e.say(`${uR[t.skill].name} ${t.rank} · úroveň ${ne(xe())}`,`${uR[t.skill].effect} · ${aR(ne(xe()))}`,5)):void 0;case`rested`:n&&i.chime([392,523]);return;case`checkpointReached`:return n?(i.chime([587,880]),e.say(`Checkpoint`,`když spadneš, vrátíš se sem`,2)):void 0;case`checkpointEnd`:return n?(i.chime([587,740,880]),e.say(`Trasa zdolána`,``,2)):void 0;case`checkpointLeft`:return n?e.say(`Mimo trať`,`checkpoint už tě nevrací`,2):void 0;case`checkpointReturned`:n&&i.chime([440,330]);return;case`buttonPressed`:i.button(),t.left>0&&e.say(`Tlačítko stisknuto`,`ještě zbývá: ${t.left}`,2.5);break;case`puzzleSolved`:return i.chime([523,659,880]);case`doorOpened`:case`doorClosed`:{let{x:n,z:r}=Te(t.cells[0]);i.loudness=Se(n,r),i.door(),t.type===`doorOpened`&&e.say(`Dveře se otevřely`,t.name,3);return}case`shrineWoken`:return i.gloom(),e.say(`Svatyně se probouzí`,`poraz její strážce`);case`shrineLit`:return i.chime([392,523,659,784]),e.say(`Svatyně svítí`,`+10 XP pro všechny u ní, zdraví doplněno`);case`shrineLost`:return e.say(`Svatyně zase usnula`,`strážci zmizeli, zkus to znovu`);case`bossSpawned`:return di(l.state,L())?(i.gloom(),t.name===void 0?e.say(`Kamenný golem`,`když zvedne ruce, uteč od něj nebo včas uskoč, výskok nepomůže`):t.name===`Loch Nesska`?e.say(t.name,`plav pryč z vody, nebo se braň štítem a úskokem`):e.say(t.name,`rychlé rány a střely zastaví štít, před velkým nápřahem uskoč`)):void 0;case`bossDefeated`:return i.chime([392,523,659,784,1047,1319]),t.name===void 0?e.say(`Golem poražen!`,`Golemův meč, nejsilnější ve hře, držíš v ruce`,6):e.say(`${t.name}: vítězství!`,`zdraví máte doplněné`,6);case`bossGone`:return e.say(t.name===void 0?`Golem zase usnul`:t.name===`Loch Nesska`?`${t.name} se ponořila`:`${t.name} je pryč`,``);case`nightFell`:return i.gloom(),e.say(`Padá noc`,`drž se u ohně a luceren, nebo bojuj o XP`);case`dayBroke`:return i.chime([523,784]),e.say(`Svítá`,``,2);case`chestOpened`:i.dig(!1),n&&e.found(t.loot);break;case`blocksChanged`:d&&Math.random()<.15&&i.dig(!0);return;default:return}n&&d&&a.gamepad.rumble(.35,70)}function z({pick:e,step:t},n){n.hand!==D&&(C=E[n.hand]),D=n.hand;let r=nt.flatMap(({id:e},t)=>n.spells.includes(e)?[_T.length+t]:[]),i=[..._T.keys(),...r];e!==null&&i.includes(e)?C=e:t!==0&&(C=i[rV(i.indexOf(C)+t,i.length)]),E[C<_T.length?`tool`:`weapon`]=C}function et(){ae||(ae=!0,location.reload())}function tt(){return te.update&&!function(e,t,n){return n!==null&&n.ended===null&&e.protocol!==t}(te.update,25,s)?te.update:null}function rt(t){requestAnimationFrame(rt);let n=Math.min(.1,(t-_)/1e3);_=t;let r=a.pollAnyPress();if(T.isOpen)T.steer(a.gamepad.readMenu(n)),a.device=T.device;else if(F.isOpen)F.steer(a.gamepad.readMenu(n));else if(le.isOpen){let e=a.gamepad.readMenu(n);e.erase&&!le.isWriting?de():le.steer(e)}else r?.meaning===`news`&&!(d&&r.device===`gamepad`)?de():!d&&r?.meaning===`camera`&&l.storyteller!==`taken`?(fe(r.device),ye()):r&&!j&&(r.meaning===`figure`||r.meaning===`use`&&!d)?ue(r.device):!d&&r?fe(r.device):r&&(i.unlock(),r.device===`mouse`&&!a.keyboard.locked&&a.keyboard.lock());let f=d?a.device:a.gamepad.connected?`gamepad`:`keyboard`;if(e.setDevice(f),F.setDevice(f),d&&T.isOpen){let e=xe();!A(l.state,e)||e.respawnIn>0?ve(a.device===`gamepad`?`gamepad`:`key`):T.update(e),l.submit({...fD(m,g),slot:C,craft:w}),w=0}else if(d){let r=a.read(n);r.camera&&!ee&&l.storyteller===`you`&&ye(),ee=r.camera,j?(j.update(l.state.world,r,n),l.fly(j.eye),function(t,n,r){let{state:a}=l,o=M.update(t,r),{order:s}=M,c=s&&ti(a.world,n),d=s&&Ca(a,s,c);if(u.foes=s&&d&&{order:s,plan:d,at:c},e.showFoes(M,d,()=>function(e){let t=new dS({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setSize(144,144);let n=new S6(36,1,.1,50),r=e.map(e=>{let r=new x1,i=new eb(0xffffff,2.2);i.position.set(-2,3,-4);let{height:a}=us[e],o=mw[e]??a,s=e===`shark`?.6:o*.52,c=o*1.35+1.15;n.position.set(-c*.42,s+c*.2,-c),n.lookAt(0,s,0);let l=new pw;l.update([{id:1,kind:e,x:0,y:0,z:0,facing:0,health:1,maxHealth:1,action:`idle`,time:.1,speed:0}],[],.016,n),r.add(new u6(0xffffff,8952234,2.4),i,l.group),t.render(r,n);let u=t.domElement.toDataURL();return l.update([],[],0,n),u});return t.dispose(),t.forceContextLoss(),r}(M.kinds)),o===`remove`){let t=function(e,t){let n=B(t.yaw,t.pitch),r=Tr(e.world,t)+1.5,i=null,a=1/0;for(let o of e.adventure.mobs){if(o.health<=0)continue;let{halfWidth:e,height:s}=V(o);for(let c of[.15,.5,.85]){let l={x:o.x-t.x,y:o.y+s*c-t.y,z:o.z-t.z},u=l.x*n.x+l.y*n.y+l.z*n.z;if(u<=0||u-e>r)continue;let d=Math.hypot(l.x-n.x*u,l.y-n.y*u,l.z-n.z*u)-e;d>.35+u*.02||d>=a||(i=o,a=d)}}return i}(a,n);if(!t)return;if(!wa(t))return e.say(`Strážce svatyně odebrat nejde`,`patří k jejímu boji`,2);l.removeFoe(t.id),i.loudness=.6,i.mobDied()}else if(o&&s&&d){if(d.refused)return;l.placeFoes(s,n),i.loudness=1,i.place()}}(r,j.eye,n),be(r.mark||r.markFlying,j.eye,n),l.submit(fD(j.eye.yaw,0))):(function(t){m+=t.turnLeft,g=Math.min(h.maxPitch,Math.max(h.minPitch,g+t.lookUp));let{moveRight:n,moveForward:r,jump:o,sprint:s,dodge:c,block:u}=t;l.submit({moveRight:n,moveForward:r,jump:o,sprint:s,dodge:c,block:u,yaw:m,pitch:g,...function(t){let{state:n}=l,r=xe(),o=t.use&&!O;O=t.use;let s=t.swap&&!k;return k=t.swap,z(t,r),o&&!me(r,l.getPlayers())&&cI(n,r)?.type===`flame`&&(a.keyboard.release(),T.open(xe(),a.device),a.gamepad.ignoreUntilReleased()),{action:t.action,use:t.use,place:t.place,craft:0,hand:s?function(t){if(t.respawnIn>0)return null;if(t.weapon===0)return e.say(`Zatím nemáš žádný meč`,`Kamenný si vyrobíš u ohniště`,2),null;let n=t.hand===`weapon`?`tool`:`weapon`;return i.loudness=1,i.draw(n===`weapon`),n}(r):null}}(t),slot:C})}(r),be(r.mark,function(e,t,n,r){return{...Ee(e,t,n),yaw:n,pitch:r}}(l.state.world,xe(),m,g),n),function(e){let t=a.lookLog.frame(e,m,g,a.padLook);if(!t)return;let n=JSON.stringify({...t,raw:a.keyboard.raw,pad:a.gamepad.name,window:[innerWidth,innerHeight,devicePixelRatio],browser:navigator.userAgent,build:97});console.warn(`The view jumped`,n),l.report(n)}(t))}else l.submit(fD(m,g));(s||d)&&l.advance(n),d&&c?.advance(n),l.drainEvents().forEach(R),j&&!l.flying&&(j=null),P&&(l.storyteller===`taken`&&(P=!1,e.say(`Vypravěč už tu je`,`tenhle svět vypráví někdo jiný, hraješ za postavu`)),l.storyteller===`you`&&(P=!1,T.isOpen&&ve(a.device===`gamepad`?`gamepad`:`key`),j=new ww(u.eye),l.fly(j.eye),M.empty(),N.ignoreUntilReleased())),e.setRole(l.storyteller,j!==null);let{eye:b}=j??{};e.update(l.state,b?{...xe(),x:b.x,z:b.z}:xe(),l.getPlayers(),{slot:C,menuOpen:T.isOpen},b?.yaw??m,n),s?(at(s),it(s)):ce&&(e.setMode(eV[ce.refused]),e.setAlone(tV[ce.refused])),function(e,t,n){let r=(s?s.ended:ce?.refused)===`outdated`;te.tick(e,r);let i=le.isOpen||F.isOpen||T.isOpen?null:tt();a.updateOffered=i!==null;let o=re.progress(i!==null&&a.updateHeld,e);ie.show(i,n,d,o,t,r),o===1&&et()}(t,n,f);let x=d&&!j&&xe().respawnIn<=0;u.render(n,p?m:Math.sin(t/9e3)*.5,g,x,!T.isOpen&&C<_T.length?C:null,b??null);let S=u.eye;e.coverWithLava(x&&l.state.world.get(Math.floor(S.x),Math.floor(S.y),Math.floor(S.z))===X.Lava),function(t){v++;let n=t-y;if(n<1e3)return;let r=Math.round(v*1e3/n),{calls:i,triangles:a}=u.renderer.info.render,c=s?` · ${s.session.playerCount} online · ${s.session.pingMs} ms`:``;e.setStats(`${nB(97)} · ${r} FPS · ${i} draw calls · ${Math.round(a/1e3)}k tris · Q${o.level}${c}`),v=0,y=t,d&&n<2e3&&o.report(r)&&u.setQuality(o.level)}(t)}function it({session:t}){let n=t.getPlayers().filter(({id:e,name:n})=>e!==t.localPlayerId&&n!==``);for(let{id:e,name:t}of n)p&&!oe.has(e)&&se.push(t),oe.set(e,t);for(let e of oe.keys())t.isHere(e)||oe.delete(e);d&&!e.saying&&se.length>0&&e.say(`${se.splice(0).join(`, `)} – právě ve hře`,``,2.5)}function at({connected:t,ended:n,refused:r}){let i=l.getPlayers().filter(({id:e})=>e!==l.localPlayerId).map(({name:e})=>e||`nováček`);e.setMode(i.length===0?`Společný svět – zatím jsi tu sám`:`Společný svět – hrají: ${i.join(`, `)}`),t?e.setNotice(``):n===`replaced`?e.setNotice(`Hra se připojila odjinud, tady skončila`):n===`outdated`?e.setNotice(`Tahle verze hry už nejde dohromady se serverem, obnov ji. Chodit můžeš dál`):r===`ahead`?e.setNotice(`Server má ještě starší verzi hry, připojím se, až ji dostane`):r===`full`?e.setNotice(`Společný svět je plný, připojím se, až se uvolní místo`):e.setNotice(`Spojení vypadlo, připojuji znovu. Chodit můžeš dál`)}a.keyboard.onUnlock(_e),addEventListener(`gamepaddisconnected`,()=>{a.device===`gamepad`&&_e()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&_e()}),addEventListener(`pagehide`,()=>c?.save()),e.setMode(``),e.setAlone(s?null:``),e.setOwnName(t.profile.name),e.onOpenFigure(()=>ue(`mouse`)),e.onOpenNews(de),e.onStoryteller(()=>{fe(`mouse`),ye()}),l.setProfile(t.shown),t.chosen?(e.showOverlay(`start`),I.waiting&&de()):ue(`gamepadInputEmulation`in navigator||a.gamepad.connected?`gamepad`:`key`),requestAnimationFrame(rt)}var rV=(e,t)=>(e%t+t)%t;rd(),async function(){Sy({userAgent:navigator.userAgent,touch:navigator.maxTouchPoints>0,finePointer:matchMedia(`(any-pointer: fine)`).matches,xboxInput:`gamepadInputEmulation`in navigator})&&await fB();let e=new lB,t=new xL;if(EB.has(`solo`)||EB.has(`seed`))return nV(e,t,null);e.showOverlay(`connecting`);let n=new TB(e);nV(e,t,await vL(()=>mL.join(EB.get(`server`),()=>t.shown),e=>n.show(e)))}().catch(e=>{console.error(e),new lB().showError(`Hru se nepodařilo spustit: prohlížeč nepodporuje WebGL 2.`)});