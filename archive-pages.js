(() => {
"use strict";
const data=window.ARCHIVE_DATA||{};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(item,key){
 const image=item.image?`<img class="archive-portrait" src="${esc(item.image)}" alt="Portrait of ${esc(item.name)}" loading="lazy" onerror="this.hidden=true">`:"";
 const meta=item.years||item.role||item.meta||"Historical record";
 const credit=item.credit?`<p class="image-credit">${esc(item.credit)}</p>`:"";
 const source=item.source?`<a class="source-citation" href="${esc(item.source)}" target="_blank" rel="noopener noreferrer">Source / further reading ↗</a>`:"";
 const tag=item.tag?`<span class="archive-tag">${esc(item.tag)}</span>`:"";
 return `<article class="archive-card">${image}<div class="archive-card-content">${tag}<div class="archive-meta">${esc(meta)}</div><h2>${esc(item.name)}</h2>${item.role&&item.years?`<p class="archive-role">${esc(item.role)}</p>`:""}<p>${esc(item.bio)}</p>${credit}${source}</div></article>`;
}
document.addEventListener("DOMContentLoaded",()=>{
 const list=document.querySelector("[data-archive-list]");if(!list)return;
 const key=list.dataset.archiveList,items=data[key]||[],input=document.querySelector("[data-archive-filter]"),count=document.querySelector("[data-result-count]");
 const draw=()=>{const q=(input?.value||"").trim().toLowerCase();const found=items.filter(x=>Object.values(x).join(" ").toLowerCase().includes(q));list.innerHTML=found.map(x=>card(x,key)).join("");if(count)count.textContent=`${found.length} of ${items.length} records`;};
 input?.addEventListener("input",draw);draw();
});
})();
