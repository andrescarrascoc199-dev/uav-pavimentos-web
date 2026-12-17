VISTAS.levantamiento=()=>{
  // GSD y huella. Mini 4 Pro: sensor 9,65 mm, focal 6,72 mm, imagen 4032 x 2268
  const g=$('#gS');let dib;
  const calc=()=>{const H=+$('#gH').value,f=+$('#gF').value,a=+$('#gG').value,gsd=H*9.65/(6.72*4032)*1000,w=gsd*4.032,h=gsd*2.268,d=h*(1-f/100);return{H,f,a,gsd,w,h,d,n:Math.ceil(108.07/d)+1}};
  function act(){const c=calc();$('#gHo').textContent=num(c.H,1)+' m';$('#gFo').textContent=c.f+' %';$('#gGo').textContent=num(c.a,1)+' mm';
    $('#gT').replaceChildren(...[['Tamaño de píxel',num(c.gsd,2)+' mm'],['Huella de cada foto',num(c.w,1)+' × '+num(c.h,1)+' m'],['Distancia entre fotos',num(c.d,2)+' m'],['Fotos para recorrer 108 m',num(c.n,0)],['Píxeles que ocupa la fisura',num(c.a/c.gsd,1)+(c.a/c.gsd<1?' (menos de un píxel)':'')]].map(([a,b])=>el('tr',{},el('td',{texto:a}),el('td',{class:'n'},el('b',{texto:b})))));dib&&dib()}
  dib=lienzo(g,300,(s,W,A)=>{const c=calc(),S=Math.min((A-70)/Math.max(24,c.H+2),(W-40)/Math.max(36,c.w+4)),y0=A-34,y=y0-c.H*S,x=W/2,hw=c.w/2*S;
    s.append(el('rect',{x:0,y:y0,width:W,height:34,fill:'#555c60'}),el('path',{d:`M0 ${y0+17}H${W}`,stroke:'#f2b705','stroke-width':4,'stroke-dasharray':'22 14'}),el('polygon',{points:`${x},${y} ${x-hw},${y0} ${x+hw},${y0}`,fill:'#f2b70544',stroke:'#c98500','stroke-width':2}),el('path',{d:`M${x-16} ${y}h32M${x-16} ${y-5}v10M${x+16} ${y-5}v10`,stroke:COL('tinta'),'stroke-width':5,'stroke-linecap':'round'}),el('rect',{x:x-7,y:y-4,width:14,height:11,rx:3,fill:COL('granate')}));
    const ap=x+hw+14>W-150,lx=ap?0:x+hw+14,ly=ap?22:Math.max(22,(y+y0)/2);s.append(txt(lx,ly,num(c.H,1)+' m de altura',{'font-size':17,'font-weight':700,fill:COL('tinta')}),txt(lx,ly+21,num(c.w,1)+' m de ancho'))});
  ['gH','gF','gG'].forEach(i=>$('#'+i).oninput=act);act();

  // Visor de ortofotos con desplazamiento, acercamiento y regla nominal
  const O=[{k:'T01',n:'Tramo 1',px:7000,m:108.07,gsd:4.387,or:'34 de 37',det:'Sin corrida sobre ortofoto',nota:'Calzada mayormente conectada, con huecos, sombras y vehículos. Tres fotos quedaron excluidas.',norte:90},
   {k:'T02_principal',n:'Tramo 2, principal',px:6000,m:94.16,gsd:4.689,or:'106 de 106',det:'63 candidatos en 29 recortes',nota:'Conserva franjas transversales sin datos y vacíos pequeños.',norte:90},
   {k:'T02_interseccion',n:'Tramo 2, intersección',px:4500,m:43.90,gsd:3.429,or:'33 de 33',det:'11 candidatos en 40 recortes',nota:'La curva principal aparece conectada. Hay huecos en bordes y extremos.',norte:0},
   {k:'T03_principal',n:'Tramo 3, principal',px:5000,m:53.65,gsd:3.858,or:'48 de 64',det:'40 candidatos en 22 recortes',nota:'Una franja sin datos lo divide en dos partes.',norte:90},
   {k:'T03_bloque14',n:'Tramo 3, bloque de 14',px:3800,m:15.04,gsd:1.712,or:'14 de 14',det:'Ninguno en 32 recortes, pese a daños visibles',nota:'Franja conectada, sin unión geométrica con el bloque principal.',norte:0,v:1}];
  const V=$('#orto'),im=V.querySelector('img'),sv=V.querySelector('svg');let o,z=1,x=0,y=0,z0=1,regla=false,pts=[];
  const ppm=()=>o.px/o.m;
  function pinta(){im.style.transform=`translate(${x}px,${y}px) scale(${z})`;sv.replaceChildren();const W=V.clientWidth,H=V.clientHeight,u=[50,20,10,5,2,1,.5,.2,.1].find(v=>v*ppm()*z<W*.3)||.1,l=u*ppm()*z;
    sv.append(el('rect',{x:12,y:H-50,width:l+28,height:38,rx:4,fill:'#15181ad9'}),el('path',{d:`M26 ${H-22}h${l}`,stroke:'#f2b705','stroke-width':4}),txt(26,H-31,num(u,u<1?1:0)+' m',{fill:'#fff'}));
    const n=el('g',{transform:`translate(${W-34} 36)`},el('circle',{r:24,fill:'#15181ad9'}),el('path',{d:'M0-17 7 8 0 3-7 8Z',fill:'#f2b705',transform:`rotate(${o.norte})`}));sv.append(n,txt(W-64,42,'N',{fill:'#fff','text-anchor':'end','font-weight':700}));
    const q=pts.map(p=>[p[0]*z+x,p[1]*z+y]);if(q.length==2)sv.append(el('path',{d:`M${q[0]}L${q[1]}`,stroke:'#f2b705','stroke-width':3}));q.forEach(p=>sv.append(el('circle',{cx:p[0],cy:p[1],r:6,fill:'#f2b705',stroke:'#15181a','stroke-width':2})));
    $('#oTxt').textContent=pts.length==2?'Distancia nominal: '+num(Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])/ppm(),2)+' m':regla?(pts.length?'Marca el segundo punto':'Marca el primer punto'):''}
  function todo(){if(!im.naturalWidth)return;z0=z=Math.min(V.clientWidth/im.naturalWidth,V.clientHeight/im.naturalHeight);x=(V.clientWidth-im.naturalWidth*z)/2;y=(V.clientHeight-im.naturalHeight*z)/2;pinta()}
  function zoom(f,cx=V.clientWidth/2,cy=V.clientHeight/2){const n=lim(z*f,z0*.8,3);x=cx-(cx-x)*n/z;y=cy-(cy-y)*n/z;z=n;pinta()}
  im.onload=todo;V.addEventListener('wheel',e=>{e.preventDefault();const r=V.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)},{passive:false});
  const P=new Map();let mov=0;V.onpointerdown=e=>{V.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);mov=0};
  V.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const r=V.getBoundingClientRect();if(P.size==2){const b=[...P].find(([k])=>k!==e.pointerId)[1],d0=Math.hypot(a[0]-b[0],a[1]-b[1]),d1=Math.hypot(e.clientX-b[0],e.clientY-b[1]);zoom(d1/d0,(e.clientX+b[0])/2-r.left,(e.clientY+b[1])/2-r.top)}else{x+=e.clientX-a[0];y+=e.clientY-a[1];mov+=Math.abs(e.clientX-a[0])+Math.abs(e.clientY-a[1]);pinta()}P.set(e.pointerId,[e.clientX,e.clientY])};
  V.onpointerup=V.onpointercancel=e=>{P.delete(e.pointerId);if(regla&&mov<6&&e.type=='pointerup'){const r=V.getBoundingClientRect();if(pts.length==2)pts=[];pts.push([(e.clientX-r.left-x)/z,(e.clientY-r.top-y)/z]);pinta()}};
  $('#oMas').onclick=()=>zoom(1.6);$('#oMenos').onclick=()=>zoom(1/1.6);$('#oTodo').onclick=todo;$('#oRegla').onclick=e=>{regla=!regla;pts=[];e.currentTarget.setAttribute('aria-pressed',regla);V.classList.toggle('mide',regla);pinta()};
  function elige(i){o=O[i];pts=[];im.src='img/orto_'+o.k+'.webp';im.alt='Ortofoto de revisión: '+o.n;[...$('#ortoSel').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
    $('#ortoFicha').replaceChildren(el('h3',{texto:o.n}),el('table',{},el('tbody',{},[['Tamaño de píxel original',num(o.gsd,3)+' mm'],['Fotos orientadas',o.or],['Detector sobre ortofoto',o.det],['Largo del ráster',num(o.m,1)+' m']].map(r=>el('tr',{},el('td',{texto:r[0]}),el('td',{class:'n'},el('b',{texto:r[1]})))))),el('p',{texto:o.nota}));pinta()}
  $('#ortoSel').append(...O.map((q,i)=>el('button',{class:'sec',texto:q.n,'aria-pressed':'false',onclick:()=>elige(i)})));const ro=new ResizeObserver(todo);ro.observe(V);elige(0);
  barras($('#gOrient'),[['T02 intersección',33,33],['T02 principal',106,106],['T03 principal',48,64],['T03 bloque 2',14,14],['T03 bloque 3',4,4]].map(([n,a,b])=>({n,v:a,t:a+' de '+b,c:a<b?'#ffd05e':'#d88594',tip:()=>[num(100*a/b,0)+' %',n+': '+a+' de '+b+' fotos']})));

  // Curvatura antes y después
  const K=DATOS.curva;let t=1;const dc=lienzo($('#curva'),330,(s,W,A)=>{const x0=48,x1=W-12,y0=34,y1=A-48,X=v=>x0+(x1-x0)*v/112,Y=v=>y0+(y1-y0)*(4.2-v)/5.8;ejes(s,{x0,x1,y0,y1,X,Y,tx:[0,20,40,60,80,100],ty:[-1,0,1,2,3,4],nx:'Distancia a lo largo del bloque (m)',ny:'Altura respecto a la mediana (m)'});
    const l=(p,c,w)=>s.append(el('path',{d:'M'+p.map(q=>X(q[0])+' '+Y(q[1])).join('L'),fill:'none',stroke:c,'stroke-width':w,'stroke-linejoin':'round'}),...p.map(q=>el('circle',{cx:X(q[0]),cy:Y(q[1]),r:4,fill:c,stroke:'#fff'})));
    const m=K.antes.map((a,i)=>[a[0]+(K.despues[i][0]-a[0])*t,a[1]+(K.despues[i][1]-a[1])*t]);l(K.antes,COL('D'),2);l(m,COL('F'),3);s.append(txt(X(K.antes.at(-1)[0])-12,Y(K.antes.at(-1)[1])+4,'5,19 m de rango',{'text-anchor':'end',fill:COL('tinta'),'font-weight':700}),...(t==1?[txt(X(58),Y(0)-14,'0,26 m de rango',{'text-anchor':'middle',fill:COL('tinta'),'font-weight':700})]:[]));
    K.antes.forEach((a,i)=>s.append(globo(el('circle',{cx:X(a[0]),cy:Y(a[1]),r:13,fill:'transparent',tabindex:-1}),()=>['Cámara a '+num(a[0],0)+' m','Antes: '+num(a[1])+' m','Después: '+num(K.despues[i][1])+' m'])))});
  function cor(){if(QUIETO){t=1;dc();return}const i=performance.now();(function f(n){t=lim((n-i-300)/1600,0,1);t=t*t*(3-2*t);dc();if(n-i<1900)requestAnimationFrame(f)})(i)}
  $('#curvaBtn').onclick=cor;const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();cor()}},{threshold:.6});io.observe($('#curva'));
  const G=$('#galOT');$$('[data-mover]').forEach(b=>b.onclick=()=>G.scrollBy({left:b.dataset.mover*G.clientWidth*.8,behavior:QUIETO?'auto':'smooth'}));
};
