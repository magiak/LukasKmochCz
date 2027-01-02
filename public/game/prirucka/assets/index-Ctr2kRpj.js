const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pictures-CUA80xcT.js","./objects-DTmt1FaW.js","./preload-helper-Bh_azVSz.js","./story-DfUX00hj.js"])))=>i.map(i=>d[i]);
import{A as ee,C,D as at,E,S,_,a,b,i,j as e,k,n as te,o,r as d,t as f,u as ne,v,w,x as re,y}from"./spells-D5pnqXyJ.js";import{A as ie,At as t,C as u,Ct as p,D as ae,E as oe,F as se,G as ce,K as le,L as ue,M as de,N as et,O,P as tt,S as nt,T as on,Tt as it,_t as M,b as n,c as ot,ct as x,f as st,ft as ct,gt as en,it as l,j as ln,k as g,l as dt,lt,m as tn,mt as m,n as nn,o as rn,pt as an,rt,s as sn,t as cn,u as r,ut,v as un,vt as dn,w as er,wt as T,yt as tr,z}from"./preload-helper-Bh_azVSz.js";import{a as h,c,d as nr,i as A,l as rr,n as ir,o as ar,r as j,s,u as or}from"./story-DfUX00hj.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sr=rr.map(e=>({kind:e,...c[e]})).filter(({rideable:e,legs:t,machine:n})=>e&&t!==`wheels`&&!n),cr={id:`zvirata`,title:`Zvířata`,html:()=>`
    <p>Přijď ke zvířeti a zmáčkni ${k(`use`)}: ochočíš si ho a půjde s tebou.</p>
    <dl>
      <dt>Ať tu počká</dt><dd>Zmáčkni ${k(`use`)} znovu. Stejně ho zase zavoláš.</dd>
      <dt>Zvíře, na kterém se jezdí</dt><dd>Krátce ${k(`use`)} nasedneš. Když ${k(`use`)} podržíš, počká, nebo zase půjde s tebou.</dd>
      <dt>Kdo čeká</dt><dd>Zůstane poblíž místa, kde jsi mu to řekl(a). Odvést si ho může i kamarád.</dd>
      <dt>Ve vodě</dt><dd>Tam čekat nebude, vezmi ho na břeh.</dd>
    </dl>
    <div class="foes">${sr.map(({kind:e,name:t})=>`<article>${s(`friend:${e}`)}<h4>${t}</h4></article>`).join(``)}</div>`},lr=[{name:`Zahrádka`,hint:`SEBER KRYSTALY A UTEČ DVEŘMI`,need:8,par:60,soil:[`#b07a48`,`#8a5a34`,`#6a4226`],wall:[`#a8b0c0`,`#7c8698`,`#525c70`],back:`#2a1a14`,map:[`===============`,`@......*.......`,`....*.....o.*..`,`..o............`,`.......*.......`,`.*...###....*..`,`.....##...o....`,`...o.....*.....`,`..*............`,`......*...##...`,`..?......###.*.`,`....o.*........`,`.*.........o...`,`.......o.......`,`....*.....*...X`]},{name:`Kamenný svah`,hint:`KAMENY PADAJÍ! NĚKTERÉ ODSTRČÍŠ`,need:13,par:75,soil:[`#a88a5a`,`#7c6440`,`#5a462c`],wall:[`#9aa8a0`,`#6c7c74`,`#45524c`],back:`#201c14`,map:[`===============`,`@....o.o...*...`,`......o..*...o.`,`.*..o.....o..*.`,`...oo..*...o...`,`..*.....####...`,`####.......o.*.`,`.*..o.o..*.....`,`....*.....oo...`,`..o....o....*..`,`.o   *...###...`,`.*.. .o......*.`,`.... ...o.o....`,`.?o. ..*.*..o..`,`.....o.......*X`]},{name:`Pavoučí sklep`,hint:`NA PAVOUKA SHOĎ KÁMEN!`,need:11,par:80,soil:[`#8a6a9a`,`#644a76`,`#473456`],wall:[`#9a9ac8`,`#6a6a9c`,`#444470`],back:`#16101e`,map:[`===============`,`@....*...o..*..`,`...o......oo...`,`.*...o.........`,`...      .*..*.`,`##..####.......`,`.*...o......o..`,`....oo....o....`,`..*.....     s.`,`.......*.###...`,`.o.o.........*.`,`..o...*..o.....`,`. s     .oo.*..`,`.###....    ...`,`.?.*.......*..X`]},{name:`Tma`,hint:`KRYSTALY SVÍTÍ I POTMĚ`,need:13,par:90,dark:!0,soil:[`#5a7a9a`,`#3e5874`,`#2a3e54`],wall:[`#7ac0b0`,`#4c8a80`,`#2c5a54`],back:`#0a1018`,map:[`===============`,`@...o..*.....*.`,`.*....o....o...`,`....*...oo.....`,`.###.....*..*..`,`...o.##.     s.`,`.*........##...`,`.....*.o...*...`,`. s    ....o...`,`...##.....*..*.`,`.*..?..o.......`,`...o......###..`,`.....*..o......`,`.##.....o. s  .`,`..*..*.......*X`]},{name:`Ztracený důl`,hint:`KRTONOŽKA KOPE ZA TEBOU!`,need:18,par:150,soil:[`#c08a4a`,`#946432`,`#6c4620`],wall:[`#d0a878`,`#a07a50`,`#6c5034`],back:`#24140c`,map:[`===============`,`@...*....o...*.`,`..o....*...o...`,`.....##........`,`.*.o.....oo..*.`,`......*........`,`###......####..`,`..*..o.......*.`,`.....oo..*.....`,`.o.......... d.`,`....*..##...*..`,`#cc####..####cc`,`.......*.......`,`..*.o.....o..*.`,`....oo..o......`,`.*......o..*...`,`...###.....##..`,`.d ....*.....*.`,`...*.o....o....`,`..o......oo..?.`,`......*.....*..`,`.*..##.....o...`,`.?......*.....X`]},{name:`Červí doupě`,hint:`SHAZUJ KAMENY NA ČERVA!`,need:0,par:120,soil:[`#a04a5a`,`#763242`,`#52202e`],wall:[`#c89a6a`,`#96683e`,`#644226`],back:`#1a080e`,map:[`===============`,`@...o....o...o.`,`.o....*.....o..`,`...o.....o.....`,`.*....o......*.`,`..o......o.o...`,`....##.##......`,`.o...*....o..o.`,`...o....o......`,`.*.....       .`,`..o...      W .`,`....o...o......`,`.o.....o...o.*.`,`...?.*.....?...`,`..............X`]}],ur=[{name:`Domeček`,sky:[`#1c3f8c`,`#6fc3f0`],hills:[`#3f8f8a`,`#2f7a4a`,`#7fe08a`],wall:[`......rr......`,`....rrrrrr....`,`..rrrr*rrrrr..`,`rrrrrrrrrrrrrr`,`..yyyyyyyyyy..`,`..ycc*yy?ccy..`,`..yccyyyyccy..`,`..yyyynnyyyy..`,`..yyy*nnyyyy..`]},{name:`Muchomůrka`,dragons:1,sky:[`#143a3a`,`#58b58a`],hills:[`#2c6a5a`,`#1d4f3a`,`#a8e06a`],wall:[`...rrrrrrrr...`,`..rrwwrrrrrr..`,`.rrrww*rrwwrr.`,`.rrrrrrrrwwrr.`,`.rr?rwwrrrrrr.`,`....wwwwww....`,`....w?ww*w....`,`....wwwwww....`,`gg..wwwwww..gg`,`g*ggSSSSSSgg*g`]},{name:`Raketa`,dragons:1,sky:[`#1a1040`,`#7a4aa8`],hills:[`#4a3a7a`,`#33265c`,`#c88aff`],wall:[`G.....rr.....G`,`GG...rrrr...GG`,`*G...wwww...G*`,`GG..wwccww..GG`,`G...wc*?cw...G`,`....wwccww....`,`....wwwwww....`,`..rrwwwwwwrr..`,`.rrrwwBBwwrrr.`,`.rr.SS*?SS.rr.`,`....oyyyyo....`,`.....oyyo.....`]},{name:`Duch`,sway:9,dragons:2,sky:[`#0b1530`,`#3a5a8c`],hills:[`#2a3f66`,`#1c2c4c`,`#8ab8e0`],wall:[`....wwwwww....`,`..wwwwwwwwww..`,`.wwwwwwwwwwww.`,`.wwbbwwwwbbww.`,`.wwb*wwwwb*ww.`,`.wwwwwBBwwwww.`,`.ww?SSSSSS?ww.`,`.wwwSG**GSwww.`,`.wwwSSSSSSwww.`,`.wwwwwwwwwwww.`,`.ww.www.www.w.`]},{name:`Hrad`,dragons:2,sky:[`#3a1430`,`#e0805a`],hills:[`#7a3a5a`,`#5a2444`,`#ffb07a`],wall:[`S.S.S....S.S.S`,`SSSSS....SSSSS`,`SvvvS.II.SvvvS`,`Sv*vSSSSSSv*vS`,`SvvvSvvvvSvvvS`,`SvvvSv?BvSvvvS`,`S?vvSvvvvSvv?S`,`vvvvvvnnvvvvvv`,`vBvvvn**nvvvBv`,`vvvvvnnnnvvvvv`,`III........III`]},{name:`Dračí sluj`,boss:!0,sky:[`#14060c`,`#7a2418`],hills:[`#4a1a18`,`#2c0e10`,`#ff7a2e`],wall:[`..............`,`..............`,`..............`,`..............`,`..............`,`..............`,`GG..BB..BB..GG`,`?oooooooooooo?`,`oorrrrrrrrrroo`]}],dr=[{name:`Ranní pečivo`,boss:`donut`,sky:`#070a1c`,stars:[`#2b3560`,`#46548c`,`#8fa0d8`],ground:[`#39b8a0`,`#1d7f78`,`#2a9a8c`],waves:[{rows:[`.rrrrrr.`,`..rrrr..`],shots:3.2,sway:.6},{rows:[`rr....rr`,`.rr..rr.`,`..rrrr..`],shots:2.3},{rows:[`.d.dd.d.`,`rrrrrrrr`,`.rr..rr.`],shots:2.2,dives:3.4}]},{name:`Cukrová bouře`,boss:`teapot`,sky:`#1a0b24`,stars:[`#4a2a5c`,`#7c4a8c`,`#e0a8e8`],ground:[`#ff9fd0`,`#b8508c`,`#d86aa8`],waves:[{rows:[`..dddd..`,`.d....d.`,`..dddd..`],dives:1.9,sway:1},{rain:24,rainEvery:1.05},{rows:[`.rr..rr.`,`e..rr..e`,`.rr..rr.`],dives:3,shots:2},{rows:[`.e.ee.e.`,`rrrrrrrr`,`.d.dd.d.`],dives:1.9,shots:2.4}]},{name:`Kávová mlha`,boss:`toaster`,sky:`#150d08`,stars:[`#4a3222`,`#7a563a`,`#d8b48c`],ground:[`#d89a5a`,`#7a4a2a`,`#9c6236`],waves:[{rows:[`.c.cc.c.`,`rrrrrrrr`],shots:1.6},{rows:[`c.c..c.c`,`.eeeeee.`,`..c..c..`],shots:1.7,dives:2.6},{rows:[`rrr..rrr`,`...cc...`,`rrr..rrr`],shots:1.1,sway:1.2},{rows:[`.cccccc.`,`d.d..d.d`,`.ee..ee.`],shots:1.6,dives:2.1,carriers:2}]},{name:`Velká hostina`,boss:`cake`,sky:`#060f1c`,stars:[`#24486a`,`#3f7aa8`,`#b8ecff`],ground:[`#ffe08a`,`#c98a2a`,`#e8ac44`],waves:[{rows:[`.dddddd.`,`c......c`,`rrrrrrrr`],shots:1.9,dives:2.3,carriers:2},{rows:[`..c..c..`],shots:2.4,rain:26,rainEvery:.95},{rows:[`e.e..e.e`,`.dddddd.`,`r.r..r.r`],shots:2,dives:1.7},{rows:[`cc.ee.cc`,`dd.cc.dd`,`eerrrree`],shots:1.5,dives:1.9,sway:1.1,carriers:2}]}],ei={donut:{name:`Velká kobliha`,health:30,points:500,halfWidth:20,halfHeight:15},teapot:{name:`Paní Konvice`,health:38,points:800,halfWidth:21,halfHeight:14},toaster:{name:`Pan Toustovač`,health:60,points:1100,halfWidth:20,halfHeight:14},cake:{name:`Narozeninový dort`,health:72,points:1500,halfWidth:22,halfHeight:20}},ti={id:`automaty`,title:`Hrací automaty`,html:()=>`
    <p>Stojí ve vstupní hale lodi Kometa ve vesmírném světě, na kompasu mají 🕹️.</p>
    <p>Hraješ sám a ostatní hrají dál. Kdo na tebe zaútočí, hru ukončí, body ti zůstanou.</p>
    <div class="cards"><article data-of="rolls">${s(`machine:rolls`)}<h4>${j.rolls.name}</h4>
      <p>Šipky létají, mezerník střílí. Esc je pauza a podruhé konec.</p>
      <p>Chytej bubliny: silnější střelba vydrží 14 vteřin, štít jeden zásah, srdíčko přidá život.</p>
      <footer>${dr.map(({name:e,boss:t},n)=>`${n+1}. ${e}: ${ei[t].name}`).join(` · `)}</footer></article>
      <article data-of="hedgehog">${s(`machine:hedgehog`)}<h4>${j.hedgehog.name}</h4>
      <p>Šipky běhají s muchomůrkou, mezerník vypustí ježka. Kolo končí poslední osvobozenou hvězdou.</p>
      <p>Z kraje klobouku ježek odletí šikmo, z prostředka rovně. Srdíčko stojí jen jeho pád.</p>
      <footer>${ur.map(({name:e},t)=>`${t+1}. ${e}`).join(` · `)}</footer></article>
      <article data-of="badger">${s(`machine:badger`)}<h4>${j.badger.name}</h4>
      <p>Šipky chodí a kopou, mezerník položí bombu. Dost krystalů otevře dveře.</p>
      <p>Podkopaný kámen se zatřese a spadne. Uhni do strany, nebo ho shoď na pavouka.</p>
      <p>Bomba rozbije kameny a popraskanou zeď, jezevci a krystalům neublíží. Sama se doplní.</p>
      <footer>${lr.map(({name:e},t)=>`${t+1}. ${e}`).join(` · `)}</footer></article></div>`},N={full:3,rest:1,perSecond:1.5,run:.5,runRest:.05,runsAgain:1,fullPerRank:1,fasterPerRank:.25},P=({skills:e})=>N.full+N.fullPerRank*Math.floor(en(e.fitness)),ni=({skills:e})=>1+N.fasterPerRank*en(e.fitness),F={bat:`Netopýr`,bomber:`Výbušník`,spider:`Pavouk`,archer:`Lučištník`,bigslime:`Velký sliz`,boar:`Kanec`,burrower:`Hrabavec`,mimic:`Mimik`,bearer:`Štítonoš`,healer:`Léčitel`,mage:`Čaroděj`,hound:`Ohnivý pes`,slime:`Sliz`,husk:`Nemrtvý`,wisp:`Bludička`,spitter:`Plivač`,knight:`Rytíř`,drake:`Dráček`,golem:`Golem`,dragon:`Velký drak`,shark:`Žralok`,nessie:`Nesska`,king:`Král kostlivců`,harpy:`Ledová harpyje`,beetle:`Obří brouk`,shaman:`Šaman`,shadow:`Stín`,frostknight:`Ledový rytíř`,queen:`Pavoučí královna`,titan:`Lávový titán`},ri={0:`mírný`,1:`lehký`,2:`normální`,3:`těžký`},ii=({health:e,blow:t})=>[ai(e),typeof t==`number`?`${Math.round(t*100)} %`:ai(t)],ai=([e,t])=>e===t?e.toLocaleString(`cs`):`${e.toLocaleString(`cs`)}–${t.toLocaleString(`cs`)}`,oi=[[`slime`,`husk`,`wisp`,`bat`,`bomber`,`spider`,`archer`,`bigslime`],[`boar`,`spitter`,`knight`,`drake`,`burrower`,`mimic`,`bearer`,`healer`,`mage`,`hound`],[`beetle`,`shaman`,`shadow`,`frostknight`],[`harpy`,`king`,`queen`,`titan`,`golem`,`dragon`,`shark`,`nessie`]],si=[`Lehčí nepřátelé`,`Těžší nepřátelé`,`Silní nepřátelé`,`Bossové a moře`],ci={shark:z.shark.bite,nessie:z.nessie.whip},li={front:`bij ho zezadu`,shell:`nech ho narazit do zdi`,helpers:`nejdřív poraz pomocníky`,height:`vrať jí střelu`,shade:`bij ho, když útočí`,shield:`obejdi ho zezadu`,ice:`vrať mu ledovou střelu`,spent:`bij ho hned po útoku`},ui=(e,t)=>`<span class="hearts">${C(st[e][t].health)}×</span> <span class="blow">${C(st[e][t].damage)}×</span>`,di={id:`nepratele`,title:`Přehled nepřátel`,html:()=>`
    <p class="legend"><span class="hearts">zdraví</span> <span class="blow">jedna rána</span> <span class="how">jak na něj, jinak projde jen ${ue(100)} %</span></p>
    ${oi.map((e,t)=>({title:si[t],isFriendly:!1,beings:e.map(e=>({kind:e}))})).map(({title:e,beings:t})=>`<h3>${e}</h3><div class="foes">${t.map(({kind:e})=>function(e){let{health:t,damage:n}=un({kind:e}),[r,S]=ii({health:t,blow:ci[e]??n}),_=tn({kind:e})?.ward;return`<article>${s(`foe:${e}`)}<h4>${F[e]}</h4>
    <footer><span class="hearts">${r}</span><span class="blow">${S}</span></footer>
    ${_?`<p class="how">${li[_]}</p>`:``}</article>`}(e)).join(``)}</div>`).join(``)}
    <h3>Barva říká, jak je silný</h3>
    <table class="strengths">
      <tr><th></th><td>běžný</td><td>silný a boss</td></tr>
      ${ot.map(e=>`<tr><th><i class="dot" style="background:${ar(dt[e])}"></i>${ri[e]}</th><td>${ui(`common`,e)}</td><td>${ui(`boss`,e)}</td></tr>`).join(``)}
    </table>`},ea=e=>`${Math.round(e*100)} %`,ta={id:`hranice`,title:`Hranice světa`,html:()=>`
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
      <span><b>768 × 768</b> bloků nejvíc</span><span><b>64</b> na výšku</span><span><b>${lt.full}</b> bloků vidíš</span>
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
      <span>${s(`foe:shark`)}<b>Žralok</b> po ${z.shark.first.join(`–`)} s ve vodě, kousne za ${ea(z.shark.bite)} zdraví</span>
      <span>${s(`foe:nessie`)}<b>Nesska</b> po ${z.nessie.after} s ve vodě, rána za ${ea(z.nessie.whip)} zdraví</span>
    </div>`},na=rr.filter(e=>c[e].legs===`wheels`).map(e=>({kind:e,...c[e]})),ra=Math.max(...na.map(({speed:e})=>e)),I=e=>e.toLocaleString(`cs`,{maximumFractionDigits:1}),ia={id:`auta`,title:`Auta a lodě`,html:()=>`
    <p>Nasedni a jeď, krmit ani ochočit je netřeba. Kde vystoupíš, tam auto počká.</p>
    <p class="legend"><i class="dot" style="background:${A.stamina}"></i>kolikrát rychleji než chůzí</p>
    <div class="foes">${na.map(({kind:e,name:t,speed:n,rideable:r})=>`<article>${s(`friend:${e}`)}<h4>${t}</h4>
      ${h(n/ra,A.stamina,`${I(n/x.walkSpeed)}×`)}<small>výskok: ${I(r)}</small></article>`).join(``)}</div>
    <dl>${Object.values(le).map(({name:e,speed:t})=>`<dt>${e}</dt><dd>${I(t/x.walkSpeed)}× rychleji než chůzí, sedí v ní ${ce.seats} hráči.</dd>`).join(``)}</dl>`};function L(e,t=``){let n=e===`walk`?E.slice(0,4):E.slice(6,10);if(n.every((e,t)=>ee[e]===at[E[t+6]]))return`šipky`;let r=n.map(k);return r.join(r.some(({length:e})=>e>1)?` `:t)}var aa={id:`ovladani`,title:`Ovládání`,html:()=>`
    <div class="chips">${[[L(`walk`,` `),`chůze`],[`2× ${k(`forward`)}`,`běh, druhé ${k(`forward`)} drž`],[`myš nebo ${L(`look`)}`,`rozhlížení`],[k(`jump`),`skok, i z vody na břeh`],[k(`action`),`bít, kácet, kopat`],[k(`use`),`použít: truhla, ohniště, lidé`],[k(`swap`),`zbraň nebo nástroj`],[`držet ${k(`block`)}`,`štít`],[k(`dodge`),`úskok`],[`držet ${k(`jump`)}`,`přeskočit filmovou scénu`],[k(`place`),`stavět nebo kouzlit`],[`Esc`,`menu`]].map(([e,t])=>`<span><b>${e}</b> ${t}</span>`).join(``)}</div>
    <p>Všechno i s ovladačem: ve hře Esc, Nastavení, Ovládání.</p>
    <p>Klávesy si změníš tamtéž pod <b>Klávesy</b>. Tady vidíš ty svoje.</p>
    <p>Vidíš ve hře kurzor? Zatlač s ním ke kraji okna a kamera se otočí dál.</p>`},oa=16;[...new Set([T.Grass,T.PinkGrass,T.AlienGrass,T.MoonDust,T.AlienRock,T.Dirt,T.Stone,T.Snow]),T.DarkRock,T.MossyRock,T.Sand];var R=6,sa={alone:.8,byFire:6},ca=7,D=(e,t,n)=>`<circle r="${e*ca}" class="${t}"/><text y="${-e*ca+11}">${n}</text>`,la={id:`smrt`,title:`Smrt a ohniště`,html:()=>`
    <div class="fate">
      <article><h3>Kamarád je do 30 bloků</h3><p>má 12 s, aby tě ${C(tt)} s zvedal</p><b class="yes">${et*100} % zdraví, nic neztratíš</b></article>
      <article><h3>Nikdo nepomůže</h3><p>za 4 s vstaneš u svého posledního ohniště, jinak na startu</p><b class="no">−50 % neutracených XP</b></article>
    </div>
    <p>Výbava, suroviny i úroveň zůstanou a 3 s tě nic nezraní.</p>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Ohniště shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        ${D(13,`peace`,`13 klid`)}${D(R,`warm`,`${R} léčí`)}${D(4,`craft`,`4 výroba`)}
      </svg>
      <div>
        ${s(`block:15`)}
        <dl>
          <dt>Návrat</dt><dd>stačí k ohni přijít do 6 bloků; když je nepřítel do ${oa} bloků od ohně, uloží se, až když padne</dd>
          <dt>Klid</dt><dd>do 13 bloků se neobjeví potulní (u lucerny do 8)</dd>
          <dt>Léčení u ohně</dt><dd>${C(sa.byFire)} zdraví za vteřinu</dd>
          <dt>V posteli a na gauči</dt><dd>stejně jako u ohně, když není nepřítel do 16 bloků</dd>
          <dt>Léčení jinde</dt><dd>${C(sa.alone)} za vteřinu</dd>
          <dt>Začne</dt><dd>${er.calm.usual} s po poslední ráně</dd>
        </dl>
      </div>
    </div>`},ua=Object.keys(nr).map(e=>({kind:e,...nr[e]})),da=ua.filter(({flight:e})=>e),eo=ua.filter(({gives:e})=>e),to=Math.max(...da.map(({speed:e})=>e)),B=e=>or({}).find(t=>t.id===e),no={id:`letani`,title:`Létání`,html:()=>`
    <p>Létá se jen ve volných světech a jen na tom, co v nich stojí. Sám létat neumíš.</p>
    <dl>
      <dt>Nahoru</dt><dd>Nasedni a drž ${k(`jump`)}. Strop je ${se.ceiling} bloků nad zemí.</dd>
      <dt>Dolů</dt><dd>Pusť ${k(`jump`)} a kloužeš k zemi.</dd>
      <dt>Došel let</dt><dd>Pomalu se sneseš. Spadnout ani se zranit nejde.</dd>
      <dt>Čím se létá</dt><dd>Stačí to mít v batohu, při vzletu se to vezme samo.</dd>
      <dt>Kam to nejde</dt><dd>Přes zavřenou hranici, do míst bez létání a za okraj mapy.</dd>
      <dt>Závody a hry</dt><dd>Křídla jsou složená, jede se jen po zemi.</dd>
      <dt>Zásah ve vzduchu</dt><dd>Nebere zdraví, jen tě na chvíli pošle níž.</dd>
    </dl>
    <p class="legend"><i class="dot" style="background:${A.stamina}"></i>kolikrát rychleji než chůzí</p>
    <div class="foes">${da.map(({kind:e,name:t,speed:n,flight:r})=>`<article>${s(`friend:${e}`)}<h4>${t}</h4>
      ${h(n/to,A.stamina,`${(n/x.walkSpeed).toLocaleString(`cs`,{maximumFractionDigits:1})}×`)}<small>${B(r.on).icon} ${B(r.on).name} = ${r.seconds} s</small></article>`).join(``)}
    ${eo.map(({kind:e,name:t,gives:n})=>`<article>${s(`friend:${e}`)}<h4>${t}</h4><small>tady si vezmeš: ${B(n).icon} ${B(n).name}</small></article>`).join(``)}</div>`},ro=[{of:`foe:husk`,name:`Potulný`,who:`ve dne slizy, v noci i nemrtví a bludičky`,rings:[{radius:r.husk.sight,is:`sees`,label:`${r.husk.sight} všimne si tě`},{radius:48,is:`gone`,label:`48 zmizí`}],facts:[[`Jde za tebou`,`dokud jsi do 48 bloků`],[`Vrátí se domů`,`domov nemá`,`no`],[`Uzdraví se`,`ne`,`no`],[`Přijdou noví`,`ano, kolem tebe 3, v noci až 7`,`yes`]]},{of:`foe:wisp`,name:`Noční v příběhu`,who:`slabý, chodí tam, kde už jste vyhráli`,rings:[{radius:r.wisp.sight,is:`sees`,label:`${r.wisp.sight} všimne si tě`},{radius:40,is:`gone`,label:`40 tak blízko žijícím hlídačům nepřijde`}],facts:[[`Jde za tebou`,`dokud jsi do 48 bloků`],[`Zmizí ráno`,`ano`,`yes`],[`Přijdou noví`,`celou noc, nejvýš 2 kolem tebe, za kamaráda o 1 víc`,`yes`],[`Počítá se do úkolů`,`ne, a zkušeností dá jen čtvrtinu`,`no`]]},{of:`foe:knight`,name:`Hlídač místa`,who:`má svoje území`,rings:[{radius:14,is:`home`,label:`území`},{radius:28,is:`sees`,label:`+14 vidí tě`},{radius:34,is:`follows`,label:`+20 dojde`}],facts:[[`Jde za tebou`,`20 bloků za kraj území`],[`Vrátí se domů`,`když tě 6 s nevidí; cestou ho nezraníš`,`yes`],[`Uzdraví se`,`ne, rány mu zůstanou`,`no`],[`Přijdou noví`,`ne`,`no`]]},{of:`foe:archer`,name:`Strážce truhly`,who:`dokud stojí, truhla je zamčená`,rings:[{radius:12,is:`home`,label:`12 obchází`},{radius:21,is:`follows`,label:`21 útočí`}],facts:[[`Jde za tebou`,`21 bloků od truhly`],[`Vrátí se domů`,`hned, jak odejdeš dál`,`yes`],[`Uzdraví se`,`ne`,`no`],[`Přijdou noví`,`ne`,`no`]]},{of:`foe:king`,name:`Boss`,who:`jméno a zdraví má nahoře na obrazovce`,rings:[{radius:14,is:`home`,label:`aréna`},{radius:28,is:`sees`,label:`+14 střílí`}],facts:[[`Jde za tebou`,`jen po kraj arény`],[`Vrátí se domů`,`ano, doprostřed`,`yes`],[`Uzdraví se`,`celý, když padnou všichni do 60 bloků`,`yes`],[`Přijdou noví`,`ne; golema u oltáře zavoláš znovu za 20 XP`,`no`]]}];function io({rings:e}){let t=92/Math.max(...e.map(({radius:e})=>e)),n=e.some(({is:e})=>e===`home`),r=Math.max(...e.filter(({is:e})=>e!==`gone`).map(({radius:e})=>e))*t;return`<svg viewBox="-100 -100 200 200" role="img" aria-label="Pohled shora">
    <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
    ${[...e].sort((e,t)=>t.radius-e.radius).map(({radius:e,is:n})=>`<circle r="${e*t}" class="${n}"/>`).join(``)}
    ${n?`<path class="way" d="M${-r*.72} ${r*.5}Q${-r*.55} ${r*.05} -13 3"/><path class="tip" d="M-9 2l-9-4 1 9z"/>`:``}
    <rect x="-7" y="-7" width="14" height="14" rx="2" class="foe"/>
    <rect x="${r*.62-5}" y="${r*.45-5}" width="10" height="10" rx="2" class="you"/>
    ${e.map(({radius:e,label:n})=>`<text y="${-e*t+10}">${n}</text>`).join(``)}
  </svg>`}var ao=([e,t,n])=>`<dt>${e}</dt><dd${n?` class="${n}"`:``}>${t}</dd>`,oo={id:`chovani`,title:`Jak se chovají nepřátelé`,html:()=>`
    <p class="legend"><i class="foe"></i>nepřítel <i class="you"></i>ty <i class="home"></i>jeho místo <i class="sees"></i>kde tě vidí <i class="follows"></i>kam až dojde</p>
    <div class="cards wide">${ro.map(e=>`
      <article>
        <header>${s(e.of)}<div><h3>${e.name}</h3><p>${e.who}</p></div></header>
        ${io(e)}
        <dl>${e.facts.map(ao).join(``)}</dl>
      </article>`).join(``)}
    </div>
    <p>Čísla jsou bloky. Kdo žádné území nemá, jde za nejbližším hráčem odkudkoli.</p>`},V=e=>`zásah ${m[e]} (rukama ${m[0]})`;v.golemBlade,V(3),v.fireSword,V(4);var so=e=>{let{through:t,holds:n}=u[e],r=String(Math.round(n/u[0].holds*10)/10).replace(`.`,`,`);return`${t>0?`pustí ${Math.round(t*100)} % rány`:`nepustí nic`}, vydrží ${r}× déle`},co={stoneSword:{name:v.stoneSword,effect:V(1)},pick:{name:`Krumpáč`,effect:`kope a kácí o polovinu rychleji`},woodArmor:{name:`Dřevěná zbroj`,effect:`o čtvrtinu menší zranění`},runeSword:{name:v.runeSword,effect:V(2)},stoneArmor:{name:`Kamenná zbroj`,effect:`poloviční zranění`},ironShield:{name:`Kovaný štít`,effect:so(1)},runeShield:{name:`Runový štít`,effect:so(2)}},lo={bolt:e=>`zásah ${e(`least`,`most`)}`,frost:e=>`zásah ${e(`least`,`most`)}, běžného nepřítele chvíli zpomalí`,heal:e=>`kamarádovi přidá ${e(`friend`)} životů, bez něj tobě ${e(`self`)}`,wave:e=>`zásah ${e(`least`,`most`)} do ${e(`radius`)} bloků kolem tebe, odhodí a smete střely`};function uo(e,t,n=t){let r=d.find(t=>t.id===e),S=[...new Set([t,n])].map(e=>i(r,e));return lo[e]((...e)=>S.map(t=>e.map(e=>C(t[e])).join(`–`)).join(` → `))}var es={health:`Výdrž`,strength:`Síla`,fitness:`Kondice`,gathering:`Sběr`,recovery:`Hojení`};n.king.name,n.harpy.name,n.queen.name,n.titan.name;var H=({cost:{stone:e=0,wood:t=0,soil:n=0}})=>e+t+n,ts=({cost:{essence:e=0}})=>e,ns=(e=ct)=>e.toSorted((e,t)=>ts(e)-ts(t)||H(e)-H(t)),rs=({cost:{essence:e},from:t})=>[...e?[`${e} XP`]:[],...t?[`úroveň ${t}`]:[]],is={weapon:e=>`held:${an[e-1]}`,pick:()=>`held:pick`,armor:e=>`armor:${e}`,shield:e=>`shield:${e}`},as={soil:`stavění`,planks:`stavění`,brick:`stavění`,lantern:`do 8 bloků nepřijdou potulní`,flame:`léčí do ${R} bloků, tady vstaneš`,brew:`vrátí 45 zdraví`},os=[`stone`,`wood`,`soil`],ss={id:`vybava`,title:`Výbava`,html:()=>`
    <p class="legend">${[`wood`,`stone`,`soil`,`essence`].map(e=>`<i class="dot" style="background:${y[e]}"></i>${b[e]}`).join(` `)}</p>
    <h3>Postup od nejlevnější, do 4 bloků od ohniště</h3>
    <ol class="ladder">${ns().map((e,t,n)=>function(e,t){let{id:n,gear:r,level:S,cost:_}=e,a=os.filter(e=>_[e]);return`
    <li data-of="${n}">${s(is[r](S))}
      <div><h4>${co[n].name}</h4><p>${co[n].effect}</p></div>
      <div class="price"><span class="bar">${a.map(e=>`<i style="width:${_[e]/t*100}%;background:${y[e]}"></i>`).join(``)}</span>
        ${a.map(e=>o({[e]:_[e]})).join(` `)}</div>
      <div class="needs">${rs(e).map(e=>`<b>+ ${e}</b>`).join(` `)}</div></li>`}(e,Math.max(...n.map(H)))).join(``)}
    </ol>
    <p>Lepší meč, zbroj a štít jdou vyrobit až po těch předchozích.</p>
    <h3>Postavíš nebo vypiješ kdekoli</h3>
    <div class="chips">${ne.map(({id:e,block:t,cost:n})=>`
      <span data-of="${e}">${t===null?``:s(`block:${t}`)}<b>${re[e]}</b> ${as[e]} ${o(n)}</span>`).join(``)}
    </div>`},cs={[T.Grass]:`Tráva`,[T.Dirt]:`Hlína`,[T.Stone]:`Kámen`,[T.Sand]:`Písek`,[T.Snow]:`Sníh`,[T.Brick]:`Cihly`,[T.Bedrock]:`Skalní podloží`,[T.Log]:`Kmen`,[T.Leaves]:`Listí`,[T.Pine]:`Jehličí`,[T.Birch]:`Březový kmen`,[T.BirchLeaves]:`Březové listí`,[T.Planks]:`Prkna`,[T.Lantern]:`Lucerna`,[T.Flame]:`Ohniště`,[T.Shrine]:`Svatyně`,[T.ShrineLit]:`Rozsvícená svatyně`,[T.Altar]:`Oltář`,[T.Door]:`Dveře hádanky`,[T.BlackStone]:`Černý kámen`,[T.Water]:`Voda`,[T.Fire]:`Oheň`,[T.Rail]:`Koleje`,[T.DiamondOre]:`Diamantová ruda`,[T.Lava]:`Láva`,[T.Cobblestone]:`Dlažba`,[T.MossyStone]:`Mechový kámen`,[T.Marble]:`Mramor`,[T.Plaster]:`Omítka`,[T.DarkPlanks]:`Tmavá prkna`,[T.RoofRed]:`Červené tašky`,[T.RoofSlate]:`Břidlice`,[T.Thatch]:`Došky`,[T.Gold]:`Zlato`,[T.Window]:`Okno`,[T.ClothRed]:`Červená látka`,[T.ClothBlue]:`Modrá látka`,[T.PinkGrass]:`Růžová tráva`,[T.PinkStone]:`Růžový kámen`,[T.PinkBrick]:`Růžové cihly`,[T.PinkSand]:`Růžový písek`,[T.PinkPlanks]:`Růžová prkna`,[T.SakuraLeaves]:`Květy sakury`,[T.ClothPink]:`Růžová látka`,[T.Clay]:`Antuka`,[T.Hull]:`Bílý plát`,[T.DarkHull]:`Tmavý plát`,[T.Deck]:`Kovová podlaha`,[T.Hazard]:`Výstražné pruhy`,[T.LightPanel]:`Světelný panel`,[T.NeonBlue]:`Modrý neon`,[T.NeonPink]:`Růžový neon`,[T.NeonGreen]:`Zelený neon`,[T.Screen]:`Obrazovka`,[T.Glass]:`Sklo`,[T.Pipes]:`Potrubí`,[T.AlienGrass]:`Cizí tráva`,[T.AlienRock]:`Cizí skála`,[T.MoonDust]:`Měsíční prach`,[T.Crystal]:`Krystal`,[T.PinkCrystal]:`Růžový krystal`,[T.MushroomCap]:`Klobouk houby`,[T.GlowLeaves]:`Svítící listí`,[T.OwnPlanks]:`Tvoje prkna`,[T.OwnBrick]:`Tvoje cihly`,[T.OwnLantern]:`Tvoje lucerna`,[T.OwnFlame]:`Tvoje ohniště`,[T.Beam]:`Trám`,[T.CutStone]:`Tesaný kámen`,[T.DarkRock]:`Tmavá skála`,[T.MossyRock]:`Skála s mechem`,[T.Hedge]:`Živý plot`,[T.SnowBrick]:`Sněhové cihly`},ls={oak:`Dub`,pine:`Jehličnan`,birch:`Bříza`,sakura:`Sakura`,mushroom:`Obří houba`,alien:`Cizí strom`},us=Object.keys(cs).map(Number),ds=e=>it(e)?1/0:p[e].hits,ec=[...new Set(us.map(ds))].sort((e,t)=>e-t),tc=(e,t)=>`${C(e*ut.duration/de({hand:`tool`,pick:t,xp:0}),{maximumFractionDigits:1})} s`,U=e=>`${e} ${e===1?`úder`:e<5?`údery`:`úderů`}`,W=e=>`<i class="dot" style="background:${y[e]}" title="${b[e]}"></i>`,nc=e=>`
  <section class="hits${e===1/0?` never`:``}">
    <h3>${e===1/0?`Rozbít nejde`:`<span class="pips">${`<i></i>`.repeat(e)}</span> ${U(e)} <small>${s(`held:axe`)} ${tc(e,0)} ${s(`held:pick`)} ${tc(e,1)}</small>`}</h3>
    <div class="blocks">${us.filter(t=>ds(t)===e).map(t=>`
      <span>${s(`block:${t}`,p[t].color)}${cs[t]}${e===1/0?``:W(p[t].drops)}</span>`).join(``)}
    </div>
  </section>`,rc={id:`materialy`,title:`Materiály`,html:()=>`
    <p class="legend">Z bloku padá: ${[`wood`,`stone`,`soil`,`diamond`].map(e=>`${W(e)}${b[e]}`).join(` `)}</p>
    <p>Přírodu můžeš kopat, stavby světa drží. Co postaví hráč, jde rozbít vždycky.</p>
    <p>Suroviny i věci jdou vyhodit z batohu (<b>I</b>). Na zemi si je vezme, kdo přijde první. XP ne.</p>
    ${ec.map(nc).join(``)}
    <h3>Stromy</h3>
    <div class="chips">${Object.keys(w).map(e=>`
      <span data-of="${e}"><b>${ls[e]}</b> ${U(w[e].health)} → ${w[e].wood}${W(`wood`)}</span>`).join(``)}
    </div>
    <p>Pokácený strom naroste znovu za ${C(400/60,{maximumFractionDigits:0})} minut.</p>
    <p>Láva bere ${ln.share*100} % zdraví za vteřinu, ${ln.burns}. popálení zabije.</p>`},G={xp:0,skills:g()},ic=[[`Chůze`,x.walkSpeed],[`Běh`,x.sprintSpeed],[`Plavání`,x.swimSpeed],[`Rychlé plavání`,x.fastSwimSpeed]],K=e=>Math.floor(e**2/(2*x.gravity)),q=(e,t)=>`<div class="row"><span>${e}</span>${t}</div>`,ac={id:`hrac`,title:`Hráč`,html:()=>`
    <div class="start">
      ${s(`hero`)}
      <div>
        <h3>Na začátku</h3>
        ${q(`Zdraví`,h(1,A.health,C(O(G))))}
        ${q(`Energie na kouzla`,h(1,A.energy,C(l(G))))}
        ${q(`Stamina`,`<span class="pips">${`<i></i>`.repeat(P(G))}</span><small>${P(G)} úskoky nebo ${C(P(G)/N.run)} s běhu</small>`)}
        ${q(`Bez staminy`,`<small>jen chůze, za chvilku zas běžíš</small>`)}
        ${q(`Rána rukama`,`<b>${m[0]}</b>`)}
      </div>
      <div>
        <h3>Bloků za vteřinu</h3>
        ${ic.map(([e,t])=>q(e,h(t/x.sprintSpeed,A.stamina,C(t)))).join(``)}
        ${q(`Výskok`,`<b>${K(x.jumpSpeed)} bloky</b>`)}
        ${q(`Pád bez zranění`,`<b>${K(x.safeFallSpeed)} bloků</b>`)}
        ${q(`Pád na zvířeti`,`<small>jeho výskok + 1, nejméně ${K(x.safeFallSpeed)}</small>`)}
      </div>
    </div>`},J=d[2],Y=[0,1,2,3,4,5],oc=3.4,sc=(e,t)=>`<circle r="${e*oc}" class="${t}"/><text y="${-e*oc+11}">${e}</text>`,cc={id:`kouzla`,title:`Kouzla`,html(){let{use:e,swap:t,choose:n,place:r}=_.keyboard;return`
    <div class="chips big">
      <span>${s(`block:15`)}<span>U ohniště <b>${e}</b>, záložka <b>Kouzla</b>, zaplať XP</span></span>
      <span>${s(`held:stoneSword`)}<span><b>${t}</b> vezmi zbraň, <b>${n}</b> vyber kouzlo, <b>${r}</b> sešli</span></span>
    </div>
    <div class="cards">${d.map(({id:e,energy:t,xp:n})=>`
      <article data-of="${e}"><i class="orb" style="--colour:${S[e].color}"></i><h4>${S[e].name}</h4>
        <p>${uo(e,0)}</p>${h(t/60,A.energy,`${t} energie`)}
        <footer>${n?`naučíš se za ${n} XP`:`zdarma`}</footer></article>`).join(``)}
    </div>
    <h3>Kouzlo zesílíš u ohniště</h3>
    <div class="chips">
      <span><b>Léčení</b> kamarádovi ${Y.map(e=>C(i(J,e).friend)).join(` → `)} životů</span>
      <span><b>Tobě</b> ${Y.map(e=>C(i(J,e).self)).join(` → `)} životů</span>
      <span><b>Ostatní kouzla</b> mají s každým stupněm silnější zásah, vlna i větší dosah</span>
      <span><b>Cena</b> léčení ${Y.slice(0,-1).map(e=>a({spells:[`heal`],spellRanks:{heal:e}},J)).join(`, `)} XP, pak dál roste</span>
    </div>
    <h3>Léčení: koho a jak často</h3>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Dosah léčení shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        ${sc(f.range,`aimed`)}${sc(f.beside,`heals`)}
        <rect x="-5" y="-3" width="10" height="10" rx="2" class="you"/><text y="17">ty</text><path class="way" d="M7-1L44-28"/><rect x="45" y="-38" width="10" height="10" rx="2" class="friend"/><text x="50" y="-18">kamarád</text>
      </svg>
      <dl>
        <dt>Kamarád do ${f.beside} bloků</dt><dd class="yes">nemusíš mířit</dd>
        <dt>Kamarád do ${f.range} bloků</dt><dd class="yes">zamiř na něj</dd>
        <dt>Nikdo raněný</dt><dd>vyléčí tebe</dd>
        <dt>Kdo leží</dt><dd class="no">kouzlo nepomůže, musíš ho zvednout</dd>
        <dt>Jak často</dt><dd class="yes">kdykoli máš ${J.energy} energie</dd>
      </dl>
    </div>
    <h3>Odkud je energie</h3>
    <div class="chips">
      <span><b>+${C(rt.first)}</b> každou vteřinu</span><span><b>+8</b> zásah omráčeného nepřítele</span>
      <span><b>+12</b> vrácená střela</span><span><b>+25</b> přesné vykrytí</span>
    </div>
    <h3>Co dělá mráz</h3>
    <div class="chips">
      <span><b>${C(sn.seconds)} s</b> běžný nepřítel o třetinu pomalejší</span><span><b>Boss</b> jen o něco pomaleji chodí</span>
      <span><b>Další zpomalení</b> až ${sn.rest} s potom, do té doby jen zraní</span>
    </div>
    <p>Střely doletí 34 bloků.</p>`}},lc=`#ffd76a`,uc={here:`★`,above:`★↑`,below:`★↓`},X=e=>`<b style="color:${lc}">${uc[e]}</b>`,dc={id:`ukoly`,title:`Úkoly`,html:()=>`
    <p>Ve světě bez příběhu je vlevo nahoře úkol. Hra sama pozná, že je hotový, a ukáže další.</p>
    <div class="chips big">
      <span>${s(`friend:bush`)}<b>Natrhej si jahody (2/5)</b></span>
      <span>${s(`friend:frog`)}<b>Ochoč si žábu</b></span>
      <span>${s(`friend:unicorn`)}<b>Vylez na jednorožce</b></span>
    </div>
    <div class="chips">
      <span>${X(`here`)} na kompasu: kde to je a kolik bloků</span><span>${X(`above`)} je to nad tebou</span><span>${X(`below`)} je to pod tebou</span>
    </div>
    <ul>
      <li>Nic nezamykají. Dělej, co chceš, a v jakém pořadí chceš: co uděláš dřív, to se počítá taky.</li>
      <li>Každý má svoje. Co jde udělat jen jednou, třeba najít tři krystaly, počítá se všem.</li>
      <li>Úkol, který přijde během hry, má přednost, pak se vrátí ten tvůj.</li>
      <li>Tlačítka, která chtějí pořadí: hra řekne až po posledním, jestli celé sedí. Správné pořadí prozradí úkol vlevo nahoře, lidé nebo věci okolo.</li>
    </ul>`},el=[{item:`hands`,damage:m[0],from:`od začátku`},...an.flatMap(e=>{let t=(e=>ns().find(({id:t})=>t===e))(e);return t?[{item:e,damage:m[rn(e)],from:`${o(t.cost)}${t.from?` úroveň ${t.from}`:``}`}]:[]})],tl=Math.max(...el.map(({damage:e})=>e)),nl={id:`zbrane`,title:`Zbraně`,html:()=>`
    <div class="weapons">${el.map(({item:e,damage:t,from:n})=>`
      <div data-of="${e}">${s(`held:${e}`)}<b>${v[e]}</b>${h(t/tl,A.health,`${t}`)}<small>${n}</small></div>`).join(``)}
    </div>
    <p>Sekyra a krumpáč nikoho nezraní.</p>
    <h3>Obrana</h3>
    <div class="cards">
      <article><h4>Štít</h4><p>zastaví rychlé rány a střely, pustí ${u[0].through*100} %</p></article>
      <article><h4>Přesné vykrytí</h4><p>zvedni ho ${C(nt.exact)} s před ranou: omráčí, +25 energie</p></article>
      <article><h4>Úskok</h4><p>jediná obrana proti velkému nápřahu, stojí staminu</p></article>
    </div>`},rl={id:`svety`,title:`Kam jít hrát`,html:()=>`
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
    </dl>`},il=[`slime`,`husk`,`knight`,`golem`],Z=e=>C(un({kind:e}).essence),al=2.1,Q=(e,t,n,r)=>`<rect x="${t-5}" y="${n-5}" width="10" height="10" rx="2" class="${e}"/><text x="${t}" y="${n+15}">${r}</text>`,ol=({cost:e})=>e.essence??0,sl=e=>{let t=e.filter(e=>e>0);return`${Math.min(...t)}–${Math.max(...t)} XP`},$=(e,t,n)=>`<article><h4>${e}</h4><p>${t}</p><footer><b class="xp">${n}</b></footer></article>`,cl=[1,5,10,20,30],ll=e=>({xp:tr(e),skills:g()}),ul=cl.at(-1),dl=ll(ul),eu=e=>{let t=ll(e);return`<tr><th>${e}</th>
    <td>${h(O(t)/O(dl),A.health,C(O(t)))}</td>
    <td>${h(l(t)/l(dl),A.energy,C(l(t)))}</td>
    <td>${h(M(e)/M(ul),A.gold,`${C(M(e))}×`)}</td>
    <td>${C(tr(e))}</td></tr>`},tu=[ac,aa,rl,dc,{id:`xp`,title:`XP a úroveň`,html:()=>`
    <h3>Odkud jsou</h3>
    <div class="chips big paying">${il.map(e=>`
      <span>${s(`foe:${e}`)}<span>${F[e]} <b class="xp">+${Z(e)}</b></span></span>`).join(``)}
    </div>
    <div class="chips big">
      <span>${s(`chest`)}<span><b>Truhla</b> každému jeho odměna <b class="xp">do +${nn.usual}</b>, u bosse <b class="xp">do +${nn.boss}</b></span></span>
      <span>${s(`friend:racer`)}<span><b>Lidé a minihry</b> někdy, každému zvlášť</span></span>
      <span>${s(`block:17`)}<span><b>Svatyně</b> <b class="xp">+10</b> všem kolem</span></span>
    </div>
    <p>Čím silnější nepřítel, tím víc. Úkol vlevo nahoře sám XP nedává.</p>
    <h3>Kdo je dostane za nepřítele</h3>
    <div class="fire">
      <svg viewBox="-100 -100 200 200" role="img" aria-label="Kdo dostane XP, pohled shora">
        <rect x="-100" y="-100" width="200" height="200" rx="10" class="ground"/>
        <circle r="${30*al}" class="pays"/><text y="${-30*al+11}">30 bloků</text>
        ${Q(`foe`,0,-14,F.husk)}${Q(`you`,-30,20,`ty +${Z(`husk`)}`)}${Q(`friend`,28,20,`kamarád +${Z(`husk`)}`)}${Q(`friend`,78,76,`dál 0`)}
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
      ${$(`<a href="#vybava">Výbava</a>`,`u ohniště`,sl(ct.map(ol)))}
      ${$(`<a href="#kouzla">Kouzla</a>`,`u ohniště, stupně dráž`,sl(te.map(e=>e.xp)))}
      ${$(`Dovednosti`,`u ohniště`,`od ${dn(0)} XP`)}
      ${$(re.brew,`kdekoli`,`${ol(ne.find(({id:e})=>e===`brew`))} XP`)}
      ${$(`Golem znovu`,`u oltáře`,`20 XP`)}
    </div>
    <h3>Dovednosti</h3>
    <div class="cards">${on.map(e=>`
      <article data-of="${e}"><h4>${es[e]}</h4><p>${function(e,t){let n=t=>({xp:0,skills:{...g(),[e]:t}}),[r,S]=[n(t),n(1)],_=(e,t)=>`+${C((e(S)-t)*100)} %`;switch(e){case`health`:return`+${C(O(S)-O(r))} zdraví`;case`strength`:return`silnější zásah: ${_(ie,1)}`;case`fitness`:return[P(S)>P(r)&&`úskoky za sebou ${P(r)} → ${P(S)}`,`stamina se plní ${_(ni,1)}`].filter(Boolean).join(`, `);case`recovery`:return`rány se samy hojí rychleji: ${_(ae,1)}`;case`gathering`:return`víc dřeva a bloků: ${_(oe,0)}`}}(e,0)}</p></article>`).join(``)}
    </div>
    <p class="steps">Cena stupňů: ${[0,1,2,3,4,5].map(e=>`<b>${dn(e)}</b>`).join(` → `)} … XP</p>
    <h3>Co přidá úroveň</h3>
    <table class="levels">
      <tr><th>Úroveň</th><td>Zdraví</td><td>Energie</td><td>Kopání</td><td>XP celkem</td></tr>
      ${cl.map(eu).join(``)}
    </table>
    <p>Počítá se ze všech získaných XP: utrácení ani smrt ji nesníží.</p>`},oo,rc,ss,nl,cc,cr,ia,no,ti,ta,la,di,ir];await e(),document.querySelector(`nav`).innerHTML=tu.map(({id:e,title:t})=>`<a href="#${e}">${t}</a>`).join(``),document.querySelector(`main`).innerHTML=tu.map(({id:e,title:t,html:n})=>`<section id="${e}"><h2>${t}</h2>${n()}</section>`).join(``).replaceAll(` %`,`\xA0%`),location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView(),t(()=>cn(()=>import(`./pictures-CUA80xcT.js`),__vite__mapDeps([0,1,2,3]),import.meta.url)).then(({drawPictures:e})=>e(document)).catch(e=>console.warn(`Without pictures:`,e));