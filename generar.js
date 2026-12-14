// Alejandro Montejo de Luna · Genera resultados y un HTML autocontenido.
'use strict';
const fs=require('node:fs'), path=require('node:path'), model=require('./modelo.js');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n');
const csv=read('data/envios.csv');
const data=model.parse(csv);
const out={raw:model.compare(data),z:model.compare(data,true)};
function build() {
  const page=read('plantilla.html').replace('/*MODELO*/',()=>read('modelo.js'))
    .replace('/*CSV*/',()=>JSON.stringify(csv));
  return {'resultados.json':JSON.stringify(out,null,2)+'\n','docs/index.html':page};
}
if(require.main===module) {
  const check=process.argv.includes('--check');
  if(!check) fs.mkdirSync(path.join(__dirname,'docs'),{recursive:true});
  for(const [file,body] of Object.entries(build())) {
    if(check) {
      if(read(file)!==body) throw Error('Regenera '+file);
    } else fs.writeFileSync(path.join(__dirname,file),body);
  }
  for(const [mode,x] of Object.entries(out)) for(const key of ['train','test']) {
    const t=x[key];
    console.log(mode,key,t.changed.length+'/'+t.pairs,t.kg,t.converted);
  }
}
module.exports={data,out,build};
