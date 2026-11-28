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
 ["Drei Leser hat dieses Buch gekannt. Einer gehört der Vergangenheit an, zwei schreiben seine Geschichte weiter.","Alles, was ich euch hinterlassen habe, findet seinen Platz in diesen beiden Registern.","Die Nummer weist zur ersten Letter, die Gruppe zur zweiten. So wechselt von einem Fundstück zum nächsten, wie auch die Leser dieses Buches einander ablösten.","Den Vorrang hat, wessen Entlehnung zuerst endete.","Was der eine beginnt, soll der andere vollenden.","Denn manche Geschichten enden nicht mit der letzten Seite eines Buches."].forEach(t=>letter.append(node("p","",t)));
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
  const target=model.expected.slice(-6),city=target.charAt(0)+target.slice(1).toLowerCase(),year=config.year+1;
  const paper=node("div","lr-reveal");paper.append(node("p","eyebrow","24. Dezember "+config.year),node("p","lr-reveal-intro","Das letzte Kapitel ist noch nicht geschrieben."),node("h2","lr-destination",city+" "+year),node("p","lr-two","Für uns zwei."));
  const art=node("div","lr-art");art.setAttribute("aria-hidden","true");art.innerHTML='<svg viewBox="0 0 640 180" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lrsky" x2="0" y2="1"><stop stop-color="#ead3a5"/><stop offset="1" stop-color="#f8ebce"/></linearGradient></defs><rect width="640" height="180" fill="url(#lrsky)"/><circle cx="465" cy="50" r="32" fill="#d2a96a" opacity=".65"/><path d="M0 128H640V180H0Z" fill="#7e9690"/><path d="M0 145Q100 135 200 146T400 146T640 144M0 163Q120 153 240 162T480 162T640 160" fill="none" stroke="#dacdab" stroke-width="2" opacity=".7"/><g fill="#4a5144"><path d="M12 128V84H32V70H49V128H63V92H93V77H111V128H124V94H150V128H165V82H180V65H199V128H211V97H241V128H254V78H280V128H291V60H304V128H318V70H342V128H353V93H373V128H386V80H412V128H430V88H454V128H468V78H494V128H509V93H536V128H548V75H566V128H582V88H612V128H640V140H0Z"/><path d="M288 65V40H294L297 13L301 40H307V65Z"/><path d="M286 65H309V128H286Z"/></g><circle cx="297.5" cy="78" r="8" fill="#efdbab"/><path d="M298 72V78L303 81" fill="none" stroke="#514636" stroke-width="1.5"/><path d="M50 136H590M80 137Q120 104 160 137M160 137Q200 104 240 137M240 137Q280 104 320 137M320 137Q360 104 400 137M400 137Q440 104 480 137M480 137Q520 104 560 137" fill="none" stroke="#5d6252" stroke-width="4"/></svg>';paper.append(art);
  const tickets=node("div","lr-tickets");model.registers.forEach((r,i)=>{const ticket=node("div","lr-ticket");ticket.append(node("span","eyebrow","PASSAGIER "+(i===0?"I":"II")),node("strong","",r.reader),node("p","","WIEN – "+target),node("strong","",String(year)));tickets.append(ticket);});
  paper.append(tickets,node("p","lr-quote","Denn Erinnerung verbindet und zwiefach jede Erinnerung in Liebe."));root.replaceChildren(paper);
 }
 rows.forEach(r=>[r.reader,r.group,...r.words.map(w=>w.field)].forEach(f=>f.addEventListener("input",paint)));
 finalInput.addEventListener("input",()=>{feedback.textContent="";save();});finalInput.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();check();}});
 if(options.completed)reveal();else paint();
 return ()=>root.replaceChildren();
}
window.MendelLastRegister={mount,makeModel};
})();