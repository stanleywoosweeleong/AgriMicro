/* Related information opens where the reader is. Only the bottom bar, its list and the side
   menu change the screen; everything else in this file unfolds under the line that was tapped,
   or shows a microbe's profile on top of the page and gives the page back where it was.

   A fold is a <details data-fold="kind" data-fold-args="[…]">. Its contents are written when it
   is opened, so a long page stays light, and a fold the reader left open is still open after the
   page is drawn again (another language, another choice, the phone's Back button). */
const foldOpen=new Set();
let foldFresh=false; /* true while a profile is being written: its folds always start shut */
const foldKey=(kind,args)=>page+"|"+kind+"|"+args.join("|");
function foldHTML(kind,args,title,small=""){
 const open=!foldFresh&&foldOpen.has(foldKey(kind,args));
 return '<details class="fold" data-fold="'+kind+'" data-fold-args="'+esc(JSON.stringify(args))+'"'+(open?" open":"")+'><summary><span class="fold-title"><b>'+title+'</b>'+(small?'<small>'+small+'</small>':"")+'</span></summary><div class="fold-body">'+(open?foldBodyHTML(kind,args):"")+'</div></details>';
}
/* A fold whose contents are short enough to be in the page from the start. */
function plainFoldHTML(title,small,body){
 return '<details class="fold"><summary><span class="fold-title"><b>'+title+'</b>'+(small?'<small>'+small+'</small>':"")+'</span></summary><div class="fold-body">'+body+'</div></details>';
}
const foldShutHTML=()=>'<button type="button" class="btn ghost fold-shut" data-fold-shut="1">'+t("Fold up","Lipat semula","收起")+'</button>';
function foldBodyHTML(kind,args){
 const body=foldKinds[kind];
 return body?body(...args):"";
}

/* ---- Fungicide evidence for one organism, or for one crop and disease. ---- */
const FOLD_KIND_ORDER=["field","plant","lab","guidance","limited","resistance"];
const fungiRows=(id,scope)=>efficacyRows.filter(r=>r.pathogen===id&&(!scope||studyScope(r)===scope));
const ingredientCount=rows=>new Set(rows.map(r=>r.ingredient.toLowerCase())).size;
function countIngredients(n){return n?n+" "+t(n===1?"ingredient with study records":"ingredients with study records","perawis dengan rekod kajian","种成分有研究记录"):t("No study records yet","Belum ada rekod kajian","暂无研究记录")}
function countStudies(n){return n?n+" "+t(n===1?"study observation":"study observations","pemerhatian kajian","条研究观察"):t("No study records yet","Belum ada rekod kajian","暂无研究记录")}
function sismarpHTML(){
 return '<p class="fold-foot">'+t("Study records are not spray advice. Malaysian registration has not been checked here. Check the product label first.","Rekod kajian bukan nasihat semburan. Pendaftaran Malaysia belum disemak di sini. Semak label produk dahulu.","研究记录不是用药建议；这里没有核实马来西亚登记。使用前请先查看产品标签。")+' <a href="'+esc(refs.sismarp[1])+'" target="_blank" rel="noopener noreferrer">SISMARP ↗</a></p>';
}
function fungiScopeHTML(id,rows){
 const groups=new Map();
 for(const r of rows){const k=r.ingredient.toLowerCase();if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
 const rank=list=>Math.min(...list.map(r=>FOLD_KIND_ORDER.indexOf(r.kind)));
 return [...groups.values()].sort((a,b)=>rank(a)-rank(b)||finderCompare(a[0].ingredient,b[0].ingredient)).map(list=>{
  const a=ingredientEntry(list[0].ingredient);
  const elsewhere=evidenceFor(id,list[0].ingredient).some(r=>["limited","resistance"].includes(r.kind)&&!rows.includes(r));
  return '<article class="fold-item"><h4>'+esc(a?.name||list[0].ingredient)+(a?' <span>FRAC '+esc(a.group.code)+'</span>':"")+'</h4>'+
  list.slice().sort((x,y)=>FOLD_KIND_ORDER.indexOf(x.kind)-FOLD_KIND_ORDER.indexOf(y.kind)).map(r=>'<div class="fold-study">'+evidenceBadge(r.kind)+'<p class="fold-where">'+esc(r.contextI18n?tr3(r.contextI18n):r.context)+'</p><p>'+esc(r.findingI18n?tr3(r.findingI18n):r.finding)+'</p>'+evidenceSource(r)+'</div>').join("")+
  (elsewhere?'<p class="fold-warn">'+t("Resistance or weaker activity is also on record for this ingredient, in another study context.","Kerintangan atau aktiviti lebih lemah juga direkodkan bagi perawis ini, dalam konteks kajian lain.","这个成分在其他研究情境中另有抗药性或活性较弱的记录。")+'</p>':"")+'</article>';
 }).join("");
}
function fungiFoldHTML(id,scope){
 const m=profileById(id);if(!m)return "";
 if(isBeneficialTarget(m))return compatFoldHTML(id);
 const rows=fungiRows(id,scope),scopes=[...new Set(rows.map(studyScope))].sort((a,b)=>finderCompare(studyScopeDisplay(a),studyScopeDisplay(b)));
 const limit=pathogenCautions[id];
 return (limit?'<div class="eff-alert"><b>'+t("Important disease-level limitation","Had penting peringkat penyakit","重要的病害层面局限")+'</b><p>'+esc(trText(limit.text))+'</p>'+evidenceSource(limit)+'</div>':"")+
 (!rows.length?'<div class="rotation-empty"><b>'+t("No evidence-supported fungicide match in this register.","Tiada padanan fungisid yang disokong dalam daftar ini.","本库暂无证据支持的杀菌剂匹配。")+'</b><p>'+t("Do not substitute an arbitrary fungicide; confirm the cause and use the management options below.","Jangan menggantikan fungisid secara rawak; sahkan punca dan semak pilihan di bawah.","不要随意更换杀菌剂；确认病因并查看下方管理方法。")+'</p></div>':
 scopes.length===1?(scope?"":'<h4 class="fold-scope">'+esc(studyScopeDisplay(scopes[0]))+'</h4>')+fungiScopeHTML(id,rows):
 scopes.map(s=>{const own=rows.filter(r=>studyScope(r)===s);return foldHTML("fungi",[id,s],esc(studyScopeDisplay(s)),countIngredients(ingredientCount(own)))}).join(""))+
 (scope?"":rotationManagement(m))+sismarpHTML()+foldShutHTML();
}

/* ---- What fungicides do to a beneficial microbe. ---- */
function compatFoldHTML(id){
 const m=profileById(id);if(!m)return "";
 const groups=new Map();
 for(const r of protectionFor(m)){const k=r.ingredient.toLowerCase();if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
 return protectionWarningHTML(m)+(groups.size?[...groups.values()].sort((a,b)=>finderCompare(a[0].ingredient,b[0].ingredient)).map(rows=>{
  const a=ingredientEntry(rows[0].ingredient);
  return '<article class="fold-item"><h4>'+esc(a?.name||rows[0].ingredient)+(a?' <span>FRAC '+esc(a.group.code)+'</span>':"")+'</h4>'+protectionRowsHTML(rows)+'</article>';
 }).join(""):protectionUnknownHTML())+protectionActionHTML()+foldShutHTML();
}
function protectFoldHTML(id,ingredient){
 const m=profileById(id),a=ingredientEntry(ingredient);if(!m||!a)return "";
 const rows=protectionFor(m,a),other=ingredientCatalog().filter(x=>x.name!==a.name&&protectionFor(m,x).length);
 return (rows.length?protectionRowsHTML(rows):protectionUnknownHTML())+
 (other.length?foldHTML("compat",[id],t("Other ingredients studied with this organism","Perawis lain yang dikaji dengan organisma ini","该生物的其他成分研究记录"),countIngredients(other.length)):"");
}

/* ---- Biological control studies for one pathogen, or for one crop and disease. ---- */
const bioScopeRows=(id,scope)=>bioFor(id).filter(r=>!scope||r.context===scope);
function bioFoldHTML(id,scope){
 const m=profileById(id);if(!m)return "";
 const rows=bioScopeRows(id,scope),scopes=[...new Set(rows.map(r=>r.context))].sort((a,b)=>finderCompare(studyScopeDisplay(a),studyScopeDisplay(b)));
 const cards=list=>'<div class="bio-study-grid">'+list.slice().sort((a,b)=>a.grade.localeCompare(b.grade)||finderCompare(a.agent,b.agent)).map(r=>bioCardHTML(r,true)).join("")+'</div>';
 return (scope?"":bioCautionHTML(m))+(!rows.length?'<div class="bio-empty"><b>'+t("No curated biological evidence for this pathogen yet.","Belum ada bukti biologi terpilih untuk patogen ini.","本库尚无该病原的生物研究证据。")+'</b><p>'+t("Absence of evidence is not proof that a candidate works or fails. Do not substitute a generic microbial product.","Ketiadaan bukti bukan bukti keberkesanan atau kegagalan. Jangan ganti dengan produk umum.","缺乏证据不能说明有效或无效；不要用一般微生物产品替代。")+'</p></div>':
 scopes.length===1?cards(rows):scopes.map(s=>foldHTML("bio",[id,s],esc(studyScopeDisplay(s)),countStudies(rows.filter(r=>r.context===s).length))).join(""))+foldShutHTML();
}
function bioRecordFoldHTML(rid){const r=bioRows.find(x=>x.id===rid);return r?bioCardHTML(r,true)+foldShutHTML():""}

/* ---- Every microbe in the encyclopedia that is linked to a crop. ---- */
function cropMicrobes(key){
 const c=cropAtlas.find(x=>x.key===key);
 return microbes.filter(m=>m.crops.toLowerCase().includes(key.toLowerCase())||c?.related.includes(m.id)||c?.beneficial.includes(m.id)).sort((a,b)=>finderCompare(a.name,b.name));
}
function microLinksHTML(list){return list.map(m=>'<button type="button" class="micro-link" data-detail="'+esc(m.id)+'"><span>'+organismHTML(m)+'<small>'+L(m.type)+' · '+esc(P(m,"function")||L(m.role))+'</small></span><span aria-hidden="true">›</span></button>').join("")}
function cropMicrobesFoldHTML(key){
 const all=cropMicrobes(key);
 return ["Beneficial","Pathogen","Variable"].map(role=>{const list=all.filter(m=>m.role===role);return list.length?'<h4 class="fold-scope">'+L(role)+' · '+list.length+'</h4>'+microLinksHTML(list):""}).join("")+foldShutHTML();
}

/* ---- The microscope and the 3D model, inside a profile. ---- */
function microFoldHTML(id){
 const m=profileById(id);if(!m)return "";
 const virus=m.type==="Virus",warning=L("Virus particle illustration — not visible in a conventional light microscope.");
 const slider=(key,label,min,max,step,value)=>'<div class="control"><label for="fold-'+key+'">'+label+'</label><input id="fold-'+key+'" data-fold-view="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></div>';
 return '<div class="visual micro-view"><canvas data-fold-canvas="micro" data-organism="'+esc(id)+'" width="800" height="560" role="img" aria-label="'+esc((virus?warning:t("Simulated optical view","Pandangan optik simulasi","模拟光学视图"))+" · "+m.name)+'"></canvas><div class="caption micro-caption">'+(virus?L("Conceptual virion, not an optical specimen"):scopeCaptionHTML(1))+'</div></div>'+
 (virus?"":slider("zoom",t("Relative zoom","Zum relatif","相对放大"),1,3,.1,1)+
 '<div class="choiceset fold-colours" role="group" aria-label="'+t("Colour mode","Mod warna","色彩模式")+'">'+[["natural",t("Brightfield","Medan cerah","明场示意")],["gram",t("Teaching contrast","Kontras pengajaran","教学配色")]].map(([k,label],i)=>'<button type="button" class="choice" data-fold-stain="'+k+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join("")+'</div>');
}
function modelFoldHTML(id){
 const m=profileById(id);if(!m)return "";
 const slider=(key,label,min,max,step,value)=>'<div class="control"><label for="fold-'+key+'">'+label+'</label><input id="fold-'+key+'" data-fold-view="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></div>';
 return '<div class="visual micro-view scene-visual"><canvas data-fold-canvas="model" data-organism="'+esc(id)+'" width="800" height="560" tabindex="0" aria-label="'+esc(t("Interactive 3D model","Model 3D interaktif","交互式三维模型")+" · "+m.name)+'"></canvas><div class="caption">'+t("Drag to orbit. Arrow keys or sliders rotate the model.","Seret untuk putar. Kekunci anak panah atau peluncur memutar model.","拖动旋转。也可用方向键或滑块旋转。")+'</div>'+modelLabelsHTML(m,true)+'</div>'+
 slider("yaw",t("Orbit / yaw","Putaran / yaw","水平旋转"),-180,180,1,35)+slider("pitch",t("Tilt / pitch","Condong / pitch","垂直倾斜"),-80,80,1,-15)+slider("size",t("Model zoom","Zum model","模型缩放"),.65,1.5,.05,1);
}
const foldView=(box,key,fallback)=>{const n=box.querySelector('[data-fold-view="'+key+'"]');return n?+n.value:fallback};
function drawFoldCanvas(cv){
 const box=cv.closest(".fold-body"),m=profileById(cv.dataset.organism);if(!box||!m)return;
 /* fitCanvasToBox, in app.js, draws the picture at the size its box has on this screen. */
 if(typeof fitCanvasToBox==="function")fitCanvasToBox(cv);
 if(cv.dataset.foldCanvas==="model")drawModel(cv,m,{yaw:foldView(box,"yaw",35),pitch:foldView(box,"pitch",-15),zoom:foldView(box,"size",1),labels:true});
 else {
  const z=foldView(box,"zoom",1);
  /* Always in focus: the field's focus slider is gone, so 100 is what it paints. */
  paintMicro(cv,m,z,100,box.querySelector('[data-fold-stain][aria-pressed="true"]')?.dataset.foldStain||"natural",true);
  const note=cv.parentNode.querySelector("[data-scope-zoom]");if(note)note.textContent=scopeZoomText(z);
 }
}
function drawFoldCanvases(){document.querySelectorAll("details[open]>.fold-body [data-fold-canvas]").forEach(drawFoldCanvas)}

/* ---- Write an observation down without leaving the condition. ---- */
const foldNotes={};
function noteFoldHTML(cid){
 const c=conditions.find(x=>x.id===cid);if(!c)return "";
 const n=foldNotes[cid]||{...blankNote(),status:"Recorded"};
 const input=(key,label,value,type="text",extra="")=>'<div class="control"><label for="fn-'+key+'-'+cid+'">'+label+'</label><input type="'+type+'" id="fn-'+key+'-'+cid+'" data-note-key="'+key+'" value="'+esc(value??"")+'"'+extra+'></div>';
 return '<form class="fold-note" data-fold-note="'+esc(cid)+'"><p>'+t("Crop and organism are filled in for you: ","Tanaman dan organisma sudah diisi: ","作物和微生物已经填好：")+'<b>'+esc(cropDisplay(c.crop))+'</b> · '+organismHTML(profileById(c.organism))+'. '+t("Write what you saw, not a diagnosis.","Tulis apa yang anda lihat, bukan diagnosis.","请写下你看到的情况，不作诊断。")+'</p>'+
 input("date",L("Date"),n.date,"date")+input("location",L("Field or sample label"),n.location,"text",' maxlength="160"')+
 '<div class="control"><label for="fn-observation-'+cid+'">'+L("Observation / research note")+'</label><textarea id="fn-observation-'+cid+'" data-note-key="observation" rows="4" maxlength="5000">'+esc(n.observation)+'</textarea></div>'+
 input("inspected",L("Plants inspected"),n.inspected,"number",' min="1" step="1" inputmode="numeric"')+input("affected",L("Plants showing signs"),n.affected,"number",' min="0" step="1" inputmode="numeric"')+
 '<button class="btn" type="submit">'+L("Save observation")+'</button><p role="status" class="fold-status"></p></form>';
}
function saveFoldNote(form){
 const c=conditions.find(x=>x.id===form.dataset.foldNote),say=s=>{form.querySelector(".fold-status").textContent=s};if(!c)return;
 const n={...blankNote(),status:"Recorded",crop:c.crop,organism:c.organism};
 form.querySelectorAll("[data-note-key]").forEach(el=>{n[el.dataset.noteKey]=el.value.trim()});
 if(!n.date||!n.observation){say(L("Enter a date and observation."));return}
 if(!validCounts(n.inspected,n.affected)){say(t("Enter both counts, with 0 ≤ showing signs ≤ inspected and inspected > 0.","Masukkan kedua-dua kiraan; tanda tidak boleh melebihi jumlah diperiksa.","请输入两个计数；出现症状株数不得超过检查株数。"));return}
 const all=notesRead();
 if(all.length>=200){say(L("Notebook is full. Export and remove old notes."));return}
 n.id="note-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);all.push(n);
 if(!notesStore(all)){say(L("Local storage unavailable."));return}
 delete foldNotes[c.id];form.querySelectorAll('[data-note-key]:not([type="date"])').forEach(el=>{el.value=""});
 say(t("Saved on this device. You can find it in the Field notebook.","Disimpan pada peranti ini. Anda boleh mencarinya dalam Buku nota lapangan.","已保存在这部设备上，可在“田间笔记”里找到。"));
}

const foldKinds={fungi:fungiFoldHTML,compat:compatFoldHTML,protect:protectFoldHTML,bio:bioFoldHTML,biorecord:bioRecordFoldHTML,cropmicrobes:cropMicrobesFoldHTML,micro:microFoldHTML,model:modelFoldHTML,note:noteFoldHTML};
/* Labels used in more than one place. */
const fungiFold=(id,scope="",title="")=>{
 const m=profileById(id),good=isBeneficialTarget(m);
 return foldHTML("fungi",[id,scope],title||(good?t("What fungicides do to this microbe","Kesan fungisid terhadap mikrob ini","杀菌剂对这种微生物的影响"):t("Fungicide evidence","Bukti fungisid","杀菌剂证据")),(scope?esc(studyScopeDisplay(scope))+" · ":"")+countIngredients(good?protectionCount(m):ingredientCount(fungiRows(id,scope))));
};
const bioFold=(id,scope="",title="")=>foldHTML("bio",[id,scope],title||t("Biological control evidence","Bukti kawalan biologi","生物防治证据"),(scope?esc(studyScopeDisplay(scope))+" · ":"")+countStudies(bioScopeRows(id,scope).length));

function fillFold(el){
 const body=el.querySelector(":scope>.fold-body");if(!body||body.childNodes.length)return;
 const inProfile=Boolean(el.closest("#detail"));
 foldFresh=inProfile;
 try{body.innerHTML=foldBodyHTML(el.dataset.fold,JSON.parse(el.dataset.foldArgs))}finally{foldFresh=false}
 localize(body);body.querySelectorAll("[data-fold-canvas]").forEach(drawFoldCanvas);
}
function wireFolds(){
 /* "toggle" does not bubble, so it is caught on the way down. */
 document.addEventListener("toggle",e=>{
  const el=e.target;if(!el.matches?.("details[data-fold]"))return;
  if(!el.closest("#detail")){const key=foldKey(el.dataset.fold,JSON.parse(el.dataset.foldArgs));if(el.open)foldOpen.add(key);else foldOpen.delete(key)}
  if(el.open){fillFold(el);el.querySelectorAll(":scope>.fold-body [data-fold-canvas]").forEach(drawFoldCanvas)}
 },true);
 document.addEventListener("click",e=>{
  const shut=e.target.closest?.("[data-fold-shut]");
  if(shut?.dataset.foldShut){
   const el=shut.closest("details"),head=el.querySelector("summary");
   el.open=false;head.focus({preventScroll:true});showFoldHead(head);return;
  }
  const stain=e.target.closest?.("[data-fold-stain]");
  if(stain?.dataset.foldStain){
   stain.parentElement.querySelectorAll("[data-fold-stain]").forEach(b=>b.setAttribute("aria-pressed",String(b===stain)));
   stain.closest(".fold-body").querySelectorAll("[data-fold-canvas]").forEach(drawFoldCanvas);
  }
 });
 document.addEventListener("input",e=>{
  if(e.target.matches?.("[data-fold-view]"))e.target.closest(".fold-body").querySelectorAll("[data-fold-canvas]").forEach(drawFoldCanvas);
  const form=e.target.closest?.("[data-fold-note]");
  if(form&&e.target.dataset.noteKey){const cid=form.dataset.foldNote;(foldNotes[cid]??={...blankNote()})[e.target.dataset.noteKey]=e.target.value}
 });
 document.addEventListener("submit",e=>{if(e.target.matches?.("[data-fold-note]")){e.preventDefault();saveFoldNote(e.target)}});
 /* Turning a model by hand. */
 let drag=null;
 const orbit=(cv,dx,dy)=>{
  const box=cv.closest(".fold-body"),yaw=box.querySelector('[data-fold-view="yaw"]'),pitch=box.querySelector('[data-fold-view="pitch"]');
  yaw.value=((+yaw.value+dx+540)%360)-180;pitch.value=Math.max(-80,Math.min(80,+pitch.value+dy));drawFoldCanvas(cv);
 };
 const model=e=>e.target.matches?.('[data-fold-canvas="model"]')?e.target:null;
 document.addEventListener("pointerdown",e=>{const cv=model(e);if(cv){drag={cv,x:e.clientX,y:e.clientY};cv.setPointerCapture?.(e.pointerId)}});
 document.addEventListener("pointermove",e=>{if(!drag)return;orbit(drag.cv,(e.clientX-drag.x)*.6,(e.clientY-drag.y)*.5);drag.x=e.clientX;drag.y=e.clientY});
 for(const evt of ["pointerup","pointercancel"])document.addEventListener(evt,()=>{drag=null});
 document.addEventListener("keydown",e=>{
  const cv=model(e),by={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
  if(cv&&by){e.preventDefault();orbit(cv,...by)}
 });
}
/* After folding up from the end of a long section, the line that was tapped is on show again. */
function showFoldHead(head){
 const box=head.closest("#detail"),at=head.getBoundingClientRect();
 const top=box?box.getBoundingClientRect().top+($("#detailbar")?.offsetHeight||0):getComputedStyle($("header")).position==="sticky"?$("header").getBoundingClientRect().bottom:0;
 if(at.top<top+8)(box||window).scrollBy(0,at.top-top-12);
}

/* ---- A microbe's profile. It opens on top of the page. A name tapped inside a profile opens
   that microbe in the same panel, with a line at the top that leads back to the one before.
   Each step is a history step, so the phone's Back button goes back one profile, then closes
   the panel; × closes it in one go. The page underneath stays where it was. ---- */
let profileNow="",profileStack=[],profileY=0;
const profileDepth=()=>$("#detail").open?profileStack.length+1:0;
const canStep=()=>typeof history!=="undefined"&&Boolean(history.pushState);
function detail(id,fromHistory=false){
 const m=profileById(id);if(!m)return;
 const box=$("#detail"),body=$("#detailbody");
 if(box.open&&profileNow===id){box.scrollTop=0;return}
 if(box.open&&profileNow){
  const kept=document.createDocumentFragment?.();
  if(kept)while(body.firstChild)kept.append(body.firstChild);
  profileStack.push({id:profileNow,kept,y:box.scrollTop});
 }else{profileStack=[];profileY=window.scrollY||0}
 profileNow=id;
 if(!fromHistory&&canStep()){if(!box.open)noteScroll();history.pushState({detail:profileStack.length+1,id},"")}
 foldFresh=true;try{body.innerHTML=profileHTML(m)}finally{foldFresh=false}
 localize(body);if(m.type!=="Virus")paintMicro($("#detailcanvas"),m,1,100,"natural",false);
 paintProfileBar();if(!box.open){holdPageWidth();box.showModal()}
 box.scrollTop=0;profileScrolled();$("#closedetail")?.focus?.({preventScroll:true});
}
function paintProfileBar(){
 const back=$("#detailback"),from=profileStack[profileStack.length-1];if(!back)return;
 back.hidden=!from;
 const now=profileById(profileNow),name=$("#detailname");if(name&&now)name.textContent=localOrganismName(now)||now.name;
 if(from){const m=profileById(from.id);back.innerHTML='<span aria-hidden="true">‹</span><span>'+t("Back to ","Kembali ke ","返回 ")+organismHTML(m)+'</span>'}
}
function profileBack(){
 const from=profileStack.pop();if(!from)return;
 const box=$("#detail"),body=$("#detailbody");
 body.replaceChildren(from.kept);profileNow=from.id;paintProfileBar();
 box.scrollTop=from.y;profileScrolled();$("#closedetail")?.focus?.({preventScroll:true});
}
/* A browser with a classic scrollbar takes it away while a profile covers the page, and the
   page beneath grows by its width and re-wraps. The same width is kept as padding instead, so
   nothing moves under the profile and the reader comes back to the line they left. A phone,
   whose scrollbar floats over the page, has nothing to make up for. */
function holdPageWidth(){
 const root=document.documentElement;if(!root||!root.style)return;
 const gutter=(window.innerWidth||0)-(root.clientWidth||0);
 if(gutter>0)root.style.paddingRight=gutter+"px";
}
function releasePageWidth(){
 const root=document.documentElement;if(root&&root.style)root.style.paddingRight="";
}
function shutProfile(){
 const box=$("#detail");if(box.open)box.close();
 releasePageWidth();
 profileStack=[];profileNow="";$("#detailbody").innerHTML="";
 if(Math.abs((window.scrollY||0)-profileY)>1)window.scrollTo(0,profileY);
}
/* Undo the history steps the profiles took; the popstate that follows closes the panel.
   The timer is for a browser that swallows the step, and any popstate cancels it. */
let profileTimer=0;
function leaveProfile(steps){
 const n=canStep()?history.state?.detail||0:0;
 if(!n){if(steps===1&&profileStack.length)profileBack();else shutProfile();return}
 const want=steps===1?profileDepth()-1:0;
 history.go(-Math.min(n,steps));
 clearTimeout(profileTimer);profileTimer=setTimeout(()=>{if(profileDepth()>want){if(want)profileBack();else shutProfile()}},500);
}
/* Further down, the panel shows the way up and, in its bar, whose profile this is. */
const profileScrolled=()=>{
 const far=$("#detail").scrollTop>300,b=$("#detailtop"),n=$("#detailname");if(!b||!n)return;
 b.hidden=!far;n.hidden=!far||profileStack.length>0;
};
function wireProfile(){
 const box=$("#detail");
 $("#closedetail").addEventListener("click",()=>leaveProfile(Infinity));
 $("#detailback").addEventListener("click",()=>leaveProfile(1));
 $("#detailtop").addEventListener("click",()=>{box.scrollTop=0;profileScrolled();$("#closedetail").focus({preventScroll:true})});
 box.addEventListener("click",e=>{if(e.target===box)leaveProfile(Infinity)});
 box.addEventListener("cancel",e=>{e.preventDefault();leaveProfile(Infinity)});
 box.addEventListener("close",()=>{releasePageWidth();if(profileNow){const n=history.state?.detail||0;profileNow="";profileStack=[];if(n)history.go(-n)}});
 box.addEventListener("scroll",profileScrolled,{passive:true});
 /* A reload lands on the page itself, not on a panel that is no longer open. */
 if(canStep()&&history.state?.detail)history.replaceState(null,"");
 window.addEventListener("popstate",()=>{
  clearTimeout(profileTimer);
  const n=history.state?.detail||0;
  if(!n){if(box.open)shutProfile();return}
  while(profileDepth()>n&&profileStack.length)profileBack();
  if(profileDepth()<n&&history.state.id)detail(history.state.id,true);
 });
}

/* ---- Jump to top: a button at the lower right, on every screen above the bottom bar and in a
   profile at the panel's lower right. It shows once the reader has scrolled down. ---- */
function updateTopButtons(){
 const far=(window.scrollY||0)>Math.max(240,(window.innerHeight||0)*.5),b=$("#page-top");
 if(b&&b.hidden===far)b.hidden=!far;
 placeTopButton();
}
/* Jump to top floats over the page, so where it would come to rest on a slider or a button
   it steps up above that row instead. Reserving a lane down the right of every row of
   controls cost the screen's width, which is what the pictures needed. */
function placeTopButton(){
 const b=$("#page-top");
 /* Nothing to place where there is no layout, as in the tests' own small page. */
 if(!b||b.hidden||!b.style||!b.classList||typeof b.getBoundingClientRect!=="function")return;
 b.style.bottom="";b.classList.remove("to-top-away");
 const taps='input[type="range"],button,select,a[href],summary,[role="button"]';
 const blocking=()=>{
  const rest=b.getBoundingClientRect();
  if(!rest.width||!rest.height)return 0;
  let highest=0;
  for(const control of document.querySelectorAll(taps)){
   if(control===b||b.contains(control)||control.closest(".phone-nav,#detail"))continue;
   const r=control.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   if(r.right<=rest.left+1||r.left>=rest.right-1||r.bottom<=rest.top+1||r.top>=rest.bottom-1)continue;
   highest=highest?Math.min(highest,r.top):r.top;
  }
  return highest;
 };
 const height=b.getBoundingClientRect().height,room=(window.innerHeight||0)-height-8;
 /* Each step clears the row it found; the row above may be a control as well, so it looks
    again. Where a whole screen of controls leaves nowhere to stand, it waits out of the
    way and comes back as the reader scrolls on. */
 for(let step=0;step<4;step++){
  const highest=blocking();
  if(!highest)return;
  const lift=Math.round((window.innerHeight||0)-highest+8);
  if(lift>room)break;
  b.style.bottom=lift+"px";
 }
 if(blocking()){b.style.bottom="";b.classList.add("to-top-away")}
}
function labelTopButtons(){
 const label=t("Jump to top","Ke atas halaman","回到顶部");
 for(const id of ["#page-top","#detailtop"]){const b=$(id);if(b){b.setAttribute("aria-label",label);b.title=label}}
 updateTopButtons();
}
function wireTop(){
 $("#page-top").addEventListener("click",()=>{window.scrollTo(0,0);updateTopButtons();$("#main").focus({preventScroll:true})});
 /* The button settles once the reader stops scrolling, so it does not hop about on the way. */
 let settle=0;
 const later=()=>{clearTimeout(settle);settle=setTimeout(updateTopButtons,130)};
 window.addEventListener("scroll",()=>{updateTopButtons();later()},{passive:true});
 window.addEventListener("resize",()=>{updateTopButtons();later()});
}
