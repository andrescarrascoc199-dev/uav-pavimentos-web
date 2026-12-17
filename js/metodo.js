VISTAS.metodo=()=>{
  const N=[ // id, columna, fila, título, subtítulo, estado, entra, hace, sale, control, enlace
  ['vuelo',0,0,'Vuelo UAV','Fotos superpuestas','ok','Plan de misión a 11,9 m','Fotografía la calzada con 75 % y 70 % de superposición','205 originales de T02 y T03','Huella SHA-256 sin diferencias','levantamiento'],
  ['orto',1,0,'OrtoTramo','COLMAP y OpenMVS','ok','Fotos verticales','Orienta cámaras, densifica y ortorrectifica','Ortofotos de 1,7 a 4,7 mm/px','Huecos y P95 de reproyección sobre 5 px en los sectores principales','levantamiento'],
  ['det',2,0,'Candidatos','YOLO11n y SAM2','ok','Fotos y recortes de ortofoto','Propone cajas y delimita máscaras','171 propuestas en T02 y 129 en T03','Revisión de falsos positivos y zonas vacías','danos'],
  ['inv',3,0,'Inventario','Daños revisados','rev','Candidatos y revisión visual','Consolida repeticiones y metra cada daño','Daños únicos por unidad','Inspección de campo','danos'],
  ['pci',4,0,'PCI','ASTM D6433','rev','Inventario y área de muestra','Aplica deducciones y corrección iterativa','PCI de la unidad y D = 100 − PCI','Hay un cálculo parcial de ejemplo: 77','prioridad'],
  ['video',0,1,'Video fijo','4K a 29,97 fps','ok','Dron en posición estable','Registra el paso de vehículos','PRUEBA3D: 325,8 s','Deriva de 8 a 12 px, compensada cuadro a cuadro','velocidad'],
  ['seg',1,1,'Seguimiento','YOLO y ByteTrack','ok','Cuadros del video','Detecta y conserva la identidad de cada vehículo','8 pasos móviles y 3 estacionados','Uniones revisadas a la vista','velocidad'],
  ['hom',2,1,'Homografía','Píxel a metro','ok','35 controles de la malla 3D','Lleva cada apoyo al plano de la calzada','Posición en metros','Residuo mediano de 0,80 px; escala con una medida de 11,50 m','velocidad'],
  ['vel',3,1,'Velocidad','V50 y V85','ok','Posiciones y tiempos','Ajusta una recta por vehículo','De 12,0 a 44,0 km/h','Falta radar o GNSS independiente','velocidad'],
  ['aforo',4,1,'Aforo','Q por tramo','rev','Cruces de una línea virtual','Cuenta cada identidad una vez','Un cruce en 107 s en T01','Campaña de 7 días o por estratos','velocidad'],
  ['fun',3,2,'Función vial','Rúbrica S, C, A','rev','Planos, destinos y rutas alternas','Puntúa tres aspectos de 0 a 4','F de 0 a 100','Justificar cada nivel','prioridad'],
  ['juicio',4,2,'Juicios AHP','Pesos w','rev','Comparaciones por pares','Obtiene el autovector y la consistencia','Pesos que suman 1','CR de hasta 0,10; falta el panel','prioridad'],
  ['ipi',5,1,'IPI por tramo','Orden y aportes','rev','D, T, F y pesos','Suma ponderada y sensibilidad de ±20 %','Prioridad de escenario','Reglas comprobadas con ejemplos','prioridad']];
  const E=[['vuelo','orto'],['orto','det'],['det','inv'],['inv','pci'],['pci','ipi'],['video','seg'],['seg','hom'],['hom','vel'],['seg','aforo',1],['aforo','ipi'],['fun','juicio',2],['juicio','ipi'],['fun','ipi',3]];
  const s=$('#flujo'),C={ok:'#7ddb9b',rev:'#ffd05e',pend:'#8b9296'},X=c=>16+c*197,Y=f=>44+f*150,W=168,H=84,pos={};
  ['Condición del pavimento','Tránsito y velocidad','Función y preferencias'].forEach((t,i)=>s.append(txt(i==2?X(3):16,Y(i)-14,t,{fill:'#fff','font-weight':700,'font-size':16})));
  N.forEach(n=>pos[n[0]]=[X(n[1]),Y(n[2])]);
  E.forEach(([a,b,m],i)=>{const A=pos[a],B=pos[b];let d;
    if(m===1)d=`M${A[0]+W/2} ${A[1]+H}v16H${B[0]+W/2}v-16`;else if(m===2||m===3){if(m===2)return;d=`M${A[0]+W/2} ${A[1]+H}v16H${X(5)+W/2+24}V${pos.ipi[1]+H}`}
    else if(A[1]===B[1])d=`M${A[0]+W} ${A[1]+H/2}H${B[0]}`;
    else if(A[1]<B[1])d=`M${A[0]+W} ${A[1]+H/2}H${B[0]+W/2}V${B[1]}`;else d=`M${A[0]+W} ${A[1]+H/2}H${B[0]+W/2-18}V${B[1]+H}`;
    const p=el('path',{d,fill:'none',stroke:'#6c757a','stroke-width':3});s.append(p);
    if(!QUIETO){const L=p.getTotalLength(),c=el('circle',{r:5,fill:'#f2b705'});s.append(c);const t0=i*420;(function f(t){if(actual==='metodo'){const q=p.getPointAtLength(((t+t0)/14)%L);c.setAttribute('cx',q.x);c.setAttribute('cy',q.y)}requestAnimationFrame(f)})(0)}});
  const F=$('#fichaNodo'),gs={};
  function ver(n){Object.values(gs).forEach(g=>g.classList.remove('sel'));gs[n[0]].classList.add('sel');const d=(a,b)=>el('div',{},el('dt',{texto:a}),el('dd',{texto:b}));F.replaceChildren(el('div',{},el('h3',{texto:n[3],style:'font-size:24px'}),marca(n[5]),el('a',{href:'#'+n[10],texto:'Abrir esta sección'})),d('Recibe',n[6]),d('Hace',n[7]),d('Entrega',n[8]),d('Control',n[9]))}
  N.forEach(n=>{const[x,y]=pos[n[0]],g=el('g',{class:'nodo',tabindex:0,role:'button','aria-label':n[3]+', '+ESTADO[n[5]][0],onclick:()=>ver(n),onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ver(n)}}},el('rect',{x,y,width:W,height:H,rx:6,fill:n[0]==='ipi'?COL('granate'):'#363c40',stroke:'#6c757a','stroke-width':1.5}),el('rect',{x,y,width:W,height:7,rx:2,fill:C[n[5]],stroke:'none','stroke-width':0,style:'stroke:none'}),txt(x+13,y+41,n[3],{fill:'#fff','font-weight':800,'font-size':18.5}),txt(x+13,y+63,n[4],{fill:'#d5dadc','font-size':14.5}));gs[n[0]]=g;s.append(g)});
  $('#leyFlujo').append(marca('ok'),marca('rev','Ensayado, en revisión'));ver(N[7]);
};
