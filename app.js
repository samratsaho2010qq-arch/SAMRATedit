const tools = [
  ["Photo Editing Studio","Crop, filters, layers and design","▧"],
  ["Video Editing Studio","Trim, clips, effects and export","▶"],
  ["Green Screen","Chroma key background tools","◉"],
  ["Audio Editing Studio","Cut, record and mix audio","♫"],
  ["Image Converter","JPG, PNG and WebP conversion","⇄"],
  ["PDF Tools","Images to PDF and PDF pages","▤"],
  ["Templates Studio","Ready-made editable designs","▦"],
  ["Notes Studio","Notes, folders and checklists","✎"],
  ["Project Backup","Backup and restore projects","↥"],
  ["Resource Library","Prompts, VN QR and resources","▣"],
  ["Extra Creative Tools","Logo, stickers, GIF and more","✧"],
  ["More Tools","Utilities and future additions","＋"]
];
const grid = document.getElementById("toolGrid");
const dialog = document.getElementById("infoDialog");
const title = document.getElementById("dialogTitle");
const body = document.getElementById("dialogText");
const main = document.querySelector("main");
const homeMarkup = main.innerHTML;
const NOTES_KEY = "samratedit_notes_v1";
let notes = loadNotes();

function loadNotes(){
  try { return JSON.parse(localStorage.getItem(NOTES_KEY) || "[]"); }
  catch { return []; }
}
function saveNotes(){
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}
function showInfo(name, message="This studio is planned and will be built in a later development step.") {
  title.textContent = name; body.textContent = message; dialog.showModal();
}
function render(list=tools){
  grid.innerHTML="";
  list.forEach(([name,desc,icon])=>{
    const b=document.createElement("button"); b.className="tool-card";
    const i=document.createElement("span"); i.className="tool-icon"; i.textContent=icon;
    const strong=document.createElement("b"); strong.textContent=name;
    const small=document.createElement("small"); small.textContent=desc;
    b.append(i,strong,small);
    b.addEventListener("click",()=> name==="Notes Studio" ? openNotes() : showInfo(name));
    grid.append(b);
  });
}
function setNav(page){
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
}
function openNotes(){
  setNav("notes");
  main.innerHTML = `
    <section class="page-head"><p class="eyebrow">YOUR IDEAS, SAVED ON THIS DEVICE</p><h1>Notes Studio</h1><p>Create quick notes and checklists. Notes are saved locally in this browser.</p></section>
    <section class="notes-editor">
      <input id="noteTitle" maxlength="100" placeholder="Note title">
      <textarea id="noteBody" rows="7" placeholder="Write your note here..."></textarea>
      <div class="note-actions"><button class="primary-btn" id="saveNote">Save Note</button><button class="soft-btn" id="newNote">Clear</button></div>
    </section>
    <div class="notes-list-head"><h2>My Notes</h2><span id="noteCount"></span></div>
    <div id="notesList" class="notes-list"></div>
    <button class="soft-btn back-home" id="backHome">← Back to Home</button>`;
  document.getElementById("saveNote").onclick=saveCurrentNote;
  document.getElementById("newNote").onclick=()=>{document.getElementById("noteTitle").value="";document.getElementById("noteBody").value="";};
  document.getElementById("backHome").onclick=restoreHome;
  renderNotes();
}
function saveCurrentNote(){
  const t=document.getElementById("noteTitle").value.trim();
  const b=document.getElementById("noteBody").value.trim();
  if(!t && !b){showInfo("Empty note","Please write a title or some note text first.");return;}
  notes.unshift({id:Date.now(),title:t||"Untitled note",body:b,updated:new Date().toISOString()});
  saveNotes(); document.getElementById("noteTitle").value="";document.getElementById("noteBody").value="";
  renderNotes();
}
function renderNotes(){
  const list=document.getElementById("notesList");
  if(!list)return;
  document.getElementById("noteCount").textContent=notes.length+" saved";
  list.innerHTML="";
  if(!notes.length){list.innerHTML='<p class="empty-state">No notes yet. Create your first note above.</p>';return;}
  notes.forEach(note=>{
    const card=document.createElement("article");card.className="note-card";
    const h=document.createElement("h3");h.textContent=note.title;
    const p=document.createElement("p");p.textContent=note.body;
    const date=document.createElement("small");date.textContent=new Date(note.updated).toLocaleString();
    const actions=document.createElement("div");actions.className="note-actions";
    const edit=document.createElement("button");edit.className="soft-btn";edit.textContent="Edit";
    edit.onclick=()=>{document.getElementById("noteTitle").value=note.title;document.getElementById("noteBody").value=note.body;notes=notes.filter(n=>n.id!==note.id);saveNotes();renderNotes();window.scrollTo({top:0,behavior:"smooth"});};
    const del=document.createElement("button");del.className="soft-btn danger-btn";del.textContent="Delete";
    del.onclick=()=>{if(confirm("Delete this note?")){notes=notes.filter(n=>n.id!==note.id);saveNotes();renderNotes();}};
    actions.append(edit,del);card.append(h,p,date,actions);list.append(card);
  });
}
function restoreHome(){
  main.innerHTML=homeMarkup;wireHome();setNav("home");
}
function openSimplePage(page){
  const pages={
    about:["About ZRX SAMRAT","ZRX SAMRAT Edit Zone is a creative editing workspace. Our goal is to provide useful editing and creator tools in one installable app."],
    contact:["Contact","Official WhatsApp, Instagram, Facebook, YouTube and website links will be added after the owner supplies the correct URLs."],
    favorites:["Favorites","Your favorite tools will appear here in a future update."],
    recent:["Recent","Recently opened tools and projects will appear here in a future update."],
    projects:["My Projects","Local project saving and project management will be added in a future update."],
    backup:["Project Backup & Restore","Backup and restore features are planned. Keep separate copies of important original files until this feature is completed."]
  };
  const [heading,description]=pages[page]||["SAMRATedit", "Coming soon."];
  setNav(page);
  main.innerHTML=`<section class="page-head"><p class="eyebrow">ZRX SAMRAT EDIT ZONE</p><h1>${heading}</h1><p>${description}</p></section><button class="soft-btn back-home" id="backHome">← Back to Home</button>`;
  document.getElementById("backHome").onclick=restoreHome;
}
function wireHome(){
  const g=document.getElementById("toolGrid");
  if(g)render();
  const s=document.getElementById("searchBtn");
  if(s)s.addEventListener("click",()=>{
    const wrap=document.getElementById("searchWrap");wrap.hidden=!wrap.hidden;
    if(!wrap.hidden)document.getElementById("searchInput").focus();
  });
  const input=document.getElementById("searchInput");
  if(input)input.addEventListener("input",e=>{const q=e.target.value.toLowerCase();render(tools.filter(t=>t.join(" ").toLowerCase().includes(q)));});
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{
    const page=b.dataset.page;
    if(page==="home"){restoreHome();return;}
    if(page==="notes"){openNotes();return;}
    openSimplePage(page);
  }));
}
wireHome();
document.getElementById("dialogOk").addEventListener("click",()=>dialog.close());
let installPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;const btn=document.getElementById("installBtn");btn.hidden=false;btn.onclick=async()=>{installPrompt.prompt();installPrompt=null;btn.hidden=true;};});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
