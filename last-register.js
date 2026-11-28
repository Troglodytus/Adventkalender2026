/* Tag 24: manual collection and book cipher. No plaintext destination in configuration. */
(() => {
"use strict";
const makeModel=function makeModel(config){
 const norm=s=>String(s??"").toUpperCase().replace(/Ä/g,"AE").replace(/Ö/g,"OE").replace(/Ü/g,"UE").replace(/ẞ/g,"SS").replace(/[^A-Z0-9]/g,"");
 const groupNumber=s=>({I:1,II:2,III:3,IV:4,V:5,VI:6})[norm(s)]||Number(norm(s));
 const readers=config.libraryCard.loans.filter(l=>l.due.endsWith(String(config.year))).sort((a,b)=>{const date=s=>s.split(".").reverse().join("");return date(a.due).localeCompare(date(b.due));});
 const registers=readers.map((r,i)=>({reader:r.reader,group:r.group,days:Array.from({length:i===0?13:10},(_,j)=>j+(i===0?1:14)),key:[Number(r.reader.match(/\d+$/)[0]),groupNumber(r.group)]}));
 const letter=(s,pos)=>norm(s)[pos-1]||"";
 const expected=registers.map(r=>r.days.map((d,i)=>letter(config.days[d].fragment,r.key[i%2])).join("")).join("");
 function credentials(r,reader,group){return norm(reader)===norm(r.reader)&&groupNumber(group)===groupNumber(r.group);}
 function validFragment(d,s){return norm(s)===norm(config.days[d].fragment);}
 function extract(reg,words){return reg.days.map((d,i)=>letter(words[d],reg.key[i%2])).join("");}
 function verify(values,message){return registers.every((r,i)=>credentials(r,values[i].reader,values[i].group)&&r.days.every(d=>validFragment(d,values[i].words[d])))&&norm(message)===expected;}
 return {registers,expected,norm,letter,credentials,validFragment,extract,verify};
};
function mount(root,config,options){
 root.replaceChildren();
 const model=makeModel(config),node=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n;};
 const input=(label,placeholder)=>{const n=node("input","lr-input");n.type="text";n.autocomplete="off";n.spellcheck=false;n.setAttribute("aria-label",label);n.placeholder=placeholder||"";return n;};
 const button=(label,fn)=>{const b=node("button","lr-button",label);b.type="button";b.onclick=fn;return b;};
 const content=node("div","lr-content"),letter=node("div","lr-letter");
 letter.append(node("h3","","An die beiden letzten Leser"));
 ["Drei Leser hat dieses Buch gekannt. Einer gehört der Vergangenheit an, zwei schreiben seine Geschichte weiter. Was der eine beginnt, soll der andere vollenden.","Alles, was ich euch hinterlassen habe, findet seinen Platz in diesem Register.","Denn manche Geschichten enden nicht mit der letzten Seite eines Buches."].forEach(t=>letter.append(node("p","",t)));
 letter.append(node("p","lr-signature","J. M."));
 const grid=node("div","lr-grid"),rows=[];
 let draft=null;try{draft=JSON.parse(localStorage.getItem(options.storageKey)||"null");}catch{}
 model.registers.forEach((reg,i)=>{
  const panel=node("section","lr-panel");panel.append(node("h3","","Leser "+(i===0?"A":"B")));
  const credentials=node("div","lr-credentials");
  const reader=input("Leser "+(i===0?"A":"B")+" – Lesernummer","Lesernummer"),group=input("Leser "+(i===0?"A":"B")+" – Lesergruppe","Lesergruppe");
  reader.value=draft?.registers?.[i]?.reader||"";group.value=draft?.registers?.[i]?.group||"";
  for(const [label,field] of [["Lesernummer",reader],["Lesergruppe",group]]){const wrap=node("label","lr-field");wrap.append(node("span","",label),field);credentials.append(wrap);}
  const status=node("p","lr-credentials-status");status.setAttribute("aria-live","polite");panel.append(credentials,status);
  const table=node("div","lr-rows"),header=node("div","lr-row lr-head");header.append(node("span","","Tag"),node("span","","Fragment"),node("span","","Letter"));table.append(header);
  const words=reg.days.map(d=>{const row=node("div","lr-row"),field=input("Fragment Tag "+d),out=node("span","lr-letter-box","·");field.value=draft?.registers?.[i]?.words?.[d]||"";row.append(node("span","lr-day",String(d).padStart(2,"0")),field,out);table.append(row);return {d,field,out};});
  const extracted=node("p","lr-extracted");panel.append(table,extracted);grid.append(panel);rows.push({reg,reader,group,status,words,extracted});
 });
 const final=node("section","lr-final");final.append(node("p","eyebrow","Das letzte Vermächtnis"));
 const finalInput=input("Lösungswort – letzte Nachricht","Die entschlüsselte Nachricht");finalInput.value=draft?.message||"";
 const feedback=node("p","lr-feedback");feedback.setAttribute("role","status");
 const verifyBtn=button("Register abschließen",check);
 final.append(finalInput,verifyBtn,feedback);
 content.append(letter,grid,final);root.append(content);
 function values(){return rows.map(r=>({reader:r.reader.value,group:r.group.value,words:Object.fromEntries(r.words.map(w=>[w.d,w.field.value]))}));}
 function save(){try{localStorage.setItem(options.storageKey,JSON.stringify({registers:values(),message:finalInput.value}));}catch{}}
 function paint(){
  rows.forEach(r=>{const ok=model.credentials(r.reg,r.reader.value,r.group.value);r.status.textContent=ok?"Leser erkannt.":r.reader.value&&r.group.value?"Leserdaten prüfen.":"";r.status.classList.toggle("lr-ok",ok);
   r.words.forEach((w,i)=>{const value=model.norm(w.field.value),correct=model.validFragment(w.d,value);w.field.classList.toggle("lr-correct",correct);w.field.setAttribute("aria-invalid",String(!!value&&!correct));w.out.textContent=ok&&correct?model.letter(value,r.reg.key[i%2]):"·";});
   r.extracted.textContent=r.words.map(w=>w.out.textContent).join("");
  });feedback.textContent="";save();
 }
 function check(){if(!model.verify(values(),finalInput.value)){feedback.textContent="Das Register ist noch nicht vollständig oder die letzte Nachricht stimmt nicht.";return;}save();options.onSolved();reveal();}
 function reveal(){
  if(root.querySelector(".lr-gift"))return;
  rows.forEach(r=>[r.reader,r.group,...r.words.map(w=>w.field)].forEach(f=>f.readOnly=true));
  finalInput.readOnly=true;verifyBtn.disabled=true;verifyBtn.textContent="Register abgeschlossen";
  feedback.textContent="Richtig.";feedback.classList.add("lr-success");
  const gift=node("section","lr-gift");
  const img=node("img","lr-gift-photo");img.src="./sunset2026.jpg";img.alt="Eine gemeinsame Erinnerung";
  const message=node("div","lr-gift-message");
  message.append(node("h3","","Gutschein für eine Reise nach London."),node("p","","Zeit, dass wir das nachholen und die schlechten Erinnerungen von der letzten Beinahe-Reise in gute Erinnerungen umwandeln."),node("p","lr-gift-love","Frohe Weihnachten, ich liebe dich"));
  gift.append(img,message);root.append(gift);
  if(!options.completed)gift.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"});
 }
 rows.forEach(r=>[r.reader,r.group,...r.words.map(w=>w.field)].forEach(f=>f.addEventListener("input",paint)));
 finalInput.addEventListener("input",()=>{feedback.textContent="";save();});finalInput.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();check();}});
 paint();if(options.completed)reveal();
 return ()=>root.replaceChildren();
}
window.MendelLastRegister={mount,makeModel};
})();