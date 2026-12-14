// Alejandro Montejo de Luna · k = 2, búsqueda exhaustiva en una muestra pequeña.
'use strict';
const Envios = (() => {
  function parse(text) {
    const [header, ...lines] = text.trim().split(/\r?\n/);
    if (header !== 'id,km,kg,lote') throw Error('Cabecera inesperada');
    const seen = new Set();
    const rows = lines.map(line => {
      const row = line.split(',');
      const [id, km, kg, lote] = row;
      if (row.length !== 4 || !/^[A-Z]$/.test(id) || seen.has(id)
          || ![km, kg].every(x => /^\d+$/.test(x) && Number.isSafeInteger(+x) && +x > 0)
          || !['ajuste', 'prueba'].includes(lote)) throw Error('Fila incorrecta: '+line);
      seen.add(id);
      return {id, km:+km, kg:+kg, lote};
    });
    const train = rows.filter(r => r.lote === 'ajuste');
    const test = rows.filter(r => r.lote === 'prueba');
    if (train.length < 3 || train.length > 16 || test.length < 2) throw Error('Tamaño de lote no admitido');
    return {train, test};
  }
  const mean = values => values.reduce((a,b) => a+b,0)/values.length;
  const centre = rows => [0,1].map(j => mean(rows.map(p => p[j])));
  const dist = (a,b) => (a[0]-b[0])**2 + (a[1]-b[1])**2;
  function fit(train, scale=1, normalize=false) {
    if (!(scale>0 && Number.isFinite(scale))) throw Error('Escala inválida');
    const units = r => [r.km, r.kg*scale];
    const raw = train.map(units);
    const mu = centre(raw);
    const sd = mu.map((m,j) => Math.sqrt(mean(raw.map(p => (p[j]-m)**2))));
    if (normalize && sd.some(v=>!v)) throw Error('Variable constante');
    const project = r => units(r).map((v,j) => normalize ? (v-mu[j])/sd[j] : v);
    const points = train.map(project);
    // Fijar la primera fila en el grupo 0 evita contar dos veces cada partición.
    let best = Infinity, next = Infinity, labels, centres;
    const count = 2**(points.length-1)-1;
    for (let mask=1; mask<=count; mask++) {
      const assignment = points.map((_,i)=> i===0 ? 0 : (mask >> (i-1)) & 1);
      const c = [0,1].map(g => centre(points.filter((_,i)=>assignment[i]===g)));
      const sse = points.reduce((sum,p,i) => sum+dist(p,c[assignment[i]]),0);
      if (sse < best) {
        next=best; best=sse; labels=assignment; centres=c;
      } else if (sse<next) next=sse;
    }
    const predict = r => Number(dist(project(r),centres[1]) < dist(project(r),centres[0]));
    return {labels, centres, best, next, count, predict};
  }
  function pairs(rows, a, b) {
    if (a.length!==rows.length || b.length!==rows.length) throw Error('Faltan asignaciones');
    const result=[];
    for (let i=0;i<rows.length;i++) for (let j=i+1;j<rows.length;j++) {
      const before=a[i]===a[j], after=b[i]===b[j];
      result.push({ids:rows[i].id+rows[j].id,before,after,changed:before!==after});
    }
    return result;
  }
  function compare({train,test},normalize=false,scale=1000) {
    const a=fit(train,1,normalize), b=fit(train,scale,normalize);
    function summary(rows,x,y) {
      const all=pairs(rows,x,y);
      return {ids:rows.map(r=>r.id).join(''),kg:x.join(''),converted:y.join(''),
              pairs:all.length,changed:all.filter(p=>p.changed).map(p=>p.ids)};
    }
    return {partitions:a.count,train:summary(train,a.labels,b.labels),
            test:summary(test,test.map(a.predict),test.map(b.predict))};
  }
  return {parse,fit,pairs,compare};
})();
if (typeof module !== 'undefined') module.exports = Envios;
