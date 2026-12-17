VISTAS.resultados=()=>{
  const F=[['Conservación de fuentes','205 originales de T02 y T03 coinciden con su inventario.','La huella comprueba integridad, no exactitud geométrica.','ok'],
  ['Ortofotos','Superficies de 1,7 a 4,7 mm/px para los tres tramos.','Validar escala con puntos independientes y resolver huecos.','ok'],
  ['Escena 3D','229 de 249 fotos, malla de 745 179 caras.','Comprobar escala GPS y orientación vertical.','ok'],
  ['Detección de daños','171 propuestas en T02 y 129 en T03; fisura de 0,619 m medida.','Ajuste local y revisión de omisiones.','ok'],
  ['Velocidad por video','Ocho pasos, de 12,0 a 44,0 km/h, con escala de 11,50 m.','Referencia externa con radar o GNSS.','ok'],
  ['Reglas del índice','Cálculo, consistencia y sensibilidad comprobados con ejemplos.','Pesos definidos por un panel.','ok'],
  ['PCI por tramo','Un PCI parcial de ejemplo: 77.','Inspección completa por unidad.','rev'],
  ['Aforo','Un cruce en 107 s.','Campaña por días y franjas.','rev'],
  ['Prioridad del campus','Orden de escenario: T03, T01, T02.','Reunir PCI, tránsito y función medidos.','pend']];
  $('#calidad').append(...['Etapa','Qué se obtuvo','Qué falta','Estado'].map(t=>el('b',{class:'cab0',texto:t})),...F.flatMap(f=>[el('b',{texto:f[0]}),el('span',{texto:f[1]}),el('span',{texto:f[2]}),el('span',{class:'fin'},marca(f[3]))]));
  const d=$('#docs');if(CONFIG.documento)d.append(el('a',{class:'boton',href:CONFIG.documento,texto:'Descargar la tesina'}));if(CONFIG.repositorio)d.append(el('a',{class:'boton sec',href:CONFIG.repositorio,texto:'Ver el repositorio'}));d.append(el('a',{class:'boton sec',href:'datos/velocidades_por_vehiculo.csv',download:true,texto:'Datos de velocidad (CSV)'}));
  const b=el('button',{class:'sec',texto:'Copiar la cita',onclick:async()=>{try{await navigator.clipboard.writeText($('#cita').textContent);b.textContent='Cita copiada'}catch{b.textContent='Selecciona y copia el texto'}}});d.append(b);
};
