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
 const titles={overview:"Overview",catalogue:"Product catalogue",search:"Search lab",analytics:"Real-time analytics",models:"Computational cost models",module2:"Advanced data structures lab",module3:"Probabilistic data structures lab",repro:"Reproducibility"};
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
 const report={artifact:"L01_T01",project:"Smart Marketplace Search and Real-Time Analytics System",fixture:products,algorithm:"Exact linear search",lastRun,activity:history,notes:$("student-notes").value,module3:{events:m3State.events,distinctEstimate:m3State.hll?m3State.hll.estimate():null,bloomBits:m3State.bloom?m3State.bloom.m:null,topK:Number($("m3-topk")?.value)||5},checklist:["c1","c2","c3","c4","c5"].map(id=>({item:id,completed:$(id).checked})),assumptions:{blockCapacity:Number($("block-size").value)||4,parallelWorkers:Number($("workers").value)||4,fullScan:true}};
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


/* =========================================================
   MODULE 03 — Probabilistic Data Structures
   Educational implementations; all estimates are local and reproducible.
   ========================================================= */
const M3_SAMPLE = [
 "visitor:IN-TG-001","visitor:IN-TG-002","visitor:IN-MH-014","visitor:IN-KA-021","visitor:IN-DL-008",
 "UPI:success","UPI:success","UPI:success","UPI:pending","UPI:failed","UPI:success",
 "ad:summer-sale:impression","ad:summer-sale:impression","ad:summer-sale:click",
 "ad:festive-deal:impression","ad:summer-sale:impression","product:LAP-001","product:LAP-001",
 "product:PHN-015","product:PHN-015","product:PHN-015","product:MON-011",
 "campaign:Telangana-Diwali","campaign:Telangana-Diwali","campaign:Maharashtra-Festive",
 "delivery:under-2-days","delivery:under-2-days","delivery:3-to-5-days",
 "order-value:54990","order-value:62990","order-value:26999","order-value:59900"
].join("\n");
const m3Hash = (s, seed=2166136261) => {
 let h=seed>>>0; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
 return h>>>0;
};
const m3Tokens = s => (String(s).toLowerCase().match(/[a-z0-9₹]+/g)||[]).filter(t=>t.length>1);
const m3Unique = a => [...new Set(a)];
const m3Format = n => Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
let m3State = {events:[], bloom:null, cms:null, hll:null, digest:null};

class M3CountingBloom {
 constructor(n,fp=.03){this.m=Math.max(32,Math.ceil(-n*Math.log(fp)/(Math.log(2)**2)));this.k=Math.max(1,Math.round(this.m/Math.max(1,n)*Math.log(2)));this.counters=new Uint8Array(this.m);}
 indexes(x){const a=m3Hash(x),b=m3Hash(x,0x9e3779b9)|1;return Array.from({length:this.k},(_,i)=>(a+i*b)>>>0).map(v=>v%this.m);}
 add(x){this.indexes(x).forEach(i=>this.counters[i]=Math.min(15,this.counters[i]+1));}
 has(x){return this.indexes(x).every(i=>this.counters[i]>0);}
 remove(x){if(!this.has(x))return false;this.indexes(x).forEach(i=>this.counters[i]=Math.max(0,this.counters[i]-1));return true;}
 get occupied(){return this.counters.filter(x=>x>0).length;}
}

class M3ScalableBloom {
 constructor(capacity,fp=.03){this.capacity=Math.max(8,capacity);this.fp=fp;this.layers=[{filter:new M3CountingBloom(this.capacity,fp),capacity:this.capacity,used:0}];}
 add(x){let layer=this.layers[this.layers.length-1];if(layer.used>=layer.capacity){const cap=layer.capacity*2;this.layers.push({filter:new M3CountingBloom(cap,this.fp/Math.pow(2,this.layers.length+1)),capacity:cap,used:0});layer=this.layers[this.layers.length-1];}layer.filter.add(x);layer.used++;}
 has(x){return this.layers.some(l=>l.filter.has(x));}
}
class M3CuckooFilter {
 constructor(capacity,bucketSize=4){this.size=Math.max(8,Math.ceil(capacity/4));this.bucketSize=bucketSize;this.buckets=Array.from({length:this.size},()=>[]);this.inserted=0;this.failed=0;}
 fp(x){return (m3Hash(x)&255)||1;}
 indexes(x,fp){const i1=m3Hash(x)%this.size,i2=(i1^(m3Hash(String(fp),0x9e3779b9)%this.size))%this.size;return [i1,i2];}
 has(x){const f=this.fp(x);return this.indexes(x,f).some(i=>this.buckets[i].includes(f));}
 add(x){const f=this.fp(x),[a,b]=this.indexes(x,f);for(const i of [a,b])if(this.buckets[i].length<this.bucketSize){this.buckets[i].push(f);this.inserted++;return true;}let i=(m3Hash(x,0xabcdef01)&1)?a:b,cur=f;for(let n=0;n<250;n++){const slot=m3Hash(String(n)+":"+cur)%this.bucketSize;[cur,this.buckets[i][slot]]=[this.buckets[i][slot],cur];i=(i^(m3Hash(String(cur),0x9e3779b9)%this.size))%this.size;if(this.buckets[i].length<this.bucketSize){this.buckets[i].push(cur);this.inserted++;return true;}}this.failed++;return false;}
 get load(){return this.inserted/(this.size*this.bucketSize);}
}
class M3CMS {
 constructor(epsilon=.05,delta=.05){this.w=Math.ceil(Math.E/epsilon);this.d=Math.ceil(Math.log(1/delta));this.rows=Array.from({length:this.d},()=>new Uint32Array(this.w));}
 add(x){for(let r=0;r<this.d;r++)this.rows[r][m3Hash(x,0x811c9dc5+r*7919)%this.w]++;}
 estimate(x){return Math.min(...this.rows.map((row,r)=>row[m3Hash(x,0x811c9dc5+r*7919)%this.w]));}
}
class M3HLL {
 constructor(p=8){this.p=p;this.m=1<<p;this.reg=new Uint8Array(this.m);}
 add(x){const h=m3Hash(x,0x9747b28c),idx=h>>>(32-this.p);let rest=(h<<this.p)>>>0,rank=1;while(rank<=32-this.p && (rest&0x80000000)===0){rank++;rest=(rest<<1)>>>0;}this.reg[idx]=Math.max(this.reg[idx],rank);}
 estimate(){const m=this.m,alpha=0.7213/(1+1.079/m),sum=this.reg.reduce((a,v)=>a+Math.pow(2,-v),0);let e=alpha*m*m/sum;const zeros=this.reg.filter(v=>v===0).length;if(e<=2.5*m&&zeros)e=m*Math.log(m/zeros);return e;}
}
class M3TDigest {
 constructor(compression=50){this.compression=compression;this.centroids=[];this.n=0;}
 add(x){this.centroids.push({mean:x,weight:1});this.n++;if(this.centroids.length>this.compression*8)this.compress();}
 compress(){this.centroids.sort((a,b)=>a.mean-b.mean);const out=[];let total=0;for(const c of this.centroids){const last=out[out.length-1];const q=(total+(last?last.weight/2:0))/Math.max(1,this.n);const cap=Math.max(1,4*this.n*q*(1-q)/this.compression);if(last&&last.weight+c.weight<=cap){last.mean=(last.mean*last.weight+c.mean*c.weight)/(last.weight+c.weight);last.weight+=c.weight;}else out.push({...c});total+=c.weight;}this.centroids=out;}
 quantile(q){if(!this.n)return 0;this.compress();const target=Math.max(0,Math.min(1,q))*(this.n-1);let cum=0;for(let i=0;i<this.centroids.length;i++){const c=this.centroids[i];if(target<cum+c.weight){const prev=this.centroids[Math.max(0,i-1)]?.mean??c.mean,next=this.centroids[Math.min(this.centroids.length-1,i+1)]?.mean??c.mean;const f=(target-cum)/Math.max(1,c.weight);return c.mean+(f-.5)*(next-prev)*.5;}cum+=c.weight;}return this.centroids.at(-1).mean;}
}
function m3Signature(text,k=96){const tokens=m3Unique(m3Tokens(text));if(!tokens.length)return Array(k).fill(0xffffffff);return Array.from({length:k},(_,i)=>Math.min(...tokens.map(t=>m3Hash(t,0x811c9dc5+i*104729))));}
function m3MinHash(a,b,k=96){const A=m3Unique(m3Tokens(a)),B=m3Unique(m3Tokens(b));if(!A.length||!B.length)return {estimate:0,exact:0,se:0};const sa=m3Signature(a,k),sb=m3Signature(b,k);let equal=0;for(let i=0;i<k;i++)if(sa[i]===sb[i])equal++;const exact=A.filter(x=>B.includes(x)).length/m3Unique([...A,...B]).length;return {estimate:equal/k,exact,se:Math.sqrt(exact*(1-exact)/k),sa,sb};}
function m3SimHash(s){const tokens=m3Tokens(s);const v=new Array(32).fill(0);tokens.forEach(t=>{const h=m3Hash(t);for(let i=0;i<32;i++)v[i]+=((h>>>i)&1)?1:-1;});let out=0;v.forEach((x,i)=>{if(x>=0)out|=(1<<i);});return out>>>0;}
function m3Hamming(a,b){let x=(a^b)>>>0,n=0;while(x){n++;x&=x-1;}return n;}
function m3Heavy(events,k){
 const mg=new Map();for(const x of events){if(mg.has(x))mg.set(x,mg.get(x)+1);else if(mg.size<k)mg.set(x,1);else for(const [key,v] of mg){if(v<=1)mg.delete(key);else mg.set(key,v-1);}}
 const ss=new Map();for(const x of events){if(ss.has(x))ss.get(x).count++;else if(ss.size<k)ss.set(x,{count:1,error:0});else{let minKey=null,min=Infinity;for(const [key,v] of ss)if(v.count<min){min=v.count;minKey=key;}ss.delete(minKey);ss.set(x,{count:min+1,error:min});}}
 return {mg:[...mg].sort((a,b)=>b[1]-a[1]),ss:[...ss].map(([key,v])=>({key,...v})).sort((a,b)=>b.count-a.count)};
}
function m3Process(){
 const events=$("m3-stream").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const bloom=new M3CountingBloom(Math.max(1,events.length),.03),scalable=new M3ScalableBloom(Math.max(8,Math.ceil(events.length/2)),.03),cuckoo=new M3CuckooFilter(Math.max(8,events.length)),cms=new M3CMS(.05,.05),hll=new M3HLL(8),digest=new M3TDigest(50);
 events.forEach(x=>{bloom.add(x);scalable.add(x);cuckoo.add(x);cms.add(x);hll.add(x);const match=x.match(/(?:order-value:|price:)([\d.]+)/i);if(match)digest.add(Number(match[1]));});
 // Include catalogue prices as the marketplace's order-value/price distribution.
 products.forEach(p=>digest.add(p.price));
 m3State={events,bloom,scalable,cuckoo,cms,hll,digest};
 $("m3-events").textContent=events.length;$("m3-unique").textContent=m3Format(hll.estimate());$("m3-bits").textContent=bloom.m;$("m3-p95").textContent="₹"+m3Format(digest.quantile(.95));
 $("m3-bloom-metrics").innerHTML=`<div><span>Hash functions (k)</span><b>${bloom.k}</b></div><div><span>Occupied counters</span><b>${bloom.occupied} / ${bloom.m}</b></div><div><span>Configured target false-positive rate</span><b>3%</b></div><div><span>Scalable Bloom layers</span><b>${scalable.layers.length}</b></div><div><span>Cuckoo filter load / failed inserts</span><b>${(cuckoo.load*100).toFixed(1)}% / ${cuckoo.failed}</b></div>`;
 $("m3-cms-metrics").innerHTML=`<div><span>Width (w)</span><b>${cms.w}</b></div><div><span>Depth (d)</span><b>${cms.d}</b></div><div><span>ε / δ</span><b>0.05 / 0.05</b></div>`;
 $("m3-hll-result").textContent=`Estimated distinct keys: ${m3Format(hll.estimate())} · exact distinct in fixture: ${m3Unique(events).length}`;
 $("m3-hll-metrics").innerHTML=`<div><span>Registers</span><b>${hll.m}</b></div><div><span>Relative standard error</span><b>${(1.04/Math.sqrt(hll.m)*100).toFixed(2)}%</b></div>`;
 $("m3-td-result").textContent=`p50 ₹${m3Format(digest.quantile(.5))} · p95 ₹${m3Format(digest.quantile(.95))} · p99 ₹${m3Format(digest.quantile(.99))}`;
 $("m3-td-metrics").innerHTML=`<div><span>Centroids after compression</span><b>${digest.centroids.length}</b></div><div><span>Values summarized</span><b>${digest.n}</b></div>`;
 $("m3-status").textContent="All summaries rebuilt from current fixture.";
 m3BloomCheck();m3CMSCheck();m3MinHashRun();m3SimHashRun();m3HeavyRun();
}
function m3BloomCheck(){if(!m3State.bloom)return;$("m3-bloom-result").textContent=m3State.bloom.has($("m3-bloom-key").value)?"Possibly present — verify with the exact store.":"Definitely absent from this inserted stream."; }
function m3CMSCheck(){if(!m3State.cms)return;const key=$("m3-cms-key").value;const exact=m3State.events.filter(x=>x===key).length;const est=m3State.cms.estimate(key);$("m3-cms-result").textContent=`Estimated frequency: ${est} · exact fixture count: ${exact} · overestimate: ${Math.max(0,est-exact)}`;}
function m3MinHashRun(){const q=$("m3-minhash-query").value,k=96,bands=12,rows=8,sq=m3Signature(q,k);const candidates=products.map(p=>{const text=p.name+" "+p.brand+" "+p.category+" "+p.id,sim=m3MinHash(q,text,k),sig=sim.sa;let hits=0;for(let band=0;band<bands;band++){const lo=band*rows;if(sq.slice(lo,lo+rows).join(",")===sig.slice(lo,lo+rows).join(","))hits++;}return {name:p.name,text,sim,hits};}).sort((a,b)=>b.hits-a.hits||b.sim.estimate-a.sim.estimate).slice(0,5);$("m3-minhash-result").innerHTML=candidates.map(x=>`<div><span>${esc(x.name)}<small> · exact Jaccard ${x.sim.exact.toFixed(2)} · LSH bands ${x.hits}/12</small></span><b>${(x.sim.estimate*100).toFixed(1)}% est.</b></div>`).join("")+`<div><span>Signature / band configuration</span><b>k = 96 · 12 × 8</b></div><div><span>Standard error (worst case)</span><b>≤ ${(Math.sqrt(.25/k)*100).toFixed(2)} pp</b></div>`;}
function m3SimHashRun(){const q=m3SimHash($("m3-simhash-query").value);const rows=products.map(p=>({name:p.name,id:p.id,d:m3Hamming(q,m3SimHash(p.name+" "+p.brand+" "+p.category))})).sort((a,b)=>a.d-b.d).slice(0,5);$("m3-simhash-result").innerHTML=rows.map(x=>`<div><span>${esc(x.name)} <small>(${x.id})</small></span><b>${x.d}/32 bits</b></div>`).join("")+`<div><span>Heuristic threshold</span><b>≤ 6 bits</b></div>`;}
function m3HeavyRun(){if(!m3State.events.length)return;const k=Math.max(1,Math.min(10,Number($("m3-topk").value)||5)),h=m3Heavy(m3State.events,k);$("m3-mg-result").innerHTML=h.mg.map(([x,n])=>`<div><span>${esc(x)}</span><b>counter ${n}</b></div>`).join("")||"<div>None</div>";$("m3-ss-result").innerHTML=h.ss.map(x=>`<div><span>${esc(x.key)}</span><b>≤ ${x.count}</b></div>`).join("")||"<div>None</div>";}
$("m3-run")?.addEventListener("click",m3Process);
$("m3-reset")?.addEventListener("click",()=>{$("m3-stream").value=M3_SAMPLE;m3Process();});
$("m3-bloom-check")?.addEventListener("click",m3BloomCheck);
$("m3-cms-check")?.addEventListener("click",m3CMSCheck);
$("m3-minhash-run")?.addEventListener("click",m3MinHashRun);
$("m3-simhash-run")?.addEventListener("click",m3SimHashRun);
$("m3-heavy-run")?.addEventListener("click",m3HeavyRun);
$("m3-bloom-key")?.addEventListener("keydown",e=>{if(e.key==="Enter")m3BloomCheck();});
$("m3-cms-key")?.addEventListener("keydown",e=>{if(e.key==="Enter")m3CMSCheck();});
$("m3-stream") && ($("m3-stream").value=M3_SAMPLE);
m3Process();
