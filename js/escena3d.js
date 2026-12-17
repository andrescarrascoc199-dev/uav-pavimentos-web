VISTAS.escena3d=()=>{
  const caja=$('#tresd'),carga=caja.querySelector('.carga'),M=$('#tresdMando');let E=null;M.querySelectorAll('button').forEach(b=>b.disabled=true);
  const script=s=>new Promise((a,b)=>{const e=el('script',{src:s});e.onload=a;e.onerror=()=>b(new Error('No se encontró '+s));document.head.append(e)});
  $('#tresdOn').onclick=async e=>{const b=e.currentTarget;b.disabled=true;b.textContent='Cargando el modelo…';try{await Promise.all([script('js/escena3d.min.js'),script('datos/escena3d_modelo.js')]);
    await new Promise((ok,mal)=>{E=Escena3D.crearEscena(caja,window.MODELO_3D,{controles:DATOS.controles.map(c=>c.slice(2)),raya:DATOS.raya_xyz,apoyos:DATOS.apoyos_xyz},er=>er?mal(er):ok())});window.MODELO_3D=null;window.__E=E;carga.remove();M.querySelectorAll('button').forEach(x=>x.disabled=false)}catch(er){console.error(er);caja.querySelector('canvas')?.remove();b.textContent='Este navegador no pudo abrir el modelo';carga.querySelector('p').textContent='Prueba con Chrome o Edge y la aceleración gráfica activada. Mientras tanto puedes ver las imágenes de abajo.'}};
  M.querySelectorAll('[data-vista]').forEach(b=>b.onclick=()=>E.ir(b.dataset.vista,QUIETO));
  M.querySelectorAll('[data-modo]').forEach(b=>b.onclick=()=>{E.poner(b.dataset.modo);M.querySelectorAll('[data-modo]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('#tresdCtl').onclick=e=>{const v=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',v);E.controles(v);if(v)E.ir('dron',QUIETO)};
  alEntrar.escena3d=()=>E?.activo(true);alSalir.escena3d=()=>E?.activo(false);
};
