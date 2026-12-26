(() => {
"use strict";
const searchIndex=[
{title:"Historical overview",href:"history.html",text:"Origins, Soviet institutions, Cold War context, dissolution and legacy."},
{title:"Chronology: 1954–1991",href:"timeline.html",text:"A timeline of major institutional and political turning points."},
{title:"Reading room",href:"library.html",text:"Independent research, digital archives, reference works and documents."},
{title:"Chairmen of the KGB",href:"leadership.html",text:"Leadership directory, tenures, portraits and biographies."},
{title:"Documented people",href:"people.html",text:"Publicly documented officers, agents, defectors and witnesses."},
{title:"Cases and operations",href:"cases.html",text:"Historical case studies, Cold War crises and intelligence controversies."},
{title:"Repression and crimes",href:"repression.html",text:"Censorship, surveillance, political repression and institutional abuses."},
{title:"Research source catalogue",href:"sources.html",text:"Archives, declassified records, scholarly research and image credits."},
{title:"Visitor information",href:"login.html",text:"About this independent historical and fictional project."}
];
const archiveTargets={chairmen:"leadership.html",people:"people.html",cases:"cases.html",abuses:"repression.html",sources:"sources.html",agencies:"agencies.html",maps:"maps.html"};

function addText(parent,tag,text,className){const node=document.createElement(tag);node.textContent=text;if(className)node.className=className;parent.appendChild(node);return node;}
function renderSearch(query){
 const panel=document.getElementById("search-results"),list=document.getElementById("search-results-list"),summary=document.getElementById("search-summary");
 if(!panel||!list||!summary)return;
 const term=query.trim().toLocaleLowerCase();panel.hidden=false;list.replaceChildren();
 if(!term){summary.textContent="Enter a word or phrase to search the public archive.";return;}
 const all=[...searchIndex];if(window.ARCHIVE_DATA)Object.entries(archiveTargets).forEach(([key,href])=>(window.ARCHIVE_DATA[key]||[]).forEach(item=>all.push({title:item.name,href,text:[item.id,item.years,item.role,item.meta,item.bio,item.note].filter(Boolean).join(" ")})));const matches=all.filter(item=>(item.title+" "+item.text).toLocaleLowerCase().includes(term));
 summary.textContent=matches.length?matches.length+" result"+(matches.length===1?"":"s")+" for “"+query+"”":"No archive pages matched “"+query+"”.";
 matches.forEach(item=>{const row=document.createElement("li"),link=document.createElement("a");link.href=item.href;link.textContent=item.title;row.appendChild(link);addText(row,"p",item.text);list.appendChild(row);});
}
document.addEventListener("DOMContentLoaded",()=>{
 const year=String(new Date().getFullYear());document.querySelectorAll("[data-year]").forEach(node=>node.textContent=year);
 document.querySelectorAll("[data-current-date]").forEach(node=>node.textContent=new Intl.DateTimeFormat(undefined,{year:"numeric",month:"short",day:"2-digit"}).format(new Date()));
 const clock=document.querySelector("[data-clock]");const updateClock=()=>{if(clock)clock.textContent=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit"}).format(new Date());};updateClock();window.setInterval(updateClock,30000);
 const nav=document.querySelector(".nav-links");
 if(nav){const extra=[['Agencies','agencies.html'],['Maps','maps.html']];extra.forEach(([label,href])=>{if(!nav.querySelector(`a[href="${href}"]`)){const a=document.createElement('a');a.href=href;a.textContent=label;nav.appendChild(a);}});}
 const navToggle=document.querySelector(".nav-toggle"),navLinks=document.getElementById("nav-links");
 if(navToggle&&navLinks)navToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");navToggle.setAttribute("aria-expanded",String(open));});
 const searchForm=document.querySelector(".site-search"),searchInput=document.getElementById("site-search");
 if(searchForm&&searchInput){const query=new URLSearchParams(window.location.search).get("q");if(query!==null){searchInput.value=query;renderSearch(query);const panel=document.getElementById("search-results");if(panel)panel.scrollIntoView({block:"nearest"});}
 searchForm.addEventListener("submit",event=>{if(window.location.pathname.endsWith("/index.html")||window.location.pathname.endsWith("/")){event.preventDefault();const value=searchInput.value.trim(),url=new URL(window.location.href);if(value)url.searchParams.set("q",value);else url.searchParams.delete("q");window.history.replaceState({},"",url);renderSearch(value);}});}
 if(!document.getElementById('terminal-style')){const css=document.createElement('link');css.id='terminal-style';css.rel='stylesheet';css.href='terminal.css';document.head.appendChild(css);}
 const terminalScript=document.createElement('script');terminalScript.src='terminal.js';terminalScript.defer=true;document.body.appendChild(terminalScript);
 document.querySelectorAll("[data-filter-group]").forEach(group=>{const selector=group.getAttribute("data-filter-target");if(!selector)return;const cards=document.querySelectorAll(selector);group.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{const value=button.getAttribute("data-filter");group.querySelectorAll("[data-filter]").forEach(item=>item.classList.toggle("active",item===button));cards.forEach(card=>{card.hidden=value!=="all"&&card.getAttribute("data-category")!==value;});}));});
 document.addEventListener("keydown",event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){const input=document.getElementById("site-search");if(input){event.preventDefault();input.focus();input.select();}}});
});
})();