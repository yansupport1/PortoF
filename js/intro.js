/* intro.js — berdiri sendiri, tetap selesai walau config.js atau main.js error */
/* intro (sekitar 8 detik, bisa dilewati) */
(function(){const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;const it=$("#intro"),b=document.body,blk=$$("header.top,main,nav.mb,footer");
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
