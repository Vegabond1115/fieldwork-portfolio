function measure(sensor,load,bits){
 const volts=3.3*load/(sensor+load), fullScale=2**bits-1;
 return {volts,code:Math.round(volts/3.3*fullScale),slope:-3300*load/(sensor+load)**2};
}
if(typeof module!=='undefined')module.exports={measure};
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);
 function render(){
   const s=+el('sensor').value,l=+el('load').value,b=+el('bits').value,m=measure(s,l,b);
   const items=[[m.volts.toFixed(3)+' V','Output voltage'],[m.code+' / '+(2**b-1),'ADC code'],[m.slope.toFixed(2),'Sensitivity · mV/kΩ']];
   el('metrics').innerHTML=items.map(([v,k])=>'<article>'+k+'<div class="metric">'+v+'</div></article>').join('');
   const x=r=>45+(r-1)*575/99,y=r=>155-measure(r,l,b).volts/3.3*145;
   el('curve').setAttribute('points',Array.from({length:100},(_,i)=>[x(i+1),y(i+1)].join(',')).join(' '));
   el('point').setAttribute('cx',x(s));el('point').setAttribute('cy',y(s));
   el('curve').parentElement.setAttribute('aria-label','Sensor '+s+' kΩ, load '+l+' kΩ, output '+m.volts.toFixed(3)+' volts');
   for(const [id,val] of [['sensor',s],['load',l]])el(id).parentElement.firstChild.textContent=(id==='sensor'?'Sensor':'Load')+' resistance · '+val+' kΩ';
 }
 document.querySelectorAll('input,select').forEach(i=>i.oninput=render);render();
}
