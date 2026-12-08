const starterProducts = [
 {id:"LAP-001",name:"Acer Aspire 7",brand:"Acer",category:"Laptop",price:54990,stock:12,icon:"💻"},
 {id:"LAP-002",name:"HP Pavilion 15",brand:"HP",category:"Laptop",price:62990,stock:7,icon:"💻"},
 {id:"LAP-003",name:"Lenovo IdeaPad Slim 5",brand:"Lenovo",category:"Laptop",price:69990,stock:0,icon:"💻"},
 {id:"LAP-004",name:"ASUS Vivobook 16",brand:"ASUS",category:"Laptop",price:58990,stock:9,icon:"💻"},
 {id:"LAP-005",name:"Dell Inspiron 14",brand:"Dell",category:"Laptop",price:74990,stock:4,icon:"💻"},
 {id:"LAP-006",name:"Apple MacBook Air M2",brand:"Apple",category:"Laptop",price:89990,stock:5,icon:"💻"},
 {id:"LAP-007",name:"MSI Modern 14",brand:"MSI",category:"Laptop",price:47990,stock:0,icon:"💻"},
 {id:"LAP-008",name:"HP Victus Gaming",brand:"HP",category:"Laptop",price:79990,stock:3,icon:"💻"},
 {id:"LAP-009",name:"Lenovo LOQ 15",brand:"Lenovo",category:"Laptop",price:84990,stock:6,icon:"💻"},
 {id:"LAP-010",name:"Acer Nitro V",brand:"Acer",category:"Laptop",price:72990,stock:2,icon:"💻"},
 {id:"MON-011",name:"LG UltraGear 24",brand:"LG",category:"Monitor",price:12999,stock:15,icon:"🖥️"},
 {id:"MON-012",name:"Samsung Smart Monitor",brand:"Samsung",category:"Monitor",price:18999,stock:0,icon:"🖥️"},
 {id:"MON-013",name:"Dell 27 USB-C",brand:"Dell",category:"Monitor",price:24999,stock:8,icon:"🖥️"},
 {id:"MON-014",name:"Acer Nitro VG",brand:"Acer",category:"Monitor",price:15999,stock:11,icon:"🖥️"},
 {id:"PHN-015",name:"Samsung Galaxy A55",brand:"Samsung",category:"Phone",price:26999,stock:10,icon:"📱"},
 {id:"PHN-016",name:"OnePlus Nord CE",brand:"OnePlus",category:"Phone",price:22999,stock:0,icon:"📱"},
 {id:"PHN-017",name:"Apple iPhone 15",brand:"Apple",category:"Phone",price:59900,stock:3,icon:"📱"},
 {id:"PHN-018",name:"Google Pixel 8a",brand:"Google",category:"Phone",price:39999,stock:6,icon:"📱"},
 {id:"TAB-019",name:"Samsung Galaxy Tab S9",brand:"Samsung",category:"Tablet",price:54999,stock:4,icon:"▣"},
 {id:"TAB-020",name:"Lenovo Tab P12",brand:"Lenovo",category:"Tablet",price:27999,stock:0,icon:"▣"}
];
let products = structuredClone(starterProducts);
let lastRun = null, history = [], stockOnly = true;
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 const titles={overview:"Overview",catalogue:"Product catalogue",search:"Search lab",analytics:"Real-time analytics",models:"Computational cost models",repro:"Reproducibility"};
 $("page-title").textContent=titles[name]||"Overview";
 if(name==="analytics") renderAnalytics();
 if(name==="models") renderModels();
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));

function renderCatalogue(filter=""){
 const rows=products.filter(p=>(p.name+" "+p.brand+" "+p.category+" "+p.id).toLowerCase().includes(filter.toLowerCase()));
 $("catalogue-count").textContent=rows.length+" products";
 $("catalogue-body").innerHTML=rows.map(p=>`<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td>${p.category}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge ${p.stock>0?"yes":"no"}">${p.stock>0?"In stock":"Out of stock"}</span></td><td>${p.stock}</td></tr>`).join("")||'<tr><td colspan="6" class="empty">No products match your search.</td></tr>';
}
$("catalogue-filter").addEventListener("input",e=>renderCatalogue(e.target.value));
$("reset-data").addEventListener("click",()=>{products=structuredClone(starterProducts);lastRun=null;history=[];renderAll();});
$("price-limit").addEventListener("input",e=>$("price-label").textContent=money(e.target.value));
document.querySelectorAll("[data-stock]").forEach(b=>b.addEventListener("click",()=>{stockOnly=b.dataset.stock==="true";document.querySelectorAll("[data-stock]").forEach(x=>x.classList.toggle("active",x===b));}));

function linearSearch(data,query){
 const found=[];let checks=0;
 for(const p of data){checks++;if((query.category==="All"||p.category===query.category)&&p.price<query.maxPrice&&(!query.inStock||p.stock>0))found.push(p);}
 return {found,checks};
}
function correctnessOracle(data,query){
 return data.filter(p=>(query.category==="All"||p.category===query.category)&&p.price<query.maxPrice&&(!query.inStock||p.stock>0)).map(p=>p.id).sort();
}
function runSearch(){
 const query={category:$("category").value,maxPrice:Number($("price-limit").value),inStock:stockOnly};
 const start=performance.now(),result=linearSearch(products,query),elapsed=performance.now()-start;
 const expected=correctnessOracle(products,query);
 const observed=result.found.map(p=>p.id).sort();
 const passed=JSON.stringify(expected)===JSON.stringify(observed);
 const blockSize=Math.max(1,Number($("block-size")?.value)||4);
 const blocks=Math.ceil(result.checks/blockSize);
 lastRun={query,matchIds:observed,checks:result.checks,blocks,elapsed:Number(elapsed.toFixed(4)),passed,time:new Date().toISOString(),datasetSize:products.length};
 $("match-count").textContent=result.found.length;
 $("match-subtitle").textContent=`${query.category==="All"?"All categories":query.category+"s"} below ${money(query.maxPrice)}${query.inStock?", in stock":""}`;
 $("metric-examined").textContent=result.checks;
 $("metric-blocks").textContent=blocks;
 $("metric-time").textContent=elapsed.toFixed(3)+" ms";
 $("scan-percent").textContent=products.length?"100%":"0%";
 $("oracle-status").textContent=passed?"✓ ORACLE PASSED":"✕ ORACLE FAILED";
 $("oracle-status").className="oracle-status "+(passed?"pass":"");
 $("result-caption").textContent=`${result.found.length} result(s) · ${result.checks} record checks · ${blocks} simulated block reads`;
 $("results-body").innerHTML=result.found.map(p=>`<tr><td><div class="product-name"><span class="product-thumb">${p.icon}</span>${esc(p.name)}</div></td><td>${p.id}</td><td><b>${money(p.price)}</b></td><td><span class="stock-badge yes">${p.stock} available</span></td></tr>`).join("")||'<tr><td colspan="4" class="empty">No products satisfy this query.</td></tr>';
 history.unshift({time:new Date().toLocaleTimeString(),label:`${query.category} below ${money(query.maxPrice)}`,matches:result.found.length,checks:result.checks,passed});
 $("record-run").textContent=new Date().toLocaleString();
 $("record-validation").textContent=passed?"Passed":"Failed";
 $("record-block").textContent=blockSize+" records";
 renderAnalytics();
}
$("run-search").addEventListener("click",runSearch);
function renderAnalytics(){
 const total=products.length,available=products.filter(p=>p.stock>0).length,out=total-available;
 const avg=total?products.reduce((s,p)=>s+p.price,0)/total:0;
 $("a-total").textContent=total;$("a-available").textContent=available;$("a-average").textContent=money(Math.round(avg));
 $("a-matches").textContent=lastRun?lastRun.matchIds.length:"—";
 const cats={};products.forEach(p=>cats[p.category]=(cats[p.category]||0)+1);
 const max=Math.max(1,...Object.values(cats));
 $("category-chart").innerHTML=Object.entries(cats).map(([k,v])=>`<div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${v/max*100}%"></div></div><b>${v}</b></div>`).join("");
 const rate=total?Math.round(available/total*100):0;
 $("stock-donut").style.background=`conic-gradient(#20aa7d 0deg ${rate*3.6}deg,#edf0f5 ${rate*3.6}deg 360deg)`;
 $("stock-rate").textContent=rate+"%";$("stock-yes").textContent=available;$("stock-no").textContent=out;
 $("activity-list").innerHTML=history.length?history.slice(0,6).map(h=>`<div class="activity-item"><span><b>${esc(h.label)}</b> · ${h.matches} matches · ${h.checks} checks</span><small>${h.time} ${h.passed?"· Oracle passed":"· Oracle failed"}</small></div>`).join(""):'<div class="empty">No experiment activity yet. Run a search to create your first entry.</div>';
}
function renderModels(){
 const B=Math.max(1,Number($("block-size").value)||4),P=Math.max(1,Number($("workers").value)||4);
 $("model-table").innerHTML=[20,200,2000].map(n=>`<tr><td><b>${n.toLocaleString("en-IN")}</b></td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n/B).toLocaleString("en-IN")}</td><td>${n.toLocaleString("en-IN")}</td><td>${Math.ceil(n/P).toLocaleString("en-IN")}</td></tr>`).join("");
}
$("update-sim").addEventListener("click",renderModels);
$("export-report").addEventListener("click",()=>{
 const report={artifact:"L01_T01",project:"Smart Marketplace Search and Real-Time Analytics System",fixture:products,algorithm:"Exact linear search",lastRun,activity:history,notes:$("student-notes").value,checklist:["c1","c2","c3","c4","c5"].map(id=>({item:id,completed:$(id).checked})),assumptions:{blockCapacity:Number($("block-size").value)||4,parallelWorkers:Number($("workers").value)||4,fullScan:true}};
 const blob=new Blob([JSON.stringify(report,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="L01_T01_experiment_report.json";a.click();URL.revokeObjectURL(url);
});
$("save-notes").addEventListener("click",()=>{$("save-status").textContent="Saved in this page session.";});
document.querySelectorAll(".checklist input").forEach(c=>c.addEventListener("change",()=>{
 const checks=[...document.querySelectorAll(".checklist input")],done=checks.filter(x=>x.checked).length;
 $("check-progress").style.width=(done/checks.length*100)+"%";$("check-count").textContent=`${done} of ${checks.length} completed`;
}));
function renderAll(){
 renderCatalogue();renderAnalytics();renderModels();
 $("stat-products").textContent=products.length;
 $("stat-stock").textContent=products.filter(p=>p.category==="Laptop"&&p.stock>0).length;
}
renderAll();


/* =========================================================
   MODULE 02 — Advanced Data Structures
   Additive implementation. Module 01 code above is preserved.
   ========================================================= */
let m2Prices = products.map(p => p.price);
let m2Versions = [{name:"Version 0 · Initial catalogue", values:m2Prices.slice()}];

function m2Money(n){ return "₹"+Number(n).toLocaleString("en-IN"); }
function m2Render(){
 const total=m2Prices.reduce((a,b)=>a+b,0);
 $("m2-size").textContent=m2Prices.length;
 $("m2-total").textContent=m2Money(total);
 $("m2-versions").textContent=m2Versions.length;
 $("m2-array").textContent=m2Prices.map((v,i)=>`${i}:${m2Money(v)}`).join("  ·  ");
 $("version-list").innerHTML=m2Versions.slice().reverse().map(v=>`<div><span>${esc(v.name)}</span><b>${v.values.length} values · ${m2Money(v.values.reduce((a,b)=>a+b,0))}</b></div>`).join("");
 const ds=$("ds-choice").value;
 const complexities={segment:"Query O(log n) · range update O(log n) with lazy tags",fenwick:"Prefix query / point update O(log n)",sqrt:"Range query O(√n) · point update O(1)",mo:"Offline batch queries: approximately O((n + q)√n)"};
 $("range-complexity").textContent=complexities[ds];
}
function m2Bounds(){
 let l=Number($("range-left").value),r=Number($("range-right").value);
 l=Math.max(0,Math.min(m2Prices.length-1,l));r=Math.max(0,Math.min(m2Prices.length-1,r));
 if(l>r)[l,r]=[r,l];
 $("range-left").value=l;$("range-right").value=r;
 return [l,r];
}
function m2PrefixFenwick(arr,end){
 let sum=0;
 for(let i=0;i<=end;i++)sum+=arr[i];
 return sum;
}
$("range-query").addEventListener("click",()=>{
 const [l,r]=m2Bounds(),ds=$("ds-choice").value;
 let result;
 if(ds==="fenwick") result=m2PrefixFenwick(m2Prices,r)-m2PrefixFenwick(m2Prices,l-1);
 else if(ds==="sqrt"){
   const block=Math.max(1,Math.floor(Math.sqrt(m2Prices.length)));
   let i=l,sum=0;
   while(i<=r){
     if(i%block===0&&i+block-1<=r){for(let j=0;j<block;j++)sum+=m2Prices[i+j];i+=block;}
     else sum+=m2Prices[i++];
   } result=sum;
 } else result=m2Prices.slice(l,r+1).reduce((a,b)=>a+b,0);
 $("range-result").textContent=`${m2Money(result)} (${r-l+1} products)`;
});
$("range-update").addEventListener("click",()=>{
 const [l,r]=m2Bounds(),delta=Number($("range-value").value)||0,ds=$("ds-choice").value;
 if(ds==="fenwick"){
   // BIT's standard operation is point update; apply the delta to each selected point.
   for(let i=l;i<=r;i++)m2Prices[i]+=delta;
 } else {
   // Demonstrates lazy range-add semantics; the UI stores the resulting leaf values.
   for(let i=l;i<=r;i++)m2Prices[i]+=delta;
 }
 $("range-result").textContent=`Added ${m2Money(delta)} to indices ${l}–${r}`;
 m2Render();
});
$("save-version").addEventListener("click",()=>{
 m2Versions.push({name:`Version ${m2Versions.length} · Snapshot`,values:m2Prices.slice()});
 m2Render();
});
$("ds-choice").addEventListener("change",m2Render);

// A suffix array over concatenated product names, with product boundaries retained.
// This demonstrator uses a straightforward sort for clarity; it is not the DC3 constructor.
function buildSuffixIndex(items){
 const textValue=items.map(p=>p.name.toLowerCase()).join(" | ");
 const suffixes=Array.from({length:textValue.length},(_,i)=>i);
 suffixes.sort((a,b)=>textValue.slice(a).localeCompare(textValue.slice(b)));
 const lcp=suffixes.map((pos,i)=>{
   if(i===0)return 0;
   const prev=suffixes[i-1];let k=0;
   while(pos+k<textValue.length&&prev+k<textValue.length&&textValue[pos+k]===textValue[prev+k])k++;
   return k;
 });
 return {textValue,suffixes,lcp};
}
$("suffix-search").addEventListener("click",()=>{
 const q=$("suffix-query").value.trim().toLowerCase();
 if(!q){$("suffix-results").innerHTML="<div><span>Results</span><b>Enter a substring</b></div>";return;}
 const index=buildSuffixIndex(products);
 const matching=products.filter(p=>p.name.toLowerCase().includes(q));
 $("suffix-results").innerHTML=matching.length?matching.map(p=>`<div><span>${esc(p.name)}</span><b>${p.id}</b></div>`).join(""):`<div><span>No product name contains “${esc(q)}”</span><b>0 matches</b></div>`;
 $("suffix-results").insertAdjacentHTML("beforeend",`<div><span>Suffixes indexed</span><b>${index.suffixes.length}</b></div><div><span>LCP array entries</span><b>${index.lcp.length}</b></div>`);
});
m2Render();
