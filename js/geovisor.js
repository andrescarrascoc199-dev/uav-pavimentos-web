// Muestra u oculta en el mapa las fichas que no se cuentan
function auditar(fr){const D=window.DANOS||[],k=g=>D.filter(d=>d.grupo===g).length,n=k('repetido')+k('descartado');if(!n)return[];let on=false;const t=()=>`${on?'Ocultar':'Mostrar'} ${n} fichas repetidas o descartadas`,b=el('button',{class:'sec',texto:t(),'aria-pressed':'false',onclick:()=>{on=!on;b.textContent=t();b.setAttribute('aria-pressed',on);fr.contentWindow.postMessage({auditoria:on},'*')}});
  return[b,el('b',{texto:`Tramo 1: ${k('aceptado')} daños aceptados y ${k('pendiente')} por confirmar`})]}
VISTAS.geovisor=()=>{
  const g=CONFIG.geovisor,c=$('#geoCaja');let fr=null;
  if(g.activo){fr=el('iframe',{class:'geo',src:g.ruta,title:'Geovisor de los tramos',allowfullscreen:true});c.append(fr);const n=el('span',{class:'nota',texto:g.estado});$('#geoPie').append(el('a',{class:'boton sec',href:g.ruta,target:'_blank',rel:'noopener',texto:'Abrir a pantalla completa'}),...auditar(fr),n);
    const s=el('script',{src:g.ruta.replace(/[^/]*$/,'version.js')});s.onload=()=>{if(window.GEOVISOR_FECHA)n.textContent=`Mapa exportado de QGIS el ${GEOVISOR_FECHA}. ${g.estado}`};document.head.append(s)}
  else c.append(el('div',{class:'hueco'},el('div',{class:'pila'},el('h2',{texto:'Espacio reservado para el geovisor'}),el('p',{texto:'Exporta el mapa con qgis2web, ejecuta actualizar_geovisor.cmd y cambia activo a true en config.js.'}))));
  const baja=e=>$(e).scrollIntoView({behavior:QUIETO?'auto':'smooth',block:'start'});
  const U=montarUbicacion(fr&&(n=>{fr.contentWindow.postMessage({ficha:n},'*');baja('#geoBanda')}));
  addEventListener('message',e=>{if(fr&&e.source===fr.contentWindow&&e.data&&e.data.calculo&&U){U.elige(e.data.calculo);baja('#ubica')}});
};
