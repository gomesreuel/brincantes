/* Brincantes: o espaço da brincadeira. Um só desenho serve à tela, às miniaturas, ao Word e à imagem.
   Mundo: 1000 x 640. A posição de cada brincante é a dos pés. */
const W=1000,H=640,CX=500,CY=420,IMG={};
const carregaImgs=()=>Promise.all(Object.entries(FIGURAS).map(([k,u])=>new Promise(ok=>{const i=new Image();i.onload=()=>{IMG[k]=i;ok()};i.onerror=ok;i.src=u})));
const FORMAS={roda:'Roda',meialua:'Meia-lua',cordoes:'Dois cordões',fileiras:'Fileiras',pares:'Pares',lados:'Dois partidos',duasrodas:'Roda na roda',solto:'Espalhados',cortejo:'Cortejo'};
const MOVS={parado:'No lugar',gira:'A roda gira',rodopia:'Rodopio',cruza:'Trocam de lado',avanca:'Vão e voltam',enfrenta:'Enfrentam-se',segue:'Segue o percurso'};
const VIA0=[[70,560],[250,500],[420,390],[600,350],[760,430],[930,560]];

function medeVia(v){let L=[0];for(let i=1;i<v.length;i++)L.push(L[i-1]+Math.hypot(v[i][0]-v[i-1][0],v[i][1]-v[i-1][1]));return L}
function naVia(v,L,s){const n=v.length-1;let i=1;while(i<n&&L[i]<s)i++;const d=L[i]-L[i-1]||1,t=(s-L[i-1])/d,a=v[i-1],b=v[i],ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d;return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,ux,uy}}
const prende=p=>[Math.max(35,Math.min(965,p[0])),Math.max(225,Math.min(615,p[1]))];

/* ordem do cortejo: quem conduz, quem brinca e quem toca; com dois partidos, um partido depois do outro */
const casa=F=>{const a=F.filter(t=>t.lado===0),b=F.filter(t=>t.lado===1);return a.length&&b.length?[...Array.from({length:Math.max(a.length,b.length)},(_,i)=>[a[i],b[i]]).flat().filter(Boolean),...F.filter(t=>t.lado==null)]:F};
const fila=T=>{const p={guia:0,fig:1,toc:2},dois=T.some(t=>t.k==='guia'&&t.lado===1),v=t=>t.k==='toc'?99:(dois?(t.lado||0)*10:0)+p[t.k],o=[...T].sort((a,b)=>v(a)-v(b));return dois?o:[...o.filter(t=>t.k==='guia'),...casa(o.filter(t=>t.k==='fig')),...o.filter(t=>t.k==='toc')]};

/* posições de partida de cada formação */
function formar(tipo,T,via){
  const meio=t=>t.lado===0?0:t.lado===1?2:1,G=T.filter(t=>t.k==='guia').sort((a,b)=>meio(a)-meio(b)),C=T.filter(t=>t.k==='toc'),F=T.filter(t=>t.k==='fig'),o={},n=F.length;
  const poe=(t,x,y)=>{o[t.id]=[x,y]};
  if(tipo==='cortejo'){
    const L=medeVia(via),tot=L[L.length-1],ord=fila(T),lin=Math.ceil(ord.length/2),pas=Math.min(74,tot*.9/Math.max(1,lin));
    ord.forEach((t,i)=>{const p=naVia(via,L,tot*.92-Math.floor(i/2)*pas),s=i%2?30:-30;poe(t,p.x-p.uy*s,p.y+p.ux*s)});return o}
  C.forEach((t,i)=>poe(t,CX+(i-(C.length-1)/2)*52,238));
  if(tipo==='lados'){[0,1].forEach(l=>{const s=l?1:-1,g=T.filter((t,i)=>t.k!=='toc'&&(t.lado??(F.indexOf(t)+G.indexOf(t)+1)%2)===l);g.forEach((t,i)=>{const c=Math.floor(i/4);poe(t,CX+s*(120+c*78),300+(i%4)*84+(c%2)*16)})});return o}
  if(tipo==='roda'){const rx=Math.min(330,150+n*13),ry=rx*.46;F.forEach((t,i)=>{const a=-Math.PI/2+i/n*2*Math.PI;poe(t,CX+rx*Math.cos(a),CY+15+ry*Math.sin(a))});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*70,CY+25));}
  else if(tipo==='duasrodas'){const e=F.some(t=>t.ext),A=F.filter((t,i)=>e?t.ext:i%3),B=F.filter(t=>!A.includes(t));[[A,370],[B,B.length<5?130:205]].forEach(([l,rx])=>l.forEach((t,i)=>{const a=-Math.PI/2+(i+.5)/l.length*2*Math.PI;poe(t,CX+rx*Math.cos(a),CY+15+rx*.46*Math.sin(a))}));G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*62,CY+25));}
  else if(tipo==='meialua'){const rx=Math.min(390,170+n*15);F.forEach((t,i)=>{const a=Math.PI+(n<2?.5:i/(n-1))*Math.PI;poe(t,CX+rx*Math.cos(a),520+215*Math.sin(a))});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*80,500));}
  else if(tipo==='cordoes'){const K=[[],[]];F.filter(t=>t.lado!=null).forEach(t=>K[t.lado].push(t));F.filter(t=>t.lado==null).forEach(t=>K[K[0].length<=K[1].length?0:1].push(t));K.forEach((l,k)=>{const p=Math.min(62,300/Math.max(1,l.length-1));l.forEach((t,i)=>poe(t,CX+(k?1:-1)*165,592-i*p))});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*70,CY+60));}
  else if(tipo==='fileiras'){const q=n>14?3:2,c=Math.ceil(n/q),p=Math.min(105,800/c);F.forEach((t,i)=>{const r=Math.floor(i/c),k=Math.min(c,n-r*c);poe(t,CX+(i%c-(k-1)/2)*p,330+r*84)});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*90,q>2?590:530));}
  else if(tipo==='pares'){const m=Math.ceil(n/2),c=Math.min(4,m),l=Math.ceil(m/c);casa(F).forEach((t,i)=>{const q=Math.floor(i/2);poe(t,CX+(q%c-(c-1)/2)*195+(i%2?31:-31),l<2?440:330+Math.floor(q/c)*(250/Math.max(1,l-1)))});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*70,605));}
  else{F.forEach((t,i)=>{const a=i*2.39996,r=Math.sqrt((i+.6)/n);poe(t,CX+370*r*Math.cos(a),CY+15+155*r*Math.sin(a))});G.forEach((t,i)=>poe(t,CX+(i-(G.length-1)/2)*80,CY+10));}
  return o}

/* onde está cada um no instante u (0 a 1) de uma parte */
function posDe(P,T,via,u){
  const base=formar(P.forma,T,via),o={},s2=Math.sin(Math.PI*u)**2,L=medeVia(via),tot=L[L.length-1];
  T.forEach(t=>{const m=P.pos&&P.pos[t.id];let[x,y]=prende(m||base[t.id]),g=1;
    if(P.mov==='segue'){const a=naVia(via,L,tot*.62),b=naVia(via,L,tot*(.42+.4*u));
      if(P.forma==='cortejo'&&!m){const ord=fila(T),i=ord.indexOf(t),pas=Math.min(74,tot*.9/Math.max(1,Math.ceil(ord.length/2))),p=naVia(via,L,tot*(.92+.2*u)-Math.floor(i/2)*pas),q=i%2?30:-30;x=p.x-p.uy*q;y=p.y+p.ux*q}
      else{x+=(b.x-a.x)*.5;y+=(b.y-a.y)*.5}}
    else if(t.k!=='toc'){
      if(P.mov==='gira'&&t.k==='fig'){const dx=x-CX,dy=(y-CY-15)/.46,a=2*Math.PI*u*(P.forma==='duasrodas'&&Math.hypot(dx,dy)<290?-1:1);x=CX+dx*Math.cos(a)-dy*Math.sin(a);y=CY+15+(dx*Math.sin(a)+dy*Math.cos(a))*.46}
      if(P.mov==='rodopia')g=Math.cos(6*Math.PI*u);
      if(P.mov==='cruza'&&t.k==='fig'){x+=2*(CX-x)*s2;y+=(x>CX?1:-1)*0}
      if(P.mov==='avanca')y-=46*s2;
      if(P.mov==='enfrenta')x+=(CX-x)*.55*Math.sin(2*Math.PI*u)**2}
    [x,y]=P.mov==='segue'?[x,Math.max(215,Math.min(620,y))]:prende([x,y]);o[t.id]=[x,y,g]});
  return o}

/* cenários */
const CEN={};
function cenario(l){
  if(CEN[l])return CEN[l];const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)},poli=(p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
  R(0,0,W,H,l==='escola'?'#9cc9d8':'#8fcbe0');
  const casa=(a,w,h,f,b,p)=>{const y=196-h;R(a,y,w,h,f);R(a-3,y-8,w+6,12,b);if(p===1)poli([[a+w*.2,y-8],[a+w*.5,y-34],[a+w*.8,y-8]],f);if(p===2){R(a+w*.3,y-26,w*.4,20,f);R(a+w*.28,y-30,w*.44,6,b)}R(a,186,w,10,b);
    const n=w>130?3:2,g=w/n;for(let i=0;i<n;i++){const d=i===1&&n===3||i===0&&n===2,cx=a+g*(i+.5);R(cx-17,y+30,34,d?h-30:48,b);R(cx-13,y+34,26,d?h-34:40,d?'#3f2a1e':'#2f5a6b');if(!d)R(cx-1,y+34,3,40,b)}};
  const casas=()=>{[[0,150,112,'#e8707a','#fff',1],[150,118,100,'#f3c94a','#2a6b52',0],[268,160,120,'#5fb3a3','#fff',2],[428,116,104,'#fff3dc','#b5402f',1],[544,152,116,'#6b8fd6','#fff',0],[696,124,102,'#f09a4e','#fff',2],[820,180,118,'#9a6fb8','#ffe9b0',1]].forEach(k=>casa(...k))};
  const bandeirolas=y=>{x.strokeStyle='#5a4632';x.lineWidth=2;const f=['#c8202f','#f6b71d','#0b6b4f','#2857a8','#e5669a'];[[-10,360],[360,700],[700,1010]].forEach(([a,b],j)=>{const Y=t=>y+(j%2?8:0)+34*4*t*(1-t);x.beginPath();for(let t=0;t<=1.01;t+=.1)x.lineTo(a+(b-a)*t,Y(t));x.stroke();for(let i=0;i<13;i++){const t=(i+.5)/13,u=a+(b-a)*t,v=Y(t);poli([[u-9,v],[u+9,v],[u+9,v+23],[u,v+15],[u-9,v+23]],f[(i+j)%5])}})};
  const coq=(a,b,h)=>{x.strokeStyle='#6d4b2e';x.lineWidth=9;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+12,b-h*.5,a+4,b-h);x.stroke();x.strokeStyle='#1f6b43';x.lineWidth=7;for(let i=0;i<7;i++){const g=Math.PI*(1.04+i*.153);x.beginPath();x.moveTo(a+4,b-h);x.quadraticCurveTo(a+4+34*Math.cos(g),b-h+34*Math.sin(g)-8,a+4+62*Math.cos(g),b-h+50*Math.sin(g)+26);x.stroke()}};
  if(l==='rua'){casas();R(0,196,W,14,'#cfc4b4');R(0,210,W,H-210,'#b9a892');x.strokeStyle='#a3917a';x.lineWidth=2;for(let r=0,y=222;y<H;r++){const h=13+r*1.6;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();const p=34+r*3;for(let a=(r%2)*p/2;a<W;a+=p){x.beginPath();x.moveTo(a,y);x.lineTo(a,y+h);x.stroke()}y+=h}bandeirolas(18)}
  if(l==='terreiro'){poli([[0,196],[0,150],[180,120],[400,152],[640,112],[860,146],[1000,126],[1000,196]],'#4f9a5c');coq(70,204,140);coq(890,206,158);coq(960,204,112);casa(360,190,82,'#fff3dc','#2857a8',0);poli([[345,116],[380,84],[530,84],[565,116]],'#b5583a');R(0,196,W,H-196,'#d99f57');x.fillStyle='#c98c45';[[150,300,120],[620,270,170],[820,480,150],[330,560,200]].forEach(e=>{x.beginPath();x.ellipse(e[0],e[1],e[2],e[2]*.16,0,0,7);x.fill()});bandeirolas(12)}
  if(l==='adro'){casas();R(372,40,256,156,'#fffaf0');poli([[372,44],[430,44],[455,16],[500,2],[545,16],[570,44],[628,44],[628,60],[372,60]],'#fffaf0');[372,578].forEach(a=>{R(a,20,50,176,'#fff');poli([[a-4,22],[a+25,-14],[a+54,22]],'#2857a8');x.fillStyle='#3b4a63';x.beginPath();x.arc(a+25,62,12,Math.PI,0);x.fill();R(a+13,62,24,20,'#3b4a63');R(a-3,96,56,5,'#2857a8')});R(420,96,160,5,'#2857a8');R(470,126,60,70,'#2857a8');x.fillStyle='#2857a8';x.beginPath();x.arc(500,126,30,Math.PI,0);x.fill();[442,558].forEach(a=>R(a-10,112,20,34,'#3b4a63'));R(498,22,5,24,'#7a5a2a');R(491,28,19,5,'#7a5a2a');R(0,196,W,H-196,'#cdbda3');x.strokeStyle='#b8a78b';x.lineWidth=2;for(let i=-10;i<=20;i++){x.beginPath();x.moveTo(500+(i-5)*52,196);x.lineTo(500+(i-5)*210,H);x.stroke()}[230,280,350,440,550].forEach(y=>{x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()})}
  if(l==='escola'){R(0,66,W,130,'#fbf6ea');R(0,58,W,14,'#b5402f');R(0,150,W,46,'#2a7f8f');for(let a=40;a<W;a+=140){R(a,88,86,46,'#46707c');R(a+41,88,4,46,'#fbf6ea')}R(462,84,76,112,'#7a4a2a');R(0,196,W,H-196,'#5f9e86');x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(60,226,880,378);x.beginPath();x.moveTo(500,226);x.lineTo(500,604);x.stroke();x.beginPath();x.ellipse(500,415,120,62,0,0,7);x.stroke();bandeirolas(8)}
  return CEN[l]=c}

/* pinta um quadro. o: {pos, alfa, nomes, sel, via, fase, mostraVia} */
function pinta(cv,T,o){
  const x=cv.getContext('2d'),e=cv.width/W;x.setTransform(e,0,0,e,0,0);x.clearRect(0,0,W,H);x.drawImage(cenario(o.local),0,0);
  if(o.mostraVia){x.strokeStyle='#fff';x.lineWidth=9;x.lineJoin=x.lineCap='round';x.setLineDash([2,20]);x.beginPath();o.via.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();x.setLineDash([]);const n=o.via.length,a=o.via[n-2],b=o.via[n-1],g=Math.atan2(b[1]-a[1],b[0]-a[0]);x.beginPath();x.moveTo(b[0]-24*Math.cos(g-.5),b[1]-24*Math.sin(g-.5));x.lineTo(...b);x.lineTo(b[0]-24*Math.cos(g+.5),b[1]-24*Math.sin(g+.5));x.stroke()}
  const vis=T.filter(t=>o.pos[t.id]).sort((a,b)=>o.pos[a.id][1]-o.pos[b.id][1]),esc=T.length>28?.84:1;
  vis.forEach((t,i)=>{const[a,b,g=1]=o.pos[t.id],s=(.74+.36*(b-220)/400)*esc,gr=t.img==='boneca'?1.7:t.img==='perna_pau'?1.25:1,h=138*s*gr,w=88*s*gr,im=IMG[t.img],p=o.fase!=null?Math.abs(Math.sin(o.fase*7+t.n*1.7))*7:0;
    x.globalAlpha=(o.alfa&&o.alfa[t.id]!=null?o.alfa[t.id]:1);
    x.fillStyle='#0004';x.beginPath();x.ellipse(a,b,w*.36,w*.1,0,0,7);x.fill();
    if(o.sel===t.id){x.strokeStyle='#c8202f';x.lineWidth=5;x.beginPath();x.ellipse(a,b,w*.46,w*.17,0,0,7);x.stroke()}
    if(im){x.save();x.translate(a,b-p+2);x.scale(Math.abs(g)<.12?.12:g,1);x.drawImage(im,-w/2,-h,w,h);x.restore()}x.globalAlpha=1});
  if(o.nomes){x.textAlign='center';x.textBaseline='middle';x.font='700 '+(o.fonte||17)+'px Figtree,Arial,sans-serif';const feito={},cx=[];
    [...vis].reverse().forEach(t=>{if(feito[t.fig]&&o.sel!==t.id)return;feito[t.fig]=1;const[a,b]=o.pos[t.id],l=x.measureText(t.nome).width+14,f=(o.fonte||17)+8,X=Math.max(l/2+4,Math.min(W-l/2-4,a));let Y=Math.min(H-f/2-3,b+13);
      for(let k=0;k<6&&cx.some(q=>Math.abs(q[0]-X)<(q[2]+l)/2&&Math.abs(q[1]-Y)<f);k++)Y-=f;cx.push([X,Y,l]);
      x.fillStyle=o.sel===t.id?'#c8202f':'#fffffff0';x.beginPath();x.roundRect?x.roundRect(X-l/2,Y-f/2,l,f,7):x.rect(X-l/2,Y-f/2,l,f);x.fill();x.fillStyle=o.sel===t.id?'#fff':'#22110d';x.fillText(t.nome,X,Y+1)})}}
