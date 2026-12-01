
// PAGE SWITCH
function openDash(){ document.getElementById('landing').classList.add('hidden'); document.getElementById('dash').classList.remove('hidden'); window.scrollTo(0,0); }
function goHome(){ document.getElementById('dash').classList.add('hidden'); document.getElementById('landing').classList.remove('hidden'); }

// 3D - MOBILE + LAPTOP
const canvas = document.getElementById('c3d');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
camera.position.set(0, 0.5, 7);
const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const L = new THREE.PointLight(0xa855f7, 2, 20); L.position.set(3,4,4); scene.add(L);

// Mobile 3D
const phone = new THREE.Group();
const pb = new THREE.Mesh(new THREE.BoxGeometry(1.1,2.2,0.12), new THREE.MeshStandardMaterial({color:0x1e1e2e, metalness:.6, roughness:.3}));
const ps = new THREE.Mesh(new THREE.BoxGeometry(.95,1.95,.02), new THREE.MeshStandardMaterial({color:0xa855f7, emissive:0x7c3aed, emissiveIntensity:.7}));
ps.position.z = .07; phone.add(pb, ps); phone.position.set(-1.6,.3,0); scene.add(phone);

// Laptop 3D
const lap = new THREE.Group();
const lb = new THREE.Mesh(new THREE.BoxGeometry(2.6,.1,1.6), new THREE.MeshStandardMaterial({color:0x1e1e2e, metalness:.6}));
const ls = new THREE.Mesh(new THREE.BoxGeometry(2.6,1.6,.08), new THREE.MeshStandardMaterial({color:0x111122}));
ls.position.set(0,.85,-.75); ls.rotation.x = -.15;
const ld = new THREE.Mesh(new THREE.BoxGeometry(2.35,1.35,.02), new THREE.MeshStandardMaterial({color:0x8b5cf6, emissive:0x6d28d9, emissiveIntensity:.8}));
ld.position.set(0,.85,-.70); ld.rotation.x = -.15;
lap.add(lb, ls, ld); lap.position.set(1.7,-.4,0); scene.add(lap);

let mx=0, my=0;
document.addEventListener('mousemove', e=>{ mx=(e.clientX/window.innerWidth-.5)*2; my=(e.clientY/window.innerHeight-.5)*2; });
(function anim(){ requestAnimationFrame(anim); const t=Date.now()*.001;
phone.rotation.y = t*.6 + mx*.5; phone.rotation.x = Math.sin(t)*.15 + my*.3; phone.position.y = .3 + Math.sin(t*1.5)*.25;
lap.rotation.y = -t*.4 + mx*.4; lap.position.y = -.4 + Math.cos(t*1.2)*.2;
renderer.render(scene,camera); })();

// DATA - localStorage
let sales = JSON.parse(localStorage.getItem('sales')||'[]');
let repairs = JSON.parse(localStorage.getItem('repairs')||'[]');
let expenses = JSON.parse(localStorage.getItem('expenses')||'[]');
let stocks = JSON.parse(localStorage.getItem('stocks')||'[]');
let udhars = JSON.parse(localStorage.getItem('udhars')||'[]');

function save(){ localStorage.setItem('sales',JSON.stringify(sales)); localStorage.setItem('repairs',JSON.stringify(repairs)); localStorage.setItem('expenses',JSON.stringify(expenses)); localStorage.setItem('stocks',JSON.stringify(stocks)); localStorage.setItem('udhars',JSON.stringify(udhars)); render(); }
function today(){ return new Date().toISOString().slice(0,10); }
document.getElementById('todayDate').innerText = new Date().toLocaleDateString('en-GB');
['sDate','eDate','uDate'].forEach(id=> document.getElementById(id).value = today());

function show(id,btn){
  ['home','sale','repair','expense','closing','stock','udhar','reports','backup'].forEach(x=> document.getElementById(x).classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b=> b.classList.remove('active'));
  btn.classList.add('active'); render();
}
function addSale(){ let a=+document.getElementById('sAmt').value||0; if(!a) return alert('Amount likho'); sales.push({date:document.getElementById('sDate').value, item:document.getElementById('sItem').value||'Item', qty:+document.getElementById('sQty').value||1, amt:a, cost:+document.getElementById('sCost').value||0, pay:document.getElementById('sPay').value}); save(); alert('Sale Save ✅'); }
function addRepair(){ repairs.push({name:document.getElementById('rName').value, model:document.getElementById('rModel').value, prob:document.getElementById('rProb').value, adv:+document.getElementById('rAdv').value||0, total:+document.getElementById('rTotal').value||0}); save(); alert('Repair Save ✅'); }
function addExpense(){ expenses.push({date:document.getElementById('eDate').value, cat:document.getElementById('eCat').value, detail:document.getElementById('eDetail').value, amt:+document.getElementById('eAmt').value||0}); save(); alert('Expense Save ✅'); }
function addStock(){ stocks.push({name:document.getElementById('stName').value, qty:+document.getElementById('stQty').value||0, buy:+document.getElementById('stBuy').value||0, sell:+document.getElementById('stSell').value||0}); save(); alert('Stock Save ✅'); }
function addUdhar(){ udhars.push({name:document.getElementById('uName').value, total:+document.getElementById('uTotal').value||0, rec:+document.getElementById('uRec').value||0}); save(); alert('Udhar Save ✅'); }

function render(){
  let t=today();
  let ts=sales.filter(s=>s.date===t).reduce((a,s)=>a+s.amt,0);
  let te=expenses.filter(e=>e.date===t).reduce((a,e)=>a+e.amt,0);
  let ms=sales.reduce((a,s)=>a+s.amt,0);
  let me=expenses.reduce((a,e)=>a+e.amt,0);
  let pf=sales.reduce((a,s)=>a+(s.amt-s.cost),0)-me;
  document.getElementById('dSale').innerText=ts; document.getElementById('dExp').innerText=me; document.getElementById('dRepair').innerText=repairs.length; document.getElementById('dMSale').innerText=ms; document.getElementById('dStock').innerText=stocks.length; document.getElementById('dBal').innerText=ms-me;
  document.getElementById('cSale').innerText=ts; document.getElementById('cCash').innerText=sales.filter(s=>s.date===t&&s.pay==='Cash').reduce((a,s)=>a+s.amt,0); document.getElementById('cOnline').innerText=sales.filter(s=>s.date===t&&s.pay!=='Cash').reduce((a,s)=>a+s.amt,0); document.getElementById('cExp').innerText=te; document.getElementById('cProfit').innerText=ts-te; document.getElementById('cBal').innerText=ts-te;
  document.getElementById('rSale').innerText=ms; document.getElementById('rExp').innerText=me; document.getElementById('rProfit').innerText=pf;
  document.getElementById('saleTable').innerHTML=sales.map(s=>`<tr><td>${s.date}</td><td>${s.item}</td><td>${s.qty}</td><td>Rs ${s.amt}</td><td>Rs ${s.amt-s.cost}</td></tr>`).join('')||'<tr><td colspan=5>No record</td></tr>';
  document.getElementById('repairTable').innerHTML=repairs.map(r=>`<tr><td>${r.name}</td><td>${r.model}</td><td>${r.prob}</td><td>Rs ${r.total-r.adv}</td><td>${r.total-r.adv==0?'✅ Done':'⏳ Pending'}</td></tr>`).join('')||'<tr><td colspan=5>No record</td></tr>';
  document.getElementById('expTable').innerHTML=expenses.map(e=>`<tr><td>${e.date}</td><td>${e.cat}</td><td>${e.detail}</td><td>Rs ${e.amt}</td></tr>`).join('')||'<tr><td colspan=4>No record</td></tr>';
  document.getElementById('stockTable').innerHTML=stocks.map(s=>`<tr><td>${s.name}</td><td>${s.qty}</td><td>Rs ${s.buy}</td><td>Rs ${s.sell}</td></tr>`).join('')||'<tr><td colspan=4>No record</td></tr>';
  document.getElementById('udharTable').innerHTML=udhars.map(u=>`<tr><td>${u.name}</td><td>Rs ${u.total}</td><td>Rs ${u.rec}</td><td>Rs ${u.total-u.rec}</td></tr>`).join('')||'<tr><td colspan=4>No record</td></tr>';
  document.getElementById('recentList').innerHTML=sales.slice(-5).reverse().map(s=>`<p>• ${s.item} - Rs ${s.amt} (${s.date})</p>`).join('')||'Abhi koi sale nahi';
}
function downloadCSV(){ let c="Date,Item,Qty,Amount,Profit\n"+sales.map(s=>`${s.date},${s.item},${s.qty},${s.amt},${s.amt-s.cost}`).join('\n'); let a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'})); a.download='sales.csv'; a.click(); }
function downloadBackup(){ let d={sales,repairs,expenses,stocks,udhars}; let a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(d)])); a.download='backup.json'; a.click(); }
function restoreBackup(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=()=>{ let d=JSON.parse(r.result); sales=d.sales||[]; repairs=d.repairs||[]; expenses=d.expenses||[]; stocks=d.stocks||[]; udhars=d.udhars||[]; save(); alert('Restore Ho Gaya ✅'); }; r.readAsText(f); }
render();