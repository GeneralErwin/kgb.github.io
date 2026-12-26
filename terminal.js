(() => {
"use strict";
if(document.getElementById("soviet-terminal-launch")) return;
const data=window.ARCHIVE_DATA||{};
const launch=document.createElement("button");launch.id="soviet-terminal-launch";launch.type="button";launch.className="terminal-launch";launch.textContent="▣ OPEN SOVIET TERMINAL";launch.setAttribute("aria-haspopup","dialog");
const nav=document.querySelector(".main-nav");(nav||document.body).appendChild(launch);
const modal=document.createElement("section");modal.className="terminal-modal";modal.id="soviet-terminal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Soviet-era archival terminal simulation");modal.hidden=true;
modal.innerHTML=`<div class="terminal-window"><div class="terminal-title"><span>SM COMPUTER FAMILY / ARCHIVE WORKSTATION</span><div><button type="button" data-sound>♪ SOUND: OFF</button><label>VOL <input data-volume type="range" min="0" max="100" value="24" aria-label="Terminal sound volume"></label><button type="button" data-close aria-label="Close terminal">×</button></div></div><div class="terminal-screen"><div class="terminal-boot" data-boot></div><div class="terminal-output" data-output aria-live="polite"></div><form class="terminal-form"><label for="terminal-command">ARCHIVE:\&gt;</label><input id="terminal-command" data-command autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"><button type="submit">ENTER</button></form></div><div class="terminal-footer"><span>LOCAL ARCHIVE EMULATOR · NO HOST COMMAND EXECUTION</span><span>SM-4-INSPIRED INTERFACE · NOT A HISTORICAL KGB OS</span></div></div>`;
document.body.appendChild(modal);
const $=s=>modal.querySelector(s),out=$("[data-output]"),input=$("[data-command]"),boot=$("[data-boot]");let history=[],hi=0,sound=false,ctx=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function beep(freq=720,duration=.035){if(!sound)return;try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=freq;g.gain.value=(Number($('[data-volume]').value)/100)*.035;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+duration);}catch(e){}}
function line(text,cls=''){const p=document.createElement('div');p.className='terminal-line '+cls;p.innerHTML=esc(text);out.appendChild(p);out.scrollTop=out.scrollHeight;}
function records(){return Object.entries(data).flatMap(([k,a])=>(Array.isArray(a)?a:[]).map(x=>({...x,_group:k})));}
const cases=()=>[...(data.cases||[])];
const help=['HELP                         list commands','DATE                         simulated workstation date','DIR                          list archive directories','ARCHIVE LIST                 list archive categories','PERSON SEARCH [NAME]         search the people database','CASE LIST                    list documented historical cases','MAP INDEX                    list historical map collections','DOSSIER OPEN [ID]            open a record by archive identifier','SYSTEM STATUS                show simulated hardware/status','SOUND ON | SOUND OFF         toggle optional synthesized tones','CLEAR                        clear terminal output','EXIT                         close terminal','DEMO LIST                    show clearly fictional test records'];
function run(raw){const cmd=raw.trim(),u=cmd.toUpperCase();if(!cmd)return;
 line('ARCHIVE:\\> '+cmd,'command');
 if(u==='HELP'){help.forEach(x=>line(x));return;}
 if(u==='DATE'){line('SYSTEM DATE: 14 OCT 1987  /  SIMULATED REFERENCE DATE');return;}
 if(u==='DIR'){['AGENCIES/','PEOPLE/','CASES/','REPRESSION/','MAPS/','SOURCES/','DEMO/'].forEach(x=>line(x));return;}
 if(u==='ARCHIVE LIST'){['AGENCIES — '+(data.agencies||[]).length+' records','PEOPLE — '+(data.people||[]).length+' records','CASES — '+(data.cases||[]).length+' records','REPRESSION — '+(data.abuses||[]).length+' records','MAPS — '+(data.maps||[]).length+' catalogues','SOURCES — '+(data.sources||[]).length+' references'].forEach(x=>line(x));return;}
 if(u==='CASE LIST'){cases().forEach(x=>line((x.id||'NO-ID')+'  '+x.name+'  '+(x.meta||'')));return;}
 if(u==='MAP INDEX'){(data.maps||[]).forEach(x=>line((x.id||'NO-ID')+'  '+x.name+' — '+x.period));return;}
 if(u.startsWith('PERSON SEARCH ')){const q=cmd.slice(13).trim().toLowerCase();if(!q){line('USAGE: PERSON SEARCH [NAME]','error');return;}const found=(data.people||[]).filter(x=>(x.name+' '+(x.role||'')+' '+(x.bio||'')).toLowerCase().includes(q));if(!found.length){line('NO MATCHING PERSON RECORD.','error');return;}found.forEach(x=>line((x.id||'PERSON')+'  '+x.name+' — '+x.role));return;}
 if(u.startsWith('DOSSIER OPEN ')){const id=cmd.slice(13).trim().toUpperCase();const found=records().find(x=>(x.id||'').toUpperCase()===id);if(!found){line('RECORD NOT FOUND. USE ARCHIVE LIST OR CASE LIST.','error');return;}line('['+found.id+'] '+found.name,'result');line(found.years||found.meta||found.period||found.role||'');line(found.bio||found.note||'');if(found.source)line('SOURCE: '+found.source);return;}
 if(u==='SYSTEM STATUS'){['PROCESSOR: SM-4 FAMILY / SIMULATED','MEMORY: 64 KB CORE / SIMULATED','STORAGE: ARCHIVE INDEX (BROWSER DATA)','NETWORK: DISCONNECTED','SECURITY: READ-ONLY LOCAL COMMAND SET','ARCHIVE DATA: '+records().length+' RECORDS','OPERATING ENVIRONMENT: WEBSITE EMULATION'].forEach(x=>line(x));return;}
 if(u==='SOUND ON'){sound=true;line('AUDIO SUBSYSTEM ENABLED.');beep(880);return;}if(u==='SOUND OFF'){sound=false;line('AUDIO SUBSYSTEM DISABLED.');return;}
 if(u==='DEMO LIST'){['DEMO-001  FICTIONAL / test archivist record','DEMO-002  FICTIONAL / test case index','DEMO-003  FICTIONAL / test map card'].forEach(x=>line(x));line('All DEMO records are invented interface examples, not historical people or events.');return;}
 if(u==='CLEAR'){out.replaceChildren();return;}if(u==='EXIT'){close();return;}
 line('BAD COMMAND OR UNKNOWN ARGUMENT. TYPE HELP.','error');
}
function open(){modal.hidden=false;document.body.classList.add('terminal-open');boot.textContent='';out.replaceChildren();const text=['SM-4 ARCHIVAL WORKSTATION  /  EMULATED INTERFACE','SOVIET COMPUTER FAMILY REFERENCE — NOT A KGB UNIVERSAL OS','BOOT ROM CHECK ............... OK','LOCAL ARCHIVE INDEX .......... READY','NETWORK INTERFACE ........... DISABLED','TYPE HELP FOR AVAILABLE COMMANDS',''];let i=0;const next=()=>{if(modal.hidden||i>=text.length){input.focus();return;}boot.textContent+=text[i++]+'\n';beep(520,.02);setTimeout(next,85);};next();}
function close(){modal.hidden=true;document.body.classList.remove('terminal-open');launch.focus();}
launch.addEventListener('click',open);$('[data-close]').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close();});
$('[data-sound]').addEventListener('click',()=>{sound=!sound;$('[data-sound]').textContent=sound?'♪ SOUND: ON':'♪ SOUND: OFF';if(sound)beep();});
$('.terminal-form').addEventListener('submit',e=>{e.preventDefault();const v=input.value;input.value='';if(v.trim()){history.push(v);hi=history.length;run(v);beep(760);}});
input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();if(hi>0)input.value=history[--hi]||'';}if(e.key==='ArrowDown'){e.preventDefault();if(hi<history.length-1)input.value=history[++hi];else{hi=history.length;input.value='';}}if(e.key==='Escape')close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close();});
})();
