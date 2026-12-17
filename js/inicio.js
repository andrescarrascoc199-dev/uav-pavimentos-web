VISTAS.inicio=()=>{
  // Dron sobre la ortofoto de T01: 24 634 px x 4,387 mm = 108,07 m
  const L=108.07,fr=$('#franja'),dentro=$('#franjaIn'),hu=$('#huella'),det=$('#detalle'),sl=$('#posDron'),bt=$('#vuelo');
  det.style.backgroundImage='url(img/orto_T01.webp)';let p=.3,dir=1,vuela=!QUIETO,visto=true,ant=0;
  function pone(){const W=dentro.clientWidth,H=dentro.clientHeight,V=fr.clientWidth,a=.0791,x=a+p*(1-2*a),cx=x*W;hu.style.left=100*x+'%';hu.style.top='50%';const d=lim(cx-V/2,0,Math.max(0,W-V));dentro.style.transform=`translateX(${-d}px)`;
    const k=det.clientWidth/(.1582*7000);det.style.backgroundSize=7000*k+'px auto';det.style.backgroundPosition=`${-(x*7000*k-det.clientWidth/2)}px ${-(632.5*k-det.clientHeight/2)}px`;
    sl.value=p*1000;$('#posTxt').textContent=num(x*L,0)+' m de '+num(L,0)+' m';despl=d;marca0()}
  let despl=0;const reg=$('#regla');let dib;function marca0(){if(reg.firstChild)reg.firstChild.setAttribute('transform',`translate(${-despl} 0)`)}
  dib=lienzo(reg,34,(s,w)=>{const W=dentro.clientWidth,g=el('g');for(let m=0;m<=100;m+=10){const x=m/L*W;g.append(el('rect',{x,y:4,width:W/L*5,height:5,fill:'#f2b705'}),txt(x+2,27,m+' m',{fill:'#d5dadc'}))}s.append(g);marca0()});
  function paso(t){const dt=Math.min(.1,(t-ant)/1000);ant=t;if(vuela&&visto&&actual==='inicio'){p+=dir*dt/46;if(p>1){p=1;dir=-1}if(p<0){p=0;dir=1}pone()}requestAnimationFrame(paso)}
  const est=()=>{bt.textContent=vuela?'Pausar vuelo':'Reanudar vuelo';fr.classList.toggle('quieto',!vuela)};bt.onclick=()=>{vuela=!vuela;est()};sl.oninput=()=>{vuela=false;est();p=sl.value/1000;pone()};
  const mv=e=>{const r=dentro.getBoundingClientRect();p=lim(((e.clientX-r.left)/r.width-.0791)/.8418,0,1);pone()};fr.onpointerdown=e=>{vuela=false;est();fr.setPointerCapture(e.pointerId);mv(e);fr.onpointermove=mv};fr.onpointerup=fr.onpointercancel=()=>fr.onpointermove=null;
  const io=new IntersectionObserver(e=>visto=e[0].isIntersecting);io.observe(fr);const ro=new ResizeObserver(pone);ro.observe(dentro);est();pone();requestAnimationFrame(t=>{ant=t;paso(t)});
  // Cambio de orden entre PCI e IPI
  const e=ESCENARIO(),w=IPI.ahp(...e.r).w,ipi=IPI.ordenar(e.ts,w,e.qref),pci=[...e.ts].sort((a,b)=>a.pci-b.pci);
  lienzo($('#pendiente'),330,(s,W)=>{const a=Math.min(170,W*.3),b=W-a,y=i=>86+i*94,c={T01:COL('t01'),T02:COL('t02'),T03:COL('t03')};
    const f=W<480;s.append(txt(f?0:a-16,30,'Orden por PCI',{'text-anchor':f?'start':'end','font-weight':700,'font-size':17,fill:COL('tinta')}),txt(f?W:b+16,30,'Orden por IPI',{'text-anchor':f?'end':'start','font-weight':700,'font-size':17,fill:COL('tinta')}));
    pci.forEach((t,i)=>{const j=ipi.findIndex(r=>r.n===t.n),r=ipi[j],m=(a+b)/2,pa=el('path',{d:`M${a} ${y(i)}C${m} ${y(i)} ${m} ${y(j)} ${b} ${y(j)}`,fill:'none',stroke:c[t.n],'stroke-width':10,'stroke-linecap':'round'});s.append(pa);
      if(!QUIETO){const l=pa.getTotalLength();pa.animate([{strokeDasharray:l,strokeDashoffset:l},{strokeDasharray:l,strokeDashoffset:0}],{duration:900,delay:200+i*180,fill:'backwards',easing:'ease-out'})}
      s.append(el('circle',{cx:a,cy:y(i),r:9,fill:c[t.n]}),el('circle',{cx:b,cy:y(j),r:9,fill:c[t.n]}),txt(a-20,y(i)+1,(i+1)+'. '+t.n,{'text-anchor':'end','font-size':21,'font-weight':800,fill:COL('tinta')}),txt(a-20,y(i)+20,'PCI '+t.pci,{'text-anchor':'end'}),txt(b+20,y(j)+1,(j+1)+'. '+t.n,{'font-size':21,'font-weight':800,fill:COL('tinta')}),txt(b+20,y(j)+20,'IPI '+num(r.ipi)))})});
};
