/* v2 modules. All notes and preferences stay on the current device. */
let atlasKey="Oil palm",compareIds=["bacillus","tricho","ganoderma"],glossQuery="",notebookDraft=null,notebookMessage="",sortMode="featured",functionalFilter="All functions",cardObserver=null;
const profileById=id=>microbes.find(m=>m.id===id);
const readingLink=k=>refs[k]?'<a href="'+esc(refs[k][1])+'" target="_blank" rel="noopener noreferrer">'+esc(refs[k][0])+'</a>':'';
const refList=ks=>[...new Set(ks)].filter(k=>refs[k]).map(k=>'<div class="refline">'+readingLink(k)+(refs[k][2]?'<span class="subtle"> · '+esc(L(refs[k][2]))+'</span>':'')+'</div>').join('');
const cropName=c=>lang==='ms'?c.ms:lang==='zh'?c.zh:c.key;
const refsFor=m=>[m.ref,...(m.refs||[])];
function cropAtlasPage(){
 const c=cropAtlas.find(x=>x.key===atlasKey)||cropAtlas[0];
 const fields=["description","disease","clues","different"], tr=atlasTranslations[c.key]?.[lang==="ms"?0:1], C=k=>lang==="en"?c[k]:(tr?.[fields.indexOf(k)]||c[k]);
 const mini=ids=>ids.map(id=>{const m=profileById(id);return m?'<button class="micro-link" data-detail="'+id+'"><span>'+organismHTML(m)+'<small>'+L(m.role)+' · '+esc(P(m,'function')||L(m.type))+'</small></span><span>›</span></button>':''}).join('');
 return heading(sectionName('crops'),L('Browse crops of tropical agriculture and evidence-linked microbial associations.'))+
 '<div class="atlas-layout"><div class="card crop-picker"><h2>'+L('Select a crop')+'</h2><div class="crop-options">'+cropAtlas.map(x=>'<button class="crop-option '+(x.key===atlasKey?'active':'')+'" data-atlas="'+esc(x.key)+'"><span>'+x.icon+'</span><div><strong>'+esc(cropName(x))+'</strong><small>'+cropLatinHTML(x)+'</small><small class="atlas-picker-count">'+atlasDiseaseSummary(x).rows.length+' '+t('conditions','keadaan','项病害')+'</small></div></button>').join('')+'</div></div>'+
 '<div class="atlas-main"><section class="crop-title" tabindex="-1"><div class="crop-emoji">'+c.icon+'</div><div><h2>'+esc(cropName(c))+'</h2><p>'+cropLatinHTML(c)+'</p><p>'+esc(C("description"))+'</p></div></section><div class="card"><span class="badge Pathogen">'+L('Crop health')+'</span><h2 style="margin:10px 0">'+esc(C("disease"))+'</h2>'+field('What to observe',esc(C("clues")))+field('Look-alike possibilities',esc(C("different")))+note(L('This is an educational crop guide, not a diagnosis. Consult an agricultural specialist and appropriate local diagnostic services.'))+'<div class="steps"><button class="btn secondary" data-detail="'+c.microbe+'">'+L('Open linked profile')+'</button><button class="btn ghost" data-cropsearch="'+esc(c.key)+'">'+L('Search encyclopedia')+'</button><button class="btn ghost" data-conditioncrop="'+esc(c.key)+'">'+L('Open condition explorer')+'</button></div></div>'+
 atlasCoverageAudit()+atlasDiseaseRegister(c)+'<div class="atlas-pairs"><div class="card"><h2>'+L('Microbes associated with crop health')+'</h2><p class="subtle">'+L('Research contexts, not recommended treatments.')+'</p>'+mini(c.related)+'</div><div class="card"><h2>'+L('Beneficial associations to explore')+'</h2><p class="subtle">'+L('Context and strain determine effects.')+'</p>'+mini(c.beneficial)+'</div></div><div class="card"><h2>'+L('Evidence and reading')+'</h2>'+refList(c.sources)+'</div></div></div>';
}
/* Tapping a crop shows that crop. Where the list of crops is stacked above the guide the page moves to the
   crop's heading; side by side it moves only when the heading is out of view. */
function showCropTitle(){
 const title=$('.crop-title'),list=$('.crop-picker');if(!title?.getBoundingClientRect||!list?.getBoundingClientRect)return;
 const at=title.getBoundingClientRect(),stacked=list.getBoundingClientRect().bottom<=at.top;
 if(stacked||at.top<80||at.bottom>window.innerHeight)title.scrollIntoView({block:'start'});
 title.focus({preventScroll:true});
}
/* After a choice whose result sits further up or down the page, move to the result,
   unless its first `need` pixels (all of it when left out) are already on show.
   Two frames, because choice-ui.js turns new selects into buttons in the next frame
   and that shifts everything below them. */
function showResult(selector,need=Infinity){
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const target=$(selector),head=$('header');if(!target?.getBoundingClientRect||!head?.getBoundingClientRect)return;
  const at=target.getBoundingClientRect(),bar=$('#bnav')?.getBoundingClientRect();
  const top=getComputedStyle(head).position==='sticky'?head.getBoundingClientRect().bottom:0,bottom=bar?.height?bar.top:window.innerHeight;
  if(at.top<top||at.top+Math.min(at.height,need)>bottom)target.scrollIntoView({block:'start'});
 }));
}
function comparePage(){
 const selected=compareIds.map(profileById).filter(Boolean);
 const options=compareIds.map((id,i)=>'<div class="control"><label for="compare'+i+'">'+L('Microorganism')+' '+(i+1)+'</label><select id="compare'+i+'" data-compare="'+i+'">'+microbes.map(m=>'<option value="'+m.id+'" '+(m.id===id?'selected':'')+'>'+esc(displayOrganism(m))+'</option>').join('')+'</select></div>').join('');
 const comparisons=[["Taxonomic group",m=>L(m.type)],["Role",m=>L(m.role)],["Main function",m=>esc(P(m,'function')||P(m,'desc'))],["Habitat",m=>esc(P(m,'habitat'))],["Agricultural significance",m=>esc(P(m,'desc'))],["Mechanism",m=>esc(P(m,'mechanism'))],["Morphology and identification",m=>esc(P(m,'trait')||L(m.shape))],["Crop context",m=>esc(P(m,'crops'))],["Evidence and reading",m=>refList(refsFor(m))]];
 return heading(sectionName('compare'),L('Compare traits and agricultural roles of up to three microorganisms.'))+'<div class="card compare-select">'+options+'</div><div class="compare-wrap"><table class="compare-table"><thead><tr><th>'+L('Characteristic')+'</th>'+selected.map(m=>'<th>'+microThumbnail(m)+'<button data-detail="'+m.id+'" class="textbtn">'+organismHTML(m)+'</button></th>').join('')+'</tr></thead><tbody>'+comparisons.map(([k,fn])=>'<tr><th scope="row">'+L(k)+'</th>'+selected.map(m=>'<td>'+fn(m)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+note(L('A genus or species name does not establish efficacy, safety, or a field diagnosis.'))+'<div class="steps"><button class="btn ghost" data-action="compare-reset">'+L('Reset comparison')+'</button></div>';
}
function glossaryPage(){return heading(sectionName('glossary'),L('Search scientific terminology in English, Bahasa Melayu and Chinese.'))+'<div class="searchbar"><input id="gloss-search" type="search" aria-label="'+esc(t("Search glossary","Cari glosari","搜索术语表"))+'" placeholder="'+L('Search terms...')+'" value="'+esc(glossQuery)+'"></div><div id="gloss-results"></div>'}
function glossaryResults(){const q=glossQuery.trim().toLowerCase();let rows=glossary.filter(x=>x.join(' ').toLowerCase().includes(q)).sort((a,b)=>a[0].localeCompare(b[0]));$('#gloss-results').innerHTML='<p class="subtle">'+rows.length+' '+L('terms')+'</p><div class="gloss-grid">'+rows.map(([term,desc,ms,zh])=>'<article class="card"><h3>'+esc(lang==='ms'?ms:lang==='zh'?zh:term)+'</h3><p class="subtle">'+esc([term,ms,zh].filter(x=>x!==(lang==='ms'?ms:lang==='zh'?zh:term)).join(' · '))+'</p><p>'+esc(glossaryTranslations[term]?.[lang==='zh'?1:0]&&lang!=='en'?glossaryTranslations[term][lang==='zh'?1:0]:desc)+'</p></article>').join('')+'</div>'+(rows.length?'':'<p class="empty">'+L('No matching terms.')+'</p>')}
function notesRead(){const a=get('agrimicro-field-notes-v2',[]);return Array.isArray(a)?a.filter(n=>n&&typeof n.id==='string'&&typeof n.observation==='string').slice(0,200):[]}
function notesStore(a){try{localStorage.setItem('agrimicro-field-notes-v2',JSON.stringify(a));return true}catch{return false}}
const blankNote=()=>({id:'',date:new Date().getFullYear()+'-'+String(new Date().getMonth()+1).padStart(2,'0')+'-'+String(new Date().getDate()).padStart(2,'0'),crop:'',location:'',organism:'',observation:'',tags:'',status:'Recorded',inspected:'',affected:''});
function notebookPage(){
 const n=notebookDraft||blankNote(), notes=notesRead().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const input=(id,label,value,placeholder,type='text')=>'<div class="control"><label for="'+id+'">'+L(label)+'</label><input type="'+type+'" id="'+id+'" placeholder="'+esc(L(placeholder))+'" value="'+esc(value||'')+'" maxlength="160"></div>';
 return heading(sectionName('notebook'),L('Keep your field observations and research notes. Everything is stored locally on this device.'))+'<div class="note">'+L('Notes are not synchronized. Export a backup before clearing browser data or changing devices. Do not include sensitive information unless you want it stored locally.')+'</div><div class="notebook-grid"><form class="card" id="noteform"><h2>'+L(n.id?'Edit observation':'New observation')+'</h2>'+input('ndate','Date',n.date,'','date')+
 '<div class="control"><label for="ncrop">'+L('Crop')+'</label><select id="ncrop"><option value="">'+L('Select a crop')+'</option>'+cropAtlas.map(c=>'<option value="'+esc(c.key)+'" '+(n.crop===c.key?'selected':'')+'>'+esc(cropName(c))+'</option>').join('')+'<option value="Other" '+(n.crop==='Other'?'selected':'')+'>'+L('Other')+'</option></select></div>'+
 input('nlocation','Field or sample label',n.location,'Optional location / sample label')+
 '<div class="control"><label for="norganism">'+L('Organism of interest (optional)')+'</label><select id="norganism"><option value="">'+L('Not selected')+'</option>'+microbes.map(m=>'<option value="'+m.id+'" '+(n.organism===m.id?'selected':'')+'>'+esc(displayOrganism(m))+'</option>').join('')+'</select></div>'+
 '<div class="control"><label for="nobs">'+L('Observation / research note')+'</label><textarea id="nobs" rows="6" maxlength="5000" required placeholder="'+L('Record what you observed, conditions, uncertainty or a literature note.')+'">'+esc(n.observation)+'</textarea></div>'+input('ntags','Tags',n.tags,t('e.g. root health, soil, literature','cth. kesihatan akar, tanah, bacaan','例如 根系健康、土壤、文献'))+noteFields(n)+
 '<div class="row"><button class="btn" type="submit">'+L(n.id?'Update observation':'Save observation')+'</button>'+(n.id?'<button type="button" class="btn ghost" data-action="note-cancel">'+L('Cancel edit')+'</button>':'')+'</div><p role="status" class="subtle" id="note-status">'+esc(notebookMessage)+'</p></form>'+
 '<section class="card"><div class="sectionhead"><h2>'+L('Saved observations')+' ('+notes.length+')</h2></div><div class="steps"><button class="btn secondary" data-action="notes-json" '+(!notes.length?'disabled':'')+'>JSON</button><button class="btn secondary" data-action="notes-csv" '+(!notes.length?'disabled':'')+'>CSV</button><button class="btn ghost" type="button" data-action="notes-import">'+L('Import backup')+'</button><input type="file" id="notes-import" accept=".json,application/json" hidden></div>'+noteFilterFields()+
 (notes.length?notes.map(x=>'<article class="entry" data-note-entry="'+esc(x.id)+'"><div class="row"><b>'+esc(x.crop||L('General observation'))+'</b><small class="subtle">'+esc(x.date||'')+'</small></div>'+noteMetadata(x)+'<p class="subtle" data-user-text>'+esc(x.location||'')+(x.organism&&profileById(x.organism)?' · '+esc(profileById(x.organism).name):'')+'</p><p class="entry-text" data-user-text>'+esc(x.observation)+'</p>'+(x.tags?'<small class="subtle" data-user-text>'+esc(x.tags)+'</small>':'')+'<div class="steps"><button class="btn ghost" data-noteedit="'+esc(x.id)+'">'+L('Edit')+'</button><button class="btn ghost dangertext" data-notedelete="'+esc(x.id)+'">'+L('Delete')+'</button></div></article>').join(''):'<div class="empty">'+L('No observations saved yet.')+'</div>')+'</section></div>';
}
function exportNotes(format){
 let a=notesRead(),payload,ext;
 if(format==='json'){payload=JSON.stringify({version:2,app:"AgriMicro",observations:a},null,2);ext='json'}
 else{const safe=x=>{let s=String(x??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};const keys=['date','crop','location','organism','observation','tags','status','inspected','affected'];payload='\uFEFF'+keys.join(',')+'\r\n'+a.map(n=>keys.map(k=>safe(k==='organism'?(profileById(n[k])?.name||n[k]):n[k])).join(',')).join('\r\n');ext='csv'}
 let url=URL.createObjectURL(new Blob([payload],{type:format==='json'?'application/json':'text/csv;charset=utf-8'}));let el=document.createElement('a');el.href=url;el.download='AgriMicro_field_notes.'+ext;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function v2Click(d){
 if(d.action==='notes-import'){$('#notes-import').click();return true}
 if(d.protectProfile)return openCollateralProfile(d.protectProfile,d.protectIngredient);
 if(d.atlasFungicide)return openAtlasEvidence(d.atlasFungicide,d.atlasScope);
 if(d.atlasBio)return openAtlasBio(d.atlasBio,d.atlasBioScope);
 if(d.atlas){atlasKey=d.atlas;render();showCropTitle();return true}
 if(d.cropsearch){crop=d.cropsearch;filter='All';query='';functionalFilter='All functions';go('encyclopedia');return true}
 if(d.action==='compare-reset'){compareIds=["bacillus","tricho","ganoderma"];render();return true}
 if(d.action?.startsWith('compare:')){let id=d.action.split(':')[1];compareIds[0]=id;$('#detail').close();go('compare');return true}
 if(d.action==='note-cancel'){notebookDraft=null;notebookMessage='';render();return true}
 if(d.noteedit){notebookDraft=notesRead().find(n=>n.id===d.noteedit)||null;notebookMessage='';render();$('#noteform')?.scrollIntoView({behavior:'smooth',block:'start'});return true}
 if(d.notedelete){if(confirm(L('Delete this observation from your device?'))){let a=notesRead().filter(n=>n.id!==d.notedelete);notebookMessage=notesStore(a)?L('Observation deleted.'):L('Local storage unavailable.');if(notebookDraft?.id===d.notedelete)notebookDraft=null;render()}return true}
 if(d.action==='notes-json'||d.action==='notes-csv'){exportNotes(d.action==='notes-json'?'json':'csv');return true}
 return false
}
function readNoteDraft(){return {id:notebookDraft?.id||'',date:$('#ndate').value,crop:$('#ncrop').value,location:$('#nlocation').value,organism:$('#norganism').value,observation:$('#nobs').value,tags:$('#ntags').value,status:$('#nstatus').value,inspected:$('#ninspected').value,affected:$('#naffected').value}}
function v2Bind(){
 if(page==='compare'){document.querySelectorAll('[data-compare]').forEach(el=>el.addEventListener('change',()=>{compareIds[+el.dataset.compare]=el.value;render()}));drawCards()}
 if(page==='glossary'){glossaryResults();$('#gloss-search').addEventListener('input',e=>{glossQuery=e.target.value;glossaryResults()})}
 if(page==='notebook'){
  const form=$('#noteform');form.addEventListener('input',()=>{notebookDraft=readNoteDraft()});form.addEventListener('change',()=>{notebookDraft=readNoteDraft()});
  $('#noteform').addEventListener('submit',e=>{e.preventDefault();const n=readNoteDraft();n.id=n.id||('note-'+Date.now()+'-'+Math.random().toString(36).slice(2,8));for(const k of ['location','observation','tags'])n[k]=n[k].trim();let a=notesRead();if(!validCounts(n.inspected,n.affected)){ $('#note-status').textContent=t('Enter both counts, with 0 ≤ showing signs ≤ inspected and inspected > 0.','Masukkan kedua-dua kiraan; tanda tidak boleh melebihi jumlah diperiksa.','请输入两个计数；出现症状株数不得超过检查株数。');return;}if(!n.observation||!n.date){$('#note-status').textContent=L('Enter a date and observation.');return}if(!notebookDraft?.id&&a.length>=200){$('#note-status').textContent=L('Notebook is full. Export and remove old notes.');return}a=a.filter(x=>x.id!==n.id);a.push(n);if(notesStore(a)){notebookDraft=null;notebookMessage=L('Observation saved on this device.');render()}else{$('#note-status').textContent=L('Local storage unavailable.');}});
  $('#notes-import').addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;e.target.value='';try{if(f.size>2e6)throw Error();let j=JSON.parse(await f.text());if(j.app!=='AgriMicro'||!Array.isArray(j.observations)||j.observations.length>200)throw Error();let a=notesRead(),map=new Map(a.map(n=>[n.id,n]));for(let x of j.observations){if(!x||typeof x.id!=='string'||typeof x.observation!=='string'||x.observation.length>5000||!x.id||x.id.length>100||typeof x.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x.date))throw Error();if(!map.has(x.id))map.set(x.id,{id:x.id,observation:x.observation,date:x.date,crop:String(x.crop||'').slice(0,160),location:String(x.location||'').slice(0,160),organism:String(x.organism||'').slice(0,100),tags:String(x.tags||'').slice(0,160),status:noteStatuses.includes(x.status)?x.status:'Recorded',inspected:validCounts(x.inspected??'',x.affected??'')?String(x.inspected??''):'',affected:validCounts(x.inspected??'',x.affected??'')?String(x.affected??''):''})}if(map.size>200)throw Error();if(!notesStore([...map.values()]))throw Error();notebookMessage=L('Backup imported. Existing observations were preserved.');}catch{notebookMessage=L('Invalid backup or local storage unavailable.')}if(page==='notebook')render()})
 }
}
const P=(m,field)=>{if(field==='crops')return localizedCropContext(m.crops);return lang!=='en'&&profileTranslations[m.id]?.[lang]?.[field]||L(m[field]||'')};
function L(s){return lang==='en'?s:(uiTranslations[s]?.[lang==='ms'?0:1]||s)}
function localize(root=document){if(lang==='en'||!root)return;const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement?.closest('script,style,canvas,input,textarea,[data-user-text]'))continue;let v=n.nodeValue.trim(),tr=L(v);if(tr!==v)n.nodeValue=n.nodeValue.replace(v,tr)}root.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{for(let name of ['placeholder','aria-label'])if(el.hasAttribute(name)){let v=el.getAttribute(name);el.setAttribute(name,L(v))}})}
