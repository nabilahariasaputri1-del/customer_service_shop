// ===== Evaluasi =====
function evalModel(name,f){
  const data=L.flatMap(l=>TEST[l].split("|").map(t=>({y:l,p:f(t),t})));
  const all=[...L,"tidak_paham"];
  const F=L.map(l=>{const tp=data.filter(d=>d.y===l&&d.p===l).length,pp=data.filter(d=>d.p===l).length,ap=data.filter(d=>d.y===l).length;const P=pp?tp/pp:0,R=tp/ap;return{P,R,F:P+R?2*P*R/(P+R):0}});
  const avg=k=>(F.reduce((a,b)=>a+b[k],0)/L.length*100).toFixed(1)+"%";
  const acc=(data.filter(d=>d.y===d.p).length/data.length*100).toFixed(1)+"%";
  const cm=`<table><tr><th>asli \\ prediksi</th>${all.map(l=>`<th>${l.slice(0,5)}</th>`).join("")}</tr>${L.map(a=>`<tr><th>${a}</th>${all.map(b=>`<td>${data.filter(d=>d.y===a&&d.p===b).length}</td>`).join("")}</tr>`).join("")}</table>`;
  const err=data.filter(d=>d.y!==d.p).map(d=>`<li>“${d.t}”: ${d.y} → ${d.p}</li>`).join("");
  return`<h3>${name}</h3><p>Accuracy ${acc}, precision ${avg("P")}, recall ${avg("R")}, F1 ${avg("F")} (macro)</p>${cm}<p>Salah prediksi:</p><ul>${err}</ul>`;
}
document.getElementById("ev").innerHTML=evalModel("Baseline: keyword",baseline)+evalModel("Improved: TF-IDF + Naive Bayes",t=>nb(t).l);
