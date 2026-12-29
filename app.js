// Planificador de ejercicios conjuntos: fases, responsables y recursos.
// Detecta solapamientos de un mismo responsable y recursos no disponibles.
function fin(f){return f.inicio+f.duracion;}
function solapamientos(fases){
  const avisos=[];
  for(let i=0;i<fases.length;i++)for(let j=i+1;j<fases.length;j++){
    const a=fases[i],b=fases[j];
    if(a.responsable===b.responsable && a.inicio<fin(b) && b.inicio<fin(a))
      avisos.push(`${a.responsable}: "${a.nombre}" se solapa con "${b.nombre}"`);
  }
  return avisos;
}
function recursosFaltantes(fases,disponibles){
  const faltan=new Set();
  for(const f of fases)for(const r of f.recursos)if(!disponibles.includes(r))faltan.add(r);
  return [...faltan].sort();
}
function resumen(fases,disponibles){
  if(!fases.length)throw new Error("sin fases");
  for(const f of fases){if(f.duracion<=0)throw new Error("duración no válida: "+f.nombre);
    if(f.inicio<0)throw new Error("inicio no válido: "+f.nombre);}
  const inicio=Math.min(...fases.map(f=>f.inicio));
  const finTotal=Math.max(...fases.map(fin));
  return {fases:fases.length,desde:inicio,hasta:finTotal,ventana_horas:finTotal-inicio,
    horas_trabajo:fases.reduce((s,f)=>s+f.duracion,0),
    solapamientos:solapamientos(fases),faltan:recursosFaltantes(fases,disponibles)};
}
const fases=[
 {nombre:"Despliegue",responsable:"Equipo A",inicio:0,duracion:2,recursos:["transporte","radios"]},
 {nombre:"Práctica de comunicaciones",responsable:"Equipo B",inicio:2,duracion:3,recursos:["radios"]},
 {nombre:"Rescate simulado",responsable:"Equipo A",inicio:1,duracion:2,recursos:["camillas","radios"]},
 {nombre:"Cierre y evaluación",responsable:"Equipo B",inicio:6,duracion:1,recursos:["sala"]},
];
const disponibles=["transporte","radios","sala"];
if(require.main===module){
  for(const f of fases)console.log(`${f.nombre} (${f.responsable}) ${f.inicio}h-${fin(f)}h [${f.recursos.join(", ")}]`);
  console.log(resumen(fases,disponibles));
}
module.exports={fin,solapamientos,recursosFaltantes,resumen,fases,disponibles};
