// Utilidades compartidas: formato, DOM, gráficos SVG, comparador, lupa y pestañas.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],NS='http://www.w3.org/2000/svg';
const QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const num=(v,n=2)=>{if(v==null||!Number.isFinite(v))return '—';const s=Math.abs(v).toFixed(n).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,s[0].length>4?'\u202f':' ');const c=s.join(',');return (v<0&&/[1-9]/.test(c)?'−':'')+c};
const COL=n=>getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim();
function el(t,a={},...h){const e=t in{svg:1,g:1,path:1,rect:1,circle:1,line:1,text:1,polygon:1,polyline:1,tspan:1,defs:1,clipPath:1,image:1}?document.createElementNS(NS,t):document.createElement(t);
  for(const k in a){if(k.startsWith('aria-')&&a[k]!=null){e.setAttribute(k,String(a[k]));continue}if(a[k]==null||a[k]===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else if(k==='texto')e.textContent=a[k];else e.setAttribute(k,a[k]===true?'':a[k])}
  h.flat().forEach(x=>x!=null&&e.append(x));return e}
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const cuantil=(x,p)=>{const a=[...x].sort((i,j)=>i-j),i=p*(a.length-1),f=Math.floor(i);return a[f]+(i-f)*((a[f+1]??a[f])-a[f])};

// Globo de ayuda en puntero y teclado
const tip=$('#tip');
function globo(e,fila){const f=ev=>{tip.replaceChildren(...fila().map((t,i)=>el(i?'div':'b',{texto:t})));const r=e.getBoundingClientRect(),x=ev.clientX??r.left+r.width/2,y=ev.clientY??r.top;tip.style.opacity=1;tip.style.left=lim(x+14,8,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=(y-tip.offsetHeight-12<8?y+18:y-tip.offsetHeight-12)+'px'};
  e.addEventListener('pointermove',f);e.addEventListener('focus',f);const q=()=>tip.style.opacity=0;e.addEventListener('pointerleave',q);e.addEventListener('blur',q);return e}

// Dibuja un SVG a su ancho real y lo repite si cambia de tamaño
function lienzo(svg,alto,dibuja){const f=()=>{const w=svg.clientWidth||svg.parentNode.clientWidth;if(!w)return;const h=typeof alto==='function'?alto(w):alto;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('height',h);svg.style.width='100%';svg.replaceChildren();dibuja(svg,w,h)};let a=0;const ro=new ResizeObserver(()=>{if(svg.clientWidth!==a){a=svg.clientWidth;f()}});ro.observe(svg);f();return f}
const txt=(x,y,s,a={})=>el('text',{x,y,'font-size':14,fill:COL('tinta2'),...a,texto:s});
function ejes(g,o){const{x0,x1,y0,y1,X,Y,tx=[],ty=[],fx=v=>num(v,0),fy=v=>num(v,0),nx,ny,osc}=o,c=osc?'#4a5155':COL('linea'),t=osc?'#b9c0c3':COL('tinta2');
  ty.forEach(v=>g.append(el('line',{x1:x0,x2:x1,y1:Y(v),y2:Y(v),stroke:c}),txt(x0-8,Y(v)+5,fy(v),{'text-anchor':'end',fill:t})));
  g.append(el('line',{x1:x0,x2:x1,y1:y1,y2:y1,stroke:osc?'#8b9296':'#8d9598'}));
  tx.forEach(v=>g.append(txt(X(v),y1+20,fx(v),{'text-anchor':'middle',fill:t})));
  if(nx)g.append(txt(x1,y1+40,nx,{'text-anchor':'end',fill:t}));if(ny)g.append(txt(x0-34,y0-12,ny,{fill:t}))}
// Barras horizontales en HTML: filas {n, v, t, c, sub}
function barras(caja,filas,{max,fmt=v=>num(v,0),ref,refT}={}){const M=max||Math.max(...filas.map(f=>f.v)),Z=caja.clientWidth<460?58:74;caja.replaceChildren(...filas.map(f=>{const r=el(f.ir?'button':'div',{style:'all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(104px,34%) 1fr;gap:12px;align-items:center;width:100%;min-height:38px;padding:3px 0;'+(f.ir?'cursor:pointer;':''),onclick:f.ir});
  const p=el('div',{style:'position:relative;height:24px'},el('i',{style:`position:absolute;inset:0 auto 0 0;width:${Math.max(.4,Z*f.v/M)}%;background:${f.c||COL('D')};border-radius:0 4px 4px 0;transition:width .5s`}),el('b',{style:`position:absolute;left:calc(${Z*f.v/M}% + 8px);top:1px;white-space:nowrap`,texto:f.t||fmt(f.v)}));
  if(ref!=null)p.append(el('u',{style:`position:absolute;left:${Z*ref/M}%;top:-7px;bottom:-7px;width:2px;background:currentColor;opacity:.75`}));
  r.append(el('span',{style:'line-height:1.25;padding-top:3px'},f.n),p);if(f.foco)r.style.background='#f2b70533';if(f.ir){r.onfocus=()=>r.style.outline='3px solid '+COL('F');r.onblur=()=>r.style.outline=''}return f.tip?globo(r,f.tip):r}))}
const ESTADO={ok:['Ejecutado','M2 7.5 6 11.5 13 3.5'],rev:['Ensayado, en revisión','M7.5 2v7M7.5 12.5v.5'],pend:['Pendiente','M2.5 7.5h10']};
const marca=(k,t)=>{const s=el('span',{class:'est '+k});s.append(el('svg',{width:17,height:17,viewBox:'-1 -1 17 17','aria-hidden':'true'},el('circle',{cx:7.5,cy:7.5,r:7.5,fill:'none',stroke:'currentColor','stroke-width':1.5}),el('path',{d:ESTADO[k][1],transform:'translate(2.2 2.2) scale(.7)',fill:'none',stroke:'currentColor','stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'})),t||ESTADO[k][0]);return s};

// Comparador deslizante
$$('[data-compara]').forEach(c=>{const b=el('div',{class:'barra'}),i=el('input',{type:'range',min:0,max:100,value:50,'aria-label':'Posición de la comparación'}),p=v=>{c.style.setProperty('--x',v+'%');i.value=v};c.append(b,i);i.oninput=()=>p(i.value);
  const m=e=>{const r=c.getBoundingClientRect();p(lim(100*(e.clientX-r.left)/r.width,0,100))};c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);m(e);c.onpointermove=m});const f=()=>c.onpointermove=null;c.addEventListener('pointerup',f);c.addEventListener('pointercancel',f)});
// Ampliar imágenes
const lupa=$('#lupa');$$('[data-zoom]').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');const f=()=>{lupa.querySelector('img').src=i.currentSrc||i.src;lupa.querySelector('img').alt=i.alt;lupa.querySelector('span').textContent=i.closest('figure')?.querySelector('figcaption')?.textContent||i.alt;lupa.showModal()};i.onclick=f;i.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
lupa.onclick=e=>{if(e.target.tagName!=='IMG')lupa.close()};

// Pestañas: cada vista se prepara la primera vez que se abre
const VISTAS={},alEntrar={},alSalir={};let actual=null;const hechas=new Set();
function abrir(){const n=(location.hash||'#inicio').slice(1),id=$('#v-'+n)?n:'inicio';if(id===actual)return;const primera=actual===null;if(actual){alSalir[actual]?.();$$('#v-'+actual+' video').forEach(v=>v.pause())}
  $$('main>section').forEach(s=>s.hidden=s.id!=='v-'+id);$$('.pest a').forEach(a=>{if(a.hash==='#'+id){a.setAttribute('aria-current','page');const p=a.parentNode;p.scrollLeft=a.offsetLeft-p.offsetLeft-p.clientWidth/2+a.offsetWidth/2}else a.removeAttribute('aria-current')});
  actual=id;if(!hechas.has(id)){hechas.add(id);try{VISTAS[id]?.()}catch(e){console.error(id,e)}}alEntrar[id]?.();document.title=(id==='inicio'?'':$('.pest a[aria-current]').textContent+' | ')+'Prioridad de intervención en pavimentos UNI';if(!primera){scrollTo(0,0);$('#v-'+id+' h1').focus({preventScroll:true})}}
$$('h1').forEach(h=>h.style.outline='none');
