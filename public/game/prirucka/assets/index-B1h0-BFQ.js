const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pictures-PlKbJgmB.js","./objects-CuOv88LJ.js","./preload-helper-Nh8rWyyE.js","./story-DfUX00hj.js"])))=>i.map(i=>d[i]);
import{A as te,B as le,D,E as on,I,L,M as o,O,P,S,T as ee,V as e,a as ne,j,k,l,t as p,u as re,w as ie,x as ae,z}from"./html-BJ2ruTZO.js";import{E,Et as oe,G,H as se,J as ce,M as t,O as _,P as ue,Q as de,S as et,St as tt,Tt as n,U as nt,V as rt,W,X as it,Y as at,Z as ot,_ as st,_t as b,a as ct,b as lt,c as ut,d as dt,dt as x,ft as en,g as tn,gt as nn,h as rn,ht as an,jt as r,l as sn,n as cn,o as ln,p as un,pt as dn,q as er,s,t as tr,u,v,vt as nr,wt as T,xt as rr,yt as h}from"./preload-helper-Nh8rWyyE.js";import{a,c,d as ir,i,l as ar,n as or,o as sr,r as A,s as C,u as cr}from"./story-DfUX00hj.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=ar.map(e=>({kind:e,...c[e]})).filter(({rideable:e,legs:t,machine:n})=>e&&t!==`wheels`&&!n),ur={id:`zvirata`,title:`Zvířata`,html:()=>`
    <p>Přijď ke zvířeti a zmáčkni ${z(`use`)}: ochočíš si ho a půjde s tebou.</p>
    <dl>
      <dt>Ať tu počká</dt><dd>Zmáčkni ${z(`use`)} znovu. Stejně ho zase zavoláš.</dd>
      <dt>Zvíře, na kterém se jezdí</dt><dd>Krátce ${z(`use`)} nasedneš. Když ${z(`use`)} podržíš, počká, nebo zase půjde s tebou.</dd>
      <dt>Kdo čeká</dt><dd>Zůstane poblíž místa, kde jsi mu to řekl(a). Odvést si ho může i kamarád.</dd>
      <dt>Ve vodě</dt><dd>Tam čekat nebude, vezmi ho na břeh.</dd>
    </dl>
    <div class="foes">${lr.map(({kind:e,name:t})=>`<article>${C(`friend:${e}`)}<h4>${t}</h4></article>`).join(``)}</div>`},dr=[{name:`Zahrádka`,hint:`SEBER KRYSTALY A UTEČ DVEŘMI`,need:8,par:60,soil:[`#b07a48`,`#8a5a34`,`#6a4226`],wall:[`#a8b0c0`,`#7c8698`,`#525c70`],back:`#2a1a14`,map:[`===============`,`@......*.......`,`....*.....o.*..`,`..o............`,`.......*.......`,`.*...###....*..`,`.....##...o....`,`...o.....*.....`,`..*............`,`......*...##...`,`..?......###.*.`,`....o.*........`,`.*.........o...`,`.......o.......`,`....*.....*...X`]},{name:`Kamenný svah`,hint:`KAMENY PADAJÍ! NĚKTERÉ ODSTRČÍŠ`,need:13,par:75,soil:[`#a88a5a`,`#7c6440`,`#5a462c`],wall:[`#9aa8a0`,`#6c7c74`,`#45524c`],back:`#201c14`,map:[`===============`,`@....o.o...*...`,`......o..*...o.`,`.*..o.....o..*.`,`...oo..*...o...`,`..*.....####...`,`####.......o.*.`,`.*..o.o..*.....`,`....*.....oo...`,`..o....o....*..`,`.o   *...###...`,`.*.. .o......*.`,`.... ...o.o....`,`.?o. ..*.*..o..`,`.....o.......*X`]},{name:`Pavoučí sklep`,hint:`NA PAVOUKA SHOĎ KÁMEN!`,need:11,par:80,soil:[`#8a6a9a`,`#644a76`,`#473456`],wall:[`#9a9ac8`,`#6a6a9c`,`#444470`],back:`#16101e`,map:[`===============`,`@....*...o..*..`,`...o......oo...`,`.*...o.........`,`...      .*..*.`,`##..####.......`,`.*...o......o..`,`....oo....o....`,`..*.....     s.`,`.......*.###...`,`.o.o.........*.`,`..o...*..o.....`,`. s     .oo.*..`,`.###....    ...`,`.?.*.......*..X`]},{name:`Tma`,hint:`KRYSTALY SVÍTÍ I POTMĚ`,need:13,par:90,dark:!0,soil:[`#5a7a9a`,`#3e5874`,`#2a3e54`],wall:[`#7ac0b0`,`#4c8a80`,`#2c5a54`],back:`#0a1018`,map:[`===============`,`@...o..*.....*.`,`.*....o....o...`,`....*...oo.....`,`.###.....*..*..`,`...o.##.     s.`,`.*........##...`,`.....*.o...*...`,`. s    ....o...`,`...##.....*..*.`,`.*..?..o.......`,`...o......###..`,`.....*..o......`,`.##.....o. s  .`,`..*..*.......*X`]},{name:`Ztracený důl`,hint:`KRTONOŽKA KOPE ZA TEBOU!`,need:18,par:150,soil:[`#c08a4a`,`#946432`,`#6c4620`],wall:[`#d0a878`,`#a07a50`,`#6c5034`],back:`#24140c`,map:[`===============`,`@...*....o...*.`,`..o....*...o...`,`.....##........`,`.*.o.....oo..*.`,`......*........`,`###......####..`,`..*..o.......*.`,`.....oo..*.....`,`.o.......... d.`,`....*..##...*..`,`#cc####..####cc`,`.......*.......`,`..*.o.....o..*.`,`....oo..o......`,`.*......o..*...`,`...###.....##..`,`.d ....*.....*.`,`...*.o....o....`,`..o......oo..?.`,`......*.....*..`,`.*..##.....o...`,`.?......*.....X`]},{name:`Červí doupě`,hint:`SHAZUJ KAMENY NA ČERVA!`,need:0,par:120,soil:[`#a04a5a`,`#763242`,`#52202e`],wall:[`#c89a6a`,`#96683e`,`#644226`],back:`#1a080e`,map:[`===============`,`@...o....o...o.`,`.o....*.....o..`,`...o.....o.....`,`.*....o......*.`,`..o......o.o...`,`....##.##......`,`.o...*....o..o.`,`...o....o......`,`.*.....       .`,`..o...      W .`,`....o...o......`,`.o.....o...o.*.`,`...?.*.....?...`,`..............X`]}],ei=[{name:`Domeček`,sky:[`#1c3f8c`,`#6fc3f0`],hills:[`#3f8f8a`,`#2f7a4a`,`#7fe08a`],wall:[`......rr......`,`....rrrrrr....`,`..rrrr*rrrrr..`,`rrrrrrrrrrrrrr`,`..yyyyyyyyyy..`,`..ycc*yy?ccy..`,`..yccyyyyccy..`,`..yyyynnyyyy..`,`..yyy*nnyyyy..`]},{name:`Muchomůrka`,dragons:1,sky:[`#143a3a`,`#58b58a`],hills:[`#2c6a5a`,`#1d4f3a`,`#a8e06a`],wall:[`...rrrrrrrr...`,`..rrwwrrrrrr..`,`.rrrww*rrwwrr.`,`.rrrrrrrrwwrr.`,`.rr?rwwrrrrrr.`,`....wwwwww....`,`....w?ww*w....`,`....wwwwww....`,`gg..wwwwww..gg`,`g*ggSSSSSSgg*g`]},{name:`Raketa`,dragons:1,sky:[`#1a1040`,`#7a4aa8`],hills:[`#4a3a7a`,`#33265c`,`#c88aff`],wall:[`G.....rr.....G`,`GG...rrrr...GG`,`*G...wwww...G*`,`GG..wwccww..GG`,`G...wc*?cw...G`,`....wwccww....`,`....wwwwww....`,`..rrwwwwwwrr..`,`.rrrwwBBwwrrr.`,`.rr.SS*?SS.rr.`,`....oyyyyo....`,`.....oyyo.....`]},{name:`Duch`,sway:9,dragons:2,sky:[`#0b1530`,`#3a5a8c`],hills:[`#2a3f66`,`#1c2c4c`,`#8ab8e0`],wall:[`....wwwwww....`,`..wwwwwwwwww..`,`.wwwwwwwwwwww.`,`.wwbbwwwwbbww.`,`.wwb*wwwwb*ww.`,`.wwwwwBBwwwww.`,`.ww?SSSSSS?ww.`,`.wwwSG**GSwww.`,`.wwwSSSSSSwww.`,`.wwwwwwwwwwww.`,`.ww.www.www.w.`]},{name:`Hrad`,dragons:2,sky:[`#3a1430`,`#e0805a`],hills:[`#7a3a5a`,`#5a2444`,`#ffb07a`],wall:[`S.S.S....S.S.S`,`SSSSS....SSSSS`,`SvvvS.II.SvvvS`,`Sv*vSSSSSSv*vS`,`SvvvSvvvvSvvvS`,`SvvvSv?BvSvvvS`,`S?vvSvvvvSvv?S`,`vvvvvvnnvvvvvv`,`vBvvvn**nvvvBv`,`vvvvvnnnnvvvvv`,`III........III`]},{name:`Dračí sluj`,boss:!0,sky:[`#14060c`,`#7a2418`],hills:[`#4a1a18`,`#2c0e10`,`#ff7a2e`],wall:[`..............`,`..............`,`..............`,`..............`,`..............`,`..............`,`GG..BB..BB..GG`,`?oooooooooooo?`,`oorrrrrrrrrroo`]}],ti=[{name:`Ranní pečivo`,boss:`donut`,sky:`#070a1c`,stars:[`#2b3560`,`#46548c`,`#8fa0d8`],ground:[`#39b8a0`,`#1d7f78`,`#2a9a8c`],waves:[{rows:[`.rrrrrr.`,`..rrrr..`],shots:3.2,sway:.6},{rows:[`rr....rr`,`.rr..rr.`,`..rrrr..`],shots:2.3},{rows:[`.d.dd.d.`,`rrrrrrrr`,`.rr..rr.`],shots:2.2,dives:3.4}]},{name:`Cukrová bouře`,boss:`teapot`,sky:`#1a0b24`,stars:[`#4a2a5c`,`#7c4a8c`,`#e0a8e8`],ground:[`#ff9fd0`,`#b8508c`,`#d86aa8`],waves:[{rows:[`..dddd..`,`.d....d.`,`..dddd..`],dives:1.9,sway:1},{rain:24,rainEvery:1.05},{rows:[`.rr..rr.`,`e..rr..e`,`.rr..rr.`],dives:3,shots:2},{rows:[`.e.ee.e.`,`rrrrrrrr`,`.d.dd.d.`],dives:1.9,shots:2.4}]},{name:`Kávová mlha`,boss:`toaster`,sky:`#150d08`,stars:[`#4a3222`,`#7a563a`,`#d8b48c`],ground:[`#d89a5a`,`#7a4a2a`,`#9c6236`],waves:[{rows:[`.c.cc.c.`,`rrrrrrrr`],shots:1.6},{rows:[`c.c..c.c`,`.eeeeee.`,`..c..c..`],shots:1.7,dives:2.6},{rows:[`rrr..rrr`,`...cc...`,`rrr..rrr`],shots:1.1,sway:1.2},{rows:[`.cccccc.`,`d.d..d.d`,`.ee..ee.`],shots:1.6,dives:2.1,carriers:2}]},{name:`Velká hostina`,boss:`cake`,sky:`#060f1c`,stars:[`#24486a`,`#3f7aa8`,`#b8ecff`],ground:[`#ffe08a`,`#c98a2a`,`#e8ac44`],waves:[{rows:[`.dddddd.`,`c......c`,`rrrrrrrr`],shots:1.9,dives:2.3,carriers:2},{rows:[`..c..c..`],shots:2.4,rain:26,rainEvery:.95},{rows:[`e.e..e.e`,`.dddddd.`,`r.r..r.r`],shots:2,dives:1.7},{rows:[`cc.ee.cc`,`dd.cc.dd`,`eerrrree`],shots:1.5,dives:1.9,sway:1.1,carriers:2}]}],ni={donut:{name:`Velká kobliha`,health:30,points:500,halfWidth:20,halfHeight:15},teapot:{name:`Paní Konvice`,health:38,points:800,halfWidth:21,halfHeight:14},toaster:{name:`Pan Toustovač`,health:60,points:1100,halfWidth:20,halfHeight:14},cake:{name:`Narozeninový dort`,health:72,points:1500,halfWidth:22,halfHeight:20}},ri={id:`automaty`,title:`Hrací automaty`,html:()=>`
    <p>Stojí ve vstupní hale lodi Kometa ve vesmírném světě, na kompasu mají 🕹️.</p>
    <p>Hraješ sám a ostatní hrají dál. Kdo na tebe zaútočí, hru ukončí, body ti zůstanou.</p>
    <div class="cards"><article data-of="rolls">${C(`machine:rolls`)}<h4>${A.rolls.name}</h4>
      <p>Šipky létají, mezerník střílí. Esc je pauza a podruhé konec.</p>
      <p>Chytej bubliny: silnější střelba vydrží 14 vteřin, štít jeden zásah, srdíčko přidá život.</p>
      <footer>${ti.map(({name:e,boss:t},n)=>`${n+1}. ${e}: ${ni[t].name}`).join(` · `)}</footer></article>
      <article data-of="hedgehog">${C(`machine:hedgehog`)}<h4>${A.hedgehog.name}</h4>
      <p>Šipky běhají s muchomůrkou, mezerník vypustí ježka. Kolo končí poslední osvobozenou hvězdou.</p>
      <p>Z kraje klobouku ježek odletí šikmo, z prostředka rovně. Srdíčko stojí jen jeho pád.</p>
      <footer>${ei.map(({name:e},t)=>`${t+1}. ${e}`).join(` · `)}</footer></article>
      <article data-of="badger">${C(`machine:badger`)}<h4>${A.badger.name}</h4>
      <p>Šipky chodí a kopou, mezerník položí bombu. Dost krystalů otevře dveře.</p>
      <p>Podkopaný kámen se zatřese a spadne. Uhni do strany, nebo ho shoď na pavouka.</p>
      <p>Bomba rozbije kameny a popraskanou zeď, jezevci a krystalům neublíží. Sama se doplní.</p>
      <footer>${dr.map(({name:e},t)=>`${t+1}. ${e}`).join(` · `)}</footer></article></div>`},M={bat:`Netopýr`,bomber:`Výbušník`,spider:`Pavouk`,archer:`Lučištník`,bigslime:`Velký sliz`,boar:`Kanec`,burrower:`Hrabavec`,mimic:`Mimik`,bearer:`Štítonoš`,healer:`Léčitel`,mage:`Čaroděj`,hound:`Ohnivý pes`,slime:`Sliz`,husk:`Nemrtvý`,wisp:`Bludička`,spitter:`Plivač`,knight:`Rytíř`,drake:`Dráček`,golem:`Golem`,dragon:`Velký drak`,drone:`Dron`,guard:`Strážník`,robodog:`Robopes`,turret:`Střílna`,mender:`Opravář`,warden:`Těžkooděnec`,sniper:`Odstřelovač`,shark:`Žralok`,nessie:`Nesska`,king:`Král kostlivců`,harpy:`Ledová harpyje`,beetle:`Obří brouk`,shaman:`Šaman`,shadow:`Stín`,frostknight:`Ledový rytíř`,queen:`Pavoučí královna`,titan:`Lávový titán`},ii={0:`mírný`,1:`lehký`,2:`normální`,3:`těžký`},ai=({health:e,blow:t})=>[oi(e),typeof t==`number`?`${Math.round(t*100)} %`:oi(t)],oi=([e,t])=>e===t?e.toLocaleString(`cs`):`${e.toLocaleString(`cs`)}–${t.toLocaleString(`cs`)}`,si=[[`slime`,`husk`,`wisp`,`bat`,`bomber`,`spider`,`archer`,`bigslime`],[`boar`,`spitter`,`knight`,`drake`,`burrower`,`mimic`,`bearer`,`healer`,`mage`,`hound`],[`drone`,`guard`,`robodog`,`turret`,`mender`,`warden`,`sniper`],[`beetle`,`shaman`,`shadow`,`frostknight`],[`harpy`,`king`,`queen`,`titan`,`golem`,`dragon`,`shark`,`nessie`]],ci=[`Lehčí nepřátelé`,`Těžší nepřátelé`,`Roboti`,`Silní nepřátelé`,`Bossové a moře`],li={shark:_.shark.bite,nessie:_.nessie.whip},ui={front:`bij ho zezadu`,shell:`nech ho narazit do zdi`,helpers:`nejdřív poraz pomocníky`,height:`vrať jí střelu`,shade:`bij ho, když útočí`,shield:`obejdi ho zezadu`,ice:`vrať mu ledovou střelu`,spent:`bij ho hned po útoku`},di=(e,t)=>`<span class="hearts">${o(lt[e][t].health)}×</span> <span class="blow">${o(lt[e][t].damage)}×</span>`,ea=si.map((e,t)=>({title:ci[t],isFriendly:!1,beings:e.map(e=>({kind:e}))})).filter(({title:e})=>e!==`Roboti`),ta={id:`nepratele`,title:`Přehled nepřátel`,html:()=>`
    <p class="legend"><span class="hearts">zdraví</span> <span class="blow">jedna rána</span> <span class="how">jak na něj, jinak projde jen ${un(100)} %</span></p>
    ${ea.map(({title:e,beings:t})=>`<h3>${e}</h3><div class="foes">${t.map(({kind:e})=>function(e){let{health:t,damage:n}=E({kind:e}),[r,I]=ai({health:t,blow:li[e]??n}),L=et({kind:e})?.ward;return`<article>${C(`foe:${e}`)}<h4>${M[e]}</h4>
    <footer><span class="hearts">${r}</span><span class="blow">${I}</span></footer>
    ${L?`<p class="how">${ui[L]}</p>`:``}</article>`}(e)).join(``)}</div>`).join(``)}
    <h3>Barva říká, jak je silný</h3>
    <table class="strengths">
      <tr><th></th><td>běžný</td><td>silný a boss</td></tr>
      ${tn.map(e=>`<tr><th><i class="dot" style="background:${sr(st[e])}"></i>${ii[e]}</th><td>${di(`common`,e)}</td><td>${di(`boss`,e)}</td></tr>`).join(``)}
    </table>`},na=e=>`${Math.round(e*100)} %`,ra={id:`hranice`,title:`Hranice světa`,html:()=>`
    <svg class="map" viewBox="0 0 400 220" role="img" aria-label="Mapa: moře končí kousek za ostrovy">
      <rect width="400" height="220" rx="10" class="beyond"/>
      <rect x="40" y="28" width="320" height="164" class="sea"/>
      <rect x="40" y="28" width="320" height="164" class="wall"/>
      <rect x="85" y="68" width="230" height="84" class="built"/>
      <path class="sand" d="M85 92h20V76h60v10h20v42h-16v14h-58v-12H85z"/><path class="grass" d="M95 98h20V84h42v10h20v28h-16v12h-46v-12H95z"/>
      <path class="sand" d="M245 76h54v16h16v44h-22v16h-50v-24h-14V96h16z"/><path class="grass" d="M253 84h38v16h16v28h-22v16h-34v-24h-14v-16h16z"/>
      <path class="bridge" d="M177 106h64v6h-64z"/>
      <path class="gap" d="M316 110h43"/><text x="337" y="103">25</text>
      <text x="200" y="20">neviditelná zeď</text><text x="200" y="63">vše, co je postavené</text><text x="200" y="212">dál se plavat ani plout nedá</text>
    </svg>
    <p>Co postavíš nad hladinu, to moře zvětší.</p>
    <div class="chips">
      <span><b>768 × 768</b> bloků nejvíc</span><span><b>64</b> na výšku</span><span><b>${en.full}</b> bloků vidíš</span>
    </div>
    <h3>Zavřená oblast</h3>
    <svg class="map" viewBox="0 0 400 140" role="img" aria-label="Řez zemí: mřížka zavřené oblasti vede od podloží až do nebe, končí o ni tunel i schody">
      <rect width="400" height="140" rx="10" class="sky"/>
      <path class="rock" d="M0 76h400v54a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10z"/><path class="grass" d="M0 70h400v10H0z"/>
      <path class="tunnel" d="M60 70h16v28h124v16H60z"/><path class="bridge" d="M128 60h12V48h12V36h12V24h36v10h-24v12h-12v12h-12v12h-24z"/>
      <path class="grid" d="M200 0v140M212 0v140M224 0v140${Array.from({length:11},(e,t)=>`M200 ${10+t*12}h24`).join(``)}"/>
      <text x="60" y="36">tady hraješ</text><text x="310" y="36">další oblast, zatím zavřená</text>
    </svg>
    <p>V příběhu se další oblast otevře až s její bránou. Podkopat, přelézt ani obeplout ji nejde.</p>
    <p>Co k otevření chybí, ti řekne sama brána: stačí k ní přijít.</p>
    <h3>V moři nejsi sám</h3>
    <div class="chips big">
      <span>${C(`foe:shark`)}<b>Žralok</b> po ${_.shark.first.join(`–`)} s ve vodě, kousne za ${na(_.shark.bite)} zdraví</span>
      <span>${C(`foe:nessie`)}<b>Nesska</b> po ${_.nessie.after} s ve vodě, rána za ${na(_.nessie.whip)} zdraví</span>
    </div>`},ia=ar.filter(e=>c[e].legs===`wheels`).map(e=>({kind:e,...c[e]})),aa=Math.max(...ia.map(({speed:e})=>e)),N=e=>e.toLocaleString(`cs`,{maximumFractionDigits:1}),oa={id:`auta`,title:`Auta a lodě`,html:()=>`
    <p>Nasedni a jeď, krmit ani ochočit je netřeba. Kde vystoupíš, tam auto počká.</p>
    <p class="legend"><i class="dot" style="background:${i.stamina}"></i>kolikrát rychleji než chůzí</p>
    <div class="foes">${ia.map(({kind:e,name:t,speed:n,rideable:r})=>`<article>${C(`friend:${e}`)}<h4>${t}</h4>
      ${a(n/aa,i.stamina,`${N(n/x.walkSpeed)}×`)}<small>výskok: ${N(r)}</small></article>`).join(``)}</div>
    <dl>${Object.values(ee).map(({name:e,speed:t})=>`<dt>${e}</dt><dd>${N(t/x.walkSpeed)}× rychleji než chůzí, sedí v ní ${ie.seats} hráči.</dd>`).join(``)}</dl>`};function sa(e,t=``){let n=e===`walk`?I.slice(0,4):I.slice(6,10);if(n.every((e,t)=>le[e]===L[I[t+6]]))return`šipky`;let r=n.map(z);return r.join(r.some(({length:e})=>e>1)?` `:t)}var ca={id:`ovladani`,title:`Ovládání`,html:()=>`
    <div class="chips">${[[sa(`walk`,` `),`chůze`],[`2× ${z(`forward`)}`,`běh, druhé ${z(`forward`)} drž`],[`myš nebo ${sa(`look`)}`,`rozhlížení`],[z(`jump`),`skok, i z vody na břeh`],[z(`action`),`bít, kácet, kopat`],[z(`use`),`použít: truhla, ohniště, lidé`],[z(`swap`),`zbraň nebo nástroj`],[`držet ${z(`block`)}`,`štít`],[z(`dodge`),`úskok`],[`držet ${z(`jump`)}`,`přeskočit filmovou scénu`],[z(`place`),`stavět nebo kouzlit`],[`Esc`,`menu`]].map(([e,t])=>`<span><b>${e}</b> ${t}</span>`).join(``)}</div>
    <p>Všechno i s ovladačem: ve hře Esc, Nastavení, Ovládání.</p>
    <p>Klávesy si změníš tamtéž pod <b>Klávesy</b>. Tady vidíš ty svoje.</p>
    <p>Vidíš ve hře kurzor? Zatlač s ním ke kraji okna a kamera se otočí dál.</p>`},la=16,ua={exact:.2,grace:.2,rest:.45,broken:1.5,speed:.5},f={full:3,rest:1,perSecond:1.5,run:.5,runRest:.05,runsAgain:1,fullPerRank:1,fasterPerRank:.25},F=({skills:e})=>f.full+f.fullPerRank*Math.floor(nr(e.fitness)),da=({skills:e})=>1+f.fasterPerRank*nr(e.fitness);en.gone+5+8+8,[...new Set([n.Grass,n.PinkGrass,n.AlienGrass,n.MoonDust,n.AlienRock,n.Dirt,n.Stone,n.Snow]),n.DarkRock,n.MossyRock,n.Sand];var d=6,eo={alone:.8,byFire:6},to=7,w=(e,t,n)=>`<circle r="${e*to}" class="${t}"/><text y="${-e*to+11}">${n}</text>`,no={id:`smrt`,title:`Smrt a ohniště`,html:()=>`
    <div class="fate">
      <article><h3>Kamarád je do 30 bloků</h3><p>má 12 s, aby tě ${o(ot)} s zvedal</p><b class="yes">${it*100} % zdraví, nic neztratíš</b></article>
      <article><h3>Nikdo nepomůže</h3><p>za 4 s vstaneš u svého posledního ohniště, jinak na startu</p><b class="no">−50 % neutracených XP</b></article>
    </div>
    <p>Výbava, suroviny i úroveň zůstanou a 3 s tě nic nezraní.</p>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Ohniště shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        ${w(13,`peace`,`13 klid`)}${w(d,`warm`,`${d} léčí`)}${w(4,`craft`,`4 výroba`)}
      </svg>
      <div>
        ${C(`block:15`)}
        <dl>
          <dt>Návrat</dt><dd>stačí k ohni přijít do 6 bloků; když je nepřítel do ${la} bloků od ohně, uloží se, až když padne</dd>
          <dt>Klid</dt><dd>do 13 bloků se neobjeví potulní (u lucerny do 8)</dd>
          <dt>Léčení u ohně</dt><dd>${o(eo.byFire)} zdraví za vteřinu</dd>
          <dt>V posteli a na gauči</dt><dd>stejně jako u ohně, když není nepřítel do 16 bloků</dd>
          <dt>Léčení jinde</dt><dd>${o(eo.alone)} za vteřinu</dd>
          <dt>Začne</dt><dd>${ue.calm.usual} s po poslední ráně</dd>
        </dl>
      </div>
    </div>`},ro=Object.keys(ir).map(e=>({kind:e,...ir[e]})),io=ro.filter(({flight:e})=>e),ao=ro.filter(({gives:e})=>e),oo=Math.max(...io.map(({speed:e})=>e)),R=e=>cr({}).find(t=>t.id===e),so={id:`letani`,title:`Létání`,html:()=>`
    <p>Létá se jen ve volných světech a jen na tom, co v nich stojí. Sám létat neumíš.</p>
    <dl>
      <dt>Nahoru</dt><dd>Nasedni a drž ${z(`jump`)}. Strop je ${de.ceiling} bloků nad zemí.</dd>
      <dt>Dolů</dt><dd>Pusť ${z(`jump`)} a kloužeš k zemi.</dd>
      <dt>Došel let</dt><dd>Pomalu se sneseš. Spadnout ani se zranit nejde.</dd>
      <dt>Čím se létá</dt><dd>Stačí to mít v batohu, při vzletu se to vezme samo.</dd>
      <dt>Kam to nejde</dt><dd>Přes zavřenou hranici, do míst bez létání a za okraj mapy.</dd>
      <dt>Závody a hry</dt><dd>Křídla jsou složená, jede se jen po zemi.</dd>
      <dt>Zásah ve vzduchu</dt><dd>Nebere zdraví, jen tě na chvíli pošle níž.</dd>
    </dl>
    <p class="legend"><i class="dot" style="background:${i.stamina}"></i>kolikrát rychleji než chůzí</p>
    <div class="foes">${io.map(({kind:e,name:t,speed:n,flight:r})=>`<article>${C(`friend:${e}`)}<h4>${t}</h4>
      ${a(n/oo,i.stamina,`${(n/x.walkSpeed).toLocaleString(`cs`,{maximumFractionDigits:1})}×`)}<small>${R(r.on).icon} ${R(r.on).name} = ${r.seconds} s</small></article>`).join(``)}
    ${ao.map(({kind:e,name:t,gives:n})=>`<article>${C(`friend:${e}`)}<h4>${t}</h4><small>tady si vezmeš: ${R(n).icon} ${R(n).name}</small></article>`).join(``)}</div>`},co=[{of:`foe:husk`,name:`Potulný`,who:`ve dne slizy, v noci i nemrtví a bludičky`,rings:[{radius:v.husk.sight,is:`sees`,label:`${v.husk.sight} všimne si tě`},{radius:48,is:`gone`,label:`48 zmizí`}],facts:[[`Jde za tebou`,`dokud jsi do 48 bloků`],[`Vrátí se domů`,`domov nemá`,`no`],[`Uzdraví se`,`ne`,`no`],[`Přijdou noví`,`ano, kolem tebe 3, v noci až 7`,`yes`]]},{of:`foe:wisp`,name:`Noční v příběhu`,who:`slabý, chodí tam, kde už jste vyhráli`,rings:[{radius:v.wisp.sight,is:`sees`,label:`${v.wisp.sight} všimne si tě`},{radius:40,is:`gone`,label:`40 tak blízko žijícím hlídačům nepřijde`}],facts:[[`Jde za tebou`,`dokud jsi do 48 bloků`],[`Zmizí ráno`,`ano`,`yes`],[`Přijdou noví`,`celou noc, nejvýš 2 kolem tebe, za kamaráda o 1 víc`,`yes`],[`Počítá se do úkolů`,`ne, a zkušeností dá jen čtvrtinu`,`no`]]},{of:`foe:knight`,name:`Hlídač místa`,who:`má svoje území`,rings:[{radius:14,is:`home`,label:`území`},{radius:28,is:`sees`,label:`+14 vidí tě`},{radius:34,is:`follows`,label:`+20 dojde`}],facts:[[`Jde za tebou`,`20 bloků za kraj území`],[`Vrátí se domů`,`když tě 6 s nevidí; cestou ho nezraníš`,`yes`],[`Uzdraví se`,`ne, rány mu zůstanou`,`no`],[`Přijdou noví`,`ne`,`no`]]},{of:`foe:archer`,name:`Strážce truhly`,who:`dokud stojí, truhla je zamčená`,rings:[{radius:12,is:`home`,label:`12 obchází`},{radius:21,is:`follows`,label:`21 útočí`}],facts:[[`Jde za tebou`,`21 bloků od truhly`],[`Vrátí se domů`,`hned, jak odejdeš dál`,`yes`],[`Uzdraví se`,`ne`,`no`],[`Přijdou noví`,`ne`,`no`]]},{of:`foe:king`,name:`Boss`,who:`jméno a zdraví má nahoře na obrazovce`,rings:[{radius:14,is:`home`,label:`aréna`},{radius:28,is:`sees`,label:`+14 střílí`}],facts:[[`Jde za tebou`,`jen po kraj arény`],[`Vrátí se domů`,`ano, doprostřed`,`yes`],[`Uzdraví se`,`celý, když padnou všichni do 60 bloků`,`yes`],[`Přijdou noví`,`ne; golema u oltáře zavoláš znovu za 20 XP`,`no`]]}];function lo({rings:e}){let t=92/Math.max(...e.map(({radius:e})=>e)),n=e.some(({is:e})=>e===`home`),r=Math.max(...e.filter(({is:e})=>e!==`gone`).map(({radius:e})=>e))*t;return`<svg viewBox="-100 -100 200 200" role="img" aria-label="Pohled shora">
    <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
    ${[...e].sort((e,t)=>t.radius-e.radius).map(({radius:e,is:n})=>`<circle r="${e*t}" class="${n}"/>`).join(``)}
    ${n?`<path class="way" d="M${-r*.72} ${r*.5}Q${-r*.55} ${r*.05} -13 3"/><path class="tip" d="M-9 2l-9-4 1 9z"/>`:``}
    <rect x="-7" y="-7" width="14" height="14" rx="2" class="foe"/>
    <rect x="${r*.62-5}" y="${r*.45-5}" width="10" height="10" rx="2" class="you"/>
    ${e.map(({radius:e,label:n})=>`<text y="${-e*t+10}">${n}</text>`).join(``)}
  </svg>`}var uo=([e,t,n])=>`<dt>${e}</dt><dd${n?` class="${n}"`:``}>${t}</dd>`,es={id:`chovani`,title:`Jak se chovají nepřátelé`,html:()=>`
    <p class="legend"><i class="foe"></i>nepřítel <i class="you"></i>ty <i class="home"></i>jeho místo <i class="sees"></i>kde tě vidí <i class="follows"></i>kam až dojde</p>
    <div class="cards wide">${co.map(e=>`
      <article>
        <header>${C(e.of)}<div><h3>${e.name}</h3><p>${e.who}</p></div></header>
        ${lo(e)}
        <dl>${e.facts.map(uo).join(``)}</dl>
      </article>`).join(``)}
    </div>
    <p>Čísla jsou bloky. Kdo žádné území nemá, jde za nejbližším hráčem odkudkoli.</p>`},m=e=>`zásah ${b[e]} (rukama ${b[0]})`,B=e=>{let{damage:t,wait:n,burst:r=null}={burst:null,...ln[e]};return`zásah ${o(t)}, ${r?`dávky po ${r.shots}`:`${Math.round(1/n)} ${1/n<4.5?`rány`:`ran`} za sekundu`}`};D.rifle,B(`rifle`),D.golemBlade,m(3),D.fireSword,m(4);var V=e=>{let{through:t,holds:n}=l[e],r=String(Math.round(n/l[0].holds*10)/10).replace(`.`,`,`);return`${t>0?`pustí ${Math.round(t*100)} % rány`:`nepustí nic`}, vydrží ${r}× déle`},ts={stoneSword:{name:D.stoneSword,effect:m(1)},pick:{name:`Krumpáč`,effect:`kope a kácí o polovinu rychleji`},woodArmor:{name:`Dřevěná zbroj`,effect:`o čtvrtinu menší zranění`},runeSword:{name:D.runeSword,effect:m(2)},stoneArmor:{name:`Kamenná zbroj`,effect:`poloviční zranění`},pistol:{name:D.pistol,effect:B(`pistol`)},drill:{name:D.drill,effect:`kope a kácí o polovinu rychleji`},vest:{name:`Pracovní vesta`,effect:`o čtvrtinu menší zranění`},smg:{name:D.smg,effect:B(`smg`)},plates:{name:`Pancéřová vesta`,effect:`poloviční zranění`},fieldShield:{name:`Energetický štít`,effect:V(1)},heavyShield:{name:`Těžký štít`,effect:V(2)},ironShield:{name:`Kovaný štít`,effect:V(1)},runeShield:{name:`Runový štít`,effect:V(2)}},ns={bolt:e=>`zásah ${e(`least`,`most`)}`,frost:e=>`zásah ${e(`least`,`most`)}, běžného nepřítele chvíli zpomalí`,heal:e=>`kamarádovi přidá ${e(`friend`)} životů, bez něj tobě ${e(`self`)}`,wave:e=>`zásah ${e(`least`,`most`)} do ${e(`radius`)} bloků kolem tebe, odhodí a smete střely`},rs={...ns,bolt:e=>`zásah ${e(`least`,`most`)} všem do ${e(`radius`)} bloků, přehodíš jím i zeď`,frost:e=>`zásah ${e(`least`,`most`)} do ${e(`radius`)} bloků, běžné nepřátele zpomalí a přeruší jim střelbu`};function is(e,t,n=t,r={}){let I=cn(r).spells.find(t=>t.id===e),L=[...new Set([t,n])].map(e=>u(I,e));return(r.gear===`guns`?rs:ns)[e]((...e)=>L.map(t=>e.map(e=>o(t[e])).join(`–`)).join(` → `))}var as={health:`Výdrž`,strength:`Síla`,fitness:`Kondice`,gathering:`Sběr`,recovery:`Hojení`};t.king.name,t.harpy.name,t.queen.name,t.titan.name;var H=({cost:{stone:e=0,wood:t=0,soil:n=0}})=>e+t+n,os=({cost:{essence:e=0}})=>e,ss=(e=an)=>e.toSorted((e,t)=>os(e)-os(t)||H(e)-H(t)),cs=({cost:{essence:e},from:t})=>[...e?[`${e} XP`]:[],...t?[`úroveň ${t}`]:[]],ls={weapon:e=>`held:${nn[e-1]}`,pick:()=>`held:pick`,armor:e=>`armor:${e}`,shield:e=>`shield:${e}`},us={soil:`stavění`,planks:`stavění`,brick:`stavění`,lantern:`do 8 bloků nepřijdou potulní`,flame:`léčí do ${d} bloků, tady vstaneš`,brew:`vrátí 45 zdraví`},ds=[`stone`,`wood`,`soil`],ec={id:`vybava`,title:`Výbava`,html:()=>`
    <p class="legend">${[`wood`,`stone`,`soil`,`essence`].map(e=>`<i class="dot" style="background:${O[e]}"></i>${k[e]}`).join(` `)}</p>
    <h3>Postup od nejlevnější, do 4 bloků od ohniště</h3>
    <ol class="ladder">${ss().map((e,t,n)=>function(e,t){let{id:n,gear:r,level:I,cost:L}=e,o=ds.filter(e=>L[e]);return`
    <li data-of="${n}">${C(ls[r](I))}
      <div><h4>${ts[n].name}</h4><p>${ts[n].effect}</p></div>
      <div class="price"><span class="bar">${o.map(e=>`<i style="width:${L[e]/t*100}%;background:${O[e]}"></i>`).join(``)}</span>
        ${o.map(e=>p({[e]:L[e]})).join(` `)}</div>
      <div class="needs">${cs(e).map(e=>`<b>+ ${e}</b>`).join(` `)}</div></li>`}(e,Math.max(...n.map(H)))).join(``)}
    </ol>
    <p>Lepší meč, zbroj a štít jdou vyrobit až po těch předchozích.</p>
    <h3>Postavíš nebo vypiješ kdekoli</h3>
    <div class="chips">${ne.map(({id:e,block:t,cost:n})=>`
      <span data-of="${e}">${t===null?``:C(`block:${t}`)}<b>${te[e]}</b> ${us[e]} ${p(n)}</span>`).join(``)}
    </div>`},tc={[n.Grass]:`Tráva`,[n.Dirt]:`Hlína`,[n.Stone]:`Kámen`,[n.Sand]:`Písek`,[n.Snow]:`Sníh`,[n.Brick]:`Cihly`,[n.Bedrock]:`Skalní podloží`,[n.Log]:`Kmen`,[n.Leaves]:`Listí`,[n.Pine]:`Jehličí`,[n.Birch]:`Březový kmen`,[n.BirchLeaves]:`Březové listí`,[n.Planks]:`Prkna`,[n.Lantern]:`Lucerna`,[n.Flame]:`Ohniště`,[n.Shrine]:`Svatyně`,[n.ShrineLit]:`Rozsvícená svatyně`,[n.Altar]:`Oltář`,[n.Door]:`Dveře hádanky`,[n.BlackStone]:`Černý kámen`,[n.Water]:`Voda`,[n.Fire]:`Oheň`,[n.Rail]:`Koleje`,[n.DiamondOre]:`Diamantová ruda`,[n.Lava]:`Láva`,[n.Cobblestone]:`Dlažba`,[n.MossyStone]:`Mechový kámen`,[n.Marble]:`Mramor`,[n.Plaster]:`Omítka`,[n.DarkPlanks]:`Tmavá prkna`,[n.RoofRed]:`Červené tašky`,[n.RoofSlate]:`Břidlice`,[n.Thatch]:`Došky`,[n.Gold]:`Zlato`,[n.Window]:`Okno`,[n.ClothRed]:`Červená látka`,[n.ClothBlue]:`Modrá látka`,[n.PinkGrass]:`Růžová tráva`,[n.PinkStone]:`Růžový kámen`,[n.PinkBrick]:`Růžové cihly`,[n.PinkSand]:`Růžový písek`,[n.PinkPlanks]:`Růžová prkna`,[n.SakuraLeaves]:`Květy sakury`,[n.ClothPink]:`Růžová látka`,[n.Clay]:`Antuka`,[n.Hull]:`Bílý plát`,[n.DarkHull]:`Tmavý plát`,[n.Deck]:`Kovová podlaha`,[n.Hazard]:`Výstražné pruhy`,[n.LightPanel]:`Světelný panel`,[n.NeonBlue]:`Modrý neon`,[n.NeonPink]:`Růžový neon`,[n.NeonGreen]:`Zelený neon`,[n.Screen]:`Obrazovka`,[n.Glass]:`Sklo`,[n.Pipes]:`Potrubí`,[n.AlienGrass]:`Cizí tráva`,[n.AlienRock]:`Cizí skála`,[n.MoonDust]:`Měsíční prach`,[n.Crystal]:`Krystal`,[n.PinkCrystal]:`Růžový krystal`,[n.MushroomCap]:`Klobouk houby`,[n.GlowLeaves]:`Svítící listí`,[n.OwnPlanks]:`Tvoje prkna`,[n.OwnBrick]:`Tvoje cihly`,[n.OwnLantern]:`Tvoje lucerna`,[n.OwnFlame]:`Tvoje ohniště`,[n.Beam]:`Trám`,[n.CutStone]:`Tesaný kámen`,[n.DarkRock]:`Tmavá skála`,[n.MossyRock]:`Skála s mechem`,[n.Hedge]:`Živý plot`,[n.SnowBrick]:`Sněhové cihly`},nc={oak:`Dub`,pine:`Jehličnan`,birch:`Bříza`,sakura:`Sakura`,mushroom:`Obří houba`,alien:`Cizí strom`},rc=Object.keys(tc).map(Number),ic=e=>oe(e)?1/0:T[e].hits,ac=[...new Set(rc.map(ic))].sort((e,t)=>e-t),oc=(e,t)=>`${o(e*dn.duration/ce({hand:`tool`,pick:t,xp:0}),{maximumFractionDigits:1})} s`,sc=e=>`${e} ${e===1?`úder`:e<5?`údery`:`úderů`}`,U=e=>`<i class="dot" style="background:${O[e]}" title="${k[e]}"></i>`,cc=e=>`
  <section class="hits${e===1/0?` never`:``}">
    <h3>${e===1/0?`Rozbít nejde`:`<span class="pips">${`<i></i>`.repeat(e)}</span> ${sc(e)} <small>${C(`held:axe`)} ${oc(e,0)} ${C(`held:pick`)} ${oc(e,1)}</small>`}</h3>
    <div class="blocks">${rc.filter(t=>ic(t)===e).map(t=>`
      <span>${C(`block:${t}`,T[t].color)}${tc[t]}${e===1/0?``:U(T[t].drops)}</span>`).join(``)}
    </div>
  </section>`,lc={id:`materialy`,title:`Materiály`,html:()=>`
    <p class="legend">Z bloku padá: ${[`wood`,`stone`,`soil`,`diamond`].map(e=>`${U(e)}${k[e]}`).join(` `)}</p>
    <p>Přírodu můžeš kopat, stavby světa drží. Co postaví hráč, jde rozbít vždycky.</p>
    <p>Suroviny i věci jdou vyhodit z batohu (<b>I</b>). Na zemi si je vezme, kdo přijde první. XP ne.</p>
    ${ac.map(cc).join(``)}
    <h3>Stromy</h3>
    <div class="chips">${Object.keys(P).map(e=>`
      <span data-of="${e}"><b>${nc[e]}</b> ${sc(P[e].health)} → ${P[e].wood}${U(`wood`)}</span>`).join(``)}
    </div>
    <p>Pokácený strom naroste znovu za ${o(400/60,{maximumFractionDigits:0})} minut.</p>
    <p>Láva bere ${at.share*100} % zdraví za vteřinu, ${at.burns}. popálení zabije.</p>`},y={xp:0,skills:G()},uc=[[`Chůze`,x.walkSpeed],[`Běh`,x.sprintSpeed],[`Plavání`,x.swimSpeed],[`Rychlé plavání`,x.fastSwimSpeed]],g=e=>Math.floor(e**2/(2*x.gravity)),K=(e,t)=>`<div class="row"><span>${e}</span>${t}</div>`,dc={id:`hrac`,title:`Hráč`,html:()=>`
    <div class="start">
      ${C(`hero`)}
      <div>
        <h3>Na začátku</h3>
        ${K(`Zdraví`,a(1,i.health,o(W(y))))}
        ${K(`Energie na kouzla`,a(1,i.energy,o(S(y))))}
        ${K(`Stamina`,`<span class="pips">${`<i></i>`.repeat(F(y))}</span><small>${F(y)} úskoky nebo ${o(F(y)/f.run)} s běhu</small>`)}
        ${K(`Bez staminy`,`<small>jen chůze, za chvilku zas běžíš</small>`)}
        ${K(`Rána rukama`,`<b>${b[0]}</b>`)}
      </div>
      <div>
        <h3>Bloků za vteřinu</h3>
        ${uc.map(([e,t])=>K(e,a(t/x.sprintSpeed,i.stamina,o(t)))).join(``)}
        ${K(`Výskok`,`<b>${g(x.jumpSpeed)} bloky</b>`)}
        ${K(`Pád bez zranění`,`<b>${g(x.safeFallSpeed)} bloků</b>`)}
        ${K(`Pád na zvířeti`,`<small>jeho výskok + 1, nejméně ${g(x.safeFallSpeed)}</small>`)}
      </div>
    </div>`},q=sn[2],J=[0,1,2,3,4,5],el=3.4,tl=(e,t)=>`<circle r="${e*el}" class="${t}"/><text y="${-e*el+11}">${e}</text>`,nl={id:`kouzla`,title:`Kouzla`,html(){let{use:e,swap:t,choose:n,place:r}=on.keyboard;return`
    <div class="chips big">
      <span>${C(`block:15`)}<span>U ohniště <b>${e}</b>, záložka <b>Kouzla</b>, zaplať XP</span></span>
      <span>${C(`held:stoneSword`)}<span><b>${t}</b> vezmi zbraň, <b>${n}</b> vyber kouzlo, <b>${r}</b> sešli</span></span>
    </div>
    <div class="cards">${sn.map(({id:e,energy:t,xp:n})=>`
      <article data-of="${e}"><i class="orb" style="--colour:${j[e].color}"></i><h4>${j[e].name}</h4>
        <p>${is(e,0)}</p>${a(t/60,i.energy,`${t} energie`)}
        <footer>${n?`naučíš se za ${n} XP`:`zdarma`}</footer></article>`).join(``)}
    </div>
    <h3>Kouzlo zesílíš u ohniště</h3>
    <div class="chips">
      <span><b>Léčení</b> kamarádovi ${J.map(e=>o(u(q,e).friend)).join(` → `)} životů</span>
      <span><b>Tobě</b> ${J.map(e=>o(u(q,e).self)).join(` → `)} životů</span>
      <span><b>Ostatní kouzla</b> mají s každým stupněm silnější zásah, vlna i větší dosah</span>
      <span><b>Cena</b> léčení ${J.slice(0,-1).map(e=>dt({spells:[`heal`],spellRanks:{heal:e}},q)).join(`, `)} XP, pak dál roste</span>
    </div>
    <h3>Léčení: koho a jak často</h3>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Dosah léčení shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        ${tl(s.range,`aimed`)}${tl(s.beside,`heals`)}
        <rect x="-5" y="-3" width="10" height="10" rx="2" class="you"/><text y="17">ty</text><path class="way" d="M7-1L44-28"/><rect x="45" y="-38" width="10" height="10" rx="2" class="friend"/><text x="50" y="-18">kamarád</text>
      </svg>
      <dl>
        <dt>Kamarád do ${s.beside} bloků</dt><dd class="yes">nemusíš mířit</dd>
        <dt>Kamarád do ${s.range} bloků</dt><dd class="yes">zamiř na něj</dd>
        <dt>Nikdo raněný</dt><dd>vyléčí tebe</dd>
        <dt>Kdo leží</dt><dd class="no">kouzlo nepomůže, musíš ho zvednout</dd>
        <dt>Jak často</dt><dd class="yes">kdykoli máš ${q.energy} energie</dd>
      </dl>
    </div>
    <h3>Odkud je energie</h3>
    <div class="chips">
      <span><b>+${o(ae.first)}</b> každou vteřinu</span><span><b>+8</b> zásah omráčeného nepřítele</span>
      <span><b>+12</b> vrácená střela</span><span><b>+25</b> přesné vykrytí</span>
    </div>
    <h3>Co dělá mráz</h3>
    <div class="chips">
      <span><b>${o(rn.seconds)} s</b> běžný nepřítel o třetinu pomalejší</span><span><b>Boss</b> jen o něco pomaleji chodí</span>
      <span><b>Další zpomalení</b> až ${rn.rest} s potom, do té doby jen zraní</span>
    </div>
    <p>Střely doletí 34 bloků.</p>`}},rl=`#ffd76a`,il={here:`★`,above:`★↑`,below:`★↓`},Y=e=>`<b style="color:${rl}">${il[e]}</b>`,al={id:`ukoly`,title:`Úkoly`,html:()=>`
    <p>Ve světě bez příběhu je vlevo nahoře úkol. Hra sama pozná, že je hotový, a ukáže další.</p>
    <div class="chips big">
      <span>${C(`friend:bush`)}<b>Natrhej si jahody (2/5)</b></span>
      <span>${C(`friend:frog`)}<b>Ochoč si žábu</b></span>
      <span>${C(`friend:unicorn`)}<b>Vylez na jednorožce</b></span>
    </div>
    <div class="chips">
      <span>${Y(`here`)} na kompasu: kde to je a kolik bloků</span><span>${Y(`above`)} je to nad tebou</span><span>${Y(`below`)} je to pod tebou</span>
    </div>
    <ul>
      <li>Nic nezamykají. Dělej, co chceš, a v jakém pořadí chceš: co uděláš dřív, to se počítá taky.</li>
      <li>Každý má svoje. Co jde udělat jen jednou, třeba najít tři krystaly, počítá se všem.</li>
      <li>Úkol, který přijde během hry, má přednost, pak se vrátí ten tvůj.</li>
      <li>Tlačítka, která chtějí pořadí: hra řekne až po posledním, jestli celé sedí. Správné pořadí prozradí úkol vlevo nahoře, lidé nebo věci okolo.</li>
    </ul>`},ol=[{item:`hands`,damage:b[0],from:`od začátku`},...nn.flatMap(e=>{let t=(e=>ss().find(({id:t})=>t===e))(e);return t?[{item:e,damage:b[ct(e)],from:`${p(t.cost)}${t.from?` úroveň ${t.from}`:``}`}]:[]})],sl=Math.max(...ol.map(({damage:e})=>e)),cl={id:`zbrane`,title:`Zbraně`,html:()=>`
    <div class="weapons">${ol.map(({item:e,damage:t,from:n})=>`
      <div data-of="${e}">${C(`held:${e}`)}<b>${D[e]}</b>${a(t/sl,i.health,`${t}`)}<small>${n}</small></div>`).join(``)}
    </div>
    <p>Sekyra a krumpáč nikoho nezraní.</p>
    <h3>Obrana</h3>
    <div class="cards">
      <article><h4>Štít</h4><p>zastaví rychlé rány a střely, pustí ${l[0].through*100} %</p></article>
      <article><h4>Přesné vykrytí</h4><p>zvedni ho ${o(ua.exact)} s před ranou: omráčí, +25 energie</p></article>
      <article><h4>Úskok</h4><p>jediná obrana proti velkému nápřahu, stojí staminu</p></article>
    </div>`},ll={id:`svety`,title:`Kam jít hrát`,html:()=>`
    <p>Každý hraje, co chce, a všechno se ukládá samo. „Pokračovat“ tě vrátí tam, kde jsi skončil(a).</p>
    <div class="cards wide">
      <article><h3>Příběh</h3><p>Začneš vlastní a pozveš kamarády. Jiní ho neuvidí.</p></article>
      <article><h3>Společné světy</h3><p>Každý svět je jen jeden a je otevřený všem. Co v něm kdo postaví, tam zůstane.</p></article>
      <article><h3>Soukromý svět</h3><p>Začneš v něm od začátku. Vidí ho jen ten, koho pozveš.</p></article>
    </div>
    <p>Dohraný díl příběhu rozsvítí místo. Postav se na něj na 3 vteřiny a jsi v dalším dílu i s věcmi.</p>
    <h3>Hrát spolu</h3>
    <dl class="legend">
      <dt>Přidat se</dt><dd>odkazem od kamaráda, do veřejné hry i hlavní menu → Vybrat svět</dd>
      <dt>Pozvat</dt><dd>Esc → Pozvat kamarády → zkopírovat odkaz a poslat ho</dd>
      <dt>Jiný počítač</dt><dd>Esc → Nastavení → Hrát na jiném počítači, odkaz otevři tam. Nikomu ho nedávej</dd>
      <dt>Soukromá / veřejná hra</dt><dd>na stejném místě přepne jen ten, kdo ji založil</dd>
      <dt>Jít jinam</dt><dd>Esc → Odejít do hlavního menu, hra zůstane uložená</dd>
    </dl>`},ul=[`slime`,`husk`,`knight`,`golem`],X=e=>o(E({kind:e}).essence),Z=2.1,Q=(e,t,n,r)=>`<rect x="${t-5}" y="${n-5}" width="10" height="10" rx="2" class="${e}"/><text x="${t}" y="${n+15}">${r}</text>`,dl=({cost:e})=>e.essence??0,eu=e=>{let t=e.filter(e=>e>0);return`${Math.min(...t)}–${Math.max(...t)} XP`},$=(e,t,n)=>`<article><h4>${e}</h4><p>${t}</p><footer><b class="xp">${n}</b></footer></article>`,tu=[1,5,10,20,30],nu=e=>({xp:tt(e),skills:G()}),ru=tu.at(-1),iu=nu(ru),au=e=>{let t=nu(e);return`<tr><th>${e}</th>
    <td>${a(W(t)/W(iu),i.health,o(W(t)))}</td>
    <td>${a(S(t)/S(iu),i.energy,o(S(t)))}</td>
    <td>${a(h(e)/h(ru),i.gold,`${o(h(e))}×`)}</td>
    <td>${o(tt(e))}</td></tr>`},ou=[dc,ca,ll,al,{id:`xp`,title:`XP a úroveň`,html:()=>`
    <h3>Odkud jsou</h3>
    <div class="chips big paying">${ul.map(e=>`
      <span>${C(`foe:${e}`)}<span>${M[e]} <b class="xp">+${X(e)}</b></span></span>`).join(``)}
    </div>
    <div class="chips big">
      <span>${C(`chest`)}<span><b>Truhla</b> každému jeho odměna <b class="xp">do +${re.usual}</b>, u bosse <b class="xp">do +${re.boss}</b></span></span>
      <span>${C(`friend:racer`)}<span><b>Lidé a minihry</b> někdy, každému zvlášť</span></span>
      <span>${C(`block:17`)}<span><b>Svatyně</b> <b class="xp">+10</b> všem kolem</span></span>
    </div>
    <p>Čím silnější nepřítel, tím víc. Úkol vlevo nahoře sám XP nedává.</p>
    <h3>Kdo je dostane za nepřítele</h3>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Kdo dostane XP, pohled shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        <circle r="${30*Z}" class="pays"/><text y="${-30*Z+11}">30 bloků</text>
        ${Q(`foe`,0,-14,M.husk)}${Q(`you`,-30,20,`ty +${X(`husk`)}`)}${Q(`friend`,28,20,`kamarád +${X(`husk`)}`)}${Q(`friend`,78,76,`dál 0`)}
      </svg>
      <dl>
        <dt>Do 30 bloků</dt><dd class="yes">každý všechno, nedělí se</dd>
        <dt>Kdo ho dorazil</dt><dd class="yes">vždycky, i z větší dálky</dd>
        <dt>Kdo je dál</dt><dd class="no">nic</dd>
        <dt>Kdo leží</dt><dd class="no">nic, pokud ho nedorazil sám</dd>
      </dl>
    </div>
    <h3>Za co je utratíš</h3>
    <div class="cards">
      ${$(`<a href="#vybava">Výbava</a>`,`u ohniště`,eu(an.map(dl)))}
      ${$(`<a href="#kouzla">Kouzla</a>`,`u ohniště, stupně dráž`,eu(ut.map(e=>e.xp)))}
      ${$(`Dovednosti`,`u ohniště`,`od ${rr(0)} XP`)}
      ${$(te.brew,`kdekoli`,`${dl(ne.find(({id:e})=>e===`brew`))} XP`)}
      ${$(`Golem znovu`,`u oltáře`,`20 XP`)}
    </div>
    <h3>Dovednosti</h3>
    <div class="cards">${rt.map(e=>`
      <article data-of="${e}"><h4>${as[e]}</h4><p>${function(e,t){let n=t=>({xp:0,skills:{...G(),[e]:t}}),[r,I]=[n(t),n(1)],L=(e,t)=>`+${o((e(I)-t)*100)} %`;switch(e){case`health`:return`+${o(W(I)-W(r))} zdraví`;case`strength`:return`silnější zásah: ${L(er,1)}`;case`fitness`:return[F(I)>F(r)&&`úskoky za sebou ${F(r)} → ${F(I)}`,`stamina se plní ${L(da,1)}`].filter(Boolean).join(`, `);case`recovery`:return`rány se samy hojí rychleji: ${L(nt,1)}`;case`gathering`:return`víc dřeva a bloků: ${L(se,0)}`}}(e,0)}</p></article>`).join(``)}
    </div>
    <p class="steps">Cena stupňů: ${[0,1,2,3,4,5].map(e=>`<b>${rr(e)}</b>`).join(` → `)} … XP</p>
    <h3>Co přidá úroveň</h3>
    <table class="levels">
      <tr><th>Úroveň</th><td>Zdraví</td><td>Energie</td><td>Kopání</td><td>XP celkem</td></tr>
      ${tu.map(au).join(``)}
    </table>
    <p>Počítá se ze všech získaných XP: utrácení ani smrt ji nesníží.</p>`},es,lc,ec,cl,nl,ur,oa,so,ri,ra,no,ta,or];await e(),document.querySelector(`nav`).innerHTML=ou.map(({id:e,title:t})=>`<a href="#${e}">${t}</a>`).join(``),document.querySelector(`main`).innerHTML=ou.map(({id:e,title:t,html:n})=>`<section id="${e}"><h2>${t}</h2>${n()}</section>`).join(``).replaceAll(` %`,`\xA0%`),location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView(),r(()=>tr(()=>import(`./pictures-PlKbJgmB.js`),__vite__mapDeps([0,1,2,3]),import.meta.url)).then(({drawPictures:e})=>e(document)).catch(e=>console.warn(`Without pictures:`,e));