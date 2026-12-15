const resources=[
 ['interview','Discover','Customer interview guide','Ask about the last time the problem occurred, the workaround and what it cost. Record exact phrases from three interviews.'],
 ['map','Discover','Stakeholder map','List the buyer, daily user and budget owner. Identify one assumption about each relationship to test.'],
 ['market','Discover','Market sizing worksheet','Multiply reachable customers by plausible annual spend. Record the evidence and range for both inputs.'],
 ['pricing','Validate','Pricing experiment','Offer two price points to comparable prospects. Track acceptance, objections and willingness to place a deposit.'],
 ['pilot','Validate','Pilot agreement outline','Agree on one success measure, a time window and the person who decides whether to continue.'],
 ['prototype','Validate','Prototype test script','Give five users the same task. Capture time, points of confusion and the first action taken.'],
 ['cash','Launch','Cash runway worksheet','Divide available cash by monthly net burn. Repeat for a slower sales scenario and include payment delays.'],
 ['handoff','Launch','Support handoff checklist','Assign ownership for intake, triage and follow-up. Run one mock ticket through the whole process.']
];
function filterResources(query,stage,savedOnly,saved){
 const terms=query.trim().toLowerCase().split(/\s+/);
 return resources.filter(([id,s,title,body])=>(stage==='All stages'||s===stage)&&(!savedOnly||saved.has(id))&&terms.every(t=>(title+' '+body).toLowerCase().includes(t)));
}
if(typeof module!=='undefined')module.exports={filterResources,resources};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);let saved=new Set();
 try{saved=new Set(JSON.parse(localStorage.getItem('atlas-saved')||'[]'));}catch{}
 function render(){
  const rows=filterResources(el('search').value,el('stage').value,el('collection').value==='Saved only',saved);
  el('count').textContent=rows.length+' resources · '+saved.size+' saved';
  el('cards').innerHTML=rows.map(([id,s,t,b])=>'<article><p class="pill">'+s+'</p><h2>'+t+'</h2><p>'+b+'</p><button data-id="'+id+'" aria-pressed="'+saved.has(id)+'">'+(saved.has(id)?'Remove from saved':'Save resource')+'</button></article>').join('')||'<p>No matches. Try another stage or search term.</p>';
 }
 el('cards').onclick=e=>{const id=e.target.dataset.id;if(!id)return;if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem('atlas-saved',JSON.stringify([...saved]));}catch{}render();};
 document.querySelectorAll('select,input').forEach(i=>i.oninput=render);render();
}
