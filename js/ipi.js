// Cálculo del IPI. Reproduce Visor_Prioridad_R03.html y las ecuaciones 3, 19 y 20 del informe.
const IPI=(()=>{
  const suma=a=>a.reduce((x,y)=>x+y,0),norma=a=>a.map(v=>v/suma(a)),punto=(a,b)=>suma(a.map((v,i)=>v*b[i]));
  // a = D/T, b = D/F, c = F/T
  function ahp(a,b,c){const M=[[1,a,b],[1/a,1,1/c],[1/b,c,1]],w=norma(M.map(f=>Math.cbrt(f[0]*f[1]*f[2]))),l=suma(M.map((f,i)=>punto(f,w)/w[i]))/3,ci=(l-3)/2;return{M,w,l,ci,cr:ci/.58}}
  const entradas=(t,qref)=>[100-t.pci,100*Math.min(t.q/qref,1),t.f];
  const puntaje=(x,w)=>punto(x,w);
  function ordenar(ts,w,qref){const r=ts.map((t,i)=>{const x=entradas(t,qref);return{...t,i,x,y:x.map((v,k)=>v*w[k]),ipi:puntaje(x,w)}}).sort((p,q)=>q.ipi-p.ipi);r.forEach((f,i)=>f.orden=i&&Math.abs(r[i-1].ipi-f.ipi)<1e-8?r[i-1].orden:i+1);return r}
  const variar=(w,k,f)=>norma(w.map((v,i)=>i===k?v*f:v));
  const fijar=(w,k,v)=>{const o=suma(w)-w[k];return w.map((x,i)=>i===k?v:(o>1e-12?x/o:.5)*(1-v))};
  // PCI parcial: número admisible m y corrección iterativa con q > 2
  function tdv(dvs){let d=[...dvs].sort((a,b)=>b-a);const m=Math.min(10,1+9/98*(100-d[0]));d=d.slice(0,Math.ceil(m));if(m<dvs.length&&m%1)d[d.length-1]*=m%1;const it=[];for(;;){const q=d.filter(v=>v>2).length;it.push({tdv:suma(d),q,d:[...d]});if(q<=1)break;d[q-1]=2}return{m,it}}
  return{ahp,entradas,puntaje,ordenar,variar,fijar,tdv,norma}})();
const ESCENARIO=()=>({ts:[{n:'T01',pci:77,q:33.61,f:75},{n:'T02',pci:50,q:12,f:25},{n:'T03',pci:75,q:24,f:100}],qref:33.61,r:[3,2,2]});
if(typeof module!=='undefined')module.exports={IPI,ESCENARIO};
