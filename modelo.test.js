// Alejandro Montejo de Luna
'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parse,fit,compare,pairs}=require('./modelo.js');
const {data,out,build}=require('./generar.js');
test('caso de referencia, incluidos los envíos nuevos',()=>{
  assert.equal(out.raw.partitions,2047);
  assert.deepEqual([out.raw.train.pairs,out.raw.test.pairs],[66,15]);
  assert.deepEqual([out.raw.train.changed.length,out.raw.test.changed.length],[36,8]);
  assert.deepEqual([out.z.train.changed.length,out.z.test.changed.length],[0,0]);
  assert.ok(out.raw.train.changed.includes('AD'));
  assert.ok(!out.raw.train.changed.includes('AB'));
  assert.ok(out.raw.test.changed.includes('MN'));
});
test('la comparación es invariante al nombre de los grupos',()=>{
  assert.ok(pairs(data.train,Array.from(out.raw.train.kg,Number),
    Array.from(out.raw.train.kg,v=>1-Number(v))).every(p=>!p.changed));
  assert.throws(()=>pairs(data.train,[],[]));
});
test('convertir kg a kg no tiene efecto',()=>{
  const r=compare(data,false,1);
  assert.deepEqual(r.train.changed,[]);
  assert.deepEqual(r.test.changed,[]);
});
test('la escala positiva se cancela después de estandarizar',()=>{
  for(const s of [0.001,1,10,100,1000,1e6]){
    const r=compare(data,true,s);
    assert.deepEqual(r.train.changed,[]);
    assert.deepEqual(r.test.changed,[]);
    assert.ok(Math.abs(fit(data.train,s,true).best-fit(data.train,1,true).best)<1e-10);
  }
});
test('una perturbación del lote reservado no interviene en el ajuste',()=>{
  const shifted={train:data.train,test:data.test.map(v=>({...v,kg:1e6,km:1e6}))};
  for(const z of [true,false]){
    const before=compare(data,z),after=compare(shifted,z);
    assert.deepEqual(before.train,after.train);
    assert.notEqual(before.test.kg,after.test.kg);
  }
});
test('el mínimo es único y las asignaciones concuerdan con los centros',()=>{
  for(const z of [true,false])for(const scale of [1,10,100,1000]){
    const m=fit(data.train,scale,z);
    assert.ok(m.next>m.best);
    assert.deepEqual(data.train.map(m.predict),m.labels);
    assert.equal(new Set(m.labels).size,2);
  }
});
test('se rechazan filas duplicadas, lotes vacíos y escalas no válidas',()=>{
  const header='id,km,kg,lote\n';
  assert.throws(()=>parse(header+'A,4,5,ajuste\nA,2,3,prueba'),/Fila/);
  assert.throws(()=>parse(header+'X,-1,7,prueba'),/Fila/);
  assert.throws(()=>parse(header+'X,4,7,ajuste'),/Tamaño/);
  assert.throws(()=>fit(data.train,0));
  assert.throws(()=>fit(data.train.map(p=>({...p,km:1})),1,true),/constante/);
});
test('la demo es autónoma y conserva los datos y la firma',()=>{
  const html=build()['docs/index.html'];
  assert.doesNotMatch(html,/<script[^>]+src=|fetch\(|\/\*CSV\*\/|\/\*MODELO\*\//);
  assert.match(html,/Alejandro Montejo de Luna/);
  assert.ok(html.includes('M,30,17,prueba'));
  assert.match(html,/FP 5072/);
});
