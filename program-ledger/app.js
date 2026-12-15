const examples=['email\tevent\nlea@example.org\tOrientation\nKAI@example.org\tOrientation\nlea@example.org\tCareer night','participant\tsession\n kai@example.org \tOrientation\nlea@example.org\tOrientation\nsam@example.org\tCareer night'];
function reconcile(inputs){
 const people=new Map();let total=0,duplicates=0;
 inputs.forEach((input,source)=>{
  const lines=input.trim().split(/\r?\n/);
  if(lines.shift()!==['email\tevent','participant\tsession'][source])throw Error('Unexpected header in source '+(source+1));
  lines.forEach((line,i)=>{
   if(!line.trim())return;
   const fields=line.split('\t').map(s=>s.trim());const email=fields[0].toLowerCase(),event=fields[1];
   if(fields.length!==2||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||!event)throw Error('Invalid row in source '+(source+1)+', line '+(i+2));
   if(!people.has(email))people.set(email,new Map());
   const sessions=people.get(email),key=event.toLowerCase();
   if(!sessions.has(key))sessions.set(key,{event,registered:false,attended:false});
   const rec=sessions.get(key),field=source?'attended':'registered';
   if(rec[field])duplicates++;
   rec[field]=true;total++;
  });
 });
 const rows=[];
 for(const [email,sessions] of [...people].sort(([a],[b])=>a.localeCompare(b))){
  for(const rec of sessions.values())rows.push([email,rec.event,rec.registered?'Yes':'No',rec.attended?'Yes':'No']);
 }
 return {rows,total,duplicates,people:people.size};
}
const header=['Participant','Event','Registered','Attended'];
function csv(rows){
 return [header,...rows].map(row=>row.map(value=>{
 const safe=/^[=+@-]/.test(value)?"'"+value:value;
 return '"'+safe.replace(/"/g,'""')+'"';
 }).join(',')).join('\r\n');
}
if(typeof module!=='undefined')module.exports={reconcile,examples,csv};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let report;
 function clear(){report=null;el('output').replaceChildren();el('summary').textContent='';el('error').textContent='';el('download').disabled=true;}
 function render(){
 clear();
 try{report=reconcile([el('registration').value,el('checkin').value]);}catch(e){el('error').textContent=e.message;return;}
 el('summary').textContent=report.total+' input rows · '+report.people+' participants · '+report.rows.length+' participant/event pairs · '+report.duplicates+' repeated rows within sources';
 const table=document.createElement('table');
 [header,...report.rows].forEach((row,i)=>{const tr=table.insertRow();row.forEach(v=>{const cell=document.createElement(i?'td':'th');cell.textContent=v;tr.append(cell);});});
 el('output').append(table);el('download').disabled=false;
 }
 ['registration','checkin'].forEach((id,i)=>{el(id).value=examples[i];el(id).oninput=clear;});
 el('run').onclick=render;el('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv(report.rows)],{type:'text/csv'}));a.download='participation.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};render();
}
