VISTAS.danos=()=>{
  const C=[['Grieta transversal',.484,.444,.405,.144],['Grieta longitudinal',.393,.373,.303,.102],['Grieta oblicua',.220,.163,.121,.038],['Reparación',.139,.190,.098,.066],['Grieta piel de cocodrilo',.165,.156,.063,.024],['Bache',0,0,.001,0]],M=[['AP50',3,.165],['AP50–95',4,.062],['Precisión',1,.233],['Sensibilidad',2,.221]];
  const ver=k=>{const[n,c,m]=M[k];[...$('#metSel').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==k));barras($('#gMet'),C.map(r=>({n:r[0],v:r[c],t:num(r[c],3),tip:()=>[num(r[c],3)+' en '+n,r[0],'Precisión '+num(r[1],3)+', sensibilidad '+num(r[2],3),'AP50 '+num(r[3],3)+', AP50–95 '+num(r[4],3)]})),{max:.5,ref:m})};
  $('#metSel').append(...M.map((m,i)=>el('button',{class:'sec',texto:m[0]+' (media '+num(m[2],3)+')',onclick:()=>ver(i)})));ver(0);
  $$('[data-capa]').forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);const c=$(`#fisura [data-c=${b.dataset.capa}]`);c.style.display=v?'':'none';c.removeAttribute('hidden')});
  $('#fisura [data-c=eje]').style.display='none';
  barras($('#embudo'),[['Cajas en fotos completas',154],['Cajas con recortes',106],['Máscaras de SAM2',106],['Tras el filtro espacial',41]].map(([n,v])=>({n,v,tip:()=>[num(v,0),n]})));
};
