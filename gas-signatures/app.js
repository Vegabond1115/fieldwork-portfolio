const labels = ['Air', 'Ethanol', 'Acetone'];
const signatures = [[0.17,0.19,0.20],[0.49,0.35,0.28],[0.36,0.45,0.30]];
const drift = [0.009,-0.008,0.004];
function observations() {
  let state = 8813;
  const random = () => ((state = (Math.imul(state,1664525)+1013904223) >>> 0) / 4294967296);
  const rows = [];
  for(let board=0;board<6;board++){
    const offsets = drift.map(()=> (random()-0.5)*0.08);
    for(const [label,base] of signatures.entries()){
      for(let i=0;i<30;i++){
        const temp = 10+board*4+random()*18;
        const raw = base.map((v,j)=>v+offsets[j]+drift[j]*(temp-25)+(random()-0.5)*0.16);
        rows.push({board,label,temp,raw});
      }
    }
  }
  return rows;
}
function evaluate(rows,board,correct){
  const train=rows.filter(r=>r.board!==board);
  const vector=r=>r.raw.map((v,j)=>correct?v-drift[j]*(r.temp-25):v);
  const centers=labels.map((_,label)=>{
    const group=train.filter(r=>r.label===label).map(vector);
    return drift.map((_,j)=>group.reduce((n,x)=>n+x[j],0)/group.length);
  });
  const matrix=labels.map(()=>[0,0,0]);
  for(const r of rows.filter(r=>r.board===board)){
    const x=vector(r);
    const dist=centers.map(c=>c.reduce((n,v,j)=>n+(v-x[j])**2,0));
    matrix[r.label][dist.indexOf(Math.min(...dist))]++;
  }
  return matrix;
}
if(typeof module!=='undefined') module.exports={observations,evaluate};
if(typeof document!=='undefined'){
 const rows=observations(), select=document.querySelector('#board');
 for(let b=0;b<6;b++) select.add(new Option('Board '+(b+1),b));
 function render(){
   const matrices=[false,true].map(c=>evaluate(rows,Number(select.value),c));
   document.querySelector('#scores').innerHTML=matrices.map((m,i)=>'<article>'+['Raw channels','Temperature corrected'][i]+'<div class="metric">'+(m.reduce((s,r,j)=>s+r[j],0)/90*100).toFixed(1)+'%</div></article>').join('');
   document.querySelector('#matrix').innerHTML='<table><tr><th>Exposure</th>'+labels.map(l=>'<th>'+l+'</th>').join('')+'</tr>'+matrices[1].map((r,i)=>'<tr><th>'+labels[i]+'</th>'+r.map(v=>'<td style="background:rgba(61,144,111,'+(v/42)+')">'+v+'</td>').join('')+'</tr>').join('')+'</table>';
 }
 select.onchange=render;render();
}
