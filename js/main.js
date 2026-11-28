/* Data konten (karya, sertifikat, kontak, donasi) ada di config.js */
const QUIZ=[
 {q:"Method array JavaScript mana yang menambah item di akhir?",o:["push()","pop()","shift()","map()"],a:0},
 {q:"Tag HTML mana yang paling tepat untuk tombol yang bisa diklik?",o:["<div>","<button>","<span>","<section>"],a:1},
 {q:"Properti CSS untuk membuat tata letak dua dimensi?",o:["display: grid","float: none","position: static","visibility"],a:0}
];
const TRACKS=[[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],[[293.7,370,440],[246.9,311.1,370],[220,277.2,329.6],[329.6,415.3,493.9]]];
const ACCENTS=[["Lime","#c6ff3d","#11160a"],["Kuning","#ffc94a","#1a1304"],["Aqua","#5fe3d0","#04181a"],["Koral","#ff8a78","#1f0a06"]];
/* ===================================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic=()=>window.lucide&&lucide.createIcons();
const NAV=[["beranda","Beranda","house"],["tentang","Tentang","user"],["karya","Karya","layout-grid"],["sertifikat","Sertifikat","award"],["kontak","Kontak","mail"]];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2600)}

/* domain */
const H=location.hostname;
if(H&&H!==SITE.domain&&H!=="www."+SITE.domain){$("#hostn").textContent=H;$("#domain").hidden=false}
$("#yr").textContent=new Date().getFullYear();

/* nav */
const navHtml=NAV.map(n=>`<a class="nl" href="#${n[0]}" data-n="${n[0]}"><i data-lucide="${n[2]}"></i><span>${n[1]}</span></a>`).join("");
$("#navd").innerHTML=navHtml;$("#navm").innerHTML=navHtml;
function onScroll(){
 const max=document.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max:0;
 $("#prog").style.transform=`scaleX(${p})`;$("#prog").setAttribute("aria-valuenow",Math.round(p*100));
 $("#top").classList.toggle("on",scrollY>500);
 let cur="beranda";$$("section[data-nav]").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.dataset.nav});
 $$("a.nl").forEach(a=>a.setAttribute("aria-current",a.dataset.n===cur));
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#top").onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});

/* prefs */
const P={accent:0,focus:false};Object.assign(P,store.get("yan-prefs",{}));
$("#sws").innerHTML=ACCENTS.map((a,i)=>`<button class="sw" role="radio" style="--c:${a[1]}" aria-label="Aksen ${a[0]}" data-i="${i}"></button>`).join("");
function applyPrefs(){
 const a=ACCENTS[P.accent]||ACCENTS[0];
 document.documentElement.style.setProperty("--ac",a[1]);document.documentElement.style.setProperty("--acink",a[2]);
 $$(".sw").forEach(s=>s.setAttribute("aria-checked",+s.dataset.i===P.accent));
 document.body.classList.toggle("focus",P.focus);$("#bFocus").setAttribute("aria-pressed",P.focus);
}
$("#sws").onclick=e=>{const b=e.target.closest(".sw");if(!b)return;P.accent=+b.dataset.i;store.set("yan-prefs",P);applyPrefs()};
$("#bFocus").onclick=()=>{P.focus=!P.focus;store.set("yan-prefs",P);applyPrefs();toast(P.focus?"Mode fokus aktif":"Mode fokus mati")};
applyPrefs();

/* confirm */
function ask(msg){return new Promise(res=>{const d=$("#dC");$("#dCm").textContent=msg;const op=document.activeElement;
 const done=v=>{d.close();$("#cOk").onclick=$("#cNo").onclick=null;op&&op.focus();res(v)};
 $("#cOk").onclick=()=>done(true);$("#cNo").onclick=()=>done(false);d.oncancel=e=>{e.preventDefault();done(false)};d.showModal();$("#cNo").focus()})}
$("#bReset").onclick=async()=>{if(await ask("Kembalikan aksen dan mode fokus ke pengaturan awal?")){store.del("yan-prefs");P.accent=0;P.focus=false;applyPrefs();toast("Pengaturan dikembalikan")}};

/* dialogs */
let opener=null;
function openD(d,btn){opener=btn||document.activeElement;d.showModal()}
$$("dialog").forEach(d=>{d.addEventListener("close",()=>{if(d.id!=="dC"&&opener){opener.focus()}});
 d.addEventListener("click",e=>{if(e.target===d&&d.id!=="dC")d.close()});
 $$("[data-x]",d).forEach(b=>b.onclick=()=>d.close())});

/* facts */
let lastF=-1;$("#bFact").onclick=()=>{let i;do{i=Math.floor(Math.random()*FACTS.length)}while(i===lastF&&FACTS.length>1);lastF=i;$("#factOut").textContent=FACTS[i]};

/* daftar */
function list(id,arr){$(id).innerHTML=arr.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}
list("#skills",SKILLS);list("#learn",LEARNING);
/* projects */
let cat="Semua";const cats=["Semua",...new Set(PROJECTS.map(p=>p.cat))];
function renderFlt(){$("#flt").innerHTML=cats.map(c=>`<button class="btn sm" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("")}
function renderCards(){
 const q=$("#q").value.trim().toLowerCase();
 const r=PROJECTS.map((p,i)=>({p,i})).filter(({p})=>(cat==="Semua"||p.cat===cat)&&(!q||(p.name+" "+p.desc+" "+(p.domain||"")+" "+p.tech.join(" ")).toLowerCase().includes(q)));
 $("#cards").innerHTML=PROJECTS.length===0?`<div class="empty span2"><i data-lucide="folder-open"></i><b>Belum ada proyek</b><span>Proyek akan segera ditambahkan.</span></div>`:r.length?r.map(({p,i})=>`<button class="g card tilt rv" data-i="${i}" aria-label="Buka detail ${esc(p.name)}"><div class="cat"><span>${p.cat}</span><i data-lucide="arrow-up-right"></i></div><h3>${esc(p.name)}</h3>${p.domain?`<p class="dom"><i data-lucide="globe"></i>${esc(p.domain)}</p>`:""}<p class="mut">${esc(p.desc)}</p><div class="row">${p.tech.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div></button>`).join(""):`<div class="empty" style="grid-column:1/-1"><i data-lucide="search-x"></i><b>Proyek tidak ditemukan</b><span>Coba kata kunci lain atau pilih kategori Semua.</span><button class="btn sm" id="clr">Hapus pencarian</button></div>`;
 ic();watch();tilt();
}
$("#flt").onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;renderFlt();renderCards()};
$("#q").oninput=renderCards;
$("#cards").onclick=e=>{if(e.target.closest("#clr")){$("#q").value="";cat="Semua";renderFlt();renderCards();return}
 const c=e.target.closest(".card");if(!c)return;const p=PROJECTS[+c.dataset.i];
 $("#dPt").textContent=p.name;
 $("#dPb").innerHTML=`<span class="chip" style="justify-self:start">${p.cat}</span>${p.domain?`<p class="dom"><i data-lucide="globe"></i>${esc(p.domain)}</p>`:""}<p>${esc(p.desc)}</p><div class="row">${p.tech.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>`+(p.url?`<a class="btn pri" style="justify-self:start" href="${esc(p.url)}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Buka ${esc(p.domain||"website")}</a>`:`<p class="mut">Alamat website belum tersedia.</p>`);
 ic();openD($("#dP"),c)};

/* reveal + tilt */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12});
function watch(){$$(".rv:not(.on)").forEach(el=>io.observe(el))}
function tilt(){$$(".tilt:not([data-t])").forEach(el=>{el.dataset.t=1;
 el.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty("--mx",x*100+"%");el.style.setProperty("--my",y*100+"%");
  if(!reduce&&!document.body.classList.contains("focus"))el.style.transform=`perspective(900px) rotateX(${(.5-y)*3}deg) rotateY(${(x-.5)*3}deg)`});
 el.addEventListener("pointerleave",()=>{el.style.transform=""})})}

/* certs */
function renderCerts(){
 $("#certs").innerHTML=CERTS.map((c,i)=>{const meta=[["Judul",c.t],["Pemberi penghargaan",c.o],["Tahun",c.y]].filter(m=>m[1]);
 return `<div class="g pad rv"><div class="sub"><i data-lucide="award"></i>${esc(c.slot)}</div>
 <button class="thumb ${c.src?"has":""}" data-z="${i}" ${c.src?"":"disabled"} aria-label="${c.src?"Perbesar foto "+esc(c.slot):esc(c.slot)+": foto belum tersedia"}">${c.src?`<img src="${esc(c.src)}" alt="Foto ${esc(c.slot)}" loading="lazy">`:`<span><i data-lucide="image"></i><b>Foto belum tersedia</b></span>`}</button>
 ${meta.length?`<dl class="meta">${meta.map(m=>`<dt>${m[0]}</dt><dd>${esc(m[1])}</dd>`).join("")}</dl>`:""}</div>`}).join("");ic();watch()}
$("#certs").addEventListener("click",e=>{const z=e.target.closest("[data-z]");if(!z||z.disabled)return;const c=CERTS[+z.dataset.z];$("#dZt").textContent=c.t||c.slot;$("#dZi").src=c.src;$("#dZi").alt="Foto "+c.slot;openD($("#dZ"),z)});

/* contact */
function renderContact(){
 $("#emTxt").textContent="Pilih cara yang paling nyaman untukmu.";
 const l=[];
 if(CONTACT.email){l.push(`<button class="btn lk" id="cpy"><i data-lucide="copy"></i>Salin email<small>${esc(CONTACT.email)}</small></button>`);l.push(`<a class="btn lk" href="mailto:${esc(CONTACT.email)}"><i data-lucide="mail"></i>Kirim email<small>Gmail</small></a>`)}
 CONTACT.socials.filter(s=>s.url).forEach(s=>l.push(`<a class="btn lk" href="${esc(s.url)}" target="_blank" rel="noopener"><i data-lucide="${s.icon||"link"}"></i>${esc(s.label)}<small>${esc(s.handle||"")}</small></a>`));
 $("#links").innerHTML=l.length?l.join(""):`<div class="empty"><i data-lucide="link-2-off"></i><b>Tautan belum tersedia</b></div>`;ic()}
function renderDonasi(){const d=DONASI;
 $("#donasi").innerHTML=d.src?`<div class="don"><button class="thumb has qr" id="qrB" aria-label="Perbesar QR donasi"><img src="${esc(d.src)}" alt="${esc(d.alt)}" loading="lazy"></button><div><div class="sub"><i data-lucide="heart-handshake"></i>${esc(d.title)}</div><p>${esc(d.text)}</p><p class="mut" style="margin-top:.6rem">${esc(d.note)}</p><button class="btn pri sm" id="qrZ" style="margin-top:1rem"><i data-lucide="scan-line"></i>Perbesar QR</button></div></div>`:`<div class="empty"><i data-lucide="image"></i><b>QR donasi belum tersedia</b></div>`;ic();watch()}
$("#donasi").addEventListener("click",e=>{const b=e.target.closest("#qrB,#qrZ");if(!b)return;$("#dZt").textContent=DONASI.title;$("#dZi").src=DONASI.src;$("#dZi").alt=DONASI.alt;openD($("#dZ"),b)});
$("#links").addEventListener("click",async e=>{if(!e.target.closest("#cpy,#cpy2"))return;
 if(!CONTACT.email){toast("Gagal: email belum tersedia");return}
 try{await navigator.clipboard.writeText(CONTACT.email);toast("Email disalin")}catch(x){toast("Gagal menyalin. Salin manual dari teks di atas.")}});
$("#cf").onsubmit=e=>{e.preventDefault();
 const n=$("#cn").value.trim(),m=$("#ce").value.trim(),t=$("#cm").value.trim();
 const re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 $("#cnE").textContent=n?"":"Nama wajib diisi.";
 $("#ceE").textContent=!m?"Email wajib diisi.":re.test(m)?"":"Format email belum benar, contoh: nama@contoh.com.";
 $("#cmE").textContent=t.length>=10?"":"Pesan minimal 10 karakter.";
 const ok=n&&re.test(m)&&t.length>=10;const cs=$("#cs");
 if(!ok){cs.textContent="Ada isian yang perlu diperbaiki.";cs.style.color="#ff9b8f";return}

 if(!CONTACT.email){cs.style.color="#ff9b8f";cs.textContent="Pengiriman lewat email belum diaktifkan. Pesanmu belum dikirim.";return}
 cs.style.color="";cs.textContent="Membuka aplikasi email. Pesan baru terkirim setelah kamu menekan kirim di sana.";
 location.href="mailto:"+CONTACT.email+"?subject="+encodeURIComponent("Pesan dari portfolio: "+n)+"&body="+encodeURIComponent(t+"\n\n"+n+" ("+m+")")};

/* timer */
let tI=null,tEnd=0,tLeft=25*60,tTot=25*60;
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function tDraw(){$("#tmOut").textContent=fmt(tLeft);$("#tmBar").style.transform=`scaleX(${1-tLeft/tTot})`}
function tBtn(run){$("#tmGo").innerHTML=`<i data-lucide="${run?"pause":"play"}"></i><span>${run?"Jeda":"Mulai"}</span>`;ic()}
$("#tmDur").onchange=()=>{if(tI)return;tTot=tLeft=+$("#tmDur").value*60;tDraw()};
$("#tmGo").onclick=()=>{
 if(tI){clearInterval(tI);tI=null;tBtn(false);$("#tmMsg").textContent="Dijeda.";return}
 if(tLeft<=0)tLeft=tTot;tEnd=Date.now()+tLeft*1000;$("#tmMsg").textContent="Fokus berjalan.";$("#tmDur").disabled=true;
 tI=setInterval(()=>{tLeft=Math.max(0,Math.round((tEnd-Date.now())/1000));tDraw();if(tLeft<=0){clearInterval(tI);tI=null;tBtn(false);$("#tmDur").disabled=false;$("#tmMsg").textContent="Waktu habis. Istirahat sebentar.";toast("Sesi fokus selesai")}},500);tBtn(true)};
$("#tmRs").onclick=()=>{clearInterval(tI);tI=null;tTot=tLeft=+$("#tmDur").value*60;$("#tmDur").disabled=false;tDraw();tBtn(false);$("#tmMsg").textContent="Timer direset."};
tDraw();

/* soundtrack */
let ac=null,sI=null,on=false;
function chord(){const t=TRACKS[+$("#trSel").value];chord.i=((chord.i??-1)+1)%t.length;const now=ac.currentTime;
 t[chord.i].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.05,now+1.2);g.gain.linearRampToValueAtTime(0,now+4);o.connect(g).connect(ac.destination);o.start(now);o.stop(now+4.1)})}
$("#trGo").onclick=async()=>{
 const b=$("#trGo");
 if(on){clearInterval(sI);on=false;b.setAttribute("aria-pressed","false");b.innerHTML='<i data-lucide="play"></i><span>Putar</span>';$("#trMsg").textContent="Dijeda.";ic();return}
 try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();await ac.resume();chord();sI=setInterval(chord,3500);on=true;b.setAttribute("aria-pressed","true");b.innerHTML='<i data-lucide="pause"></i><span>Jeda</span>';$("#trMsg").textContent="Sedang diputar.";ic()}
 catch(e){$("#trMsg").textContent="Audio tidak bisa diputar di browser ini."}};

/* quiz */
let qi=-1,qd=false;
function quiz(){qi=(qi+1)%QUIZ.length;qd=false;const q=QUIZ[qi];$("#qQ").textContent=q.q;$("#qF").textContent="";$("#qO").innerHTML=q.o.map((o,i)=>`<button class="btn" data-i="${i}"><code>${esc(o)}</code></button>`).join("")}
$("#qO").onclick=e=>{const b=e.target.closest("button");if(!b||qd)return;qd=true;const q=QUIZ[qi],i=+b.dataset.i;
 $$("#qO .btn").forEach(x=>{if(+x.dataset.i===q.a)x.classList.add("ok")});
 if(i===q.a)$("#qF").textContent="Benar. Lanjut ke soal lain.";else{b.classList.add("no");$("#qF").textContent="Belum tepat. Jawaban yang benar sudah ditandai hijau."}};
$("#qN").onclick=quiz;quiz();

/* reflex game */
let gs="idle",gT=0,gW=null;const pad=$("#gPad");
function scores(){const s=store.get("yan-scores",[]);$("#gSc").innerHTML=s.length?`<ol class="sc">${s.map(x=>`<li>${x} ms</li>`).join("")}</ol>`:`<div class="empty" style="margin-top:.6rem;padding:.8rem 1rem">Belum ada skor.</div>`}
function gStart(){if(gs==="wait"||gs==="go")return;gs="wait";pad.className="padg wait";pad.textContent="Tunggu hijau…";gW=setTimeout(()=>{gs="go";pad.className="padg go";pad.textContent="Sekarang!";gT=performance.now()},1200+Math.random()*2500)}
function gHit(){
 if(gs==="wait"){clearTimeout(gW);gs="idle";pad.className="padg bad";pad.textContent="Terlalu cepat. Tekan Mulai lagi."}
 else if(gs==="go"){const ms=Math.round(performance.now()-gT);gs="idle";pad.className="padg";pad.textContent=ms+" ms";const s=store.get("yan-scores",[]);s.push(ms);s.sort((a,b)=>a-b);store.set("yan-scores",s.slice(0,5));scores()}
 else gStart()}
pad.onclick=gHit;$("#gGo").onclick=()=>{gStart();pad.focus()};
$("#gClr").onclick=async()=>{if(!store.get("yan-scores",[]).length){toast("Belum ada skor untuk dihapus");return}if(await ask("Hapus semua skor refleks di perangkat ini?")){store.del("yan-scores");scores();toast("Skor dihapus")}};
scores();

/* easter egg */
let eg=0;$("#egg").onclick=()=>{eg++;toast(eg%2?"Hello, World! Selamat ngoding.":"while(true){ coding(); istirahat(); }")};

renderFlt();renderCards();renderCerts();renderContact();renderDonasi();watch();tilt();ic();

/* intro (sekitar 8 detik, bisa dilewati) */
(function(){const it=$("#intro"),b=document.body,blk=$$("header.top,main,nav.mb,footer");
 if(!it)return b.classList.add("ready");
 if(reduce){it.remove();return b.classList.add("ready")}
 blk.forEach(e=>e.inert=true);
 const T=[],at=(ms,f)=>T.push(setTimeout(f,ms));let done=false,ty;
 const code='const nama = "Yan";\nconst hobi = ["coding", "Epep"];\nconsole.log("Halo!");';
 const pre=$("#typed"),pct=$("#pct"),t0=performance.now(),TOTAL=7000;let ci=0;
 const tick=setInterval(()=>{pct.textContent=Math.min(100,Math.round((performance.now()-t0)/TOTAL*100))+"%"},100);
 const type=()=>{ty=setInterval(()=>{pre.textContent=code.slice(0,++ci);if(ci>=code.length)clearInterval(ty)},1700/code.length)};
 const fin=()=>{if(done)return;done=true;T.forEach(clearTimeout);clearInterval(tick);clearInterval(ty);pct.textContent="100%";it.classList.add("out");blk.forEach(e=>e.inert=false);setTimeout(()=>b.classList.add("ready"),450);setTimeout(()=>it.remove(),1200)};
 at(1900,()=>it.dataset.s=2);at(3800,()=>{it.dataset.s=3;type()});at(5700,()=>it.dataset.s=4);at(TOTAL,fin);
 $("#skip").onclick=fin;$("#skip").focus({preventScroll:true})})();
