/* Tag 21: sequential photo album, with three-strike country hints. */
(() => {
"use strict";
function normalize(s){return String(s??"").trim().toUpperCase().replace(/Ä/g,"AE").replace(/Ö/g,"OE").replace(/Ü/g,"UE").replace(/ẞ/g,"SS").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Z0-9]/g,"");}
function makeModel(pictures,draft,completed){
 const states=pictures.map((p,i)=>{const saved=draft?.[i];return {correct:!!completed||saved?.correct===true,wrong:Math.max(0,Math.min(3,Number(saved?.wrong)||0)),fallback:!!p.fallback&&saved?.fallback===true,guess:typeof saved?.guess==="string"?normalize(saved.guess):""};});
 // A corrupt or stale draft must not unlock an unearned photo.
 if(!completed){let locked=false;states.forEach(s=>{if(locked)s.correct=false;if(!s.correct)locked=true;});}
 const answer=i=>states[i].fallback?pictures[i].fallback:pictures[i].answer;
 const unlocked=i=>i===0||states.slice(0,i).every(s=>s.correct);
 const done=()=>states.every(s=>s.correct);
 function attempt(i,value){
  const s=states[i],guess=normalize(value);
  if(!unlocked(i)||s.correct||guess.length!==normalize(answer(i)).length)return "ignored";
  if(guess===normalize(answer(i))){s.correct=true;s.guess=guess;return "correct";}
  if(pictures[i].fallback&&!s.fallback){s.wrong++;if(s.wrong>=3){s.fallback=true;s.guess="";return "fallback";}}
  s.guess=guess;return "wrong";
 }
 return {states,answer,unlocked,done,attempt};
}
function mount(root,config,options){
 root.replaceChildren();
 const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 let draft=null;try{draft=JSON.parse(localStorage.getItem(options.storageKey)||"null");}catch{}
 const model=makeModel(config.pictures,draft,options.completed);
 const save=()=>{try{localStorage.setItem(options.storageKey,JSON.stringify(model.states));}catch{}};
 const hint=node("p","mm-hint","Erkennst du die Orte dieser Erinnerungen?");
 const album=node("div","mm-album mm-sequential"),status=node("p","mm-status");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 let reported=!!options.completed,disposed=false;
 const timers=new Set();
 const later=(fn,ms)=>{const t=setTimeout(()=>{timers.delete(t);if(!disposed)fn();},ms);timers.add(t);return t;};
 const rows=config.pictures.map((p,i)=>{
  const row=node("section","mm-row"),intro=p.intro?node("p","mm-intro",p.intro):null;
  if(intro)album.append(intro);
  const label=node("h3","mm-label","ERINNERUNG "+String(i+1).padStart(2,"0"));
  const photo=node("div","mm-photo"),img=node("img","mm-img");img.src=p.image;img.alt="Erinnerung "+(i+1);img.draggable=false;
  const lock=node("div","mm-lock","Noch verschlossen");photo.append(img,lock);
  const fields=node("div","mm-fields"),countryHint=node("p","mm-country-hint","Okay, ich sehe, dir sind unsere Erinnerungen nichts wert. Ich mach es dir einfach, tippe einfach das richtige Land ein!");
  const form=node("form","mm-form"),cells=node("div","mm-cells");cells.setAttribute("role","group");cells.setAttribute("aria-label","Lösungswort Bild "+(i+1));
  const check=node("button","mm-check","Prüfen");check.type="submit";
  const feedback=node("p","mm-feedback");feedback.setAttribute("aria-live","polite");
  form.append(cells,check);fields.append(countryHint,form,feedback);row.append(label,photo,fields);album.append(row);
  const item={p,i,row,intro,photo,lock,fields,countryHint,form,cells,check,feedback,boxes:[],lastAttempt:null,flashTimer:null,transitioning:false};
  form.addEventListener("submit",e=>{e.preventDefault();evaluate(item);});
  return item;
 });
 function flash(item){item.photo.classList.remove("mm-flash");void item.photo.offsetWidth;item.photo.classList.add("mm-flash");if(item.flashTimer){clearTimeout(item.flashTimer);timers.delete(item.flashTimer);}item.flashTimer=later(()=>item.photo.classList.remove("mm-flash"),650);}
 function buildCells(item){
  item.cells.replaceChildren();item.boxes=[];item.lastAttempt=null;
  const answer=model.answer(item.i),state=model.states[item.i];
  const parts=answer.trim().split(/\s+/).map(normalize);
  for(const word of parts){
   const group=node("div","mm-word");
   for(let j=0;j<word.length;j++){
    const idx=item.boxes.length,field=node("input","mm-cell");field.type="text";field.maxLength=1;field.autocomplete="off";field.spellcheck=false;field.setAttribute("autocapitalize","characters");field.setAttribute("aria-label","Buchstabe "+(idx+1));
    field.addEventListener("input",()=>{const clean=normalize(field.value);field.value=clean.slice(0,1);if(field.value&&item.boxes[idx+1])item.boxes[idx+1].focus();changed(item);});
    field.addEventListener("paste",e=>{e.preventDefault();const clean=normalize(e.clipboardData?.getData("text")||"");for(let k=0;k<clean.length&&idx+k<item.boxes.length;k++)item.boxes[idx+k].value=clean[k];item.boxes[Math.min(idx+clean.length,item.boxes.length-1)]?.focus();changed(item);});
    field.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!field.value&&idx>0){e.preventDefault();item.boxes[idx-1].value="";item.boxes[idx-1].focus();changed(item);}else if(e.key==="ArrowLeft"&&idx>0){e.preventDefault();item.boxes[idx-1].focus();}else if(e.key==="ArrowRight"&&idx+1<item.boxes.length){e.preventDefault();item.boxes[idx+1].focus();}});
    field.addEventListener("focus",()=>field.select());group.append(field);item.boxes.push(field);
   }item.cells.append(group);
  }
  const current=state.correct?normalize(answer):state.guess;
  item.boxes.forEach((f,j)=>{f.value=current[j]||"";});
 }
 function changed(item){
  const s=model.states[item.i];if(s.correct||!model.unlocked(item.i)||item.transitioning)return;
  item.row.classList.remove("mm-wrong");item.feedback.textContent="";
  s.guess=item.boxes.map(f=>f.value).join("");save();
  if(item.boxes.every(f=>f.value))evaluate(item);else item.lastAttempt=null;
 }
 function evaluate(item){
  if(item.transitioning||!item.boxes.every(f=>f.value))return;
  const guess=item.boxes.map(f=>f.value).join("");
  if(guess===item.lastAttempt)return;
  const outcome=model.attempt(item.i,guess);if(outcome==="ignored")return;
  item.lastAttempt=guess;
  if(outcome==="correct"){
   item.feedback.textContent="Richtig.";item.row.classList.remove("mm-wrong");save();paint();
   const next=rows[item.i+1];if(next){next.row.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"});}
  }else{
   item.row.classList.add("mm-wrong");item.feedback.textContent="Noch nicht ganz.";flash(item);save();
   if(outcome==="fallback"){
    item.transitioning=true;item.boxes.forEach(f=>f.disabled=true);item.check.disabled=true;
    later(()=>{item.transitioning=false;item.row.classList.remove("mm-wrong");item.feedback.textContent="";buildCells(item);paint();item.boxes[0]?.focus();},650);
   }
  }
 }
 function paint(){
  const count=model.states.filter(s=>s.correct).length;
  rows.forEach(item=>{const s=model.states[item.i],open=model.unlocked(item.i);
   item.row.classList.toggle("mm-locked",!open);item.row.classList.toggle("mm-correct",s.correct);
   item.lock.hidden=open;item.fields.hidden=!open;item.countryHint.hidden=!s.fallback;
   if(item.intro)item.intro.classList.toggle("mm-intro-locked",!open);
   item.boxes.forEach(f=>{f.disabled=!open||item.transitioning;f.readOnly=s.correct;});
   item.check.disabled=!open||s.correct||item.transitioning;item.check.textContent=s.correct?"✓":"Prüfen";
   if(s.correct)item.feedback.textContent="Richtig.";
  });
  album.classList.toggle("mm-solved",model.done());status.textContent=count+" / "+rows.length+" Erinnerungen erkannt";
  if(model.done()&&!reported){reported=true;save();options.onSolved();}
 }
 rows.forEach(buildCells);root.append(hint,album,status);paint();
 return ()=>{disposed=true;timers.forEach(clearTimeout);root.replaceChildren();};
}
window.MendelMemories={mount,makeModel,normalize};
})();