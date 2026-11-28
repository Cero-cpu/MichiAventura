
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=320;const H=176,T=16,ROWS=11;
const LV=[
{n:'MUNDO 1: BOSQUE',w:90,sky:['#7ec8f2','#9ad6f5','#b9e4f7','#d6f0fa'],top:'#4caf50',body:'#8d5a35',dk:'#6b4126',rock:'#4a3440',rk2:'#5e434d',rk3:'#33232d',g1:'#8fe03a',g2:'#4aa82c',g3:'#d6ff8a',ol:'#8a7284',far:'#6fbf73',en:'#7b4fa0',
ground:[[0,18],[21,34],[37,52],[55,70],[73,89]],
plat:[[10,7,3],[24,7,3],[28,5,3],[40,7,4],[46,5,3],[58,7,3],[63,5,3],[76,7,4]],
fish:[[6,8],[7,8],[8,8],[11,6],[12,6],[25,6],[26,6],[29,4],[30,4],[41,6],[42,6],[43,6],[47,4],[48,4],[59,6],[60,6],[64,4],[65,4],[77,6],[78,6],[5,3],[68,8],[69,8],[70,3],[81,6],[83,4],[81,2]],
spikes:[],en:[26,45,61],flag:86,wall:[[5,5],[67,5],[70,5]],ch:[[80,6]]},
{n:'MUNDO 2: DESIERTO',w:100,sky:['#f7a65a','#f9bd6f','#fbd38b','#fde7b0'],top:'#e8c26a',body:'#c98b45',dk:'#a56a2c',rock:'#8a5a3a',rk2:'#a26c45',rk3:'#6b4229',g1:'#d4d94a',g2:'#8fa83a',g3:'#f4ffa0',ol:'#d9a877',far:'#e09a50',en:'#c0392b',
ground:[[0,14],[18,28],[31,40],[44,58],[61,72],[76,99]],
plat:[[8,7,3],[20,7,2],[23,5,3],[33,7,3],[37,5,2],[47,7,3],[52,5,3],[63,7,3],[67,5,3],[79,7,4],[85,5,3]],
fish:[[4,8],[5,8],[9,6],[10,6],[24,4],[25,4],[34,6],[35,6],[38,4],[48,6],[49,6],[53,4],[54,4],[64,6],[65,6],[68,4],[80,6],[81,6],[86,4],[87,4],[91,6],[93,4],[91,2],[56,3]],
spikes:[],en:[22,35,55,66],flag:96,ch:[[90,7]],wall:[[56,5]]},
{n:'MUNDO 3: CIUDAD NOCTURNA',w:110,sky:['#0d0b26','#17143b','#241e52','#34296b'],top:'#7c6fd6',body:'#3b3470',dk:'#29244f',rock:'#2e2a5e',rk2:'#3f3a7a',rk3:'#1e1b42',g1:'#4ff0c0',g2:'#1fa88f',g3:'#b8fff0',ol:'#6a62c0',far:'#1e1a45',en:'#5c6bc0',
ground:[[0,12],[16,26],[29,38],[42,54],[58,68],[72,82],[86,109]],
plat:[[6,7,3],[18,7,3],[21,5,2],[31,7,3],[34,5,3],[44,7,3],[49,5,3],[60,7,3],[64,5,3],[74,7,3],[78,5,3],[88,7,3],[93,5,3]],
fish:[[3,8],[4,8],[7,6],[8,6],[19,6],[20,6],[22,4],[32,6],[33,6],[35,4],[36,4],[45,6],[46,6],[50,4],[61,6],[62,6],[65,4],[75,6],[76,6],[79,4],[89,6],[90,6],[94,4],[95,4],[100,6],[102,4],[100,2],[53,3]],
spikes:[],en:[8,20,33,47,62,75,90],flag:106,ch:[[99,8]],wall:[[53,5]]}
];
function gen(sd,w,df,xs){let s=sd;const rn=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),ri=(a,b)=>a+Math.floor(rn()*(b-a+1));
const o={w,ground:[],plat:[],fish:[],spikes:[],en:[],xt:[],flag:w-5,sp:[],ch:[],wall:[]};let c=0,first=1,kz=0;
while(c<w-16){if(!first&&c>12&&c+17<w-16&&++kz%3===0){const a=c,b=a+12,t=(kz/3)&1;o.ground.push([a,b]);
if(t){o.ch.push([a+3,7+(((kz/3)>>1)&1)]);o.fish.push([a+4,6],[a+6,4],[a+4,2]);if(df>.3)o.xt.push(['f',a+5,4])}
else{o.wall.push([a+3,5],[a+8,6]);o.fish.push([a+3,3],[a+8,2],[a+5,8],[a+6,8])}
if(df>1)o.xt.push(['l',b+1,0]);o.fish.push([b+1,6],[b+2,6]);c=b+3;continue}
const a=c,b=Math.min(w-14,c+(first?ri(10,13):ri(8,13)-Math.round(df*2))),m=b-a;first=0;o.ground.push([a,b]);
const pl0=o.plat.length;if(m>=8&&rn()<.75){const pc=ri(a+2,b-5),l=ri(3,4);o.plat.push([pc,7,l]);for(let k=0;k<l;k++)o.fish.push([pc+k,6]);
if(rn()<.55){const q=pc+l+1;o.plat.push([q,5,3]);for(let k=0;k<3;k++)o.fish.push([q+k,4])}}
else if(m>=6){const fc=ri(a+3,b-2);o.fish.push([fc,8],[fc+1,8])}
if(m>=6){if(rn()<.5+df*.4){const q=ri(a+4,b-2);if(df>1)o.spikes.push(q)}if(rn()<(df>1?.4:.5+df*.4))o.en.push(ri(a+4,b-2));
if(rn()<(df>1?.45:.35+df*.5)){const t=xs[ri(0,xs.length-1)],cc=ri(a+3,b-1);o.xt.push(t==='c'?['c',cc]:[t,cc,ri(5,6)])}}
if(m>=7&&a>3&&o.plat.length===pl0&&rn()<.5+df*.15)o.sp.push(a+2);if(df>1&&rn()<.7)o.xt.push(['l',b+1,0]);o.fish.push([b+1,6],[b+2,6]);c=b+ri(2,df>.4?3:2)+1}
o.ground.push([c,w-1]);return o}
const KK=['rock','rk2','rk3','g1','g2','g3','ol','far'];
function mk(n,sd,w,df,xs,sky,c,x){const o=gen(sd,w,df,xs);KK.forEach((k,i)=>o[k]=c[i]);return Object.assign(o,{n,sky},x)}
Object.assign(LV[0],{beam:1,sun:['#fff3a0',40,22,16],sp:[17,33,52],tips:[[3,'EMPUJA LA PARED Y TREPA'],[8,'VIGILA TU BARRA DE FUERZA'],[15,'SALTA EN EL TRAMPOLIN'],[22,'PISA A LOS ENEMIGOS'],[77,'SALTA DE PARED A PARED']]});Object.assign(LV[1],{k:1,sun:['#ffe07a',200,40,40],tint:'rgba(255,140,40,.07)',sp:[14,28,58,72],tips:[[8,'LOS CACTUS NO SE PISAN'],[87,'CAMBIA DE PARED A TIEMPO']]});Object.assign(LV[2],{k:2,tint:'rgba(90,60,200,.08)',sp:[12,54,82],tips:[[11,'PISA A LOS FANTASMAS'],[96,'ALTO: SALTA ENTRE PAREDES']]});
LV.push(mk('MUNDO 4: MONTAÑA NEVADA',11,115,.35,['f'],['#9fc4e8','#b7d6f0','#cfe5f6','#e6f2fb'],['#5b6f8a','#71879f','#3f5068','#ffffff','#c8dcf0','#ffffff','#9fb4cc','#a9c3dc'],{tr:'#5a4a42',l1:'#dff0ff',l2:'#ffffff',sun:['#fff6d0',50,26,14],tint:'rgba(180,220,255,.08)',fall:'#ffffff',fd:1}),
mk('MUNDO 5: VOLCAN',23,125,.5,['g','f'],['#2a0d12','#4a1414','#7a2214','#b8431c'],['#3a2420','#523228','#24140f','#ff9a3c','#c0431c','#ffd27a','#7a4a3a','#3a1612'],{tr:'#2a1a1a',l1:'#7a2a1a',l2:'#c0452a',sun:['#ffb347',210,30,30],tint:'rgba(255,80,20,.08)',fall:'#ffb347',fd:.3,up:1}),
mk('MUNDO 6: CUEVA CRISTAL',37,130,.65,['g','c'],['#0a1a2a','#0f2a3a','#143a4a','#1a4a5a'],['#1e3a4a','#2a5266','#122430','#6ff0ff','#2aa8c0','#d6ffff','#4a8aa0','#13303f'],{k:2,tint:'rgba(40,200,220,.07)'}),
mk('MUNDO 7: ISLA TROPICAL',51,135,.8,['c','f'],['#4fd1d9','#7fe0e0','#aaeee6','#d8faf0'],['#8a6a4a','#a58058','#6b4f35','#f4d77a','#d9b25a','#fff0b8','#c9a574','#3fb58a'],{k:1,sun:['#fff3a0',60,20,18],tint:'rgba(255,230,120,.06)'}),
mk('MUNDO 8: CIELO',77,150,1,['g','f','c'],['#b79cff','#c9b3ff','#e0cfff','#f6e6ff'],['#6a5aa8','#8070c4','#4a3d82','#ffd1f0','#e08ac8','#ffffff','#a99bd9','#c4aef0'],{tr:'#e8d8ff',l1:'#b9a5ff',l2:'#ffffff',sun:['#fff3a0',70,20,20],fall:'#ffffff',fd:.4}));
LV.push(mk('MUNDO 9: CASTILLO DE LAVA',99,170,1.01,['g','f'],['#1a0508','#3a0d12','#5e1a14','#8c2a14'],['#3b2a33','#523a46','#24161d','#8c5a5a','#5e3a3e','#d99a7a','#7a5a66','#2a0c12'],{k:2,lava:1,tint:'rgba(255,60,20,.10)',fall:'#ffb347',fd:.3,up:1,tips:[[6,'PUAS Y LAVA: CUIDADO']]}));
if(window.MICHI_LEVELS)Object.keys(MICHI_LEVELS).forEach(k=>{const o=MICHI_LEVELS[k],i=+k;if(i<LV.length)Object.assign(LV[i],o);else if(i===LV.length)LV.push(Object.assign({},o))});
/* ===== TEMAS DE MUNDO: fondos y adornos propios (volcán, cueva, isla, cielo, castillo, mina, cementerio) =====
   Todo se dibuja una vez en lienzos fuera de pantalla y luego solo se copia; lo animado son pocos píxeles por cuadro. */
const THM={4:'vol',5:'cue',6:'isl',7:'cie',8:'cas',10:'min',12:'cem'};
Object.keys(THM).forEach(i=>{if(LV[i])LV[i].th=THM[i]});
if(LV[4])LV[4].lava=LV[4].lava||1;if(LV[6])LV[6].lava=LV[6].lava||3;
const THC=new WeakMap();
function hx2(c){const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255]}
function rgba(c,a){const [r,g,b]=hx2(c);return 'rgba('+r+','+g+','+b+','+a+')'}
function mix(c1,c2,t){const a=hx2(c1),b=hx2(c2);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function mkC(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');return [c,x,(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(a|0,b|0,ww===undefined?1:ww,hh===undefined?1:hh)}]}
function rng(s){return ()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}
function disc(P,cx,cy,r,col){for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(Math.max(0,r*r-y*y)));P(col,cx-w,cy+y,2*w+1,1)}}
function tileL(c,par,y,cb){const w=c.width;let x=-(Math.floor(cb*par)%w);for(;x<W;x+=w)ctx.drawImage(c,x,y)}
function thS(d,make){let s=THC.get(d);if(!s){s=make();THC.set(d,s)}return s}
// perfil de montaña continuo y repetible
function ridge(w,base,amp,f,seed){const r=rng(seed),ph=[r()*6.28,r()*6.28,r()*6.28],o=[];for(let x=0;x<w;x++){const t=x/w*6.2832;o.push(Math.round(base+amp*(Math.sin(t*f+ph[0])*.55+Math.sin(t*f*2+ph[1])*.3+Math.sin(t*f*5+ph[2])*.15)))}return o}
function fillRidge(P,hs,H0,col,top){hs.forEach((h,x)=>{P(col,x,H0-h,1,h);if(top)P(top,x,H0-h,1,1)})}
function embers(col,n,sp){for(let i=0;i<n;i++){const y=H-((tick*sp*(1+(i%4)*.25)+i*41)%160),x=((i*97+Math.sin((tick+i*30)/40)*6)%W+W)%W,a=Math.min(1,(H-y)/40)*.9;ctx.fillStyle=rgba(col,a.toFixed(2));ctx.fillRect(x|0,y|0,1,1)}}
function strata(P,w,h,col,seed){const r=rng(seed);for(let i=0;i<Math.round(w*h/700);i++){let x=r()*w|0,y=r()*h|0;const n=8+r()*26|0;for(let k=0;k<n;k++){P(col,x,y,1+(r()*2|0),1);x+=1+(r()*2|0);if(r()<.3)y+=r()<.5?1:-1}}}
function twinkle(col,n,y0,y1,seed){const r=rng(seed);for(let i=0;i<n;i++){const x=(r()*W)|0,y=(y0+r()*(y1-y0))|0,ph=(tick/9+i*3.7)%12;if(ph<3){ctx.fillStyle=col;ctx.fillRect(x,y,1,1);if(ph>1&&ph<2){ctx.fillStyle=rgba('#ffffff',.6);ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}}}}

/* ---------- VOLCÁN ---------- */
function bgVol(d,cb){const S=thS(d,()=>{
 const [c1,,P]=mkC(420,118),body=mix(d.far,'#5a2a20',.35),dark=mix(d.far,'#000000',.25);
 const prof=x=>{const v=(cx,hw,h)=>Math.max(0,h-Math.abs(x-cx)*h/hw);return Math.max(12,v(210,190,104),v(48,70,46),v(372,70,52))};
 for(let x=0;x<420;x++){let h=Math.round(prof(x));if(Math.abs(x-210)<12)h=Math.min(h,96+((Math.abs(x-210)>8)?2:0));P(x<210?body:dark,x,118-h,1,h);P(mix(body,'#ff6a1e',.25),x,118-h,1,1)}
 // ríos de lava desde el cráter
 [[-1,.62],[1,.5],[-1,.38]].forEach(([s,k],j)=>{let x=210+s*(4+j*3);for(let y=118-95;y<118-6;y++){x+=s*k*(1+.4*Math.sin(y/5+j));const t=(y-(118-95))/90;P(mix('#ffd24a','#a8200c',t),x,y,t<.5?2:1,1)}});
 disc(P,210,118-97,9,rgba('#ff8a2e',.35));P('#ffd24a',203,118-97,15,2);P('#ff6a1e',202,118-95,17,1);
 const [c2,,Q]=mkC(300,64),hs=ridge(300,26,12,3,9);fillRidge(Q,hs,64,mix(d.far,'#000000',.45),mix(d.far,'#ff6a1e',.18));
 const r=rng(5);for(let i=0;i<9;i++){let x=(r()*300)|0,y=64-hs[x]+3;for(let k=0;k<6&&y<62;k++){Q(k<2?'#ff9a2e':'#c0431c',x,y,1,1);x+=r()<.5?1:-1;y+=1}}
 return {c1,c2}});
 tileL(S.c1,.08,H-150,cb);
 // humo del cráter
 const w1=S.c1.width,o1=Math.floor(cb*.08)%w1;for(let bx=-o1;bx<W+40;bx+=w1){const cx=bx+210,cy=H-150+118-100;for(let k=0;k<7;k++){const a=(tick*.35+k*22)%150,t=a/150;rnd(rgba('#3a2626',(.55*(1-t)).toFixed(2)),cx+a*.35+Math.sin(a/9)*3-3-a/14,cy-a*.55,6+a/14|0)}}
 tileL(S.c2,.22,H-64,cb);embers('#ffb347',26,.45)}
function decoVol(){const o=[];
 {const [c,,P]=mkC(20,30);P('#1a0f0f',9,6,3,24);P('#2a1a18',9,6,1,24);[[9,12,-1],[11,9,1],[9,18,-1],[11,15,1]].forEach(([x,y,s])=>{for(let k=0;k<6;k++)P('#1a0f0f',x+s*k,y-(k>>1),1,1)});P('#ff6a1e',3,9,1,1);P('#ffb347',16,6,1,1);P('#ff6a1e',4,15,1,1);P('#3a2626',7,28,8,2);o.push(c)}
 {const [c,,P]=mkC(18,11);P('#2a1a1a',2,3,14,8);P('#2a1a1a',4,1,9,2);P('#4a2a24',4,1,6,1);P('#4a2a24',2,3,3,1);[[6,3],[7,4],[7,5],[8,6],[9,7],[9,8]].forEach(([x,y])=>P('#ff6a1e',x,y,1,1));P('#ffd24a',7,5,1,1);P('#ff6a1e',12,5,1,1);P('#ff9a2e',13,6,1,1);o.push(c)}
 {const [c,,P]=mkC(16,8);P('#2a1a1a',1,4,14,4);P('#3a2420',3,2,10,2);P('#120808',6,2,4,2);P('#ff6a1e',7,3,2,1);c.sm=[8,1];o.push(c)}
 return o}

/* ---------- CUEVA DE CRISTAL ---------- */
function bgCue(d,cb){const S=thS(d,()=>{
 const rock=mix(d.far,'#000000',.15),rl=mix(d.far,'#2a5266',.4);
 const [c1,,P]=mkC(360,176);const r=rng(11);
 strata(P,360,176,rgba('#000000',.22),12);strata(P,360,176,rgba('#6ff0ff',.07),13);
 // estalactitas desde el techo
 for(let x=0;x<360;){const w=6+r()*12|0,h=10+r()*44|0;for(let k=0;k<h;k++){const ww=Math.max(1,Math.round(w*(1-k/h))),x0=x+((w-ww)>>1);P(rock,x0,k,ww,1);P(rl,x0,k,1,1);if(ww>2)P(mix(rock,'#000000',.3),x0+ww-1,k,1,1)}P(rgba('#d6ffff',.5),x+(w>>1),h-1,1,2);x+=w+(r()*10|0)}
 // estalagmitas lejanas
 for(let x=0;x<360;){const w=8+r()*14|0,h=14+r()*40|0;for(let k=0;k<h;k++){const ww=Math.max(1,Math.round(w*(k/h)));P(mix(rock,'#000000',.2),x+((w-ww)>>1),150-h+k,ww,1)}x+=w+(r()*16|0)}
 // cristales de fondo con halo
 const [c2,,Q]=mkC(300,90);const r2=rng(23);
 for(let i=0;i<6;i++){const bx=20+i*50+(r2()*20|0),col=i%3===1?'#ff7ad9':'#6ff0ff';disc(Q,bx,72,22,rgba(col,.06));disc(Q,bx,74,14,rgba(col,.08));disc(Q,bx,76,8,rgba(col,.1));
  for(let k=0;k<4;k++){const hh=10+r2()*26|0,x0=bx-8+k*4+(r2()*3|0),ww=3;for(let y=0;y<hh;y++){const wv=y<3?Math.max(1,y):ww;Q(mix(col,'#0a1a2a',.3),x0+((ww-wv)>>1),88-hh+y,wv,1)}Q(rgba('#ffffff',.6),x0+1,88-hh+2,1,Math.max(2,hh>>2))}}
 return {c1,c2}});
 tileL(S.c1,.1,0,cb);tileL(S.c2,.25,H-100,cb);twinkle('#d6ffff',22,10,140,7)}
function decoCue(){const o=[],cr=(cols,hs,w)=>{const [c,,P]=mkC(w,Math.max(...hs)+3);const H0=c.height;hs.forEach((h,i)=>{const col=cols[i%cols.length],x0=2+i*4;for(let y=0;y<h;y++){const wv=y<2?1+y:4;P(y<2?mix(col,'#ffffff',.3):col,x0+((4-wv)>>1),H0-h+y,wv,1)}P('#ffffff',x0+1,H0-h+2,1,Math.max(1,h>>2));P(mix(col,'#000000',.35),x0+3,H0-h+3,1,h-3)});P(rgba('#0a1a2a',.6),0,H0-2,w,2);c.gl=[w>>1,H0-6,cols[0]];return c};
 o.push(cr(['#6ff0ff','#2aa8c0','#6ff0ff'],[9,15,8],16));o.push(cr(['#ff7ad9','#c04aa8','#ff7ad9','#ff9ae6'],[7,12,17,9],20));o.push(cr(['#9fffe0','#6ff0ff'],[11,6],12));
 {const [c,,P]=mkC(14,12);[[3,5,5],[9,7,4]].forEach(([x,h,r])=>{P('#d6ffff',x,12-h,1,h);for(let k=-r;k<=r;k++)P(Math.abs(k)<r?'#6ff0ff':'#2aa8c0',x+k,12-h-(Math.abs(k)<r-1?1:0),1,1);P('#ffffff',x-1,12-h,1,1)});c.gl=[6,5,'#6ff0ff'];o.push(c)}
 return o}

/* ---------- ISLA TROPICAL ---------- */
function bgIsl(d,cb){const S=thS(d,()=>{
 const [c1,,P]=mkC(320,40);const sea=['#3fb8d0','#2fa0c0','#2588ad','#1f7298'];sea.forEach((c,i)=>P(c,0,6+i*8,320,i===3?20:8));P('#bff4ff',0,6,320,1);
 // islas lejanas con palmeras
 [[60,30,7],[210,46,9]].forEach(([cx,hw,h])=>{for(let x=-hw;x<=hw;x++){const hh=Math.round(h*(1-(x/hw)**2));P('#2f8a7a',cx+x,7-hh,1,hh)}for(let k=0;k<2;k++){const px=cx-6+k*12;P('#1f5a50',px,7-h-8,1,9);[[-4,0],[-2,-1],[2,-1],[4,0],[0,-2]].forEach(([dx,dy])=>P('#1f6a50',px+dx,7-h-8+dy,2,1))}});
 return {c1}});
 if(d.sun)sunPx(d.sun[0],d.sun[1],d.sun[2],d.sun[3]);
 const oc=Math.floor(cam*.15);for(let k=0;k<5;k++){const cx=(((k*97-oc)%(W+60))+W+60)%(W+60)-30,cy=12+(k%3)*14;R('#ffffffcc',cx,cy,30,6);R('#ffffffcc',cx+6,cy-4,16,4)}
 tileL(S.c1,.06,H-80,cb);
 for(let i=0;i<20;i++){const x=((i*53-Math.floor(cb*.06)+tick*.2*(i%2?1:-1))%W+W)%W,y=H-72+(i*7)%30;if(((tick>>3)+i)%5<3){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x|0,y,2+(i%3),1)}}}
function decoIsl(){const o=[];
 const palm=(h,lean,flip)=>{const [c,,P]=mkC(34,h+12);const H0=c.height;let x=17;for(let y=0;y<h;y++){const xx=Math.round(x+lean*(y/h)**2*6*(flip?-1:1));P('#8a5a35',xx,H0-1-y,3,1);if(y%3===0)P('#6b4126',xx,H0-1-y,3,1);if(y===h-1){c.top=[xx+1,H0-1-y]}}
  const [tx,ty]=c.top;[[-1,0],[1,0],[-1,1],[1,1],[0,-1]].forEach(([sx,sy],j)=>{for(let k=0;k<13;k++){const px=tx+sx*k,py=ty+(sy>0?Math.round(k*k/14):sy<0?-Math.round(k/3):Math.round(k*k/26))-1;if(sy<0&&k>6)break;P(k%4===3?'#2a8a3a':'#3fb84e',px,py,1,2);if(k>2&&k%2)P('#1f6a2a',px,py+2,1,1)}});P('#6b4126',tx-1,ty,3,3);P('#a0703a',tx,ty+1,1,1);return c};
 o.push(palm(26,1,0));o.push(palm(32,1.4,1));
 {const [c,,P]=mkC(20,11);disc(P,6,7,5,'#2f8a3a');disc(P,13,7,5,'#3fb84e');disc(P,10,5,4,'#4fd060');[[5,4,'#ff4d6d'],[13,5,'#ffd24a'],[9,8,'#ff7ad9']].forEach(([x,y,cl])=>{P(cl,x,y,2,2);P('#ffffff',x,y,1,1)});P('#1f6a2a',2,10,16,1);o.push(c)}
 {const [c,,P]=mkC(14,7);disc(P,7,5,4,'#c9a574');P('#e8cfa0',5,2,3,1);P('#ff9ab0',10,4,2,2);P('#ffffff',10,4,1,1);o.push(c)}
 return o}

/* ---------- CIELO ---------- */
function bgCie(d,cb){const S=thS(d,()=>{
 const cloud=(w,h,seed,col,sh)=>{const [c,,P]=mkC(w,h);const r=rng(seed);for(let x=8;x<w-8;x+=10+(r()*8|0)){const rr=8+(r()*10|0);disc(P,x,h-rr+2,rr,sh)}for(let x=8;x<w-8;x+=10+(r()*8|0)){const rr=7+(r()*9|0);disc(P,x,h-rr,rr,col)}P(col,0,h-6,w,6);return c};
 const c1=cloud(300,60,3,'#f6eaff','#d9c6ff'),c2=cloud(260,50,8,'#ffffff','#e6d8ff');
 const [c3,,P]=mkC(360,60);[[70,22,14],[250,30,10]].forEach(([cx,y,hw])=>{for(let x=-hw;x<=hw;x++){const top=Math.abs(x)>hw-2?1:0,hh=Math.round(10*(1-(Math.abs(x)/hw)**1.5));P('#8070c4',cx+x,y+top,1,hh);P(Math.abs(x)<hw-1?'#ffd1f0':'#e08ac8',cx+x,y+top,1,2)}P('#e8d8ff',cx-1,y-6,1,6);disc(P,cx,y-8,3,'#ffb3e6');P('#bfe9ff',cx+hw-3,y+10,1,24)});
 return {c1,c2,c3}});
 if(d.sun)sunPx(d.sun[0],d.sun[1],d.sun[2],d.sun[3]);
 tileL(S.c3,.12,26,cb);tileL(S.c1,.15,H-104,cb);tileL(S.c2,.3,H-62,cb);
 ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(0,H-14,W,14)}
function decoCie(){const o=[];
 {const [c,,P]=mkC(22,30);P('#e8d8ff',10,14,2,16);P('#c4aef0',11,14,1,16);disc(P,11,10,9,'#e08ac8');disc(P,10,9,8,'#ffb3e6');disc(P,8,7,4,'#ffd1f0');P('#ffffff',7,5,2,1);o.push(c)}
 {const [c,,P]=mkC(24,12);disc(P,6,7,5,'#e6d8ff');disc(P,13,6,6,'#ffffff');disc(P,19,8,4,'#f6eaff');P('#d9c6ff',2,11,20,1);o.push(c)}
 {const [c,,P]=mkC(14,16);P('#9fe0c0',6,6,1,10);[[6,2,'#ffd24a'],[3,4,'#ff9ae6'],[9,4,'#9fd8ff']].forEach(([x,y,cl])=>{P(cl,x-1,y,3,1);P(cl,x,y-1,1,3);P('#ffffff',x,y,1,1)});P('#9fe0c0',3,5,1,11);P('#9fe0c0',9,5,1,11);o.push(c)}
 return o}

/* ---------- CASTILLO DE LAVA ---------- */
function bgCas(d,cb){const S=thS(d,()=>{
 const st=mix(d.far,'#3b2a33',.5),sd=mix(st,'#000000',.35),lt=mix(st,'#d99a7a',.15);
 const [c1,,P]=mkC(400,120),B=120;
 P(st,0,B-46,400,46);for(let x=0;x<400;x+=8)P(st,x,B-50,5,4);P(lt,0,B-46,400,1);
 [[40,16,92],[140,22,110],[250,14,84],[340,18,100]].forEach(([cx,w,h])=>{P(st,cx-w/2,B-h,w,h);P(sd,cx+w/2-3,B-h,3,h);for(let x=0;x<w;x+=4)P(st,cx-w/2+x,B-h-3,2,3);
  for(let k=0;k<12;k++)P(sd,cx-w/2-1+k,B-h-4-k*1.6,w+2-2*k,2);P('#3a0d12',cx,B-h-26,1,8);P('#c02a12',cx+1,B-h-26,5,3);
  for(let y=B-h+10;y<B-20;y+=16){P('#2a0c12',cx-2,y,4,7);P('#ffb347',cx-1,y+2,2,4);P('#ffd24a',cx-1,y+2,1,1)}});
 for(let x=10;x<400;x+=26){P('#2a0c12',x,B-30,4,8);P('#ff9a2e',x+1,B-28,2,5)}
 const [c2,,Q]=mkC(256,150);[[0],[128]].forEach(([x])=>{Q(sd,x+8,0,14,150);Q(st,x+8,0,11,150);Q(lt,x+8,0,1,150);for(let y=8;y<150;y+=12)Q(sd,x+8,y,11,1);
  for(let k=0;k<106;k++){const t=k/106,y=Math.round(Math.sin(t*Math.PI)*-26+30);Q(st,x+22+k,0,1,y);Q(sd,x+22+k,y-2,1,2)}
  Q('#8c1a14',x+60,24,18,40);for(let k=0;k<9;k++)Q('#8c1a14',x+60+k,64+(k>>1),18-2*k,1);Q('#ffd24a',x+66,34,6,6);Q('#8c1a14',x+68,36,2,2);Q('#5e1a14',x+76,24,2,40);Q('#3a2620',x+58,22,22,2)});
 return {c1,c2}});
 tileL(S.c1,.1,H-150,cb);tileL(S.c2,.3,0,cb);
 const w2=S.c2.width,o2=Math.floor(cb*.3)%w2;for(let bx=-o2;bx<W+w2;bx+=w2)[0,128].forEach(x=>{const fx=bx+x+15,f=(tick>>2)&3;R('#3a2620',fx-2,92,5,3);R('#ff6a1e',fx-1,86-f%2,3,6);R('#ffd24a',fx,88,1,3);rnd('rgba(255,140,40,.10)',fx-10,78,21)});
 embers('#ffb347',22,.5)}
function decoCas(){const o=[];
 {const [c,,P]=mkC(14,18);P('#3a2620',6,7,2,11);P('#5e3a3e',2,5,10,3);P('#24161d',3,8,8,1);P('#3a2620',4,16,6,2);c.fl=[7,4];o.push(c)}
 {const [c,,P]=mkC(14,24);P('#5e3a3e',2,8,10,16);P('#3b2a33',9,8,3,16);P('#7a5a66',2,8,1,16);for(let y=10;y<24;y+=5)P('#3b2a33',2,y,10,1);[[2,8],[4,6],[6,7],[8,5],[10,7],[12,8]].forEach(([x,y],i)=>P(i%2?'#7a5a66':'#5e3a3e',x,y,2,8-y+1));P('#3b2a33',0,22,14,2);o.push(c)}
 {const [c,,P]=mkC(12,30);P('#5e3a3e',2,2,1,28);P('#c02a12',3,3,7,12);for(let k=0;k<4;k++)P('#c02a12',3+k,15+(k>>1),7-2*k,1);P('#ffd24a',5,6,3,3);P('#8c1a14',9,3,1,12);P('#3a2620',1,28,4,2);o.push(c)}
 return o}

/* ---------- MINA DE ORO ---------- */
function bgMin(d,cb){const S=thS(d,()=>{
 const rock=mix(d.far||'#2a1d12','#1a120a',.3);
 const [c1,,P]=mkC(320,176);const r=rng(31);
 strata(P,320,176,rgba('#000000',.25),32);strata(P,320,176,rgba('#c9952a',.10),33);
 for(let i=0;i<16;i++){const x=r()*316|0,y=8+r()*124|0;for(let k=0;k<5;k++){const a=x+(r()*7|0)-3,b=y+(r()*5|0)-2;P('#8a6a1a',a,b+1,3,2);P('#c9952a',a,b,3,2);P('#ffd24a',a,b,2,1)}P('#fff3a0',x,y,1,1)}
 const [c2,,Q]=mkC(192,176);const wd='#6b4a2a',wl='#8d6a3a',wk='#3a2614';
 [[20],[172]].forEach(([x])=>{Q(wk,x-1,40,8,110);Q(wd,x,40,6,110);Q(wl,x,40,1,110);for(let y=48;y<150;y+=14)Q(wk,x,y,6,1)});
 Q(wk,10,34,180,9);Q(wd,10,35,180,7);Q(wl,10,35,180,1);for(let x=16;x<190;x+=22)Q(wk,x,37,2,2);
 [[24,1],[168,-1]].forEach(([x,s])=>{for(let k=0;k<14;k++)Q(wd,x+s*k,43+k,3,2)});
 Q(wk,95,43,1,8);Q('#3a2614',91,51,9,2);Q('#ffd24a',92,53,7,6);Q('#fff3a0',94,54,3,4);Q('#3a2614',91,59,9,2);
 return {c1,c2}});
 tileL(S.c1,.1,0,cb);
 const w2=S.c2.width,o2=Math.floor(cb*.3)%w2;for(let bx=-o2;bx<W+w2;bx+=w2)rnd(rgba('#ffd24a',(.10+.03*Math.sin(tick/12)).toFixed(3)),bx+75,36,40);
 tileL(S.c2,.3,0,cb);twinkle('#fff3a0',16,6,130,19)}
function decoMin(){const o=[];
 {const [c,,P]=mkC(24,16);P('#3a2614',1,14,22,2);P('#8d8d8d',0,14,24,1);P('#4a4a52',3,6,18,8);P('#6a6a74',3,6,18,1);P('#2a2a30',19,6,2,8);P('#2a2a30',3,9,18,1);
  [[5,3],[8,2],[11,1],[14,2],[17,3],[7,4],[13,4]].forEach(([x,y])=>{P('#ffd24a',x,y,3,3);P('#fff3a0',x,y,1,1)});P('#1a1a1a',5,13,4,3);P('#1a1a1a',15,13,4,3);P('#8d8d8d',6,14,1,1);P('#8d8d8d',16,14,1,1);o.push(c)}
 {const [c,,P]=mkC(10,26);P('#6b4a2a',4,4,2,22);P('#3a2614',2,24,6,2);P('#3a2614',3,4,4,1);P('#3a2614',2,5,6,1);P('#ffd24a',3,6,4,5);P('#fff3a0',4,7,2,3);P('#3a2614',2,11,6,1);c.gl=[5,8,'#ffd24a'];o.push(c)}
 {const [c,,P]=mkC(16,9);[[2,6],[5,4],[8,5],[11,6],[6,7],[9,2],[3,8],[12,8]].forEach(([x,y])=>{P('#c9952a',x,y,3,2);P('#ffd24a',x,y,2,1)});P('#fff3a0',9,2,1,1);o.push(c)}
 {const [c,,P]=mkC(14,14);P('#6b4a2a',2,4,10,10);P('#8d6a3a',2,4,10,1);P('#3a2614',2,8,10,1);P('#3a2614',2,13,10,1);P('#c02a12',4,6,6,2);P('#ffffff',5,6,1,1);o.push(c)}
 return o}

/* ---------- CEMENTERIO ---------- */
function bgCem(d,cb){const S=thS(d,()=>{
 const sil=mix(d.far||'#1a1430','#000000',.35);
 const [c1,,P]=mkC(380,70);const hs=ridge(380,22,8,2,4);fillRidge(P,hs,70,sil);
 const cx=150,b=70-hs[150];P(sil,cx-14,b-22,28,22);for(let k=0;k<14;k++)P(sil,cx-14+k,b-22-k,28-2*k,1);P(sil,cx-1,b-44,3,10);P(sil,cx-4,b-40,9,2);P('#ffd86b',cx-3,b-16,6,8);P(sil,cx,b-16,1,8);
 [[40,1],[300,-1],[350,1]].forEach(([x,s],j)=>{const by=70-hs[x];P(sil,x,by-28,3,28);for(let k=0;k<10;k++){P(sil,x+s*k,by-20-k,1,1);P(sil,x-s*k,by-12-(k>>1),1,1)}});
 [[80],[100],[230],[250],[270]].forEach(([x])=>{const by=70-hs[x];P(sil,x,by-9,2,9);P(sil,x-2,by-7,6,2)});
 const [c2,,Q]=mkC(240,30);const ir='#141020';Q(ir,0,8,240,2);Q(ir,0,22,240,2);for(let x=2;x<240;x+=6){if(x>150&&x<170)continue;Q(ir,x,4,2,26);Q(ir,x,2,2,2);Q(ir,x-1,4,4,1)}
 return {c1,c2}});
 if(d.sun){const [c,x,y,s]=d.sun;sunPx(c,x,y,s)}
 tileL(S.c1,.1,H-100,cb);
 for(let k=0;k<3;k++){const y=H-58+k*9,o=(tick*(.15+k*.08)+cb*.2)%240;for(let x=-o;x<W;x+=240){rnd('rgba(200,190,230,.07)',x+30,y,36);rnd('rgba(200,190,230,.06)',x+120,y+3,48)}}
 tileL(S.c2,.25,H-58,cb);ctx.fillStyle='rgba(200,190,230,.10)';ctx.fillRect(0,H-22,W,22)}
function decoCem(){const o=[];
 const stone='#6a6680',sl='#8a86a0',sd='#4a465c';
 {const [c,,P]=mkC(12,15);P(stone,1,3,10,12);P(stone,2,1,8,2);P(stone,3,0,6,1);P(sl,1,3,1,12);P(sd,10,3,1,12);P(sd,5,4,2,6);P(sd,3,6,6,2);P('#3a5a3a',0,14,12,1);o.push(c)}
 {const [c,,P]=mkC(10,18);P(stone,4,0,3,18);P(stone,0,4,11,3);P(sl,4,0,1,18);P(sd,6,0,1,18);P(sd,0,6,11,1);P('#3a5a3a',2,17,7,1);o.push(c)}
 {const [c,,P]=mkC(14,11);P(stone,1,2,12,9);P(sl,1,2,12,1);P(sd,12,2,1,9);P(sd,3,4,8,1);P(sd,3,6,6,1);P('#2a4a2a',0,10,14,1);P('#4a7a3a',2,1,2,1);o.push(c)}
 {const [c,,P]=mkC(22,32);const tk='#2a2238';P(tk,9,8,3,24);P(tk,8,28,5,4);[[10,12,-1,7],[11,8,1,8],[10,18,1,6],[10,4,-1,5]].forEach(([x,y,s,n])=>{for(let k=0;k<n;k++)P(tk,x+s*k,y-Math.round(k*.6),1,1)});P('#3a3048',10,8,1,20);o.push(c)}
 return o}

const THBG={vol:bgVol,cue:bgCue,isl:bgIsl,cie:bgCie,cas:bgCas,min:bgMin,cem:bgCem},THDK={vol:decoVol,cue:decoCue,isl:decoIsl,cie:decoCie,cas:decoCas,min:decoMin,cem:decoCem},THD={};
function thDeco(th){return THD[th]||(THD[th]=THDK[th]())}
function treeTh(d,t,cx){const L=thDeco(d.th),x=t.x-cx;if(x<=-30||x>=W+30)return;const im=L[t.i%L.length],gy=t.gy===undefined?9*T:t.gy,X=x-(im.width>>1),Y=gy-im.height;
 if(im.gl)rnd(rgba(im.gl[2],(.16+.05*Math.sin(tick/10+t.x)).toFixed(3)),X+im.gl[0]-10,Y+im.gl[1]-10,21);
 ctx.drawImage(im,X,Y);
 if(im.fl){const f=(tick>>2)+t.x&3;R('#ff6a1e',X+im.fl[0]-2,Y+im.fl[1]-3-(f&1),5,4);R('#ffb347',X+im.fl[0]-1,Y+im.fl[1]-4-(f>>1),3,3);R('#fff3a0',X+im.fl[0],Y+im.fl[1]-2,1,2);rnd('rgba(255,140,40,.12)',X+im.fl[0]-9,Y+im.fl[1]-11,18)}
 if(im.sm){for(let k=0;k<3;k++){const a=(tick*.4+k*14+t.x)%42,tt=a/42;rnd(rgba('#6a5050',(.5*(1-tt)).toFixed(2)),X+im.sm[0]-2+Math.sin(a/6)*2,Y+im.sm[1]-a*.6,3+a/12|0)}}}
// coloca adornos sobre el suelo libre si el nivel tiene pocos (niveles generados o del editor sin árboles)
function autoDeco(d){if(!d.th||treesL.length>=cols/14)return;const L=thDeco(d.th);
 for(let c=4;c<cols-6;){let ok=g[9][c-1]===1&&g[9][c]===1&&g[9][c+1]===1&&[5,6,7,8].every(r=>[c-1,c,c+1].every(q=>g[r][q]!==1))&&!spikes.some(s=>Math.abs(s.x/T-c)<2)&&!enemies.some(e=>(e.t==='c'||e.t==='w')&&Math.abs(e.x/T-c)<2)&&!springs.some(s=>Math.abs(s.x/T-c)<2)&&Math.abs(flag.x/T-c)>3&&Math.abs(cpo.x/T-c)>2&&!treesL.some(t=>Math.abs(t.x/T-c)<3);
  if(ok){treesL.push({x:c*T+8,i:Math.floor(hs(c,5)*L.length),gy:9*T,z:-20});c+=4+Math.floor(hs(c,71)*4)}else c++}}
/* ===== FIN TEMAS ===== */
const CAT=['.oo......oo.....','.opoooooopo.....','.ooodoodooo.....','.oooooooooo.....','.oekooooeko...o.','.okkooookko....o','.obowppwobo....o','.ooowwwwooo...oo','..wwoooooooo.oo.','..wwooooodooooo.','...oooooooooo...'];
const BODY=CAT.map((r,i)=>i===10?r.slice(0,13)+'.....':i===9?'..wwooooodooo.....':r.slice(0,12)+'......');
// ph: fase del ciclo (0..1), mode: 0 caminar,1 quieto,2 salto,3 caida,4 aterrizaje, amp: amplitud, tt: fase de la cola
function catRows(ph,mode,amp,tt){
const g=BODY.map(r=>r.split('')),L0=Array(18).fill('.'),L1=Array(18).fill('.'),bx=[3,6,9,12];
for(let i=0;i<4;i++){let dx=0,up=0,two=1;
if(mode===0){const a=(ph+((i===0||i===3)?0:.5))*6.2832;dx=Math.round(Math.sin(a)*2*amp);up=(Math.cos(a)<-.2&&amp>.3)?1:0}
else if(mode===2)dx=i<2?-2:1;
else if(mode===3)dx=i<2?-1:1;
else if(mode===4)two=0;
for(let k=0;k<2;k++){const x=bx[i]+dx+k;if(x<0||x>17)continue;L0[x]='o';if(two&&!up)L1[x]='w'}}
const lift=[3.6,5,2,3,5][mode],wg=[1.6,1.1,.6,.9,.8][mode];let px=12,py=9;
const put=(x,y,c)=>{if(y>=0&&y<11&&x>=0&&x<18)g[y][x]=c};
for(let i=1;i<=8;i++){const u=i/8,x=Math.round(12+u*5.4),y=Math.round(9-lift*Math.pow(u,1.3)+Math.sin(tt-u*3.2)*wg*u);
const n=Math.max(Math.abs(x-px),Math.abs(y-py),1);
for(let k=1;k<=n;k++){const qx=Math.round(px+(x-px)*k/n),qy=Math.round(py+(y-py)*k/n);put(qx,qy,u>.8?'w':'o');if(u<.4)put(qx,qy+1,'o')}
px=x;py=y}
return g.map(r=>r.join('')).concat([L0.join(''),L1.join('')])}
function dust(x){pt.push({x,y:p.y+8,vx:-p.dir*(.15+Math.random()*.35)+(Math.random()-.5)*.3,vy:-.15-Math.random()*.25,l:12+(Math.random()*8|0),c:'#ffffffaa'})}
const CP={o:'#ffa63d',d:'#d9701a',w:'#fff6e6',k:'#1a1220',e:'#ffffff',p:'#ff7a96',b:'#ff9db3'},OUT={o:'#3a1d14',d:'#3a1d14',w:'#3a1d14',k:'#3a1d14',e:'#3a1d14',p:'#3a1d14',b:'#3a1d14'},BL=Object.assign({},CP,{e:'#d9701a',k:'#d9701a'});
let pt=[];
function burst(x,y,c,n){for(let i=0;i<n;i++)pt.push({x,y,vx:(Math.random()-.5)*2,vy:-Math.random()*1.5-.3,l:20+(Math.random()*10|0),c})}
// gorro de bruja: 12 columnas alineadas con la cabeza; h violeta, v brillo, H sombra, g cinta dorada
const WHAT=['.......hh...','......hhH...','.....hvhhH..','....hvhhhH..','...ggggggg..','..HHHHHHHHH.','.HHHHHHHHHHH'],WHP={h:'#7a3fc4',v:'#b98cf0',H:'#3f2170',g:'#ffd23f'},WHO={h:'#1c0e38',v:'#1c0e38',H:'#1c0e38',g:'#1c0e38'};
function hatSpr(w,x,y,flip){const r=WHAT.map(q=>q.padEnd(w,'.')),hy=y-5;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>spr(r,WHO,x+a,hy+b,flip));spr(r,WHP,x,hy,flip)}
function catSpr(rows,x,y,flip,si){const k=SKINS[si===undefined?skin:si];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>spr(rows,OUT,x+a,y+b,flip));spr(rows,(tick%200<8)?k.bl:k.p,x,y,flip);if(k.hat)hatSpr(rows[0].length,x,y,flip)}
function fx(d){pt.forEach(q=>R(q.c,q.x-Math.round(cam),q.y,2,2));ctx.font='8px "Press Start 2P",monospace';ctx.textAlign='center';pops.forEach(q=>{ctx.globalAlpha=Math.min(1,q.l/15);const x=Math.round(q.x-cam),y=Math.round(q.y);ctx.fillStyle='#2b2118';ctx.fillText(q.t,x+1,y+1);ctx.fillStyle=q.c;ctx.fillText(q.t,x,y)});ctx.globalAlpha=1;
if(d.beam){ctx.fillStyle='rgba(255,255,190,.07)';for(let i=0;i<3;i++){const x=Math.round(40+i*110+Math.sin(tick/90+i)*14);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+30,0);ctx.lineTo(x-30,H);ctx.lineTo(x-70,H);ctx.fill()}}
else if(d.tint){ctx.fillStyle=d.tint;ctx.fillRect(0,0,W,H)}

if(d.fall){ctx.fillStyle=d.fall;for(let i=0;i<40;i++){const x=((i*53+tick*(.2+i%3*.15)*d.fd+Math.sin(tick/30+i)*6)%W+W)%W,y=((i*31+tick*(.5+i%4*.25)*(d.up?-1:1))%H+H)%H;ctx.fillRect(Math.round(x),Math.round(y),i%3?1:2,i%3?1:2)}}
const v=ctx.createRadialGradient(W/2,H/2,70,W/2,H/2,210);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.38)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
const HT=['.rr.rr.','rrrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],HP={r:'#ff4d6d'};const FISH=['..ccc..c','.cwccccc','cccccccc','.ccccccc','..ccc..c'],FP={c:'#4fc3f7',w:'#ffffff'};
const EN=['.y........y.','..d......d..','..rrrrrrrr..','.rrhhrrrrrr.','.rwwwrrwwwr.','.rwkkrrwkkr.','.rbrrrrrrbr.','..rrrddrrr..','..ssssssss..'],EL=['.dd......dd.','..dd....dd..'];
const ENC=['#7b4fa0','#c0392b','#5c6bc0','#3b6fd0','#ff5a36','#2ad0b0','#e0457b','#7a3df0','#b01818','#4f8f3a','#c98a1a','#e03ad0','#8a8ab8','#d9603a','#e0457b'];
const XT=[[['f',31,6],['f',48,5],['f',62,6],['f',82,4]],[['c',9],['c',26],['c',38],['c',47],['c',64],['c',80]],[['g',14,6],['g',27,6],['g',40,5],['g',56,6],['g',70,5],['g',84,6],['g',96,5]]];
const BEE=['..rrrrrr..','.rrrrrrrr.','rwkrrdrrdr','rwkrrdrrdr','rbrrrdrrdr','.rrrrdrrd.','..rrrrrr..','...d..d...'],BP={r:'#ffd23f',d:'#3a2a3a',w:'#fff',k:'#111',b:'#ff9db3'};
const CACT=['....pp....','.g.gggg.g.','sg.gggg.gs','.gggggggg.','.gwwggwwg.','.gwkggwkg.','sgbggggbgs','.gggddggg.','.gggggggg.','sggGggGggs','.gggggggg.','..gggggg..','..gggggg..','..GG..GG..'],CA={g:'#3fae4e',G:'#2a7f3a',w:'#fff',k:'#111',b:'#ff9db3',d:'#2a1a2a',p:'#ff7aa8',s:'#fff2b0'};
const GH=['...wwww...','..wwwwww..','.wwwwwwww.','.wekwwekw.','.wkkwwkkw.','.wbwwwwbw.','.wwwoowww.','.wwwwwwww.','wwwwwwwwww','wwwwwwwwww'],GA=['w.ww.ww.ww','.ww.ww.ww.'],GP={w:'#dcd6ff',e:'#fff',k:'#2a2260',b:'#ff9db3',o:'#5b4fa0'};
function eS(rows,pal,x,y,flip){const o={};for(const k in pal)o[k]='#1c1224';[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>spr(rows,o,x+a,y+b,flip));spr(rows,pal,x,y,flip)}
function eAI(e){if(e.t==='c')return;if(e.sx===undefined)e.sx=e.x;if(e.t==='l'){const u=(tick+e.ph*23)%130;e.y=u<64?H-16-84*Math.sin(Math.PI*u/64):H+30;return}
if(e.t==='f'){e.x+=e.dir*.6;if(e.x>e.sx+40)e.dir=-1;if(e.x<e.sx-40)e.dir=1;e.y=e.by+Math.sin(tick/18+e.ph)*14}
else{const dx=p.x-e.x;if(Math.abs(dx)<90&&Math.abs(p.y-e.y)<80){e.dir=dx>0?1:-1;e.x+=e.dir*.4}else e.x+=Math.sin(tick/60+e.ph)*.3;e.x=Math.max(0,Math.min(cols*T-12,e.x));e.y=e.by+Math.sin(tick/25+e.ph)*8}}
function bee(e,cx){const x=Math.round(e.x-cx),y=Math.round(e.y),fl=Math.floor(tick/4)%2*2;ctx.fillStyle='#ffffffbb';ctx.fillRect(x+1,y-5+fl,3,5);ctx.fillRect(x+6,y-5+fl,3,5);eS(BEE,BP,x,y,e.dir>0)}
function cactus(e,cx){eS(CACT,CA,Math.round(e.x-cx),Math.round(e.y),false)}
/* ===== ENEMIGOS SEGÚN EL TEMA DEL MUNDO: mismo comportamiento, aspecto coherente con el nivel ===== */
// f = volador que patrulla · c = fijo con pinchos (no se pisa) · g = perseguidor flotante
const ESTY={0:{f:'bee'},1:{},2:{g:'bat:city'},3:{f:'bird:snow'},4:{f:'bat:fire',g:'flame'},5:{c:'crystal',f:'bat:cave',g:'bat:cave'},
 6:{c:'pine',f:'bird:parrot'},7:{c:'storm',f:'bird:sky',g:'cloudg'},8:{f:'bat:castle'},9:{f:'fly'},10:{g:'bat:mine'},11:{f:'drone'},12:{},13:{},14:{g:'bee'}};
const BATA=['w........w','ww......ww','wwwbbbbwww','.wbebbebw.','..bbbbbb..','...bttb...','....bb....'],
 BATB=['..........','...bbbb...','..bebbeb..','wwbbbbbbww','wwwbttbwww','w..bbbb..w','....bb....'],
 BATP={city:{b:'#2a2a4a',w:'#4a4a7a',e:'#ffd86b',t:'#ff9db3'},cave:{b:'#3a2a5a',w:'#5a3f8a',e:'#9fffe0',t:'#ff7ad9'},
  fire:{b:'#8a2a14',w:'#ff6a1e',e:'#fff3a0',t:'#ffd24a'},castle:{b:'#3a1a24',w:'#6a2030',e:'#ffd24a',t:'#ffffff'},mine:{b:'#3a2a1a',w:'#6b4a2a',e:'#ffd24a',t:'#ffffff'}};
const BIRDA=['....bbb...','...bbebb..','.ooobbbbw.','...bbbbbww','..wwbbbww.','...wwww...','....y.y...'],
 BIRDB=['....bbb...','...bbebb..','.ooobbbb..','...bbbbbb.','...bbwwwww','....wwww..','....y.y...'],
 BIRDP={snow:{b:'#4a8ad0',w:'#dff0ff',e:'#111111',o:'#ffb347',y:'#ffb347'},parrot:{b:'#e03a3a',w:'#3fb84e',e:'#111111',o:'#ffd24a',y:'#ffd24a'},
  sky:{b:'#ffffff',w:'#ffd1f0',e:'#4a3d82',o:'#ffb347',y:'#ffb347'}};
const FLYA=['.ww..ww...','wwww.www..','.eebbbbbbb','.eebbbbbbb','..........'],FLYB=['..........','.eebbbbbbb','.eebbbbbbb','wwww.www..','.ww..ww...'],
 FLYP={w:'#dff6ff',b:'#2aa8c0',e:'#1f5a50'};
const DRA=['rr......rr','.g......g.','.gggggggg.','.gkeekkkg.','.gggggggg.','..l....l..'],DRB=['.rr....rr.','.g......g.','.gggggggg.','.gkkkeekg.','.gggggggg.','..l....l..'],
 DRP={r:'#bfe9ff',g:'#3a3a5a',k:'#1c1c2e',e:'#ff3ad0',l:'#4ff0ff'};
const CRY=['....c.....','...cc..c..','.c.ccc.cc.','.cccccccc.','cccccccccc','.cwwccwwc.','.cwkccwkc.','.cbccccbc.','.cccddccc.','.cccccccc.','..CccccC..','..cccccc..','..cccccc..','..CC..CC..'],
 CRYP={c:'#6ff0ff',C:'#2aa8c0',w:'#ffffff',k:'#111111',b:'#ff9db3',d:'#1a3a4a'};
const PINE=['...g.g.g..','....ggg...','...g.g.g..','....ggg...','..yyyyyy..','.yYyyYyyY.','.ywwyywwy.','.ywkyywky.','.yYyyYyyY.','.ybyddyby.','.yyYyyYyy.','..yyyyyy..','..yyyyyy..','..YY..YY..'],
 PINP={y:'#ffd24a',Y:'#c98a1a',g:'#3fb84e',w:'#ffffff',k:'#111111',b:'#ff9db3',d:'#7a4a1a'};
const STORM=['...ww.....','..wwwwww..','.wwwwwwww.','wwwwwwwwww','wwkwwwwkww','wwwwddwwww','.wwwwwwww.','..gggggg..','....y.....','...yy.....','....yy....','.....y....','....yy....','...yy.....'],
 STORMP={w:'#8a7ab8',g:'#6a5aa8',k:'#111111',d:'#2a2050',y:'#ffe45c'};
const FLAMEP={w:'#ffb347',e:'#fff3a0',k:'#5a1a10',b:'#ff6a1e',o:'#c0431c'},CLOUDP={w:'#ffffff',e:'#ffffff',k:'#6a5aa8',b:'#ffb3e6',o:'#e08ac8'};
function eSty(){return ESTY[lvl]||{}}
function flyE(e,cx){const s=(eSty().f||'bee').split(':'),x=Math.round(e.x-cx),y=Math.round(e.y),fr=Math.floor(tick/6)%2;
 if(s[0]==='bat')eS(fr?BATA:BATB,BATP[s[1]]||BATP.cave,x,y,e.dir>0);
 else if(s[0]==='bird')eS(fr?BIRDA:BIRDB,BIRDP[s[1]]||BIRDP.sky,x,y,e.dir>0);
 else if(s[0]==='fly')eS(fr?FLYA:FLYB,FLYP,x,y+1,e.dir>0);
 else if(s[0]==='drone'){eS(fr?DRA:DRB,DRP,x,y+1,e.dir>0);ctx.fillStyle='rgba(79,240,255,.18)';ctx.fillRect(x+1,y+7,8,4)}
 else bee(e,cx)}
function spikeE(e,cx){const s=eSty().c||'cactus',x=Math.round(e.x-cx),y=Math.round(e.y);
 if(s==='crystal'){rnd('rgba(111,240,255,.16)',x-4,y-2,18);eS(CRY,CRYP,x,y,false)}
 else if(s==='pine')eS(PINE,PINP,x,y,false);
 else if(s==='storm'){const fl=(tick>>3)%5===0;eS(STORM,fl?Object.assign({},STORMP,{y:'#ffffff'}):STORMP,x,y,false)}
 else cactus(e,cx)}
function chaseE(e,cx){const s=(eSty().g||'ghost').split(':'),x=Math.round(e.x-cx),y=Math.round(e.y);
 if(s[0]==='bat'){const fr=Math.floor(tick/5)%2;eS(fr?BATA:BATB,BATP[s[1]]||BATP.cave,x,y,p.x>e.x)}
 else if(s[0]==='bee')bee({x:e.x,y:e.y,dir:p.x>e.x?1:-1},cx);
 else if(s[0]==='flame'||s[0]==='cloudg'){const fire=s[0]==='flame',yy=y-2;ctx.fillStyle=fire?'rgba(255,120,40,.2)':'rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(x+5,yy+5,13,0,7);ctx.fill();
  ctx.globalAlpha=.95;eS(GH.concat([GA[Math.floor(tick/14)%2]]),fire?FLAMEP:CLOUDP,x,yy,false);ctx.globalAlpha=1;if(fire&&(tick>>2)&1){ctx.fillStyle='#ffd24a';ctx.fillRect(x+4,yy-2,2,2)}}
 else ghost(e,cx)}
/* ===== FIN ENEMIGOS ===== */
function ghost(e,cx){const x=Math.round(e.x-cx),y=Math.round(e.y)-2;ctx.fillStyle='rgba(150,130,255,.18)';ctx.beginPath();ctx.arc(x+5,y+5,13,0,7);ctx.fill();ctx.globalAlpha=.92;eS(GH.concat([GA[Math.floor(tick/14)%2]]),GP,x,y,false);ctx.globalAlpha=1}
const EO={r:'#1c1224',y:'#1c1224',d:'#1c1224',w:'#1c1224',k:'#1c1224',b:'#1c1224',h:'#1c1224',s:'#1c1224'},EA={y:'#ffe07a',d:'#3a2a3a',w:'#fff',k:'#111',b:'#ff9db3',h:'#00000000',s:'#00000000'},EB={y:'#00000000',d:'#00000000',w:'#00000000',k:'#00000000',b:'#00000000',h:'#ffffff66',s:'#00000044'};
function enSpr(rows,x,y,flip,col){[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>spr(rows,EO,x+a,y+b,flip,'#1c1224'));spr(rows,EA,x,y,flip,col);spr(rows,EB,x,y,flip,'#00000000')}
const CFG=Object.assign({spd:1.7,jmp:5,grav:.25,fall:6,spr:7.2,stp:3.6,stj:5.4,coy:7,buf:7,dj:0,djp:.85},window.MICHI_CFG||{}),CY=CFG.coy,JBUF=CFG.buf;let TIT=0,fz=0,shk=0,best=0,treesL=[],cols,g,fish,spikes,enemies,flag,p,cam=0,lvl=0,score=0,startScore=0,lives=9,state='title',st=0,lock=0,tick=0,bt=0,jb=0,coy=0,jp=false;
const keys={l:0,r:0,j:0},touch={l:0,r:0,j:0};
const SV={get(k,d){try{const v=localStorage.getItem('michi_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('michi_'+k,JSON.stringify(v))}catch(e){}}};
function saveBest(){if(score>best){best=score;newRec=1;SV.set('best',best)}}
const gpd={l:0,r:0,j:0};let gpS=0;
function pollPad(){let l=0,r=0,j=0,u=0,dn=0,a=0,bb=0,st2=0;const gs=navigator.getGamepads?navigator.getGamepads():[];
for(const g of gs){if(!g)continue;const ax=g.axes[0]||0,ay=g.axes[1]||0,b=i=>g.buttons[i]&&g.buttons[i].pressed;
if(ax<-.4||b(14))l=1;if(ax>.4||b(15))r=1;if(ay<-.5||b(12))u=1;if(ay>.5||b(13))dn=1;if(b(0)||b(1)||b(2)||b(3))j=1;if(b(0))a=1;if(b(1))bb=1;if(b(9))st2=1}
if(MENU()&&!paused){if(l&&!gpd.l)nav(-1,0);if(r&&!gpd.r)nav(1,0);if(u&&!gpd.u)nav(0,-1);if(dn&&!gpd.dn)nav(0,1);if(a&&!gpd.a)confirm();if(bb&&!gpd.bb)back()}
else if(j&&!gpd.j){jp=true;confirm()}
gpd.l=l;gpd.r=r;gpd.u=u;gpd.dn=dn;gpd.a=a;gpd.bb=bb;gpd.j=j;
if(st2&&!gpS){if(paused)paused=false;else if(state==='play')paused=true;else confirm()}gpS=st2}
let ac=null,paused=false,muted=SV.get('muted',false);best=SV.get('best',0);document.body.classList.toggle('mute',muted);
function vib(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
function wl(){try{navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}}
function fs(on){try{const f=document.fullscreenElement;if(f&&!on)document.exitFullscreen();else if(!f)document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}}
// ===== AUDIO: efectos + musica chiptune por nivel =====
let mg,sg,mb,lb,dsd,nbuf;const PW={};
const mtof=m=>440*Math.pow(2,(m-69)/12);
function actx(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();
const cp=ac.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;cp.attack.value=.005;cp.release.value=.15;
mg=ac.createGain();mg.gain.value=muted?0:.8;mg.connect(cp);cp.connect(ac.destination);
mb=ac.createGain();mb.gain.value=.55;mb.connect(mg);sg=ac.createGain();sg.gain.value=.9;sg.connect(mg);
lb=ac.createGain();lb.connect(mb);dsd=ac.createGain();dsd.gain.value=0;lb.connect(dsd);
const dl=ac.createDelay(1),fb=ac.createGain();dl.delayTime.value=.27;fb.gain.value=.33;dsd.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(mb);
nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const nd=nbuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
[.125,.25].forEach(w=>{const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*w);PW[w]=ac.createPeriodicWave(re,im)})}
if(ac.state==='suspended')ac.resume();return ac}
function applyMute(){if(mg)mg.gain.setTargetAtTime(muted?0:.8,ac.currentTime,.02)}
function tn(f,d,ty,v,t,dst,f2){const o=ac.createOscillator(),a=ac.createGain();
if(typeof ty==='number')o.setPeriodicWave(PW[ty]);else o.type=ty;
o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+d);
o.connect(a);a.connect(dst);o.start(t);o.stop(t+d+.03)}
function nz(d,v,t,dst,fq){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nbuf;s.loop=true;
f.type='highpass';f.frequency.value=fq;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);
s.connect(f);f.connect(a);a.connect(dst);s.start(t,Math.random()*.5);s.stop(t+d+.03)}
function sfx(n){if(muted)return;try{actx();const t=ac.currentTime;
if(n==='jump')tn(300,.17,.25,.09,t,sg,740);
else if(n==='fish'){tn(988,.07,'square',.05,t,sg);tn(1319,.13,'square',.05,t+.06,sg)}
else if(n==='stomp'){tn(240,.13,'square',.09,t,sg,90);nz(.08,.12,t,sg,1200)}
else if(n==='step')nz(.035,.03,t,sg,2600);
else if(n==='land'){nz(.07,.07,t,sg,900);tn(120,.09,'sine',.14,t,sg,70)}
else if(n==='die')[392,330,262,196].forEach((f,i)=>tn(f,.16,'square',.08,t+i*.13,sg,f*.85));
else if(n==='clear'){[523,659,784,1047,784,1047,1319].forEach((f,i)=>{tn(f,i>5?.5:.13,'square',.07,t+i*.1,sg);tn(f/2,i>5?.5:.13,'triangle',.1,t+i*.1,sg)})}
else if(n==='ui')tn(660,.06,'square',.05,t,sg,990);
else if(n==='buy')[784,988,1319,1568].forEach((f,i)=>{tn(f,.12,'square',.06,t+i*.07,sg);tn(f/2,.12,'triangle',.09,t+i*.07,sg)});
else if(n==='deny')tn(170,.16,'square',.06,t,sg,100);
else if(n==='spring')tn(220,.22,.25,.09,t,sg,900);else if(n==='cp')[660,880,1100].forEach((f,i)=>tn(f,.1,'square',.05,t+i*.07,sg));else if(n==='over')[330,311,294,262,196].forEach((f,i)=>tn(f,i>3?.6:.22,'triangle',.14,t+.5+i*.22,sg))
}catch(e){}}
const MJ=[0,2,4,5,7,9,11],MN=[0,2,3,5,7,8,10],PD=[0,1,4,5,7,8,10],LY=[0,2,4,6,7,9,11];
// r: tonica MIDI, sc: escala, pg: progresion (grados), ld: onda melodia, bt: patron de bajo, ar: arpegio, dr: bateria, dl: eco
const MT=[
{r:60,sc:MJ,pg:[0,4,5,3],bpm:136,ld:.25,bs:'triangle',bt:1,ar:1,dr:2,dl:.12,sd:7,den:.78,lv:.08},
{r:62,sc:PD,pg:[0,1,0,4],bpm:116,ld:.125,bs:'triangle',bt:2,ar:0,dr:1,dl:.25,sd:21,den:.6,lv:.09},
{r:57,sc:MN,pg:[0,5,2,6],bpm:112,ld:'sawtooth',bs:'sawtooth',bt:1,ar:1,dr:2,dl:.3,sd:33,den:.7,lv:.05},
{r:64,sc:MJ,pg:[0,5,3,4],bpm:92,ld:'triangle',bs:'sine',bt:2,ar:2,dr:0,dl:.4,sd:44,den:.5,lv:.14},
{r:50,sc:MN,pg:[0,5,6,0],bpm:152,ld:.25,bs:'sawtooth',bt:1,ar:0,dr:2,dl:0,sd:55,den:.85,lv:.07},
{r:66,sc:LY,pg:[0,4,1,3],bpm:84,ld:'triangle',bs:'sine',bt:2,ar:1,dr:0,dl:.55,sd:66,den:.45,lv:.14},
{r:55,sc:MJ,pg:[0,3,0,4],bpm:126,ld:.25,bs:'triangle',bt:1,ar:2,dr:1,dl:.1,sd:77,den:.8,lv:.08,sw:.28},
{r:58,sc:LY,pg:[0,4,5,3],bpm:142,ld:'sawtooth',bs:'sawtooth',bt:1,ar:1,dr:2,dl:.28,sd:88,den:.8,lv:.05},
{r:48,sc:PD,pg:[0,5,3,4],bpm:148,ld:'sawtooth',bs:'sawtooth',bt:1,ar:1,dr:2,dl:.2,sd:111,den:.8,lv:.05},
{r:60,sc:MJ,pg:[0,3,4,0],bpm:108,ld:'square',bs:'triangle',bt:0,ar:1,dr:1,dl:.2,sd:99,den:.7,lv:.07},
// 10-15: musica de los mundos 10 a 15 (el 9 es la melodia del final)
{r:52,sc:MN,pg:[0,5,3,4],bpm:96,ld:'triangle',bs:'sine',bt:2,ar:2,dr:0,dl:.45,sd:101,den:.5,lv:.14},
{r:45,sc:PD,pg:[0,1,0,6],bpm:124,ld:.125,bs:'triangle',bt:1,ar:1,dr:1,dl:.2,sd:123,den:.65,lv:.09},
{r:60,sc:MN,pg:[0,5,6,4],bpm:146,ld:'sawtooth',bs:'sawtooth',bt:1,ar:1,dr:2,dl:.25,sd:137,den:.85,lv:.05},
{r:50,sc:MN,pg:[0,6,3,4],bpm:92,ld:.125,bs:'sine',bt:2,ar:2,dr:0,dl:.5,sd:149,den:.4,lv:.1},
{r:57,sc:PD,pg:[0,4,5,3],bpm:132,ld:.25,bs:'triangle',bt:1,ar:2,dr:2,dl:.15,sd:163,den:.75,lv:.08,sw:.2},
{r:62,sc:MJ,pg:[0,4,5,3],bpm:140,ld:.25,bs:'triangle',bt:1,ar:1,dr:2,dl:.2,sd:177,den:.8,lv:.08},
// 16: musica del lobby (titulo, mapa y tienda): suave y alegre
{r:60,sc:MJ,pg:[0,5,3,4],bpm:104,ld:'triangle',bs:'sine',bt:2,ar:1,dr:1,dl:.38,sd:202,den:.55,lv:.12}];
const LOBBY=16;
function mkTheme(th){if(th.m)return;let s=th.sd;const rn=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);let cur=4;
const cl=n=>Math.max(0,Math.min(9,n));
const bar=c=>{const b=[];for(let i=0;i<8;i++){let n=null;
if(i%4===0){const ct=[c,c+2,c+4,c+7];let bd=1e9;ct.forEach(x=>{const dd=Math.abs(x-cur)+rn()*.8;if(dd<bd){bd=dd;n=x}})}
else if(rn()<th.den)n=cur+[-2,-1,-1,1,1,2][Math.floor(rn()*6)];
if(n!=null){n=cl(n);cur=n}b.push(n)}return b};
const b0=bar(th.pg[0]),b1=bar(th.pg[1]),sh=th.pg[2]-th.pg[0];
th.m=[b0,b1,b0.map(x=>x==null?null:cl(x+sh)),bar(th.pg[3])]}
function mstep(th,s,t){const bar=(s>>4)&3,pos=s&15,c=th.pg[bar],sd=60/th.bpm/4;
const d=n=>th.r+th.sc[((n%7)+7)%7]+12*Math.floor(n/7),bv=th.bs==='sawtooth'?.1:.17;
if(!(pos&1)){const m=th.m[bar][pos>>1];if(m!=null){const nx=th.m[bar][(pos>>1)+1];tn(mtof(d(m)+12),sd*(nx==null?3.4:1.8),th.ld,th.lv,t,lb)}}
if((th.ar===1&&(pos&1))||(th.ar===2&&pos%4===3)){const k=[c,c+2,c+4,c+7][(pos>>1)&3];tn(mtof(d(k)+12),sd*1.4,.125,.035,t,lb)}
if(th.bt===0){if(pos%4===0)tn(mtof(d(pos===12?c-3:c-7)),sd*3.4,th.bs,bv,t,mb)}
else if(th.bt===1){if(!(pos&1))tn(mtof(d(pos%4?c:c-7)),sd*1.7,th.bs,bv,t,mb)}
else{if(pos===0)tn(mtof(d(c-7)),sd*6,th.bs,bv,t,mb);else if(pos===8)tn(mtof(d(c-7)),sd*3,th.bs,bv,t,mb);else if(pos===12)tn(mtof(d(c-3)),sd*3,th.bs,bv,t,mb)}
if(th.dr){if(pos===0||pos===8||(th.dr>1&&pos===10&&bar%2))tn(140,.15,'sine',.4,t,mb,42);
if(th.dr>1&&(pos===4||pos===12)){nz(.12,.2,t,mb,1400);tn(200,.06,'triangle',.1,t,mb,110)}
if(th.dr>1?!(pos&1):pos%4===2)nz(.03,.05,t,mb,8000)}}
const MU={th:null,s:0,nt:0,id:-1,iv:0};
function mtick(){const th=MU.th;if(!th||!ac||ac.state!=='running')return;const now=ac.currentTime;if(MU.nt<now-.3)MU.nt=now+.05;
while(MU.nt<now+.2){const sd=60/th.bpm/4;if(!muted)mstep(th,MU.s,MU.nt+((MU.s&1)?(th.sw||0)*sd:0));MU.nt+=sd;MU.s=(MU.s+1)&63}}
function musicPlay(id){if(window.MICHI_EDITOR)return;try{
if(id===LOBBY&&MU.id===LOBBY&&MU.th)return;
if(id<0){MU.th=null;MU.id=-1;if(mb)mb.gain.setTargetAtTime(0,ac.currentTime,.04);return}
actx();const th=MT[id%MT.length],now=ac.currentTime;mkTheme(th);MU.th=th;MU.id=id;MU.s=0;MU.nt=now+.12;
mb.gain.cancelScheduledValues(now);mb.gain.setValueAtTime(.55,now);dsd.gain.setValueAtTime(th.dl||0,now);
if(!MU.iv)MU.iv=setInterval(mtick,40)}catch(e){}}
function spr(rows,pal,x,y,flip,ex){const w=rows[0].length;for(let j=0;j<rows.length;j++)for(let i=0;i<w;i++){const ch=rows[j][i];if(ch==='.')continue;ctx.fillStyle=(ex&&ch==='r')?ex:pal[ch];ctx.fillRect(Math.round(x+(flip?w-1-i:i)),Math.round(y+j),1,1)}}
function build(i){const d=LV[i];if(d.baked){buildB(i,d);return}cols=d.w;g=Array.from({length:ROWS},()=>new Uint8Array(cols));
d.ground.forEach(([a,b])=>{for(let c=a;c<=b;c++){g[9][c]=1;g[10][c]=1}});
d.plat.forEach(([c,r,l])=>{for(let k=0;k<l;k++)g[r][c+k]=1});
(d.wall||[]).forEach(([c,h])=>{for(let r=9-h;r<9;r++)g[r][c]=1});
(d.ch||[]).forEach(([c,h])=>{for(let r=9-h;r<8;r++)g[r][c]=1;for(let r=9-h;r<9;r++)g[r][c+4]=1});
fish=d.fish.map(([c,r])=>({x:c*T+4,y:r*T+5,got:0}));
spikes=d.spikes.map(c=>({x:c*T,y:8*T}));
enemies=d.en.map(c=>({x:c*T+3,y:9*T-6,dir:-1,dead:0,t:'w'})).concat((d.xt||XT[i]).map(([t,c,y])=>({x:c*T+3,y:t==='c'?9*T-14:y*T,by:y*T,dir:-1,dead:0,t,ph:c})));
springs=(d.sp||[]).map(c=>({x:c*T,y:9*T-6,t:0}));(d.sp||[]).forEach(c=>[8,14,20,26,32,38].forEach(t=>fish.push({x:c*T+4+1.7*t,y:137-(7.2*t-.125*t*t),got:0})));
{let c=d.flag>>1;const bad=q=>g[9][q-1]!==1||g[9][q]!==1||g[9][q+1]!==1||g[8][q]===1||g[7][q-1]===1||g[7][q]===1||g[7][q+1]===1||spikes.some(s=>Math.abs(s.x/T-q)<3)||enemies.some(e=>Math.abs(e.x/T-q)<4)||springs.some(s=>Math.abs(s.x/T-q)<3);while(bad(c)&&c<d.flag-5)c++;cpo={x:c*T,on:0};cpS=null}
flag={x:d.flag*T,y:6*T};treesL=[];if(!d.k||d.k===1){for(let c=4;c<cols-6;){let ok=c<d.flag-4&&g[9][c-1]===1&&g[9][c]===1&&g[9][c+1]===1&&[5,6,7,8].every(r=>[c-1,c,c+1].every(q=>g[r][q]!==1));for(const q of d.spikes)if(Math.abs(q-c)<2)ok=false;for(const e of enemies)if(e.t==='c'&&Math.abs((e.x-3)/T-c)<3)ok=false;if(ok){treesL.push({x:c*T+8,i:Math.floor(hs(c,3)*3)});c+=4+Math.floor(hs(c,77)*3)}else c++}}
p={x:2*T,y:9*T-9,w:10,h:9,vx:0,vy:0,on:false,dir:1,f:0,lc:0,tw:0,cl:0,cc:0,lk:0,lkd:0,sta:100};defZ();cam=0;bt=110;musicPlay(d.mu===undefined?i:d.mu)}
function defZ(){fish.forEach(f=>f.z=30);spikes.forEach(s=>s.z=20);springs.forEach(s=>s.z=10);enemies.forEach(e=>e.z=40);flag.z=0;cpo.z=0;treesL.forEach(t=>{t.z=-20;t.gy=9*T})}
function buildB(i,d){const rows=d.tiles,zz=(o,v)=>o.z===undefined?v:o.z;cols=rows[0].length;
g=Array.from({length:ROWS},(_,r)=>{const u=new Uint8Array(cols);for(let c=0;c<cols;c++)u[c]=rows[r]&&rows[r][c]==='#'?1:0;return u});
fish=[];spikes=[];enemies=[];springs=[];treesL=[];flag={x:(cols-5)*T,y:6*T,z:0};cpo={x:-99,on:1,z:0};cpS=null;let st0={x:2*T,y:9*T-9,z:50};
(d.objs||[]).forEach(o=>{if(o.k==='fish')fish.push({x:o.x,y:o.y,got:0,z:zz(o,30)});else if(o.k==='spike')spikes.push({x:o.x,y:o.y,z:zz(o,20)});
else if(o.k==='spring')springs.push({x:o.x,y:o.y,t:0,z:zz(o,10)});
else if(o.k==='enemy')enemies.push({x:o.x,y:o.y,by:o.by===undefined?o.y:o.by,dir:-1,dead:0,t:o.t,ph:o.ph||0,z:zz(o,40)});
else if(o.k==='tree')treesL.push({x:o.x,i:o.i||0,gy:o.gy===undefined?9*T:o.gy,z:zz(o,-20)});
else if(o.k==='flag')flag={x:o.x,y:o.y,z:zz(o,0)};else if(o.k==='cp')cpo={x:o.x,on:0,z:zz(o,0)};else if(o.k==='start')st0=o});
p={x:st0.x,y:st0.y,w:10,h:9,vx:0,vy:0,on:false,dir:1,f:0,lc:0,tw:0,cl:0,cc:0,lk:0,lkd:0,sta:100};d.pz=zz(st0,50);cam=0;bt=110;if(window.DEVSTART){p.x=DEVSTART.x;if(DEVSTART.y!==undefined)p.y=DEVSTART.y;cam=Math.max(0,Math.min(p.x-W/2,cols*T-W))}musicPlay(d.mu===undefined?i:d.mu)}
function sceneObjs(d,cx,RL){
const zz=(v,def)=>v===undefined?def:v;
treesL.forEach(t=>RL.push({z:zz(t.z,-20),obj:t,fn:()=>treeOne(d,t,cx)}));
const wv=Math.floor(tick/10)%2;
RL.push({z:zz(flag.z,0),obj:flag,fn:()=>{R('#e8e8e8',flag.x-cx+7,flag.y,2,48);R('#ff5252',flag.x-cx+9,flag.y+2,10,3);R('#ff5252',flag.x-cx+9,flag.y+5,8-wv*2,3);R('#ff5252',flag.x-cx+9,flag.y+8,5,2)}});
RL.push({z:zz(cpo.z,0),obj:cpo,fn:()=>{const x=cpo.x-cx+7,y=9*T-26,c2=cpo.on?'#9cff9c':'#8be8ff';R('#e8e8e8',x,y,2,26);R(c2,x+2,y+2,8,4);R(c2,x+2,y+6,6-wv*2,3)}});
springs.forEach(s=>RL.push({z:zz(s.z,10),obj:s,fn:()=>{const x=s.x-cx+2,q=s.t>0?3:0;R('#3a2a3a',x,s.y+4,12,2);R('#cfd6e6',x+2,s.y+2+q,8,2);R('#ff5a7a',x,s.y+q,12,3);R('#ff9db3',x+1,s.y+q,10,1)}}));
fish.forEach(f=>RL.push({z:zz(f.z,30),obj:f,fn:()=>{if(!f.got)spr(FISH,FP,f.x-cx,f.y+Math.round(Math.sin(tick/12+f.x)*1.5))}}));
spikes.forEach(s=>RL.push({z:zz(s.z,20),obj:s,fn:()=>{const x=s.x-cx;for(let k=0;k<2;k++){const bx=x+k*8;
for(let j=0;j<=8;j++){const q=j>>1,w=8-2*q;if(w>0)R('#a89bc0',bx+q-1,s.y+15-j,w+2,1)}
for(let j=0;j<8;j++){const q=j>>1,w=8-2*q;R('#150b1c',bx+q,s.y+15-j,w,1);R('#4a3a5c',bx+q,s.y+15-j,1,1)}}}}));
enemies.forEach(e=>RL.push({z:zz(e.z,40),obj:e,fn:()=>{if(e.dead)return;const f=Math.floor(tick/12)%2;if(e.t==='w'){R('#00000040',e.x-cx+1,e.y+6,10,1);enSpr(EN.concat([f?EL[0]:EL[1]]),e.x-cx-1,e.y-3-(f?1:0),e.dir>0,ENC[lvl%ENC.length])}else if(e.t==='f')flyE(e,cx);else if(e.t==='c')spikeE(e,cx);else if(e.t==='l')pod(e,cx);else chaseE(e,cx)}}));
RL.push({z:zz(d.pz,50),obj:p,fn:()=>{if(state!=='dead'||st>40){const sp=Math.abs(p.vx),md=!p.on?(p.vy<-.4?2:3):(p.lc>0?4:(sp>.12?0:1)),am=Math.min(1,sp/1.5),a=p.f*6.2832;
const by=md===0&&am>.5?(Math.abs(Math.sin(a))<.55?-1:0):(md===4?1:0);
if(p.cl){const d=p.cl;ctx.save();ctx.transform(0,d>0?-1:1,d>0?1:-1,0,Math.round(p.x)-cx+(d>0?3:7),Math.round(p.y)+4);catSpr(catRows(p.f,0,1,p.tw),-9,-6,d>0);ctx.restore()}
else catSpr(catRows(p.f,md,am,p.tw),Math.round(p.x)-cx-4,Math.round(p.y)-4+by,p.dir>0)}}});
}
function drawWorld(d,cx,opts){
const RL=[];sceneObjs(d,cx,RL);RL.sort((a,b)=>a.z-b.z);
const opt=opts||{};
const vBack=opt.vBack!==false,vTerrain=opt.vTerrain!==false,vFront=opt.vFront!==false;
const dimOther=opt.dimOther&&opt.selZ!==undefined,selZ=opt.selZ;
RL.forEach(o=>{
 if(o.z<0){
  if(!vBack)return;
  if(dimOther){ctx.globalAlpha=o.z===selZ?1:0.25;o.fn();ctx.globalAlpha=1}else o.fn();
 }
});
if(vTerrain){tiles(d);motes(d)}
RL.forEach(o=>{
 if(o.z>=0){
  if(!vFront)return;
  if(dimOther){ctx.globalAlpha=o.z===selZ?1:0.25;o.fn();ctx.globalAlpha=1}else o.fn();
 }
});
}
/* ===== Ordenar objetos al cargar un nivel: evita peces dentro de bloques o sobre pinchos,
   enemigos encimados y árboles atravesando la meta o el checkpoint (vale para niveles generados y del editor) ===== */
function tidy(){autoDeco(LV[lvl]);const bs=(x,y,w,h)=>{for(let a=x;a<x+w;a+=2)for(let b=y;b<y+h;b+=2)if(solid(a,b))return true;return solid(x+w-1,y+h-1)};
const onSp=(x,y)=>spikes.some(s=>x<s.x+15&&s.x+1<x+8&&y<s.y+18&&s.y+6<y+5);
for(const f of fish){if(onSp(f.x,f.y)){let ny=spikes.find(s=>f.x<s.x+15&&s.x+1<f.x+8).y-4;while(ny>8&&bs(f.x,ny,8,5))ny-=4;f.y=ny}
 if(bs(f.x,f.y,8,5)){let ok=0;for(let d=1;d<=24&&!ok;d++)for(const [dx,dy] of [[d,0],[-d,0],[0,-d],[0,d]]){const x=f.x+dx,y=f.y+dy;if(!bs(x-1,y-1,10,7)&&!onSp(x,y)){f.x=x;f.y=y;ok=1;break}}}}
const busy=(x,y,me)=>enemies.some(e=>e!==me&&Math.abs(e.x-x)<16&&Math.abs(e.y-y)<12)||springs.some(s=>Math.abs(s.x-x)<16&&Math.abs(s.y-y)<12)||spikes.some(s=>Math.abs(s.x-x)<16&&Math.abs(s.y-y)<14);
for(const e of enemies){if(e.t!=='w'||!busy(e.x,e.y,e))continue;
 for(let d=16,done=0;d<=64&&!done;d+=4)for(const sg of [1,-1]){const x=e.x+sg*d;if(solid(x+1,e.y+8)&&solid(x+9,e.y+8)&&!bs(x,e.y-2,10,8)&&!busy(x,e.y,e)){e.x=x;done=1;break}}}
const fx=flag.x+6;for(const t of treesL)for(const px of [fx,cpo.x]){if(px<0||Math.abs(t.x-px)>=18)continue;const gy=t.gy===undefined?9*T:t.gy;
 for(let d=24,done=0;d<=72&&!done;d+=4)for(const sg of [-1,1]){const x=px+sg*d;if(solid(x-6,gy+2)&&solid(x+6,gy+2)&&Math.abs(x-fx)>=20&&Math.abs(x-cpo.x)>=20&&!treesL.some(o=>o!==t&&Math.abs(o.x-x)<24)){t.x=x;done=1;break}}}}
function solid(px,py){const c=Math.floor(px/T),r=Math.floor(py/T);if(c<0||c>=cols)return true;if(r<0||r>=ROWS)return false;return g[r][c]===1}
function hit(x,y,w,h){return solid(x,y)||solid(x+w-1,y)||solid(x,y+h-1)||solid(x+w-1,y+h-1)}
function mvx(v){const n=Math.ceil(Math.abs(v));if(!n)return;const s=v/n;for(let i=0;i<n;i++){if(hit(p.x+s,p.y,p.w,p.h)){p.vx=0;return}p.x+=s}}
function mvy(v){p.on=false;const n=Math.ceil(Math.abs(v));if(!n)return;const s=v/n;for(let i=0;i<n;i++){if(hit(p.x,p.y+s,p.w,p.h)){if(v<0){let ok=0;for(const nx of[1,-1,2,-2,3,-3]){if(!hit(p.x+nx,p.y+s,p.w,p.h)&&!hit(p.x+nx,p.y,p.w,p.h)){p.x+=nx;ok=1;break}}if(ok){p.y+=s;continue}}if(v>0)p.on=true;p.vy=0;return}p.y+=s}}
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function start(i,keep){i=i|0;lives=9;lvl=i;if(!keep)score=0;startScore=score;runGain=0;newRec=0;deaths=0;build(i);tidy();state='play'}
function die(){if(window.DEVGOD){if(p.y>H-30){const q=window.DEVSAFE;if(q){p.x=q.x;p.y=q.y}p.vx=0;p.vy=0;sfx('land')}return}shk=10;saveBest();deaths++;combo=0;burst(p.x+5,Math.min(p.y+4,H-6),'#ffa63d',14);vib(90);musicPlay(-1);sfx('die');state='dead';st=50}
function respawn(){const k=cpS;build(lvl);tidy();if(k){cpS=k;cpo.on=1;fish.forEach((f,i)=>f.got=k.f[i]||0);score=k.sc;p.x=cpo.x+3;enemies.forEach(e=>{if(e.x<cpo.x)e.dead=1});cam=Math.max(0,Math.min(p.x-W/2,cols*T-W));bt=0}else score=startScore;state='play'}
// ===== TREPAR PAREDES: empujar contra una pared sube por ella; al llegar arriba salta al borde; salto = salto de pared
const wtile=(x,y)=>{const c=Math.floor(x/T),r=Math.floor(y/T);return c>=0&&c<cols&&r>=0&&r<ROWS&&g[r][c]===1};
const wallAt=d=>wtile(d>0?p.x+p.w+1:p.x-2,p.y)||wtile(d>0?p.x+p.w+1:p.x-2,p.y+p.h-1);
function climb(ax){if(p.cc>0)p.cc--;
if(!p.cl&&ax&&p.cc<=0&&p.sta>8&&wallAt(ax))p.cl=ax;
if(!p.cl)return false;const d=p.cl;
if(ax!==d){p.cl=0;p.cc=8;return false}
if(jp){jp=false;p.cl=0;p.cc=14;p.sta=Math.min(100,p.sta+30);p.vy=-4.6;p.vx=-d*2.2;p.lk=10;p.lkd=-d;p.dir=-d;vib(8);burst(p.x+5,p.y+5,'#ffffff',5);sfx('jump');return false}
if(!wallAt(d)){p.cl=0;p.cc=10;p.vy=-2.4;p.vx=d*1.4;p.lk=8;p.lkd=d;return false}
p.sta-=1;if(p.sta<=0){p.sta=0;p.cl=0;p.cc=40;sfx('deny');pop('SIN FUERZA',p.x+5,p.y-8,'#ff8fa3');return false}
p.vx=0;p.vy=0;p.on=false;coy=0;jb=0;p.dir=d;mvx(d*.6);mvy(-1.1);
const o=Math.floor(p.f*3);p.f+=.1;p.tw+=.12;if(Math.floor(p.f*3)!==o){sfx('step');if(Math.random()<.5)pt.push({x:p.x+(d>0?p.w:0),y:p.y+p.h,vx:-d*.2,vy:.1,l:10,c:'#ffffffaa'})}
return true}
function update(){
tick++;if(shk>0)shk--;pt.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.05;q.l--});pt=pt.filter(q=>q.l>0);pops.forEach(q=>{q.y-=.35;q.l--});pops=pops.filter(q=>q.l>0);if(lock>0)lock--;
if(state==='shop'){const fk=SKINS[shopI].fx;if(fk&&tick%4===0)pt.push({x:W/2-24+Math.random()*48,y:48+Math.random()*40,vx:(Math.random()-.5)*.3,vy:-.15,l:26,c:fk})}
if(state==='dead'){if(--st<=0)respawn();return}
if(state==='clear'){if(--st<=0){if(lvl>=LV.length-1){state='end';lock=40;saveBest();musicPlay(9)}else{state='res';st=0;lock=20;adX2=0;clears++;if(lvl>=2&&clears%3===0&&ADS())try{ADS().showInterstitial(120)}catch(e){}}}return}
if(state==='res'){st++;if(st%12===1&&st<37&&st/12<rs)sfx('fish');return}
if(state!=='play'){jp=false;return}
if(fz>0){fz--;return}
if(bt>0)bt--;
let ax=((keys.r||touch.r||gpd.r)?1:0)-((keys.l||touch.l||gpd.l)?1:0);if(p.lk>0){p.lk--;ax=p.lkd}
const cl=climb(ax);
if(!cl){const tg=ax*CFG.spd*(LV[lvl].sv||1),ak=p.on?(ax?.34:.3):(ax?.24:.05);
if(p.vx<tg)p.vx=Math.min(tg,p.vx+ak);else if(p.vx>tg)p.vx=Math.max(tg,p.vx-ak);
if(ax&&ax!==p.dir&&p.on&&Math.abs(p.vx)>.8){for(let i=0;i<3;i++)dust(p.x+5)}
if(ax)p.dir=ax;
if(jp)jb=JBUF;jp=false;if(jb>0)jb--;
if(p.on){coy=CY;p.aj=0}else if(coy>0)coy--;
if(jb>0&&coy>0){p.vy=-CFG.jmp;jb=0;coy=0;vib(8);burst(p.x+5,p.y+9,'#ffffff',5);sfx('jump')}
if(jb>0&&CFG.dj>0&&!p.on&&coy<=0&&(p.aj|0)<CFG.dj){p.vy=-CFG.jmp*CFG.djp;p.aj=(p.aj|0)+1;jb=0;p.sb=0;vib(6);burst(p.x+5,p.y+9,'#bfe9ff',6);sfx('jump')}
if(!(keys.j||touch.j||gpd.j)&&p.vy<-2&&!p.sb)p.vy=-2;
const gmv=CFG.grav*(LV[lvl].gv||1);p.vy=Math.min(p.vy+((Math.abs(p.vy)<1&&(keys.j||touch.j||gpd.j))?gmv*.64:gmv),CFG.fall);
const vyk=p.vy,pon=p.on;
mvx(p.vx);mvy(p.vy);if(p.on&&window.DEVGOD)window.DEVSAFE={x:p.x,y:p.y};if(p.on){p.sb=0;combo=0;p.sta=Math.min(100,p.sta+3)}
if(!pon&&p.on&&vyk>2.4){p.lc=6;if(vyk>4.6)shk=4;sfx('land');for(let i=0;i<5;i++)dust(p.x+2+i*2)}
if(p.lc>0)p.lc--;
const sp=Math.abs(p.vx);
if(p.on&&sp>.05){const o=Math.floor(p.f*2);p.f+=sp*.07;if(Math.floor(p.f*2)!==o&&sp>.6){sfx('step');if(Math.random()<.6)dust(p.x+5-p.dir*3)}}
p.tw+=(p.on&&sp>.12)?.17:.06}
{const fk=SKINS[skin].fx;if(fk&&tick%5===0&&(Math.abs(p.vx)>.3||!p.on||p.cl))pt.push({x:p.x+Math.random()*10,y:p.y+Math.random()*9,vx:(Math.random()-.5)*.4,vy:-.2-Math.random()*.2,l:22,c:fk})}
if(p.y>H+24||(LV[lvl].lava&&p.y>H-24)){die();return}
for(const e of enemies){if(e.dead)continue;
const fx=e.dir>0?e.x+10:e.x-1;
if(e.t==='w'){if(solid(fx,e.y+3)||!solid(fx,e.y+8)||enemies.some(o=>o!==e&&!o.dead&&(o.t==='c'||o.t==='w')&&fx>=o.x&&fx<o.x+10&&Math.abs(o.y-e.y)<14))e.dir*=-1;else e.x+=e.dir*.5}else eAI(e);
const eb=e.t==='c'?{x:e.x+1,y:e.y+2,w:8,h:12}:e.t==='w'?{x:e.x,y:e.y,w:10,h:6}:{x:e.x,y:e.y,w:10,h:8};
if(ov(p,eb)){if(e.t!=='c'&&e.t!=='l'&&p.vy>0&&p.y+p.h-e.y<6){e.dead=1;p.vy=(keys.j||touch.j||gpd.j)?-CFG.stj:-CFG.stp;combo++;{const q=50*combo;score+=q;pop('+'+q,e.x+5,e.y-4,combo>1?'#ff8fa3':'#ffe07a');if(combo>1)pop('COMBO x'+combo,p.x+5,p.y-14,'#9cff9c')}earn(2+combo);fz=4;shk=5;burst(e.x+5,e.y+2,'#ffd86b',10);sfx('stomp')}else{die();return}}}
for(const s of spikes){if(ov(p,{x:s.x+3,y:s.y+9,w:10,h:7})){die();return}}
for(const f of fish){if(!f.got&&ov(p,{x:f.x,y:f.y,w:8,h:5})){f.got=1;score+=10;earn(1);burst(f.x+4,f.y+2,'#8be8ff',6);sfx('fish')}}
for(const s of springs){if(s.t>0)s.t--;if(!p.cl&&p.vy>=0&&ov(p,{x:s.x+2,y:s.y,w:12,h:6})){p.vy=-CFG.spr;p.sb=1;p.on=false;coy=0;s.t=8;sfx('spring');burst(s.x+8,s.y,'#ff9db3',6);vib(12)}}
if(!cpo.on&&p.x>=cpo.x){cpo.on=1;cpS={sc:score,f:fish.map(f=>f.got)};sfx('cp');pop('CHECKPOINT',p.x+5,p.y-10,'#8be8ff');vib(20)}
if(ov(p,{x:flag.x+2,y:flag.y,w:12,h:48})){state='clear';st=70;score+=100;earn(10);const gt=fish.reduce((a,f)=>a+f.got,0);rs=1+(gt>=fish.length*.8?1:0)+(deaths?0:1);if(rs>(stars[lvl]|0)){stars[lvl]=rs;SV.set('stars',stars)}if(lvl+1>prog&&lvl+1<LV.length){prog=lvl+1;SV.set('prog',prog)}saveBest();musicPlay(-1);sfx('clear')}
cam=Math.max(0,Math.min(p.x-W/2,cols*T-W))}
function R(c,x,y,w,h){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
const TRI=['iVBORw0KGgoAAAANSUhEUgAAACEAAAAoCAYAAABw65OnAAACJUlEQVR42u2WQU8TQRiGn1lXgohtgaUJ203UbkmaqLScPGICRxMv/gT/hzd/B3/DqAdPxBN64CAUYwMlRppgORBv46GuzI677cy05bTfaXZ2s/Pmne95Z6CoKVS405Zv9l7L5suncpL/eJMIePAsBuDJi0dMIsRJRGVzXS5G5dTccjsi3Gk7CfFdBFRbIUEjSM3X7pdh6Iw8e/9ZzMyJhTiS88FdAPqdfupdrzsAYDEqU9lclzNxYiGOZKkeUKoNtyHLiV53oM7LX/tHYmpOJALUynMiqWorNHbEsxGQuDCuEjdMhVg15mVv8N/zrubITBC9Oj4Vl9+GC/14d9319a049V1r+/r5cPejAPj55QyTvjBy4ur4VABS35L6Vszz7cfsd05S23BoIQBATEqGKkJt0H6nPz0ndAHJAjqiOiE2qHq2aJoiaoOq54pmZmw7ouq5ZoOpEyZCfNtsuLGcULNBLR3PvJzIatpRpIhxjQmg06EupCKqb0mCKTASVc9FgGlPBI2Aaiv8dw+xygmTxsw7ysd8l5kZnuupaUqHCSGe67FtkhOmQjzXe4ONE+OE+LbZMNOcULNBzYi88cb5RepHr/zbqUwYNdYzw8+6N6j3h7wx926xcX5Bc+7vv9ZWePj1O59+zyULSCUfUmOdEOFiX6NWkvXVJQCatWUAorUVPhwc8XavK6YS2zddhYhChNNtO48QgNXK/DBlS3ecyCiqqKz6AzriKsQol6buAAAAAElFTkSuQmCC','iVBORw0KGgoAAAANSUhEUgAAACEAAAAmCAYAAABK4fLXAAAB/0lEQVR42u2XQUsbQRiGnw0iNpaN1U2w2RVrdgXBluA/ELwK/UX9F/0jPRYq9Caeogeh4gqKRqFsS5ND6cnxoLPMTnZmJ7GUHva97WzI98z7vd9MArUe5bl+cGlnU6zGy7x7vz3xbidZKzx//PAJgNsvx07fP+dSHKDT73IPDK9GAITrrQmAQXoNwJvdWC4JFxivCqDT7+bPQRIU3ofrrRxCAkhJWIDLrxdWEM8VQJUKs7/3tgCgFldlA2mULTbjSCwEi0aHZCuqsqHqZdTKW1sJ0Ywj4fcC/LBldUGCSBckgAkwSAI6/W4pSMMGMB6OjDvTbdczoSpLMyuI5+qAKRP6zk2Z0KG+n9zya3DuGTOhSndDbYc6pqZ2SBdsalQVtTkjd21rhT7WZVBzLifaeDjKYUw7G6TXE63I0mwCwnlEZ3FjVhecnahKvEsYp3ZCumEaUdO6aadZmlkDmjvx++LGA4TfC0oL6i1Rc2ICMBVWx7P07mjGkQDQYUxyOVfU4kABoDQTT47k13BezBGqrKiUXrwymAoMZVA62MbZJUd/5p2KzvzLSlUS+qLXfgXAVrgMQPR6hYPTcz4fXnl/bTr+pWqIGqKGqCGe/TfQJnlaAtzc/WBvezM/3qc5OZ8F8W340wQCIFxBvFkBktAXAO2lheKl5r9gWidq1fov9QAPJd9tesWIJAAAAABJRU5ErkJggg=='].map(b=>{const i=new Image();i.src='data:image/png;base64,'+b;return i});
const TRC={};
const TK=d=>d.n+'|'+d.l1+d.l2+d.tr;
function trees(d){if(d===LV[0])return FOR||(FOR=[0,1,2].map(mkForest));if(!d.l1||!TRI.every(i=>i.complete))return TRI;if(TRC[TK(d)])return TRC[TK(d)];
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),L1=hx(d.l1),L2=hx(d.l2),TR=hx(d.tr),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cl=v=>Math.min(1,Math.max(0,v));
return TRC[TK(d)]=TRI.map(im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const id=x.getImageData(0,0,c.width,c.height),a=id.data;
for(let i=0;i<a.length;i+=4){if(a[i+3]<128)continue;const lum=.3*a[i]+.59*a[i+1]+.11*a[i+2];let o;
if(a[i+1]>=a[i]){const t=cl((lum-25)/150);o=t<.5?mx(L1.map(v=>v*.45),L1,t*2):mx(L1,L2,(t-.5)*2)}
else{const t=cl((lum-20)/90);o=t<.5?mx(TR.map(v=>v*.5),TR,t*2):mx(TR,TR.map(v=>Math.min(255,v*1.35)),(t-.5)*2)}
a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}x.putImageData(id,0,0);return c})}
function lava(k){const y0=H-22,cb=Math.round(cam);
if(k===3){R('#14608a',0,y0+5,W,22);R('#1f7aa8',0,y0+5,W,7);for(let x=0;x<W;x+=4){const h=Math.round(Math.sin((x+cb)/12+tick/22)*2);R('#2fa0c8',x,y0+h,4,7);R((((x+cb)>>2)+(tick>>5))%4?'#5fd0e8':'#e6fbff',x,y0+h,4,2)}return}
if(k===2){R('#12302a',0,y0+5,W,22);R('#1f5a48',0,y0+5,W,7);for(let x=0;x<W;x+=4){const h=Math.round(Math.sin((x+cb)/11+tick/20)*2);R('#2f8a6a',x,y0+h,4,7);R((((x+cb)>>2)+(tick>>5))%3?'#4fb890':'#a8f0c8',x,y0+h,4,2)}return}
R('#7a1408',0,y0+5,W,22);R('#c02a12',0,y0+5,W,7);for(let x=0;x<W;x+=4){const h=Math.round(Math.sin((x+cb)/9+tick/14)*2);R('#ff6a1e',x,y0+h,4,7);R((((x+cb)>>2)+(tick>>4))%3?'#ff9a2e':'#ffd24a',x,y0+h,4,2)}}
function pod(e,cx){const x=Math.round(e.x-cx),y=Math.round(e.y),f=(tick>>2)&1;R('#1c1224',x,y+1,12,8);R('#1c1224',x+1,y,10,10);R('#ff4a1a',x+1,y+1,10,8);R('#ff4a1a',x+2,y,8,10);R('#ffb347',x+3,y+2+f,6,6);R('#fff3a0',x+4,y+4,3,3);if(f)R('#ff7a1e',x+4,y-2,3,2)}
/* ===== Ciudad pixel art: 2 capas con parallax, edificios variados prerenderizados una vez por nivel ===== */
const CITY=new WeakMap();
function shade(c,k){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return 'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'}
function mkCity(d,far){let sd=far?7:3;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,L=[];let tot=0;
const base=far?shade(d.far,-.28):d.far,lt=shade(far?base.replace(/rgb\((\d+),(\d+),(\d+)\)/,(m,a,b,c)=>'#'+[a,b,c].map(v=>(+v).toString(16).padStart(2,'0')).join('')):base,.1),dk=far?'rgba(0,0,0,.28)':shade(d.far,-.32),off=far?'rgba(0,0,0,.18)':shade(d.far,-.2);
for(let i=0;i<9;i++){const w=far?16+((rn()*4)|0)*4:20+((rn()*4)|0)*4,h=far?48+((rn()*5)|0)*8:36+((rn()*6)|0)*8,top=(rn()*4)|0,ex=12;
const c=document.createElement('canvas');c.width=w;c.height=h+ex;const x=c.getContext('2d'),P=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(a,b,ww,hh)};
if(top===1){P(dk,w>>1,ex-9,1,9);P(lt,(w>>1)-1,ex-4,3,1);c.ant=[w>>1,ex-10]}
else if(top===2){const tx=w-11;P(dk,tx+1,ex-3,1,3);P(dk,tx+6,ex-3,1,3);P(base,tx,ex-9,8,6);P(lt,tx,ex-9,8,1);P(dk,tx,ex-4,8,1);P(dk,tx+7,ex-8,1,4)}
else if(top===3){P(base,3,ex-6,w-6,6);P(lt,3,ex-6,w-6,1);P(lt,3,ex-6,1,6);P(dk,w-5,ex-5,2,5)}
P(base,0,ex,w,h);P(lt,0,ex,w,1);P(lt,0,ex,1,h);P(dk,w-3,ex+1,3,h-1);P(dk,1,ex+3,w-4,1);
const gx=far?2:3,gy=far?3:4,cl=Math.floor((w-6+gx)/(2+gx)),ox=2+Math.floor((w-5-(cl*(2+gx)-gx))/2);
for(let yy=ex+6;yy<ex+h-6;yy+=3+gy)for(let k=0;k<cl;k++){const r=rn(),wx=ox+k*(2+gx);
 if(far){if(r<.3)P('rgba(255,216,107,.45)',wx,yy,2,2);continue}
 if(r<.42){P(r<.07?'#9fd8ff':r<.18?'#ffb84a':'#ffd86b',wx,yy,2,3);P('rgba(255,255,255,.4)',wx,yy,1,1)}else P(off,wx,yy,2,3)}
const gap=far?2:4+((rn()*3)|0)*2;L.push({c,w,gap});tot+=w+gap}
return {L,tot}}
function city(d,cb){let C=CITY.get(d);if(!C){C=[mkCity(d,1),mkCity(d,0)];CITY.set(d,C)}
[[C[0],.2,H-6],[C[1],.4,H]].forEach(([S,par,by],li)=>{if(li===1){const n=parseInt(d.sky[2].slice(1),16);ctx.fillStyle='rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+',.38)';ctx.fillRect(0,H-100,W,100)}let x=-(Math.floor(cb*par)%S.tot);
while(x<W){for(const b of S.L){if(x+b.w>0&&x<W){const yy=by-b.c.height;ctx.drawImage(b.c,x,yy);if(b.c.ant&&(tick>>5)&1){ctx.fillStyle='#ff4d6d';ctx.fillRect(x+b.c.ant[0],yy+b.c.ant[1],1,1)}}x+=b.w+b.gap;if(x>=W)break}}})}
function rnd(c,x,y,s){const r=s/2;for(let j=0;j<s;j++){const dy=j+.5-r,hw=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy)));R(c,x+Math.round(r)-hw,y+j,2*hw,1)}}
function sunPx(c,x,y,s){rnd('rgba(255,255,255,.16)',x-4,y-4,s+8);rnd('rgba(255,255,255,.22)',x-2,y-2,s+4);rnd(c,x,y,s);R('rgba(255,255,255,.55)',x+3,y+3,3,2);R('rgba(255,255,255,.55)',x+3,y+5,2,1)}
function bg(d){const cb=Math.round(cam),bh=Math.ceil(H/d.sky.length);d.sky.forEach((c,i)=>R(c,0,i*bh,W,bh));
if(d.th&&THBG[d.th]){THBG[d.th](d,cb);return}
if(d.k===2&&!d.lava){for(let i=0;i<60;i++){const x=(i*53)%W,y=(i*29)%90;R((i+Math.floor(tick/30))%7===0?'#8a85b8':'#fff',x,y,1,1)}rnd('rgba(244,239,208,.12)',W-73,15,22);rnd('#f4efd0',W-70,18,16);rnd(d.sky[0],W-65,15,15)}
if(d.sun)sunPx(d.sun[0],d.sun[1],d.sun[2],d.sun[3]);
if(d.k!==2&&!d.nc){const oc=Math.floor(cb*.15);for(let k=0;k<5;k++){const cx=(((k*97-oc)%(W+60))+W+60)%(W+60)-30,cy=12+(k%3)*14;R('#ffffffcc',cx,cy,30,6);R('#ffffffcc',cx+6,cy-4,16,4)}}
if(d.k===2)city(d,cb);
else{const ho=Math.floor(cb*.25/2)*2;for(let x=0;x<W;x+=2){const h=Math.round(34+Math.sin((x+ho)/28)*12+(d.k===1?10:0));R(d.far,x,H-h,2,h)}}}
const CACR=["........kpk........", ".......kdmlk.......", "......kdmmllk......", "......kdmmllk......", "......kdsmllk......", "......kdmmhlk......", "......kdmmllk......", "......kdmmslk......", ".kkk..kdmmllk......", "kdmlk.kdmmhlk......", "kdmlk.kdmsllk......", "kdhlk.kdmmllk......", "kdmlk.kdmmllk..kkk.", "kdhlk.kdsmllk.kdmlk", "kdmlk.kdmmhlk.kdmlk", "kdhlk.kdmmllk.kdhlk", "kdmlkkkdmmllk.kdmlk", "kdmmmmmmmmllk.kdhlk", "kdmmmmmmmmslk.kdmlk", "kdmmmmmmmmhlk.kdhlk", "kkkkkkkdmmllkkkdmlk", "......kdmmllllmmmmk", "......kdsmllllmmmmk", "......kdmmllllmmmmk", "......kdmmhlkkkkkkk", "......kdmsllk......", "......kdmmlsk......", "......kdmmhlk......", "......kkkkkkk......"],CACS=["..kpk..", ".kdmlk.", "kdmmllk", "kdmmllk", "kdmmllk", "kdsmllk", "kdmmllk", "kdmmlhk", "kdmmllk", "kdmmslk", "kdmmllk", "kdmmllk", "kdmmllk", "kkkkkkk"],CACP={k:'#0f2a24',d:'#1f7a62',m:'#2fa67e',l:'#63dba5',h:'#b5f7d0',s:'#fff2b0',p:'#ff6f9c'};
function bakeS(rows,pal){const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.'){x.fillStyle=pal[ch];x.fillRect(i,j,1,1)}}});return c}
const CAC=[bakeS(CACR,CACP),bakeS(CACS,CACP)];
// arboles y cactus anclados al mundo: se dibujan detras de los tiles, con el tronco hundido en el suelo
function drawTree(im,x,gy){if(im.complete===false)return;ctx.drawImage(im,x-(im.width>>1),im.nb?gy+1-im.height:gy+3-(im.height-2))}
function treeOne(d,t,cx){if(d.th&&THDK[d.th]){treeTh(d,t,cx);return}const L=d.k===1?CAC:trees(d),x=t.x-cx;if(x<=-24||x>=W+24)return;const im=L[t.i%L.length],gy=t.gy===undefined?9*T:t.gy;if(d.k===1)ctx.drawImage(im,x-(im.width>>1),gy-im.height);else drawTree(im,x,gy)}
function hs(a,b){let n=(a*374761393+b*668265263)^(a*b+977);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)%1000/1000}
function motes(d){for(let i=0;i<22;i++){const x=(((i*71-cam*.3+tick*.15*(1+i%3))%W)+W)%W,y=(i*37)%(H-40)+Math.sin(tick/40+i)*6;R(d.g3+(Math.floor(tick/20+i)%3?'88':'ff'),x,y,1,1)}}
const TG=Array.from({length:ROWS},(_,r)=>new Uint8Array(64).fill(r>=9?1:0));
function tiles(d){const c0=Math.floor(cam/T),c1=Math.min(cols-1,c0+Math.ceil(W/T)+1);
for(let r=0;r<ROWS;r++)for(let c=c0;c<=c1;c++){if(g[r][c]!==1)continue;const x=c*T-Math.round(cam),y=r*T,cc=TIT?((c%32)+32)%32:c;
const top=r===0||g[r-1][c]!==1,L=c>0&&g[r][c-1]===1,Rt=c<cols-1&&g[r][c+1]===1;
R(d.rock,x,y,T,T);
const o=((cc+r)%2)*4;
for(let i=0;i<2;i++){const bx=(i*8+o)%16,w=Math.min(6,T-1-bx),b2=(bx+4)%16,w2=Math.min(6,T-1-b2);
R(d.rk2,x+bx+1,y+2,w,5);R(d.rk3,x+bx+1,y+7,w,1);R(d.rk2,x+bx+2,y+3,2,1);
R(d.rk2,x+b2+1,y+10,w2,4);R(d.rk3,x+b2+1,y+14,w2,1)}
if(!L)R(d.ol,x,y,1,T);if(!Rt)R(d.ol,x+T-1,y,1,T);
if(top){R(d.g2,x,y,T,6);R(d.g1,x,y,T,4);
for(let k=0;k<T;k+=2){const hh=1+Math.floor(hs(cc*8+k,r)*3),dh=1+Math.floor(hs(cc*8+k,r+9)*4),sw=Math.sin(tick/20+cc+k)>.7?1:0;
R(d.g1,x+k,y-hh,2,hh);R(d.g3,x+k+sw,y-hh,2,1);R(d.g2,x+k,y+6,2,dh);if(hs(cc,k)>.5)R(d.g3,x+k,y+1,1,1)}}
else R(d.rk3,x,y,T,1);
if(r+1<ROWS&&g[r+1][c]!==1){R(d.rk3,x,y+T-1,T,1);const sh=Math.round((hs(cc,r)-.5)*4);
for(let j=0;j<8;j++){const a=Math.floor(j*1.4),w=T-2*a;if(w<=0)break;const x0=x+a+Math.round(sh*j/7);
R(d.rock,x0,y+T+j,w,1);R(d.rk3,x0,y+T+j,1,1);R(d.rk3,x0+w-1,y+T+j,1,1);if(j>0&&j<4&&w>6)R(d.rk2,x0+3,y+T+j,3,1)}}}}
// ===== TIENDA DE SKINS + UI PIXEL =====
const SKD=[
['MICHI',0,{}],
['HUMO',20,{o:'#a7b0c0',d:'#79839a',w:'#eef2f8',b:'#ffb0c0'}],
['SOMBRA',40,{o:'#4b4768',d:'#2f2b48',w:'#b9b4d6',e:'#ffe45c',b:'#7a5a8a'}],
['LUNA',60,{o:'#f2e3c8',d:'#7a5238',w:'#fffaf0',e:'#7fd4ff',p:'#c98a78',b:'#f5b8a8'}],
['CHICLE',90,{o:'#ff8fc8',d:'#d9569a',w:'#ffe3f2',p:'#ff4d8d',b:'#ffc2e0'}],
['NUBE',120,{o:'#f3f1ff',d:'#c7c2e6',w:'#ffffff',e:'#9fe3ff',b:'#ffc9d6'}],
['GALAXIA',160,{o:'#7a5af8',d:'#4a2fb0',w:'#d9ccff',k:'#120a2a',p:'#ff7ad9',b:'#b48cff'},'#e0d4ff'],
['DORADO',250,{o:'#ffd23f',d:'#d99a0a',w:'#fff6c0',p:'#ff9a5a',b:'#ffe08a'},'#fff2a0'],
['BRUJITO',300,{o:'#4a3470',d:'#2c1d4a',w:'#b9a4e6',e:'#b6ff5c',k:'#12081f',p:'#ff7ad9',b:'#c58cf0'},'#c9a0ff',1]];
const SKINS=SKD.map(([n,pr,c,fx,hat])=>{const p=Object.assign({},CP,c);return{n,pr,p,bl:Object.assign({},p,{e:p.d,k:p.d}),fx,hat}});
const LOCK=['.ooo.','o...o','o...o','ddddd','dkkkd','ddddd'],LP={o:'#ffffff',d:'#cdd8ff',k:'#7f8dc8'};
let wallet=SV.get('wallet',0),owned=SV.get('owned',[0]),skin=SV.get('skin',0),runGain=0,newRec=0,shopI=0,shopFl=0,shopFt='',shopFc='#fff',IDL=null,BT=[],sel=0,lastSK='';
if(!Array.isArray(owned)||!owned.includes(0))owned=[0];if(!owned.includes(skin))skin=0;shopI=skin;
let prog=CFG.unlock?LV.length-1:(+SV.get('prog',0)||0),stars=SV.get('stars',[]),deaths=0,combo=0,pops=[],springs=[],cpS=null,cpo={x:-99,on:1},rs=0,dailyMsg=0;if(!Array.isArray(stars))stars=[];
if(!window.MICHI_EDITOR){const td=new Date().toDateString();if(SV.get('day','')!==td){SV.set('day',td);wallet+=5;SV.set('wallet',wallet);dailyMsg=150}}
const STAR=['..s..','.sss.','sssss','.sss.','s...s'],pop=(t,x,y,c)=>pops.push({t,x,y,c,l:50});
function drawStars(x,y,n,sc){ctx.save();ctx.scale(sc,sc);for(let i=0;i<3;i++)spr(STAR,{s:i<n?'#ffffff':'rgba(255,255,255,.22)'},Math.round(x/sc)+i*7,Math.round(y/sc));ctx.restore()}
function saveW(){SV.set('wallet',wallet);SV.set('owned',owned);SV.set('skin',skin)}
function earn(n){wallet+=n;runGain+=n;SV.set('wallet',wallet)}
/* ===== Anuncios (AdMob vía MichiAds, solo en la app Android) ===== */
const ADS=()=>window.MichiAds||null;let adX2=0,adRdy=false,adBan=null,clears=0,adShopT=SV.get('adShopT',0);
window.__adReward=(t,ok)=>{if(!ok)return;if(t==='x2'&&adX2===1){earn(runGain);adX2=2;sfx('fish')}else if(t==='shop'){earn(20);adShopT=Date.now();SV.set('adShopT',adShopT);shopFl=60;shopFt='+20 PECES';shopFc='#9cff9c';sfx('fish')}};
let adChk=0;function adTick(){const a=ADS();if(!a)return;try{const tn=performance.now();if(tn-adChk>500){adChk=tn;adRdy=!!a.rewardedReady()}const w=state==='title'&&!paused&&!(window.__infoOpen&&__infoOpen());if(w!==adBan){adBan=w;a.setBanner(w)}}catch(e){}}
function MENU(){return state==='title'||state==='shop'||state==='over'||state==='end'||state==='map'||state==='res'}
// ===== UI BLANCA PIXEL ART: translúcida, sin blur, con partículas blancas =====
let utk=0,UP=[],SL=0,SR=0;
const UCOL={'#ffd23f':'#ffffff','#ffe07a':'#ffffff','#9cff9c':'#d9ffe4','#8be8ff':'#e2f8ff','#ff8fa3':'#ffd9e0','#ffb3c1':'#ffd9e0','#fff':'#ffffff'},UFONT='8px "Press Start 2P",monospace',USH='rgba(10,24,76,.55)';
const ucol=c=>UCOL[c]||c;
function uspark(x,y,vx,vy,l,s,a){UP.push({x,y,vx,vy,l,m:l,s:s||1,a:a||0})}
function uburst(x,y,n,r){for(let i=0;i<n;i++){const an=Math.random()*6.283,v=.25+Math.random()*(r||1.1);uspark(x,y,Math.cos(an)*v,Math.sin(an)*v-.25,20+Math.random()*20,Math.random()<.28?2:1)}}
function uamb(x,y,w,h){uspark(x+Math.random()*w,y+Math.random()*h,(Math.random()-.5)*.1,-.1-Math.random()*.18,34+Math.random()*26,Math.random()<.2?2:1,1)}
function drawUP(){utk++;
if((MENU()||paused)&&utk%4===0&&UP.length<70)uspark(Math.random()*W,Math.random()*H,(Math.random()-.5)*.12,-.05-Math.random()*.12,90+Math.random()*70,Math.random()<.12?2:1,1);
for(const q of UP){q.x+=q.vx;q.y+=q.vy;if(!q.a)q.vy+=.012;q.l--}
UP=UP.filter(q=>q.l>0);
for(const q of UP){const k=q.l/q.m,al=q.a?Math.sin(Math.PI*(1-k))*.85:Math.min(1,k*1.6);if(al<=.04)continue;
const x=Math.round(q.x),y=Math.round(q.y);ctx.fillStyle='rgba(255,255,255,'+al.toFixed(2)+')';
if(q.s>1){ctx.fillRect(x,y,1,1);ctx.fillStyle='rgba(255,255,255,'+(al*.6).toFixed(2)+')';ctx.fillRect(x-1,y,1,1);ctx.fillRect(x+1,y,1,1);ctx.fillRect(x,y-1,1,1);ctx.fillRect(x,y+1,1,1)}
else ctx.fillRect(x,y,1,1)}}
// caja pixel art: relleno translúcido, borde blanco con esquinas cortadas, brillo interior
// v: 0 normal · 1 principal · 2 apagado · 3 verde · 4 panel · 5 seleccionado · 6 HUD (muy suave)
function gbox(x,y,w,h,v){v=v|0;const fl=[.42,.5,.24,.42,.22,.5,.3][v],bd=[.72,1,.28,.85,.9,1,.55][v],F=(c,a,X,Y,W,H)=>{ctx.fillStyle='rgba('+c+','+a+')';ctx.fillRect(X,Y,W,H)};
F('12,22,60',fl,x+1,y,w-2,h);F('12,22,60',fl,x,y+1,w,h-2);
if(v===3)F('140,255,170',.14,x+1,y+1,w-2,h-2);
if(v===1||v===5)F('255,255,255',.12,x+1,y+1,w-2,(h>>1)-1);
F('255,255,255',v===2?.06:.16,x+2,y+1,w-4,1);F('0,0,0',.16,x+2,y+h-2,w-4,1);
const B=bd.toFixed(2);F('255,255,255',B,x+1,y,w-2,1);F('255,255,255',B,x+1,y+h-1,w-2,1);F('255,255,255',B,x,y+1,1,h-2);F('255,255,255',B,x+w-1,y+1,1,h-2);
if(v===1||v===5||v===4){F('255,255,255',(bd*.45).toFixed(2),x+1,y+1,1,1);F('255,255,255',(bd*.45).toFixed(2),x+w-2,y+1,1,1);F('255,255,255',(bd*.45).toFixed(2),x+1,y+h-2,1,1);F('255,255,255',(bd*.45).toFixed(2),x+w-2,y+h-2,1,1)}}
function box(x,y,w,h,f){gbox(x,y,w,h,f==='#6b5410'?5:0)}
const pill=(x,y,w,h)=>gbox(x,y,w,h,6),pnl=(x,y,w,h)=>gbox(x,y,w,h,4);
function wpill(x,y){pill(x,y,54,15);spr(FISH,FP,x+4,y+5);ctx.textAlign='left';ctx.font=UFONT;ctx.fillStyle=USH;ctx.fillText(String(Math.min(wallet,9999)).padStart(4,'0'),x+17,y+12);ctx.fillStyle='#fff';ctx.fillText(String(Math.min(wallet,9999)).padStart(4,'0'),x+16,y+11)}
function tx(t,x,y,c,sz,o){sz=sz||8;ctx.font=sz+'px "Press Start 2P",monospace';ctx.textAlign='center';const s=sz>8?2:1;c=ucol(c);
ctx.fillStyle=USH;ctx.fillText(t,x+s,y+s);if(sz>8){ctx.fillStyle='rgba(10,24,76,.28)';ctx.fillText(t,x+s,y);ctx.fillText(t,x,y+s)}
ctx.fillStyle=c;ctx.fillText(t,x,y)}
function reg(x,y,w,h,go){BT.push({x,y,w,h,go})}
function ui(label,x,y,w,h,go,o){o=o||{};const i=BT.length;reg(x-2,y-2,w+4,h+4,go);
const foc=o.foc!==undefined?!!o.foc:(!o.nf&&i===sel),v=o.st==='dim'?2:o.st==='pr'?1:o.st==='g'?3:0;
if(foc){const a=(.45+.5*Math.sin(utk*.16)).toFixed(2),c='rgba(255,255,255,'+a+')';ctx.fillStyle=c;
ctx.fillRect(x+1,y-2,w-2,1);ctx.fillRect(x+1,y+h+1,w-2,1);ctx.fillRect(x-2,y+1,1,h-2);ctx.fillRect(x+w+1,y+1,1,h-2);
if(label&&!o.na){const bob=Math.round(Math.sin(utk*.14)*1.2);ctx.fillStyle='rgba(255,255,255,.9)';const cy=y+(h>>1);
for(let k=0;k<3;k++){ctx.fillRect(x-7+k-bob,cy-2+k,1,5-2*k);ctx.fillRect(x+w+6-k+bob,cy-2+k,1,5-2*k)}}}
gbox(x,y,w,h,foc&&v===0?5:v);
if(foc){const sx=x+((utk*.7+i*17)%(w+24))-12;ctx.fillStyle='rgba(255,255,255,.55)';const x0=Math.max(x+2,Math.round(sx)),x1=Math.min(x+w-2,Math.round(sx)+4);if(x1>x0)ctx.fillRect(x0,y+1,x1-x0,1)}
if(foc?utk%6===0:utk%47===(i*11)%47)uamb(x,y,w,h);
ctx.font=UFONT;ctx.textAlign='center';const ty=y+Math.round(h/2)+4,cx=Math.round(x+w/2);
ctx.fillStyle=USH;ctx.fillText(label,cx+1,ty+1);ctx.fillStyle=v===2?'rgba(255,255,255,.5)':'#fff';ctx.fillText(label,cx,ty)}
function shopStep(d){shopI=(shopI+d+SKINS.length)%SKINS.length;sfx('ui')}
function shopAct(){const k=SKINS[shopI],cx=Math.round(W/2);
if(owned.includes(shopI)){if(skin!==shopI){skin=shopI;saveW();sfx('ui');burst(cx,70,'#fff',8);shopFl=40;shopFt='¡EQUIPADO!';shopFc='#9cff9c'}}
else if(wallet>=k.pr){wallet-=k.pr;owned.push(shopI);skin=shopI;saveW();sfx('buy');burst(cx,70,'#ffe07a',16);burst(cx,70,'#ffffff',10);burst(cx,70,'#ff8fa3',8);shopFl=60;shopFt='¡NUEVO GATITO!';shopFc='#ffe07a'}
else{sfx('deny');shopFl=40;shopFt='¡FALTAN PECES!';shopFc='#ff8fa3'}}
function nav(dx,dy){if(state==='shop'){if(dx)shopStep(dx)}else if(dx||dy){const n=BT.length;if(n>1){sel=(sel+(dy||dx)+n)%n;sfx('ui')}}}
function toTitle(){state='title';lvl=0;lock=10;musicPlay(LOBBY)}
function toMap(){state='map';sel=Math.min(prog,LV.length-1)+1;lastSK='map';lock=10;musicPlay(LOBBY)}
function back(){if(state==='shop'||state==='map'){sfx('ui');state='title'}else if(state==='over'||state==='end'){sfx('ui');toTitle()}else if(state==='res'){sfx('ui');toMap()}}
function quit(){paused=false;saveBest();toTitle()}
function menuKey(k){try{actx()}catch(e){}
if(k==='ArrowLeft'||k==='a'||k==='A')nav(-1,0);
else if(k==='ArrowRight'||k==='d'||k==='D')nav(1,0);
else if(k==='ArrowUp'||k==='w'||k==='W')nav(0,-1);
else if(k==='ArrowDown'||k==='s'||k==='S')nav(0,1);
else if(k===' '||k==='Enter')confirm();
else if(k==='Escape'||k==='Backspace')back()}
function drawMap(){const mx=Math.round(W/2);cam=tick*.3;bg(LV[0]);R('rgba(10,18,52,.3)',0,0,W,H);
ui('< VOLVER',4+SL,3,76,15,back,{nf:1});wpill(84+SL,3);tx('MUNDOS',mx,42,'#ffd23f',16,1);
const rw=Math.ceil(LV.length/5),gp=rw>2?4:10,y0=rw>2?46:56,bw=42,bh=Math.min(40,Math.floor((150-y0-(rw-1)*gp)/rw)),gx=Math.round((W-(5*bw+16))/2);
LV.forEach((d,i)=>{const x=gx+(i%5)*(bw+4),y=y0+((i/5)|0)*(bh+gp),ok=i<=prog;
ui(ok?String(i+1):'',x,y,bw,bh,()=>{if(ok){sfx('ui');wl();start(i);lock=20}else sfx('deny')},{st:ok?'':'dim',nf:!ok,na:1});
if(ok){if(bh>=28)drawStars(x+((bw-19)>>1),y+bh-11,stars[i]|0,1)}else spr(LOCK,LP,x+((bw-5)>>1),y+(bh>>1)-3)});
const s=stars.reduce((a,b)=>a+(b|0),0)+'/'+LV.length*3,w=12+s.length*8,x0=Math.round(mx-w/2);spr(STAR,{s:'#ffffff'},x0,155);ctx.textAlign='left';ctx.font='8px "Press Start 2P",monospace';ctx.fillStyle=ucol('#ffe07a');ctx.fillText(s,x0+10,161)}
function drawShop(){
const t=LV[0],cx=Math.round(W/2),pw=116,px=cx-58,PY=48,sk=SKINS[shopI],own=owned.includes(shopI),eq=skin===shopI;
cam=tick*.3;bg(t);R('rgba(10,18,52,.3)',0,0,W,H);
ui('< VOLVER',4+SL,3,76,15,back,{nf:1});wpill(84+SL,3);if(ADS()&&adRdy&&Date.now()-adShopT>300000)ui('VIDEO +20',W-SR-109,3,82,15,()=>{sfx('ui');ADS().showRewarded('shop')},{nf:1});
tx('TIENDA',cx,37,'#ffd23f',16,1);
gbox(px,PY,pw,80,4);
const ix=px+2,iw=pw-4;
t.sky.forEach((c,i)=>R(c,ix,PY+2+i*12,iw,i<3?12:10));
R(t.g2,ix,PY+43,iw,7);R(t.g1,ix,PY+42,iw,3);for(let k=0;k<iw;k+=4)R(t.g1,ix+k,PY+40+(k>>2)%2,2,3);
R('#0e0a1a',ix,PY+50,iw,1);R('#160f2a',ix,PY+51,iw,27);
ctx.save();ctx.scale(3,3);catSpr(catRows(0,1,0,tick/9),(cx-27)/3,(PY+3+(sk.hat?4:0))/3,true,shopI);ctx.restore();
pt.forEach(q=>R(q.c,q.x,q.y,2,2));
tx(sk.n,cx,PY+63,'#ffffff');
if(eq)tx('EN USO',cx,PY+75,'#ffe07a');
else if(own)tx('TUYO',cx,PY+75,'#9cff9c');
else{const s=String(sk.pr),w=12+s.length*8,x0=Math.round(cx-w/2);spr(FISH,FP,x0,PY+69);ctx.textAlign='left';ctx.fillStyle=USH;ctx.fillText(s,x0+13,PY+76);ctx.fillStyle=wallet>=sk.pr?'#9cff9c':'#ff8fa3';ctx.fillText(s,x0+12,PY+75)}
if(shopFl>0){shopFl--;if(shopFl>20||(shopFl>>2)&1)tx(shopFt,cx,PY+18,shopFc)}
const ay=PY+85;
if(eq)ui('EQUIPADO',px,ay,pw,18,()=>{},{st:'dim',nf:1});
else if(own)ui('EQUIPAR',px,ay,pw,18,shopAct,{st:'g',foc:1});
else if(wallet>=sk.pr)ui('COMPRAR',px,ay,pw,18,shopAct,{st:'pr',foc:1});
else ui('FALTAN '+(sk.pr-wallet),px,ay,pw,18,shopAct,{st:'dim',nf:1});
[[px-22,-1],[px+pw+4,1]].forEach(([bx,d])=>{const by=PY+27;ui('',bx,by,18,26,()=>shopStep(d),{nf:1});
const x0=bx+(d<0?6:7),y0=by+9;for(let k=0;k<4;k++)R('#fff',d<0?x0+k:x0+3-k,y0+3-k,1,1+2*k)});
const NS=SKINS.length,cw=Math.min(28,Math.floor((W-8)/NS)),tx0=Math.round((W-cw*NS)/2),ty=PY+106;
IDL=IDL||catRows(0,1,0,1);
SKINS.forEach((k,i)=>{const x=tx0+i*cw+1,on=i===shopI,ow=owned.includes(i);
reg(x,ty,cw-2,18,()=>{shopI=i;sfx('ui')});
gbox(x,ty,cw-2,18,on?5:0);
const ox=x+Math.round((cw-2-18)/2);if(!ow)ctx.globalAlpha=.4;catSpr(IDL,ox,ty+(SKINS[i].hat?4:2),true,i);ctx.globalAlpha=1;
if(!ow)spr(LOCK,LP,x+Math.round((cw-2-5)/2),ty+6);
if(skin===i)R('#ffffff',x+cw-7,ty+3,3,3)})}

// ===== ARBOLES DEL MUNDO 1: pixel art procedural con la paleta del pasto/roca del nivel =====
let FOR=null;
function mkForest(kind){
const w=[34,28,26][kind],h=[42,46,34][kind],cx=w>>1,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
const M=new Uint8Array(w*h),Lv=new Float32Array(w*h),at=(a,b)=>a<0||b<0||a>=w||b>=h?0:M[b*w+a];
const GP=['#1f5c1f','#2f7a24','#4aa82c','#8fe03a','#d6ff8a'],OL='#17361a',TO='#3a2214',TL='#b07a4a',TM='#8d5a35',TD='#6b4126';
const tw=[6,4,4][kind],th=[15,7,13][kind];
// tronco con base ensanchada
for(let y=h-th;y<h;y++){const fl=y>=h-2?1:0,a=cx-(tw>>1)-fl,b=cx+(tw>>1)+fl;for(let px=a;px<b;px++)M[y*w+px]=2}
// copa
const put=(px,py,l)=>{if(px<0||py<0||px>=w||py>=h)return;const i=py*w+px;if(M[i]!==1||l>Lv[i]){M[i]=1;Lv[i]=l}};
if(kind===1){
 [[1,17,1,8],[13,29,3,11],[25,38,5,13]].forEach(([y0,y1,h0,h1])=>{for(let y=y0;y<=y1;y++){const u=(y-y0)/(y1-y0);let hw=Math.round(h0+(h1-h0)*u);if((y&1)&&u>.25)hw++;
 for(let px=cx-hw;px<cx+hw;px++){let l=.45-((px+.5-cx)/hw)*.5+.18-u*.28;if(y>=y1-1)l-=.38;put(px,y,l)}}})
}else{
 const C=kind===0?[[17,14,12],[7,20,8],[27,20,8],[17,22,9],[11,9,7]]:[[13,13,10],[7,18,6],[19,18,6]];
 C.forEach(([ox,oy,r])=>{for(let py=oy-r;py<=oy+r;py++)for(let px=ox-r;px<=ox+r;px++){const dx=px+.5-ox,dy=py+.5-oy,d=Math.hypot(dx,dy);if(d>r)continue;
 put(px,py,.8-.55*d/r-(dx*.5+dy*.85)/r*.45*.0+(-(dx*.5+dy*.85)/r)*.4)}})}
// pintar
const set=(px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1)};
for(let py=0;py<h;py++)for(let px=0;px<w;px++){const m=at(px,py);if(!m)continue;
 const edge=!at(px-1,py)||!at(px+1,py)||!at(px,py-1)||!at(px,py+1);
 if(m===1){if(edge){set(px,py,OL);continue}
  let l=Lv[py*w+px];const n=hs(px+kind*17,py+3);if(n>.9)l-=.22;else if(n<.05)l+=.22;
  const k=l<.1?0:l<.34?1:l<.62?2:l<.88?3:4;set(px,py,GP[k])}
 else{if(edge){set(px,py,TO);continue}
  const rel=px-(cx-(tw>>1));let col=rel<=0?TL:rel>=tw-1?TD:TM;if(hs(px,py+kind*5)>.82)col=TD;
  let under=0;for(let k=1;k<=3;k++)if(at(px,py-k)===1)under=1;if(under)col=TD;set(px,py,col)}}
c.nb=1;return c}

function draw0(){
const d=LV[lvl];ctx.clearRect(0,0,W,H);ctx.imageSmoothingEnabled=false;BT=[];const sk0=state+(paused?'P':'');if(sk0!==lastSK){lastSK=sk0;sel=0}
if(state==='title'){const t=LV[0];bg(t);{const L=trees(t),co=Math.round(tick*.3);for(let x=-(co%70)-70;x<W+40;x+=70){const idx=Math.floor((x+co)/70);drawTree(L[((idx%L.length)+L.length)%L.length],x+16,H-24)}}cam=tick*.3;{const sg=g,sc=cols,sm=cam;g=TG;cols=64;cam=2*T+Math.round(tick*.3)%(32*T);TIT=1;ctx.save();ctx.translate(0,8);tiles(t);ctx.restore();TIT=0;g=sg;cols=sc;cam=sm}
catSpr(catRows(tick*.012,0,1,tick/9),Math.round(W/2)+68,H-38,true);
tx('MICHI',W/2,40,'#ffd23f',16,1);if(utk%8===0)uamb(W/2-42,26,84,16);tx('AVENTURA POR EL MUNDO',W/2,55,'#ffffff');tx(LV.length+' MUNDOS',W/2,67,'#ffffff');
if(best>0)tx('RECORD '+String(best).padStart(4,'0'),W/2,78,'#ffffff');
wpill(4+SL,3);
{const bw=108,bx=Math.round((W-bw)/2);
ui(prog>0?'CONTINUAR':'JUGAR',bx,84,bw,18,()=>{wl();sfx('ui');start(Math.min(prog,LV.length-1));lock=20},{st:'pr'});
ui('MUNDOS',bx,105,bw,18,()=>{sfx('ui');toMap()});ui('TIENDA',bx,126,bw,18,()=>{sfx('ui');shopI=skin;state='shop'});ui('INFO',4+SL,H-19,40,15,()=>{sfx('ui');window.openInfo&&openInfo()})}if(dailyMsg>0){dailyMsg--;if(dailyMsg>90||(dailyMsg>>3)&1)tx('BONO DIARIO +5',W/2,28,'#9cff9c')}
return}
if(state==='shop'){drawShop();return}
if(state==='map'){drawMap();return}
if(shk>0){R(d.sky[0],0,0,W,H);ctx.save();ctx.translate(Math.round((Math.random()-.5)*shk*.6),Math.round((Math.random()-.5)*shk*.6))}
bg(d);if(d.lava)lava(d.lava);const cx=Math.round(cam);drawWorld(d,cx);
if(p.sta<100&&state==='play'){const bx=Math.round(p.x)-cx-1,by=Math.round(p.y)-9,f=Math.round(12*p.sta/100);R('#1c1224',bx-1,by-1,14,4);R('#3a3358',bx,by,12,2);R(p.sta<30?((tick>>2)&1?'#ff4d6d':'#ffb3c1'):p.sta<60?'#ffe07a':'#9cff9c',bx,by,f,2)}
fx(d);if(shk>0)ctx.restore();
ctx.textAlign='left';ctx.font='8px "Press Start 2P",monospace';
const PNL=state==='res'||state==='over'||state==='end';
if(!PNL){const hx=4+SL,fq=fish.reduce((a,f)=>a+f.got,0)+'/'+fish.length,w2=22+fq.length*8;pill(hx,3,w2,15);spr(FISH,FP,hx+4,8);ctx.textAlign='left';ctx.fillStyle=USH;ctx.fillText(fq,hx+17,15);ctx.fillStyle='#fff';ctx.fillText(fq,hx+16,14);const ls=(W-SL-SR<300?'':'MUNDO ')+(lvl+1)+'/'+LV.length,lx=hx+w2+4;pill(lx,3,12+ls.length*8,15);ctx.fillStyle=USH;ctx.fillText(ls,lx+7,15);ctx.fillStyle='#fff';ctx.fillText(ls,lx+6,14)}


if(!PNL){const pw2=Math.round(W*Math.min(1,Math.max(0,p.x/flag.x)));R('rgba(255,255,255,.16)',0,0,W,2);R('rgba(255,255,255,.9)',0,0,pw2,2);R('#fff',Math.max(0,pw2-1),0,2,3)}ctx.textAlign='center';
function msg(t,y,c){ctx.font=UFONT;ctx.textAlign='center';const w=t.length*8+20;gbox(Math.round((W-w)/2),y-12,w,18,6);ctx.fillStyle=USH;ctx.fillText(t,W/2+1,y+1);ctx.fillStyle=ucol(c||'#fff');ctx.fillText(t,W/2,y);if(utk%9===0)uamb(Math.round((W-w)/2),y-12,w,18)}
if(paused){}else if(bt>0&&state==='play')msg(d.n,60,'#ffe07a');else if(state==='play'){const tp=(d.tips||[]).find(t=>Math.abs(p.x/T-t[0])<2.5);if(tp)msg(tp[1],46,'#ffe07a')}
if(state==='clear'){msg('¡NIVEL COMPLETADO!',80,'#9cff9c')}
if(state==='dead'&&st<38)msg('¡MIAU! DE NUEVO',80,'#ff8fa3');
if(state==='over'||state==='end'){R('rgba(10,18,52,.3)',0,0,W,H);const win=state==='end',pw=Math.min(W-12,224),px=Math.round((W-pw)/2),y0=win?40:46,ph=win?116:100;pnl(px,y0,pw,ph);
if(win){tx('¡VICTORIA!',W/2,y0+24,'#ffd23f',16,1);tx('¡MICHI VOLVIÓ A CASA!',W/2,y0+38,'#fff');catSpr(catRows(0,1,0,tick/10),Math.round(W/2)-9,y0+44,true)}
else{tx('¡MIAU!',W/2,y0+26,'#ff8fa3',16,1);tx('FIN DEL JUEGO',W/2,y0+42,'#fff')}
const r1=y0+(win?74:58),r2=r1+12;tx((newRec&&(tick>>4)&1?'¡RECORD! ':(newRec?'¡RECORD! ':'PUNTOS '))+String(score).padStart(4,'0'),W/2,r1,newRec&&(tick>>4)&1?'#ffe07a':'#9cff9c');
{const s2='+'+runGain+' PECES',w=12+s2.length*8,x0=Math.round(W/2-w/2);spr(FISH,FP,x0,r2-6);ctx.textAlign='left';ctx.fillStyle=USH;ctx.fillText(s2,x0+13,r2+1);ctx.fillStyle=ucol('#8be8ff');ctx.fillText(s2,x0+12,r2)}
const by=y0+ph-22,w1=win?88:112,w2=64,bx=Math.round((W-(w1+8+w2))/2);
ui(win?'OTRA VEZ':'REINTENTAR',bx,by,w1,18,()=>{wl();sfx('ui');start();lock=20},{st:'pr'});
ui('MENU',bx+w1+8,by,w2,18,()=>{sfx('ui');toTitle()})}
if(state==='res'){R('rgba(10,18,52,.3)',0,0,W,H);const pw=Math.min(W-12,224),px=Math.round((W-pw)/2),y0=12,ph=156,mx=Math.round(W/2),gt=fish.reduce((a,f)=>a+f.got,0),pct=Math.round(gt*100/fish.length),hw=(pw-34)>>1;pnl(px,y0,pw,ph);
tx(d.n,mx,y0+15,'#ffe07a');tx('¡NIVEL COMPLETADO!',mx,y0+28,'#9cff9c');drawStars(mx-28,y0+36,Math.min(rs,1+Math.floor(st/12)),3);
[['TERMINAR',1],['80% PECES ('+pct+'%)',pct>=80],['SIN MORIR',!deaths]].forEach(([t,ok],i)=>{const y=y0+66+i*12;spr(STAR,{s:ok?'#ffffff':'rgba(255,255,255,.22)'},px+22,y-6);ctx.textAlign='left';ctx.fillStyle=USH;ctx.fillText(t,px+33,y+1);ctx.fillStyle=ok?'#fff':'rgba(255,255,255,.45)';ctx.fillText(t,px+32,y)});
const x2=ADS()&&runGain>0&&adX2===0&&adRdy,ptx='PUNTOS '+String(score).padStart(4,'0'),pc=newRec?'#ffe07a':'#9cff9c';if(x2||adX2===2){ctx.font=UFONT;ctx.textAlign='left';ctx.fillStyle=USH;ctx.fillText(ptx,px+15,y0+106);ctx.fillStyle=ucol(pc);ctx.fillText(ptx,px+14,y0+105)}else tx(ptx,mx,y0+105,pc);
ui('SIGUIENTE',px+14,y0+114,pw-28,18,()=>{sfx('ui');wl();start(lvl+1,1);lock=20},{st:'pr'});ui('REPETIR',px+14,y0+136,hw,18,()=>{sfx('ui');wl();start(lvl);lock=20});ui('MAPA',px+20+hw,y0+136,hw,18,()=>{sfx('ui');toMap()});if(x2)ui('x2 PECES',px+pw-14-76,y0+93,76,16,()=>{adX2=1;sfx('ui');ADS().showRewarded('x2')},{nf:1});else if(adX2===2)tx('¡x2 PECES!',px+pw-14-44,y0+105,'#9cff9c')}
if(paused){R('rgba(10,18,52,.2)',0,0,W,H);const pw=132,px=Math.round((W-pw)/2),y0=46;pnl(px,y0,pw,92);tx('PAUSA',W/2,y0+26,'#ffe07a',16,1);
ui('SEGUIR',px+10,y0+38,pw-20,20,()=>{paused=false},{st:'pr'});ui('MENU',px+10,y0+62,pw-20,20,quit)}}
function draw(){draw0();if(!window.MICHI_EDITOR)drawUP()}
function confirm(){try{actx()}catch(e){}if(paused){paused=false;return}if(lock>0)return;if(state==='shop'){shopAct();return}if(MENU()){const b=BT[sel];if(b){uburst(b.x+b.w/2,b.y+b.h/2,14,1.2);b.go()}}}
if(!window.MICHI_EDITOR){
addEventListener('keydown',e=>{const k=e.key;
if(MENU()&&!paused){if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(k))e.preventDefault();menuKey(k);return}
if(state==='play'&&(k==='Escape'||k==='p'||k==='P'))paused=!paused;
if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(k))e.preventDefault();
if(k==='ArrowLeft'||k==='a'||k==='A')keys.l=1;
if(k==='ArrowRight'||k==='d'||k==='D')keys.r=1;
if(k===' '||k==='ArrowUp'||k==='w'||k==='W'){if(!keys.j)jp=true;keys.j=1;confirm()}
if(k==='Enter')confirm()});
addEventListener('keyup',e=>{const k=e.key;
if(k==='ArrowLeft'||k==='a'||k==='A')keys.l=0;
if(k==='ArrowRight'||k==='d'||k==='D')keys.r=0;
if(k===' '||k==='ArrowUp'||k==='w'||k==='W')keys.j=0});
cv.addEventListener('pointerdown',e=>{try{actx()}catch(x){}
const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*W/r.width,Y=(e.clientY-r.top)*H/r.height;
for(let i=0;i<BT.length;i++){const b=BT[i];if(X>=b.x&&X<b.x+b.w&&Y>=b.y&&Y<b.y+b.h){if(lock>0&&(state==='over'||state==='end'||state==='res'))return;sel=i;uburst(b.x+b.w/2,b.y+b.h/2,16,1.3);uburst(X,Y,6,.8);b.go();return}}
if(paused)paused=false});
const $=id=>document.getElementById(id),gE=$('g'),dp=$('dp'),bl=$('bl'),br=$('br'),bj=$('bj');
function dpSet(e){const r=dp.getBoundingClientRect(),l=e.clientX-r.left<r.width/2?1:0;touch.l=l;touch.r=1-l;bl.classList.toggle('on',!!l);br.classList.toggle('on',!l)}
function dpOff(){touch.l=touch.r=0;bl.classList.remove('on');br.classList.remove('on')}
dp.addEventListener('pointerdown',e=>{e.preventDefault();try{dp.setPointerCapture(e.pointerId)}catch(x){}dpSet(e);confirm()});
dp.addEventListener('pointermove',e=>{if(dp.hasPointerCapture(e.pointerId))dpSet(e)});
['pointerup','pointercancel'].forEach(ev=>dp.addEventListener(ev,dpOff));
bj.addEventListener('pointerdown',e=>{e.preventDefault();try{bj.setPointerCapture(e.pointerId)}catch(x){}if(!touch.j)jp=true;touch.j=1;bj.classList.add('on');confirm()});
['pointerup','pointercancel'].forEach(ev=>bj.addEventListener(ev,()=>{touch.j=0;bj.classList.remove('on')}));
$('bp').onclick=()=>{if(state==='play'){paused=!paused;$('bp').classList.toggle('pz',paused)}};
function kickAudio(){removeEventListener('pointerdown',kickAudio,true);removeEventListener('keydown',kickAudio,true);removeEventListener('touchstart',kickAudio,true);
try{actx();if(ac.state==='suspended')ac.resume();if(MU.id<0&&!paused&&(state==='title'||state==='map'||state==='shop'))musicPlay(LOBBY)}catch(e){}}
addEventListener('pointerdown',kickAudio,true);addEventListener('keydown',kickAudio,true);addEventListener('touchstart',kickAudio,true);
$('bs').onclick=()=>{muted=!muted;SV.set('muted',muted);document.body.classList.toggle('mute',muted);applyMute()};
function aSus(){try{if(ac&&ac.state==='running')ac.suspend()}catch(e){}}
function aRes(){try{if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume()}catch(e){}}
function michiHide(){if(state==='play')paused=true;aSus()}
function michiShow(){aRes()}
window.__michiHide=michiHide;window.__michiShow=michiShow;
addEventListener('blur',michiHide);addEventListener('focus',michiShow);addEventListener('pagehide',michiHide);addEventListener('pageshow',michiShow);
document.addEventListener('visibilitychange',()=>{if(document.hidden)michiHide();else michiShow()});
addEventListener('contextmenu',e=>e.preventDefault());
function layout(){const w=gE.clientWidth,h=gE.clientHeight,land=w>h*1.1,nat=Math.ceil(H*w/h);W=land?Math.max(260,Math.min(520,nat)):240;if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;let k=Math.min(w/W,h/H);if(land&&nat>=260&&nat<=520)k=h/H;/* horizontal: rellena toda la pantalla, sin bordes */cv.style.width=Math.ceil(W*k)+'px';cv.style.height=Math.ceil(H*k)+'px';document.body.classList.toggle('land',land);const rs=document.documentElement.style;rs.setProperty('--u',(Math.ceil(W*k)/W).toFixed(3)+'px');const sp=document.getElementById('safe');if(sp){const c=getComputedStyle(sp),u=Math.ceil(W*k)/W,ox=(w-Math.ceil(W*k))/2;SL=Math.max(0,Math.ceil((parseFloat(c.paddingLeft)-ox)/u));SR=Math.max(0,Math.ceil((parseFloat(c.paddingRight)-ox)/u))}}
let lt;addEventListener('resize',()=>{clearTimeout(lt);lt=setTimeout(layout,60)});addEventListener('orientationchange',()=>setTimeout(layout,120));[80,300,900].forEach(t=>setTimeout(layout,t));layout();
const bpEl=document.getElementById('bp');let last=performance.now(),acc=0;
const PADB=[bl,br,bj];let padT=0;function padFade(){if(++padT%5)return;const on=state==='play'&&!paused&&!!p;if(!on){for(const b of PADB)b.classList.remove('fade');return}const r=cv.getBoundingClientRect(),s=r.width/W,x0=r.left+(p.x-Math.round(cam)-5)*s,y0=r.top+(p.y-6)*s,x1=x0+20*s,y1=y0+16*s;for(const b of PADB){const q=b.getBoundingClientRect(),hit=on&&x1>q.left-6&&x0<q.right+6&&y1>q.top-6&&y0<q.bottom+6;b.classList.toggle('fade',hit)}}
function loop(n){pollPad();adTick();padFade();acc+=Math.min(n-last,100)*(window.DEVTS||1);last=n;while(acc>=16.67){if(!paused)update();acc-=16.67}draw();bpEl.classList.toggle('pz',paused);document.body.classList.toggle('menu',MENU()&&!paused);document.body.classList.toggle('pnl',state==='over'||state==='end'||state==='res');if(ac){const hold=paused||document.hidden;if(hold&&ac.state==='running')ac.suspend().catch(()=>{});else if(!hold&&ac.state==='suspended')ac.resume().catch(()=>{})}requestAnimationFrame(loop)}
requestAnimationFrame(loop);

{const U=new URLSearchParams(location.search),q=U.get('nivel');if(U.get('god')==='1')window.DEVGOD=1;if(+U.get('ts')>0)window.DEVTS=Math.min(3,+U.get('ts'));if(q!==null&&q!==''){const n=Math.max(0,Math.min(LV.length-1,(+q)|0)),px=U.get('x'),py=U.get('y');if(px!==null&&px!==''&&isFinite(+px))window.DEVSTART={x:+px,y:(py!==null&&py!==''&&isFinite(+py))?+py:undefined};prog=Math.max(prog,n);start(n);lock=0}}
}
