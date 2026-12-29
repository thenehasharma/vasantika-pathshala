const fmt=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const $=id=>document.getElementById(id);

/* daily cards */
const DAY=[
 ["7:15 AM","Nourishment","A wholesome breakfast of gur (jaggery) and chana for every student.","Photo: breakfast"],
 ["7:30 – 9:30 AM","Spiritual development","Senior students chant four rounds of japa, hear Śrīmad-Bhāgavatam katha, recite Bhagavad-gītā ślokas, and offer Tulasī and Nṛsiṁha ārati, with dīpa-dāna during Kārtika. Junior students join for one hour.","Photo: morning assembly"],
 ["9:30 AM – 1:15 PM","Academic learning","Regular education in all subjects, with English and Hindi learning enriched through scriptural teachings.","Photo: study time",["images/study-1.jpg","images/study-2.jpg","images/study-3.jpg"],"Students studying with their books and notebooks"],
 ["Midday","Daily prasadam","A nutritious lunch prasadam lovingly served to every student. Fruits and samak khichdi on Ekādaśī and festivals.","Photo: prasadam",["images/prasadam-1.jpg","images/prasadam-2.jpg","images/prasadam-3.jpg"],"Smiling students enjoying khichdi prasadam"],
 ["2:00 – 4:00 PM","Creative development","Singing and bhajans, harmonium, mṛdaṅga and dance, stitching, art, painting and colouring, ribbon garlands and pearl jewellery, with occasional drama, to nurture creativity, confidence and skill.","Photo: music & crafts",["images/singing.jpg"],"A student singing at the microphone during a recording session with her teacher"],
 ["Through the year","Festivals & darśana","Holī, Dīpāvalī, Kārtika dīpa-dāna, Janmāṣṭamī, Gaura-pūrṇimā, and outings for darśana and parikramā.","Photo: festival",["images/stage-dance-1.jpg"],"Students performing a gopī dance at the Kārtika festival"]
];
DAY.forEach(([t,h,p,ph,imgs,alt])=>{const c=document.createElement("article");c.className="card";
  c.innerHTML=`<div class="photo"><div><svg><use href="#cam"/></svg><span></span></div></div><div class="body"><span class="time"></span><h3></h3><p></p></div>`;
  c.querySelector(".photo span").textContent=ph;if(imgs&&imgs.length){const box=c.querySelector(".photo");box.classList.add("has-img");box.style.setProperty("--n",imgs.length);box.innerHTML="";imgs.forEach((src,i)=>{const im=document.createElement("img");im.src=src;im.alt=i===0?(alt||h):"";im.loading="lazy";box.appendChild(im)})}c.querySelector(".time").textContent=t;c.querySelector("h3").textContent=h;c.querySelector(".body p").textContent=p;$("day-list").appendChild(c)});

const ACTS=[["Singing & music","Bhajans and kīrtana with harmonium, mṛdaṅga and karatālas. Students even record their songs in a studio."],["Art, painting & colouring","Drawing, painting, colouring and festival decorations."],["Stitching & handicrafts","Stitching, ribbon garlands and pearl jewellery made by the children."],["Practical life skills","Cleanliness, responsibility and care for our shared space."],["Outdoor & indoor games","Jhūle, cycles and games that keep children healthy and joyful."],["Spiritual & value-based films","Inspiring spiritual and motivational movies on the LED screen."]];
ACTS.forEach(([h,p])=>{const a=document.createElement("div");a.className="act";a.innerHTML=`<svg viewBox="0 0 64 40"><use href="#lotus"/></svg><div><h3></h3><p></p></div>`;a.querySelector("h3").textContent=h;a.querySelector("p").textContent=p;$("acts").appendChild(a)});

/* donation */
const DATA={
  monthly:[["Salaries of teachers, principal, vice principal & helper",80000],["Daily lunch prasadam",50000],["Feast prasadam (1–2 per month)",20000],["Building maintenance: electrical, plumbing, toilets",10000],["Electricity bill",5000],["Notebooks",5000],["Breakfast (gur & chana)",5000],["Fruits for 2 Ekādaśīs",5000],["Repairs: machines, fans, coolers, laptops, instruments",5000],["Phone & Wi-Fi bills",2500],["Cleaning materials",2000],["Stationery",1000],["Paints, colours, markers, pens",1000],["Drinking water",800],["Tilaka",200]],
  onetime:[["Sheds",500000],["Flooring",400000],["6 second-hand laptops",200000],["Cameras",70000],["Musical instruments: mṛdaṅga, harmonium, karatālas",70000],["Almirahs & trunks",60000],["Tables",40000],["Inverter",30000],["LED TV for spiritual & motivational films",30000],["Black & white printer",30000],["Toilets",20000],["Phone",18000],["Coolers",17000],["10 fans",15000],["Jhūle (swings)",15000],["Mats",10000],["Altar",10000],["Stitching machines",10000],["Movable speaker",10000],["4 fixed speakers",10000],["Mic with fixed system",10000],["Cycles for students",5000],["Camera installation",5000],["Chairs",2000],["Lights",1000]],
  annual:[["2 sets of summer uniforms (dhotī, gopī dress)",120000],["2 sets of winter uniforms",120000],["Whitewash",60000],["Blankets",50000],["Books",40000],["ID cards",25000],["White / black boards",10000],["Festivals: Holī, Dīpāvalī, Kārtika dīpas",10000],["Costumes & make-up for stage programmes",10000],["Curtains, plastic or fibre sheets",10000],["Banners",5000],["Leaflets, cards, admission forms, receipt books",5000],["Darśana outings: ISKCON, Rādhā-Ramaṇa, Yamunā, parikramā",5000],["Bead bags",5000],["Water bottles & campers",3000],["Collar mics",2500],["Japa beads",2000]],
  occasional:[["Rashan (groceries)",10000],["Trips & outings",10000],["Fruits & samak khichdi: Nirjalā Ekādaśī, Janmāṣṭamī, Gaura-pūrṇimā",7000]]
};
const NOTES={onetime:"Infrastructure and equipment, about ₹15 lakh in all. Each item serves the children for years.",annual:"Yearly needs, about ₹5 lakh in all, including Vaiṣṇava uniforms such as dhotīs and gopī dresses.",occasional:"Groceries, outings and festival offerings through the year.",monthly:"Running costs of about ₹2 lakh every month."};
const chosen=new Map();
let touched=false;
$("donate").addEventListener("click",e=>{if(e.target.closest("button,input"))touched=true},true);
$("donate").addEventListener("input",()=>{touched=true},true);
function toggle(id,label,amt,btn){
  if(chosen.has(id)){chosen.delete(id);btn.setAttribute("aria-pressed","false")}
  else{chosen.set(id,[label,amt]);btn.setAttribute("aria-pressed","true")}
  render();
}
for(const [k,list] of Object.entries(DATA)){
  list.forEach(([name,amt],i)=>{
    const b=document.createElement("button");b.type="button";b.className="item";b.setAttribute("aria-pressed","false");
    b.innerHTML=`<span class="nm"></span><span class="amt">${fmt(amt)}</span>`;b.querySelector(".nm").textContent=name;
    b.addEventListener("click",()=>toggle(k+i,name,amt,b));$("list-"+k).appendChild(b);
  });
}
const SEVA=[["Fruits for a month's 2 Ekādaśīs",5000],["One feast prasadam",10000],["One day's lunch prasadam",1700],["Breakfast for a month",5000]];
SEVA.forEach(([n,a],i)=>{const b=document.createElement("button");b.type="button";b.className="amt-btn";b.setAttribute("aria-pressed","false");b.textContent=`${n} · ${fmt(a)}`;b.addEventListener("click",()=>toggle("seva"+i,n,a,b));$("seva-day").appendChild(b)});

/* custom amount */
const QUICK=[501,1100,2100,5100,11000];
const custom=$("custom");
QUICK.forEach(a=>{const b=document.createElement("button");b.type="button";b.className="amt-btn";b.setAttribute("aria-pressed","false");b.textContent=fmt(a);b.dataset.amt=a;
  b.addEventListener("click",()=>{custom.value=a;syncQuick();render()});$("quick-amounts").appendChild(b)});
function syncQuick(){document.querySelectorAll("#quick-amounts .amt-btn").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.amt===+custom.value)))}
custom.addEventListener("input",()=>{syncQuick();render()});
$("purpose").addEventListener("change",render);

/* child sponsorship */
const kids=$("kids"),months=$("months");
const clamp=el=>{let v=parseInt(el.value,10);if(isNaN(v)||v<0)v=0;v=Math.min(v,+el.max);el.value=v;return v};
document.querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>{const el=$(b.dataset.step);el.value=(parseInt(el.value,10)||0)+ +b.dataset.d;clamp(el);render()}));
[kids,months].forEach(el=>el.addEventListener("input",render));

/* tabs */
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(x=>x.setAttribute("aria-selected",x===t?"true":"false"));
  document.querySelectorAll("[data-panel]").forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab);
  $("tab-note").textContent=NOTES[t.dataset.tab];
}));
$("tab-note").textContent=NOTES.onetime;

function lines(){
  const out=[];const c=Math.max(0,parseInt(custom.value,10)||0);
  if(c>0)out.push([`Donation (${$("purpose").value})`,c]);
  const k=clamp(kids),m=clamp(months);
  if(k>0&&m>0)out.push([`Sponsor ${k} child${k>1?"ren":""} × ${m} month${m>1?"s":""}`,k*m*2500]);
  for(const v of chosen.values())out.push(v);
  return out;
}
function render(){
  const c=Math.max(0,parseInt(custom.value,10)||0);$("custom-total").textContent=fmt(c);
  $("kids-total").textContent=fmt(clamp(kids)*clamp(months)*2500);
  const L=lines(),ul=$("pledge-list");ul.innerHTML="";
  L.forEach(([n,a])=>{const li=document.createElement("li");const s1=document.createElement("span");s1.textContent=n;const s2=document.createElement("span");s2.textContent=fmt(a);li.append(s1,s2);ul.appendChild(li)});
  $("pledge-empty").hidden=L.length>0;
  const tot=L.reduce((s,[,a])=>s+a,0);
  $("pledge-total").textContent=fmt(tot);
  $("mbar-total").textContent=touched?fmt(tot):"Any amount";$("mbar-total").previousSibling.textContent=touched?"Your offering":"Support a child";
  const mb=$("mbar-btn");const ready=touched&&tot>0;mb.textContent=ready?"Review & send":"Donate now";mb.setAttribute("href",ready?"#offering":"#donate");
  $("copied").textContent="";
}
$("copy").addEventListener("click",()=>{
  const L=lines(),msg=$("copied");
  if(!L.length){msg.textContent="Choose an amount or a seva first.";return}
  const nm=$("dname").value.trim(),ph=$("dphone").value.trim();
  let text="Hare Kṛṣṇa! My offering to Vāsantikā Pathshala:\n"+L.map(([n,a])=>`• ${n}: ${fmt(a)}`).join("\n")+`\nTotal: ${fmt(L.reduce((s,[,a])=>s+a,0))}`;
  if(nm)text+=`\nName: ${nm}`;if(ph)text+=`\nPhone: ${ph}`;
  const ok=()=>msg.textContent="Copied. Paste it into WhatsApp and send it to us.";
  const fallback=()=>{const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){msg.textContent="Please select and copy the list above."}ta.remove()};
  try{navigator.clipboard.writeText(text).then(ok,fallback)}catch(e){fallback()}
});
render();

/* give any amount from the top strip, hero button and bottom bar */
function goCustom(v){
  if(v>0){custom.value=v;syncQuick();touched=true;render();}
  $("donate").scrollIntoView({behavior:"smooth"});
  setTimeout(()=>{try{custom.focus({preventScroll:true})}catch(e){}},700);
}
$("qg-form").addEventListener("submit",e=>{e.preventDefault();goCustom(parseInt($("qg-amt").value,10)||0)});
document.querySelectorAll("[data-focus-custom]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();goCustom(0)}));
$("mbar-btn").addEventListener("click",e=>{if(!(touched&&lines().length)){e.preventDefault();goCustom(0)}});

/* mobile menu */
const hdr=document.querySelector(".site-header"),mbtn=$("menu-btn");
const setMenu=open=>{hdr.classList.toggle("open",open);mbtn.setAttribute("aria-expanded",String(open));mbtn.setAttribute("aria-label",open?"Close menu":"Open menu");mbtn.innerHTML=open?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};
mbtn.addEventListener("click",()=>setMenu(!hdr.classList.contains("open")));
document.querySelectorAll("#main-nav a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));

/* ===== Donate window: one tap, from anywhere on the page ===== */
(function(){
  var PAY={
    vpa:"MAB.037216007940111@AXISBANK",
    name:"VASANTIKA PATHSHALA",
    acct:"037216007940111",
    bank:"Axis Bank, Mathura",
    mc:"8398",
    qr:"000201010211021646049010875597050415512260008755969061661000200875597160826UTIB000079492602005081654426460010A0000005240128MAB.037216007940111@AXISBANK27490010A000000524013103721600794011161000200875597165204839853033565802IN5919VASANTIKA PATHSHALA6007MATHURA6106281121621207080875597163049AE1"
  };
  var AMTS=[501,1100,2500,5100,11000];
  var PURPOSES=["Wherever most needed","Sponsor a child (₹2,500 / month)","Anna-dāna: prasadam for children","Vidyā-dāna: education & books","Vastra-dāna: uniforms & blankets","Ekādaśī & festival seva"];
  var inr=function(n){return "₹"+Math.round(n).toLocaleString("en-IN")};
  var esc=function(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML};
  var isPhone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  var m=document.createElement("div");
  m.className="dw";m.id="donate-window";m.hidden=true;
  m.innerHTML=
   '<div class="dw-backdrop" data-dw-close></div>'+
   '<div class="dw-panel" role="dialog" aria-modal="true" aria-labelledby="dw-title">'+
    '<button class="dw-x" type="button" data-dw-close aria-label="Close">×</button>'+
    '<ol class="dw-steps" aria-label="Steps"><li data-s="1">Amount</li><li data-s="2">Confirm</li><li data-s="3">Done</li></ol>'+
    /* step 1 */
    '<section class="dw-step" data-step="1">'+
     '<p class="dw-eyebrow">॥ हरे कृष्ण ॥</p>'+
     '<h2 id="dw-title">Offer your seva</h2>'+
     '<p class="dw-sub">Your gift goes straight to the trust’s own bank account and feeds, teaches and guides the children of Vāsantikā Pathshala.</p>'+
     '<div class="dw-amts" id="dw-amts">'+AMTS.map(function(a){return '<button type="button" class="dw-chip" data-amt="'+a+'">'+inr(a)+'</button>'}).join("")+'</div>'+
     '<label class="dw-field" for="dw-amt">Or enter your own amount<span class="dw-rupee"><span>₹</span><input id="dw-amt" type="number" min="1" step="1" inputmode="numeric" placeholder="Any amount"></span></label>'+
     '<label class="dw-field" for="dw-for">For<select id="dw-for">'+PURPOSES.map(function(p){return '<option>'+esc(p)+'</option>'}).join("")+'</select></label>'+
     '<p class="dw-note" id="dw-note" hidden></p>'+
     '<button type="button" class="dw-pay" id="dw-next" disabled>Choose an amount</button>'+
    '</section>'+
    /* step 2 */
    '<section class="dw-step" data-step="2" hidden>'+
     '<h2>Please confirm</h2>'+
     '<div class="dw-sum">'+
      '<p class="dw-sum-amt" id="dw-sum-amt">₹0</p>'+
      '<dl><dt>For</dt><dd id="dw-sum-for"></dd><dt>Paid to</dt><dd>'+PAY.name+'</dd><dt>Bank</dt><dd>'+PAY.bank+'</dd><dt>UPI ID</dt><dd><code>'+PAY.vpa+'</code></dd></dl>'+
     '</div>'+
     '<a class="dw-pay" id="dw-pay" href="#">Confirm &amp; pay</a>'+
     '<p class="dw-hint" id="dw-hint"></p>'+
     '<div class="dw-way dw-qr-way" id="dw-qr-way"><div class="dw-qr" id="dw-qr" aria-label="UPI QR code for Vasantika Pathshala"></div><div><b>Scan with any UPI app</b><span id="dw-qr-text">GPay, PhonePe, Paytm or BHIM</span><span class="dw-copyrow">UPI ID <code>'+PAY.vpa+'</code><button type="button" class="dw-copy" data-copy="'+PAY.vpa+'">Copy</button></span></div></div>'+
     '<details class="dw-way"><summary>Prefer a bank transfer?</summary>'+
      '<dl><dt>Account name</dt><dd>'+PAY.name+'</dd><dt>Account no.</dt><dd><code>'+PAY.acct+'</code> <button type="button" class="dw-copy" data-copy="'+PAY.acct+'">Copy</button></dd><dt>Bank</dt><dd>'+PAY.bank+'</dd></dl>'+
      '<button type="button" class="dw-link" data-go="3">I have paid</button></details>'+
     '<button type="button" class="dw-pay dw-paid" data-go="3">I have paid</button>'+'<button type="button" class="dw-back" data-go="1">← Change amount</button>'+
    '</section>'+
    /* step 3 */
    '<section class="dw-step" data-step="3" hidden>'+
     '<p class="dw-eyebrow">॥ हरे कृष्ण ॥</p>'+
     '<h2>Thank you, Hare Kṛṣṇa!</h2>'+
     '<p class="dw-sub" id="dw-done-text">May Śrī Śrī Rādhā-Kṛṣṇa bless you. Your gift will feed, teach and guide the children of Vāsantikā Pathshala.</p>'+
     '<p class="dw-small">If the payment did not go through, you can try again.</p>'+
     '<button type="button" class="dw-back dw-again" data-go="2">Try the payment again</button>'+
     '<button type="button" class="dw-pay dw-close-btn" data-dw-close>Close</button>'+
    '</section>'+
    '<p class="dw-copied" id="dw-copied" aria-live="polite"></p>'+
   '</div>';
  document.body.appendChild(m);

  var amtIn=m.querySelector("#dw-amt"),forSel=m.querySelector("#dw-for"),pay=m.querySelector("#dw-pay"),next=m.querySelector("#dw-next"),hint=m.querySelector("#dw-hint"),note=m.querySelector("#dw-note");
  var lastFocus=null,qrDone=false,leftForApp=false;

  function amount(){return Math.max(0,parseInt(amtIn.value,10)||0)}
  function refresh(){
    var a=amount();
    m.querySelectorAll(".dw-chip").forEach(function(c){c.setAttribute("aria-pressed",String(+c.dataset.amt===a))});
    next.disabled=!(a>0);next.textContent=a>0?"Continue with "+inr(a):"Choose an amount";
    var tn=("Seva: "+forSel.value).slice(0,48);
    pay.href="upi://pay?pa="+PAY.vpa+"&pn="+encodeURIComponent(PAY.name)+"&mc="+PAY.mc+"&cu=INR&tn="+encodeURIComponent(tn)+(a>0?"&am="+a+".00":"");
    pay.textContent="Confirm & pay "+inr(a);
    m.querySelector("#dw-sum-amt").textContent=inr(a);
    m.querySelector("#dw-sum-for").textContent=forSel.value;
    m.querySelector("#dw-qr-text").textContent=isPhone?"Or scan from another phone":"Open GPay, PhonePe, Paytm or BHIM on your phone, scan, and enter "+inr(a)+".";
    hint.textContent=isPhone?"Your UPI app opens with the trust’s details and "+inr(a)+" filled in. Check them, then enter your UPI PIN.":"On a computer, scan the QR code below with your phone.";
  }
  function go(n){
    m.querySelectorAll(".dw-step").forEach(function(s){s.hidden=s.dataset.step!==String(n)});
    m.querySelectorAll(".dw-steps li").forEach(function(li){li.classList.toggle("on",+li.dataset.s<=n)});
    m.querySelector("#dw-pay").hidden=!isPhone;m.querySelector("#dw-qr-way").classList.toggle("dw-qr-main",!isPhone);
    if(n===2)drawQR();
    var panel=m.querySelector(".dw-panel");panel.scrollTop=0;
    setTimeout(function(){try{var f=m.querySelector('.dw-step[data-step="'+n+'"] '+(n===1?"#dw-amt":n===2?(isPhone?"#dw-pay":".dw-copy"):".dw-close-btn"));f&&f.focus({preventScroll:true})}catch(e){}},50);
  }
  function drawQR(){
    if(qrDone)return;var box=m.querySelector("#dw-qr");
    try{new QRCode(box,{text:PAY.qr,width:184,height:184,colorDark:"#1F3D2C",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});qrDone=true}
    catch(e){box.textContent="QR code could not load. Please use the UPI ID."}
  }
  function open(opts){
    opts=opts||{};
    if(opts.amount>0)amtIn.value=opts.amount;
    if(opts.purpose){for(var i=0;i<forSel.options.length;i++){if(forSel.options[i].text.indexOf(opts.purpose)===0)forSel.selectedIndex=i}}
    if(opts.note){note.textContent=opts.note;note.hidden=false}else{note.hidden=true}
    refresh();lastFocus=document.activeElement;m.hidden=false;document.documentElement.classList.add("dw-open");
    go(opts.amount>0?2:1);
  }
  function close(){m.hidden=true;document.documentElement.classList.remove("dw-open");leftForApp=false;if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}}
  next.addEventListener("click",function(){if(amount()>0)go(2)});
  pay.addEventListener("click",function(){leftForApp=true;setTimeout(function(){if(!m.hidden)go(3)},2500)});
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&leftForApp&&!m.hidden){leftForApp=false;go(3)}});
  m.addEventListener("click",function(e){var g=e.target.closest("[data-go]");if(g){go(+g.dataset.go)}});
  window.openDonate=open;

  m.addEventListener("click",function(e){
    var c=e.target.closest("[data-dw-close]");if(c){close();return}
    var chip=e.target.closest(".dw-chip");if(chip){amtIn.value=chip.dataset.amt;refresh();return}
    var cp=e.target.closest(".dw-copy");if(cp){
      var t=cp.dataset.copy,msg=m.querySelector("#dw-copied");
      var ok=function(){msg.textContent="Copied: "+t;cp.textContent="Copied"};
      var fb=function(){var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(_){msg.textContent="Select and copy: "+t}ta.remove()};
      try{navigator.clipboard.writeText(t).then(ok,fb)}catch(_){fb()}
    }
  });
  amtIn.addEventListener("input",refresh);forSel.addEventListener("change",refresh);
  document.addEventListener("keydown",function(e){if(!m.hidden&&e.key==="Escape")close()});

  /* every main Donate button opens the window */
  var offeringTotal=function(){try{var L=lines();return {total:L.reduce(function(s,x){return s+x[1]},0),note:L.map(function(x){return x[0]+": "+inr(x[1])}).join(" · ")}}catch(_){return {total:0,note:""}}};
  window.addEventListener("click",function(e){
    var el=e.target.closest(".site-header .btn, [data-focus-custom], #mbar-btn, #copy, [data-donate]");
    if(!el||m.contains(el))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(el.id==="copy"||el.id==="mbar-btn"){var o=offeringTotal();open(o.total>0?{amount:o.total,note:"Your offering: "+o.note}:{});return}
    open({amount:+(el.dataset.amount||0),purpose:el.dataset.purpose||""});
  },true);
  window.addEventListener("submit",function(e){
    if(e.target&&e.target.id==="qg-form"){e.preventDefault();e.stopImmediatePropagation();var v=e.target.querySelector("input");open({amount:parseInt(v&&v.value,10)||0})}
  },true);

  /* rename the offering button and fill the real payment details */
  var cb=document.getElementById("copy");if(cb)cb.textContent="Pay now";
  var give=document.querySelector("#donate .give");
  if(give){give.innerHTML=
    '<div class="dcard"><h3>UPI</h3><p><code>'+PAY.vpa+'</code></p><p class="small-note">Any UPI app: GPay, PhonePe, Paytm, BHIM.</p><button class="btn btn-saffron" type="button" data-donate>Show QR &amp; pay</button></div>'+
    '<div class="dcard"><h3>Bank transfer</h3><p>'+PAY.name+'<br>A/c no. <code>'+PAY.acct+'</code><br>'+PAY.bank+'</p></div>'+
    '<div class="dcard"><h3>Straight to the trust</h3><p class="small-note">Every donation goes directly to the Vāsantikā Pathshala trust account. Nothing passes through any middleman.</p></div>';}
})();
