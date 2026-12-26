const stage=document.querySelector("#stage"),label=document.querySelector("#stage-name");
const slots=[...document.querySelectorAll(".hotbar button")];
function pick(i){const s=slots[i];slots.forEach(b=>b.setAttribute("aria-pressed",b===s));
stage.src=s.querySelector("img").src;stage.alt=label.textContent=s.getAttribute("aria-label");}
slots.forEach((s,i)=>s.addEventListener("click",()=>pick(i)));pick(0);
const dialog=document.querySelector("dialog"),big=dialog.querySelector("img");
document.addEventListener("keydown",e=>{if(!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[1-7]$/.test(e.key))pick(e.key-1);});
document.querySelectorAll(".open").forEach(b=>b.addEventListener("click",()=>{const img=b.querySelector("img");big.src=img.src;big.alt=img.alt;dialog.showModal();}));
dialog.addEventListener("click",e=>{if(e.target!==big)dialog.close();});
const copy=document.querySelector("#copy");
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("tnnxbr");copy.textContent="Discord copiado";}
catch{copy.textContent="Copie manualmente: tnnxbr";}});
document.querySelectorAll(".btn").forEach(b=>b.addEventListener("pointerdown",e=>{
const r=b.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";
s.style.left=e.clientX-r.left+"px";s.style.top=e.clientY-r.top+"px";b.append(s);setTimeout(()=>s.remove(),600);}));
