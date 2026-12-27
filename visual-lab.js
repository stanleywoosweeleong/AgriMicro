/* 3D teaching geometry and animated mechanism scenes.
 * Original conceptual models: not measured micrographs, growth models or efficacy predictions.
 */
let microscopyMode="optical",modelYaw=35,modelPitch=-15,modelZoom=1,modelSpin=true,modelLabels=true;
let infectionIndex=0,defenceIndex=0,infectionPhase=0,infectionPlay=true,moaCode="40",moaPathogen="phytophthora",moaQuery="",moaPlay=true;
const motionReduced=()=>window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:false;
const V=(x,y,z)=>({x,y,z});
const sphere=(p,r,color)=>({kind:"sphere",p,r,color});
const tube=(a,b,r,color)=>({kind:"tube",a,b,r,color});
const linePath=(points,r,color)=>points.slice(1).map((p,i)=>tube(points[i],p,r,color));
function makeGeometry(m){
 const shape=m.shape, G=[],role=m.role==="Pathogen"?"#d98267":m.role==="Beneficial"?"#81bea0":"#a6b6d7";
 const addSphere=(x,y,z,r,color=role)=>G.push(sphere(V(x,y,z),r,color));
 const addPath=(p,r,color=role)=>G.push(...linePath(p,r,color));
 const caps=(x,y,z,l,r,color=role)=>G.push(tube(V(x-l/2,y,z),V(x+l/2,y,z),r,color));
 if(shape.startsWith("virus-")){
  if(shape==="virus-flex"||shape==="virus-rod"){const p=[];for(let i=0;i<33;i++)p.push(V(-2.4+i*.15,shape==="virus-flex"?Math.sin(i*.38)*.43:0,shape==="virus-flex"?Math.cos(i*.25)*.22:0));addPath(p,.17,"#d5a37a");for(let i=0;i<p.length;i+=3)addSphere(p[i].x,p[i].y,p[i].z,.195,"#f1bd8f")}
  else{const centers=shape==="virus-twin"?[-.65,.65]:[0];for(const cx of centers){addSphere(cx,0,0,.83,role);for(let i=0;i<22;i++){let y=1-2*(i+.5)/22,a=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-y*y);addSphere(cx+.78*r*Math.cos(a),.78*y,.78*r*Math.sin(a),.15,"#f3c39d")}}}
 }else if(["rod","curved","oval","coccus","chain"].includes(shape)){
  if(shape==="chain"){for(let i=0;i<9;i++)addSphere(-2.3+i*.57,Math.sin(i*.64)*.38,Math.cos(i*.57)*.26,i===4?.39:.32,i===4?"#d7d998":role)}
  else if(shape==="curved"){for(let i=0;i<2;i++){let p=[];for(let j=0;j<19;j++)p.push(V(-1.8+j*.2,Math.sin(j*.135)*.8-.3+i*.92,(i-.5)*.85));addPath(p,.31,role)}}
  else if(shape==="coccus"){for(let i=0;i<7;i++){let a=i*2.4;addSphere(Math.sin(a)*.83,Math.cos(a)*.8,(i%3-1)*.58,.48,role)}}
  else{caps(0,0,0,shape==="oval"?1.1:2.6,shape==="oval"?.58:.46);for(let i=0;i<7;i++){let a=i*2*Math.PI/7;addSphere((i%3-1)*.78,Math.sin(a)*.45,Math.cos(a)*.45,.065,"#e6f0ce")}if(["bacillus","bam","bpum","blic","bt","bvall","bend","bbrev"].includes(m.id))addSphere(.55,.13,.42,.21,"#e5d9a4")}
 }else if(shape==="yeast"){addSphere(-.6,.1,0,.83,role);addSphere(.65,-.35,.15,.53,role);addSphere(.97,-.85,.32,.26,"#d7e8ab");addSphere(-1.35,.72,-.28,.42,role)}
 else if(["flagellate","ciliate","amoeba"].includes(shape)){
  addSphere(0,0,0,.8,role);addSphere(.14,.06,.62,.27,"#e2d8ac");if(shape==="amoeba"){for(let i=0;i<7;i++){let a=i*.9;addSphere(Math.cos(a)*.75,Math.sin(a)*.72,Math.sin(a*1.4)*.4,.4+(.1*Math.sin(a*3)),role)}}else{let n=shape==="ciliate"?24:2;for(let i=0;i<n;i++){let a=i*Math.PI*2/n;let p=[];for(let j=0;j<8;j++){let r=.7+j*(n>2?.07:.22);p.push(V(Math.cos(a)*r,Math.sin(a)*r,Math.sin(j*.8+a)*.2))}addPath(p,.038,"#c8e5d6")}}
 }else if(shape==="fusarium"||shape==="pear"){for(let k=0;k<4;k++){let p=[];for(let i=0;i<18;i++)p.push(V(-1.8+i*.21,Math.sin(i*.18)*.68+(k%2-.5)*1.32,(Math.floor(k/2)-.5)*1.05));if(shape==="fusarium")addPath(p,.18,role);else{addSphere((k%2-.5)*1.8,(Math.floor(k/2)-.5)*1.6,0,.53,role);addSphere((k%2-.5)*1.8,(Math.floor(k/2)-.5)*1.6-.58,0,.25,role)}}}
 else{
  const stem=[V(-1.9,1.9,-.5),V(-.95,.8,-.2),V(0,0,0),V(.8,-.9,.28),V(1.3,-2,.4)];addPath(stem,.115,role);
  for(let k=0;k<5;k++){let p=stem[Math.min(k,4)],a=k*1.78;let end=V(p.x+Math.cos(a)*1.25,p.y-.8,p.z+Math.sin(a)*1.15);addPath([p,V((p.x+end.x)/2,p.y-.38,(p.z+end.z)/2),end],.092,role);
   for(let j=0;j<3;j++){let theta=a+(j-1)*.66;let q=V(end.x+Math.cos(theta)*.61,end.y-.45,end.z+Math.sin(theta)*.61);addPath([end,q],.058,role);if(shape==="oomycete")addSphere(q.x,q.y-.15,q.z,.23,"#e6b890");else if(shape==="myco"){for(let l=0;l<3;l++){let b=V(q.x+(l-1)*.25,q.y-.2,q.z+.18*Math.sin(l));addPath([q,b],.045,"#a9cf98")}}else if(shape==="tricho"||shape==="spores")for(let j2=0;j2<3;j2++)addSphere(q.x+(j2-1)*.13,q.y-.16,q.z,.085,"#c8dfb1")}
  }
  if(shape==="myco")addSphere(-1.6,1.45,.5,.47,"#d3b67e");
 }
 return G;
}
function projectPoint(p,w,h,yaw,pitch,z){
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180,x=p.x*Math.cos(a)+p.z*Math.sin(a),z1=-p.x*Math.sin(a)+p.z*Math.cos(a),y=p.y*Math.cos(b)-z1*Math.sin(b),d=p.y*Math.sin(b)+z1*Math.cos(b),pers=8/(8-d),scale=Math.min(w,h)/6.9*z*pers;
 return {x:w/2+x*scale,y:h/2+y*scale,z:d,s:scale};
}
let modelGeometry=[],modelLastId="";
/* Draws the microscope screen's model, or the one unfolded inside a profile. */
function drawModel(cv=$("#model-canvas"),m=profileById(selected)||microbes[0],view={yaw:modelYaw,pitch:modelPitch,zoom:modelZoom,labels:modelLabels}){
 if(!cv)return;const c=cv.getContext("2d"),w=cv.width,h=cv.height;
 if(modelLastId!==m.id){modelGeometry=makeGeometry(m);modelLastId=m.id}
 const g=c.createRadialGradient(w*.5,h*.35,15,w*.5,h*.5,w*.7);g.addColorStop(0,"#36564b");g.addColorStop(1,"#102820");c.fillStyle=g;c.fillRect(0,0,w,h);
 // Reference orbit, deliberately no unit scale.
 c.strokeStyle="#b7d8c32a";c.lineWidth=1;c.beginPath();c.ellipse(w/2,h*.82,w*.28,h*.07,0,0,Math.PI*2);c.stroke();
 const items=modelGeometry.map(o=>{
  if(o.kind==="sphere"){let p=projectPoint(o.p,w,h,view.yaw,view.pitch,view.zoom);return{...o,p,depth:p.z}}
  let a=projectPoint(o.a,w,h,view.yaw,view.pitch,view.zoom),b=projectPoint(o.b,w,h,view.yaw,view.pitch,view.zoom);return{...o,a,b,depth:(a.z+b.z)/2}
 }).sort((a,b)=>a.depth-b.depth);
 for(const o of items){if(o.kind==="sphere"){const r=Math.max(1,o.r*o.p.s),light=c.createRadialGradient(o.p.x-r*.35,o.p.y-r*.4,r*.04,o.p.x,o.p.y,r);light.addColorStop(0,"#eef7dd");light.addColorStop(.38,o.color);light.addColorStop(1,"#385c50");c.fillStyle=light;c.beginPath();c.arc(o.p.x,o.p.y,r,0,Math.PI*2);c.fill();c.strokeStyle="#081e2444";c.lineWidth=1;c.stroke()}
 else{const r=o.r*(o.a.s+o.b.s)/2;c.lineCap="round";c.strokeStyle="#183d34";c.lineWidth=r*2.22;c.beginPath();c.moveTo(o.a.x,o.a.y);c.lineTo(o.b.x,o.b.y);c.stroke();c.strokeStyle=o.color;c.lineWidth=r*2;c.stroke();c.strokeStyle="#efffed44";c.lineWidth=Math.max(1,r*.34);c.beginPath();c.moveTo(o.a.x-r*.2,o.a.y-r*.25);c.lineTo(o.b.x-r*.2,o.b.y-r*.25);c.stroke()}}
 if(view.labels){
  /* Both lines follow the reader's text size, so each is broken to the width it has. */
  const titleF=canvasUnits(cv,17),noteF=canvasUnits(cv,17);
  c.textAlign="left";c.fillStyle="#e7f1e6";c.font="600 "+titleF+"px sans-serif";
  canvasLines(c,L("Representative geometry • not to scale"),w-36).forEach((line,i)=>c.fillText(line,18,Math.round(titleF*1.35)+i*Math.round(titleF*1.25),w-36));
  c.fillStyle="#b0d6bd";c.font="500 "+noteF+"px sans-serif";
  const noteLines=canvasLines(c,m.type==="Virus"?L("Conceptual virion, not an optical specimen"):(P(m,"trait")||L(shapeTraits[m.shape]||"Schematic morphology")).slice(0,84),w-36);
  noteLines.forEach((line,i)=>c.fillText(line,18,h-Math.round(noteF*.7)-(noteLines.length-1-i)*Math.round(noteF*1.25),w-36));
 }
}
function modelPane(m,part="all"){
 const title=t("Interactive 3D model","Model 3D interaktif","交互式三维模型");
 const shortTitle=t("3D model","Model 3D","三维模型"),controlTitle=t("3D controls","Kawalan 3D","三维控制");
 const view='<h2><span class="micro-title-wide">'+title+'</span><span class="micro-title-compact">'+shortTitle+'</span></h2><div class="visual micro-view scene-visual"><canvas id="model-canvas" width="800" height="560" tabindex="0" aria-label="'+esc(title+" · "+m.name)+'"></canvas><div class="caption">'+t("Drag to orbit. Arrow keys or sliders rotate the model. Teaching geometry, not to scale.","Seret untuk putar. Kekunci anak panah atau peluncur memutar model. Geometri pengajaran, bukan berskala.","拖动旋转。也可用方向键或滑块旋转。教学几何模型，非比例图。")+ '</div></div>';
 const controls='<div class="control"><label for="model-yaw">'+t("Orbit / yaw","Putaran / yaw","水平旋转")+' <span id="model-yaw-value">'+Math.round(modelYaw)+'°</span></label><input id="model-yaw" type="range" min="-180" max="180" value="'+modelYaw+'"></div><div class="control"><label for="model-pitch">'+t("Tilt / pitch","Condong / pitch","垂直倾斜")+' <span id="model-pitch-value">'+Math.round(modelPitch)+'°</span></label><input id="model-pitch" type="range" min="-80" max="80" value="'+modelPitch+'"></div><div class="control"><label for="model-zoom">'+t("Model zoom","Zum model","模型缩放")+' <span id="model-zoom-value">'+Math.round(modelZoom*100)+'%</span></label><input id="model-zoom" type="range" min=".65" max="1.5" step=".05" value="'+modelZoom+'"></div><div class="micro-model-actions"><button class="btn secondary" id="model-spin-button" data-action="model-spin" aria-pressed="'+modelSpin+'">'+modelSpinLabel()+'</button><button class="btn ghost" id="model-reset-button" data-action="model-reset">'+t("Reset view","Tetap semula","重置视图")+'</button><button class="btn ghost" id="model-labels-button" data-action="model-labels" aria-pressed="'+modelLabels+'">'+modelLabelsLabel()+ '</button></div>';
 if(part==="view")return '<section class="micro-compare-view model-pane">'+view+'</section>';
 if(part==="controls")return comparisonControls(controlTitle,controls,"model");
 return '<section class="micro-pane model-pane">'+view+'<div class="card micro-controls"><h3>'+controlTitle+'</h3>'+controls+'</div></section>';
}
function modelSpinLabel(){return modelSpin?t("Pause rotation","Jeda putaran","暂停旋转"):t("Auto rotate","Putar automatik","自动旋转")}
function modelLabelsLabel(){return modelLabels?t("Hide labels","Sorok label","隐藏标签"):t("Show labels","Papar label","显示标签")}
function syncModelControls(){
 const values=[["model-yaw",modelYaw,"°"],["model-pitch",modelPitch,"°"],["model-zoom",modelZoom,"%"]];
 for(const [id,value,unit] of values){
  const range=$("#"+id),text=$("#"+id+"-value");if(!range||!text)continue;
  range.value=value;const shown=Math.round(id==="model-zoom"?value*100:value)+unit;
  if(text.textContent!==shown)text.textContent=shown;
 }
 const spin=$("#model-spin-button"),labels=$("#model-labels-button");
 if(spin){const label=modelSpinLabel();if(spin.textContent!==label)spin.textContent=label;spin.setAttribute("aria-pressed",String(modelSpin))}
 if(labels){const label=modelLabelsLabel();if(labels.textContent!==label)labels.textContent=label;labels.setAttribute("aria-pressed",String(modelLabels))}
}
function updateModelView(){syncModelControls();drawModel()}
function bindModelPane(){
 const elem=$("#model-canvas");if(!elem)return;let drag=null;
 $("#model-yaw").addEventListener("input",e=>{modelYaw=+e.target.value;modelSpin=false;updateModelView()});
 $("#model-pitch").addEventListener("input",e=>{modelPitch=+e.target.value;modelSpin=false;updateModelView()});
 $("#model-zoom").addEventListener("input",e=>{modelZoom=+e.target.value;updateModelView()});
 const orbit=(dx,dy)=>{modelSpin=false;modelYaw=((modelYaw+dx+540)%360)-180;modelPitch=Math.max(-80,Math.min(80,modelPitch+dy));updateModelView()};
 elem.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY};modelSpin=false;syncModelControls();elem.setPointerCapture?.(e.pointerId)});
 elem.addEventListener("pointermove",e=>{if(!drag)return;orbit((e.clientX-drag.x)*.6,(e.clientY-drag.y)*.5);drag={x:e.clientX,y:e.clientY}});
 for(const evt of ["pointerup","pointercancel","lostpointercapture"])elem.addEventListener(evt,()=>{drag=null});
 elem.addEventListener("keydown",e=>{const delta={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(delta){e.preventDefault();orbit(...delta)}});
 let last=performance.now();function frame(now){if(page!=="microscope"||microscopyMode==="optical")return;if(modelSpin&&!motionReduced()){modelYaw=((modelYaw+Math.min(65,now-last)*.016+540)%360)-180;const range=$("#model-yaw"),text=$("#model-yaw-value");if(range)range.value=modelYaw;if(text)text.textContent=Math.round(modelYaw)+"°";drawModel()}last=now;raf=requestAnimationFrame(frame)}
 updateModelView();raf=requestAnimationFrame(frame);
}
const infectionRoutes=[
 {title:["Root invasion","Jangkitan akar","根部侵染"],plant:"root",p:"fusarium",examples:["fusarium","rigidoporus","rhizoctonia"],stages:["Pathogen near roots","Root surface interaction","Tissue colonization","Possible root damage"],desc:["Soil-associated microbes encounter susceptible root surfaces; disease depends on host, pathogen and environment.","Mikrob tanah berinteraksi dengan akar yang rentan; penyakit bergantung pada perumah, patogen dan persekitaran.","土壤微生物接触易感根表；病害取决于宿主、病原与环境。"],allowed:[0,1,2,3]},
 {title:["Leaf penetration","Jangkitan daun","叶片侵染"],plant:"leaf",p:"pyricularia",examples:["pyricularia","alternaria","podos"],stages:["Contact with leaf","Surface interaction","Host-cell interaction","Possible leaf lesions"],desc:["Fungal foliar pathogens interact with the leaf surface and may damage or draw resources from tissue. Routes differ among species.","Patogen kulat daun berinteraksi dengan permukaan dan tisu daun; laluan berbeza mengikut spesies.","叶部真菌可与叶表相互作用并损伤或利用组织；不同物种的侵染途径有所不同。"],allowed:[0,1,3]},
 {title:["Vascular wilt","Layu vaskular","维管束萎蔫"],plant:"stem",p:"ralstonia",examples:["ralstonia","tr4fusarium","clavi"],stages:["Root or tissue encounter","Internal association","Vascular colonization","Water transport affected"],desc:["Some pathogens colonize vascular tissue, interfering with plant water transport. A wilt symptom alone cannot identify the cause.","Sesetengah patogen menjajah tisu vaskular dan mengganggu pengangkutan air.","部分病原侵染维管组织并影响水分运输；仅凭萎蔫不能确诊。"],allowed:[0,3]},
 {title:["Oomycete disease","Penyakit oomiset","卵菌病害"],plant:"root",p:"phytophthora",examples:["phytophthora","pcapsici","pnicotianae","pythium"],stages:["Oomycete near roots","Host surface interaction","Tissue interaction","Possible rot"],desc:["Phytophthora and related oomycetes have a different biology from true fungi; disease can involve water-associated propagules and plant tissue decay.","Phytophthora dan oomiset berkaitan berbeza daripada kulat sebenar; penyakit boleh melibatkan pereputan tisu.","疫霉等卵菌不同于真菌；可涉及水环境中的繁殖体和组织腐烂。"],allowed:[0,1,3]},
 {title:["Fruit decay","Reput buah","果实腐烂"],plant:"fruit",p:"colletotrichum",examples:["colletotrichum","botrytis","dickeya"],stages:["Surface encounter","Host tissue interaction","Local colonization","Possible fruit decay"],desc:["Fruit pathogens interact with susceptible tissues. Yeast or bacterial antagonists may compete on fruit surfaces in studied systems.","Patogen buah berinteraksi dengan tisu; antagonis yis atau bakteria boleh bersaing pada permukaan buah.","果实病原与易感组织互作；某些研究中的酵母或细菌可在果表竞争。"],allowed:[0,1]},
 {title:["Virus infection","Jangkitan virus","病毒侵染"],plant:"leaf",p:"bbtv",examples:["bbtv","prsv","slcmv","cmv"],stages:["Virus associated with host","Intracellular infection","Host response","Possible mosaic or stunting"],desc:["Viruses depend on living cells and differ from fungi. Biological defence induction is a research concept, not evidence of curing established virus infection.","Virus bergantung pada sel hidup dan berbeza daripada kulat. Induksi pertahanan bukan bukti penyembuhan virus.","病毒依赖活细胞，与真菌不同。诱导防御是研究概念，并不证明能治愈已感染病毒。"],allowed:[3]}
];
const defences=[
 {title:["Competition","Persaingan","生态竞争"],m:"bacillus",ex:["bacillus","pseudomonas","metsch"],text:["Beneficial microbes can occupy niches and compete for limited resources, making establishment more difficult for some pathogens.","Mikrob bermanfaat bersaing untuk ruang dan nutrien, menyukarkan penubuhan sesetengah patogen.","有益微生物占据生态位并竞争有限资源，可增加部分病原定殖难度。"],action:["Occupy space","Mengisi ruang","占据空间"]},
 {title:["Antagonistic metabolites","Metabolit antagonis","拮抗代谢物"],m:"velezensis",ex:["velezensis","chlororaphis","bacillus"],text:["Selected strains produce substances that interfere with susceptible competitors. Effects depend on strain, target and context.","Strain tertentu menghasilkan bahan yang mengganggu pesaing rentan. Kesan bergantung pada strain dan sasaran.","部分菌株产生干扰敏感竞争者的物质；作用取决于菌株、靶标及环境。"],action:["Limit local growth","Had pertumbuhan","限制局部生长"]},
 {title:["Mycoparasitism","Mikoparasitisme","菌寄生"],m:"tricho",ex:["tricho","asperellum","clonoro"],text:["Some antagonistic fungi can contact and interact with other fungal hyphae; enzymes and competition may contribute to damage.","Sesetengah kulat antagonis berinteraksi dengan hifa kulat lain; enzim dan persaingan boleh menyebabkan kerosakan.","部分拮抗真菌可与其他真菌菌丝接触互作；酶与竞争可能参与损伤。"],action:["Hyphal contact","Hubungan hifa","菌丝接触"]},
 {title:["Induced plant defence","Pertahanan tumbuhan teraruh","诱导植物防御"],m:"tricho",ex:["tricho","bacillus","serendipita"],text:["Root-associated microbes can alter or prime plant defence responses. A primed response is not a guarantee of resistance or cure.","Mikrob akar boleh mempengaruhi atau menyediakan tindak balas pertahanan tumbuhan; bukan jaminan penyembuhan.","根相关微生物可调节或预激植物防御反应，不保证抗病或治愈。"],action:["Plant defence signalling","Isyarat pertahanan","植物防御信号"]}
];
const tr3=a=>a[lang==="ms"?1:lang==="zh"?2:0];
function drawPlant(c,plant,w,h){
 c.fillStyle="#e8e4d5";c.fillRect(0,0,w,h);c.fillStyle="#b4a38b";
 for(let i=0;i<55;i++){const x=(i*73+29)%w,y=(i*47+8)%h;c.globalAlpha=.18;c.beginPath();c.arc(x,y,2+(i%4),0,7);c.fill()}c.globalAlpha=1;
 if(plant==="leaf"){c.save();c.translate(w*.55,h*.54);c.fillStyle="#78a56b";c.beginPath();c.ellipse(0,0,w*.28,h*.28,-.38,0,7);c.fill();c.strokeStyle="#d7e5ad";c.lineWidth=4;c.beginPath();c.moveTo(-w*.25,h*.10);c.lineTo(w*.25,-h*.10);c.stroke();for(let i=0;i<7;i++){c.lineWidth=1.5;c.beginPath();c.moveTo(-w*.16+i*w*.053,h*.07-i*h*.022);c.lineTo(-w*.18+i*w*.055,-h*.11);c.stroke();c.beginPath();c.moveTo(-w*.14+i*w*.045,h*.06-i*h*.02);c.lineTo(-w*.09+i*w*.05,h*.19);c.stroke()}c.restore()}
 else if(plant==="fruit"){c.fillStyle="#96ae68";c.beginPath();c.ellipse(w*.56,h*.53,w*.31,h*.32,-.2,0,7);c.fill();c.strokeStyle="#c3cf93";c.lineWidth=5;c.stroke();c.fillStyle="#cbbc72";c.beginPath();c.ellipse(w*.56,h*.53,w*.20,h*.21,-.2,0,7);c.fill()}
 else{const x=w*.58;c.strokeStyle=plant==="stem"?"#89a96f":"#b58a60";c.lineWidth=58;c.lineCap="round";c.beginPath();c.moveTo(x,h*.12);c.bezierCurveTo(x-5,h*.37,x+30,h*.69,x-12,h*.9);c.stroke();c.strokeStyle=plant==="stem"?"#d5d990":"#dbc09a";c.lineWidth=30;c.stroke();if(plant==="stem"){for(let i=-2;i<=2;i++){c.strokeStyle="#698c62";c.lineWidth=2;c.beginPath();c.moveTo(x+i*7,h*.12);c.bezierCurveTo(x+i*7-5,h*.37,x+i*7+30,h*.69,x+i*7-12,h*.9);c.stroke()}}else{for(let i=0;i<5;i++){c.strokeStyle="#b58a60";c.lineWidth=12-i;c.beginPath();c.moveTo(x+5,h*(.28+i*.12));c.lineTo(x+(i%2?1:-1)*(w*.15),h*(.36+i*.13));c.stroke()}}}
}
// One stage index drives the heading, slider description and all stage pills.
const infectionStageIndex=()=>Math.min(3,Math.max(0,Math.floor(infectionPhase+.18)));
function syncInfectionTimeline(){
 const step=infectionStageIndex(),stage=L(infectionRoutes[infectionIndex].stages[step]);
 const heading=$("#infection-stage"),range=$("#infection-range"),count=$("#infection-stage-count"),play=$("#infection-play-button");
 if(heading.textContent!==stage)heading.textContent=stage;
 const progress=(step+1)+" / 4";
 if(count.textContent!==progress)count.textContent=progress;
 range.value=Math.min(3,infectionPhase);
 if(range.getAttribute("aria-valuetext")!==stage)range.setAttribute("aria-valuetext",stage);
 const playLabel=infectionPlay?t("Pause","Jeda","暂停"):t("Play","Main","播放");
 if(play.textContent!==playLabel)play.textContent=playLabel;
 for(const button of document.querySelectorAll(".phase-labels [data-phase]")){
  const active=Number(button.dataset.phase)===step,pressed=String(active);
  if(button.getAttribute("aria-pressed")!==pressed){
   button.setAttribute("aria-pressed",pressed);
   button.classList.toggle("active",active);
  }
 }
}
function drawInfection(){
 const route=infectionRoutes[infectionIndex],d=defences[defenceIndex],phase=infectionPhase;
 for(const [sel,withDef] of [["#infect-a",false],["#infect-b",true]]){
  const cv=$(sel);if(!cv)continue;let c=cv.getContext("2d"),w=cv.width,h=cv.height;drawPlant(c,route.plant,w,h);
  let p=Math.min(3,phase),t0=p/3,tx=w*.56,ty=h*.5;
  // Entirely illustrative positions. No dose or probability.
  for(let i=0;i<13;i++){
   let a=i*2.4,dx=Math.sin(a)*w*.15,dy=Math.cos(a)*h*.26;
   let x=w*(.13+.41*t0)+dx*(1-.37*t0),y=h*.51+dy*(1-.55*t0);
   if(withDef&&defenceIndex===0){x-=Math.max(0,p-1)*w*.07;y+=Math.sin(a)*20}
   if(withDef&&defenceIndex===2&&p>1.3){x-=w*.03*(p-1);y+=Math.cos(a)*10}
   c.globalAlpha=withDef&&defenceIndex===1&&p>1.4?.5:1;c.fillStyle="#b54d42";c.strokeStyle="#7e312e";c.lineWidth=1.4;
   if(["fusarium","pyricularia","colletotrichum"].includes(route.p)&&p>1){c.beginPath();c.moveTo(x-9,y+2);c.quadraticCurveTo(x,y-10,x+19,y-11);c.strokeStyle="#b54d42";c.lineWidth=4;c.stroke()}
   else{c.beginPath();c.ellipse(x,y,route.p==="bbtv"?5:8,5,a,0,7);c.fill();c.stroke()}
   c.globalAlpha=1;
  }
  if(p>2){c.fillStyle="rgba(160,70,49,"+(p-2)*.38+")";c.beginPath();c.ellipse(tx,ty,45+(p-2)*20,60,0,0,7);c.fill()}
  if(withDef){
   c.strokeStyle="#398d75";c.fillStyle="#398d75";
   if(defenceIndex===3){c.strokeStyle="#409b97";c.lineWidth=3;for(let i=0;i<3;i++){c.globalAlpha=.6*(1-((p+i*.34)%1));c.beginPath();c.ellipse(tx,ty,25+((p+i*.34)%1)*75,47+((p+i*.34)%1)*60,0,0,7);c.stroke()}c.globalAlpha=1}
   else if(defenceIndex===2){for(let i=0;i<7;i++){let y=h*.27+i*h*.083;c.lineWidth=4;c.beginPath();c.moveTo(w*.82,y);c.bezierCurveTo(w*.65,y-28,w*.52,y+23,w*.44,y+4);c.stroke();c.beginPath();c.moveTo(w*.59,y+5);c.lineTo(w*.5,y+17);c.stroke()}}
   else{for(let i=0;i<23;i++){let y=h*.17+(i%11)*h*.065,x=w*(.36+(i%3)*.067)+Math.sin(i*2)*9;c.save();c.translate(x,y);c.rotate(i*.78);c.fillStyle="#287e69";c.beginPath();c.ellipse(0,0,7,4,0,0,7);c.fill();c.restore();if(defenceIndex===1){c.strokeStyle="#75a889";c.globalAlpha=.4; c.beginPath();c.arc(x,y,10+Math.sin(p*4+i)*5,0,7);c.stroke();c.globalAlpha=1}}}
  }
  c.fillStyle="#304538";const sceneF=canvasUnits(cv,17);c.font="600 "+sceneF+"px sans-serif";c.textAlign="left";
  const sceneLines=canvasLines(c,withDef?tr3(d.action):t("Conceptual pathogen interaction","Interaksi konsep patogen","病原互作概念图"),w-24);
  sceneLines.forEach((line,i)=>c.fillText(line,12,h-Math.round(sceneF*.55)-(sceneLines.length-1-i)*Math.round(sceneF*1.25),w-24));
 }
 syncInfectionTimeline();
}
function infectionPage(){
 const r=infectionRoutes[infectionIndex],d=defences[defenceIndex],step=infectionStageIndex();const m=profileById(r.p);
 return heading(sectionName("infection"),t("Follow the conceptual interaction between a plant and a pathogen, then explore an intervention mechanism side by side.","Ikuti interaksi konsep antara tumbuhan dan patogen, kemudian bandingkan mekanisme intervensi.","观察植物与病原的概念性互作，并并排探索干预机制。"))+
 '<div class="card simulation-select"><div class="control"><label for="infection-route">'+t("Infection pathway","Laluan jangkitan","侵染途径")+'</label><select id="infection-route">'+infectionRoutes.map((x,i)=>'<option value="'+i+'" '+(infectionIndex===i?'selected':'')+'>'+tr3(x.title)+'</option>').join('')+'</select></div><div class="control"><label for="defence-mode">'+t("Biological defence mechanism","Mekanisme pertahanan biologi","生防机制")+'</label><select id="defence-mode">'+r.allowed.map(i=>'<option value="'+i+'" '+(defenceIndex===i?'selected':'')+'>'+tr3(defences[i].title)+'</option>').join('')+'</select></div></div>'+
 '<div class="infection-grid"><article class="scene-box"><h2>'+t("Pathogen–plant interaction","Interaksi patogen–tumbuhan","病原与植物互作")+'</h2><canvas width="520" height="310" id="infect-a"></canvas></article><article class="scene-box"><h2>'+t("With a biological mechanism","Dengan mekanisme biologi","有生防机制介入")+'</h2><canvas width="520" height="310" id="infect-b"></canvas></article></div>'+
 '<div class="card timeline-panel"><div class="row"><div><small class="subtle">'+t("Conceptual stage","Peringkat konsep","概念阶段")+' · <span id="infection-stage-count">'+(step+1)+' / 4</span></small><h3 id="infection-stage">'+esc(L(r.stages[step]))+'</h3></div><button class="btn secondary" id="infection-play-button" data-action="infection-play">'+(infectionPlay?t("Pause","Jeda","暂停"):t("Play","Main","播放"))+'</button></div><input id="infection-range" type="range" min="0" max="3" step=".02" value="'+infectionPhase+'" aria-label="'+t("Conceptual stage","Peringkat konsep","概念阶段")+'" aria-valuetext="'+esc(L(r.stages[step]))+'"><div class="phase-labels" role="group" aria-label="'+t("Select infection stage","Pilih peringkat jangkitan","选择侵染阶段")+'">'+r.stages.map((s,i)=>'<button type="button" class="chip phase-pill'+(step===i?" active":"")+'" data-phase="'+i+'" aria-pressed="'+(step===i)+'"><span class="phase-marker" aria-hidden="true"><span>'+(i+1)+'</span></span><span>'+esc(s)+'</span></button>').join('')+'</div><div class="sim-legend"><span><i style="background:#b54d42"></i>'+t("Pathogen","Patogen","病原体")+'</span><span><i style="background:#398d75"></i>'+t("Beneficial microbe / defence signal","Mikrob bermanfaat / isyarat","有益微生物／防御信号")+'</span></div></div>'+
 '<div class="atlas-pairs"><article class="card"><h2>'+tr3(r.title)+'</h2><p>'+tr3(r.desc)+'</p><div class="steps">'+r.examples.map(id=>'<button class="step" data-detail="'+id+'">'+esc(profileById(id).name)+'</button>').join('')+'</div></article><article class="card"><h2>'+tr3(d.title)+'</h2><p>'+tr3(d.text)+'</p><div class="steps">'+d.ex.map(id=>'<button class="step" data-detail="'+id+'">'+esc(profileById(id).name)+'</button>').join('')+'</div></article></div>'+
 note(t("These scenes illustrate possible mechanisms, not infection instructions, experimental outcomes, healing, measured control percentages or recommendations for particular products. The display does not establish that the selected beneficial organism controls the selected pathogen.","Babak ini menunjukkan mekanisme yang mungkin, bukan keputusan eksperimen, peratus kawalan, arahan jangkitan atau cadangan produk.","场景展示可能机制，而非侵染操作、实验结果、防效百分比、治愈承诺或特定产品建议。"))+
 '<div class="card compare-strategies"><h2>'+t("Why consider biological control?","Mengapa pertimbangkan kawalan biologi?","为何考虑生物防治？")+'</h2><div class="strategy-grid"><section><h3>'+t("Biological options","Pilihan biologi","生物方案")+'</h3><p>'+t("May occupy niches, interact with pathogens, stimulate plant responses and diversify control mechanisms. Establishment, storage, environment and strain identity matter.","Boleh bersaing, berinteraksi dengan patogen dan mempelbagaikan mekanisme kawalan. Identiti strain dan persekitaran penting.","可能占据生态位、与病原互作、刺激植株反应并增加防治机制多样性。定殖、环境与菌株身份很重要。")+'</p></section><section><h3>'+t("Conventional fungicides","Fungisid konvensional","传统杀菌剂")+'</h3><p>'+t("Can provide predictable control when the target is susceptible and the product is registered for the crop. Resistance, non-target effects and label constraints matter.","Boleh memberi kawalan jika sasaran rentan dan produk berdaftar untuk tanaman. Kerintangan dan label penting.","当病原敏感且产品登记适用于该作物时可提供可靠防效；需考虑抗药性、非靶标影响及标签。")+'</p></section></div><p class="subtle">'+t("Use locally validated evidence to choose or integrate methods. A biological product is not inherently safer or more effective; mixtures can harm beneficial microbes and must not be assumed compatible.","Guna bukti tempatan untuk memilih atau menggabungkan kaedah. Campuran tidak semestinya serasi.","应根据本地验证证据选择或整合方法。生物制剂并非天然更安全有效，不应假设混配相容。")+'</p>'+r.examples.map(id=>fungiFold(id,"",t("Fungicide evidence","Bukti fungisid","杀菌剂证据")+': '+organismHTML(profileById(id)))).join('')+refList(["trichoreview","biofertreview","biocontrol","fracgroups"])+'</div>';
}
Object.assign(refs,{
 frac2026:["FRAC 2026 mode-of-action poster","https://www.frac.info/media/dgzitoos/frac-moa-poster-2026.pdf","Technical reference"],
 sismarp:["Department of Agriculture Malaysia: SISMARP registered pesticide information","https://epengembangan.doa.gov.my/teknologi/aplikasi-mudah-alih/sismarp/","Local registration resource"]
});
const fungicideGroups=[
 {code:"1",name:"MBC / benzimidazoles",ingredients:"Carbendazim, thiophanate-methyl",target:"β-tubulin / mitosis",targetType:"division",scope:"Fungus",effect:["Interferes with microtubule assembly and nuclear division in susceptible fungi.","Mengganggu pembentukan mikrotubul dan pembahagian nukleus kulat rentan.","干扰敏感真菌的微管组装及细胞核分裂。"],limit:"Resistance is widespread in some pathogen populations. Not a universal control for fungi."},
 {code:"3",name:"DMI / sterol demethylation inhibitors",ingredients:"Difenoconazole, tebuconazole, hexaconazole",target:"C14-demethylase (CYP51)",targetType:"membrane",scope:"Fungus",effect:["Disrupts synthesis of fungal membrane sterols; susceptible growth can be impaired.","Mengganggu sintesis sterol membran kulat; pertumbuhan rentan boleh terjejas.","干扰真菌膜甾醇合成，使敏感菌生长受抑。"],limit:"Activity varies greatly among species and compounds. Oomycetes differ in sterol biology; do not assume DMI efficacy."},
 {code:"4",name:"Phenylamides",ingredients:"Metalaxyl, Metalaxyl-M (mefenoxam)",target:"RNA polymerase I",targetType:"rna",scope:"Oomycete",effect:["Interferes with RNA synthesis in susceptible oomycetes.","Mengganggu sintesis RNA dalam oomiset rentan.","干扰敏感卵菌的 RNA 合成。"],limit:"Phenylamides target oomycetes rather than most true fungi. Resistance can substantially reduce activity.",refs:["fracpa"]},
 {code:"7",name:"SDHI / succinate dehydrogenase inhibitors",ingredients:"Boscalid, fluopyram, fluxapyroxad",target:"Mitochondrial complex II",targetType:"respiration",scope:"Fungus",effect:["Interrupts energy metabolism at respiratory complex II in susceptible fungi.","Mengganggu metabolisme tenaga di kompleks respirasi II kulat rentan.","抑制敏感真菌呼吸链复合体 II，影响能量代谢。"],limit:"Differences in binding, target and sensitivity matter; resistance and cross-resistance are documented.",refs:["fracsdhi"]},
 {code:"9",name:"Anilinopyrimidines",ingredients:"Cyprodinil, pyrimethanil",target:"Amino-acid / protein-related processes; mode not fully resolved",targetType:"metabolism",scope:"Fungus",effect:["Can disrupt infection-related processes in sensitive fungal targets.","Boleh mengganggu proses berkaitan jangkitan dalam kulat rentan.","可干扰敏感真菌与侵染相关的过程。"],limit:"Target biology is less fully resolved than some other groups. Confirm crop-pathogen label and evidence."},
 {code:"11",name:"QoI / strobilurin-related fungicides",ingredients:"Azoxystrobin, pyraclostrobin, trifloxystrobin",target:"Mitochondrial complex III, Qo site",targetType:"respiration",scope:"Both",effect:["Interrupts electron transport and limits energy generation in susceptible targets.","Mengganggu pengangkutan elektron dan penghasilan tenaga dalam sasaran rentan.","抑制敏感靶标的电子传递及能量生成。"],limit:"Some fungi and some oomycetes are susceptible; species and resistance status vary. FRAC 11 has cross-resistance concerns.",refs:["fracqoi"]},
 {code:"12",name:"Phenylpyrroles",ingredients:"Fludioxonil",target:"Osmotic signal transduction",targetType:"signal",scope:"Fungus",effect:["Disrupts regulation of osmotic stress in sensitive fungal cells.","Mengganggu kawalan tekanan osmosis dalam sel kulat rentan.","扰乱敏感真菌细胞的渗透胁迫信号调控。"],limit:"Sensitivity and approved uses vary. Not a blanket treatment for all fungi."},
 {code:"16.1",name:"Melanin biosynthesis inhibitors (MBI-R)",ingredients:"Tricyclazole, pyroquilon",target:"Melanin biosynthesis reductase",targetType:"entry",scope:"Fungus",effect:["Can disrupt melanin-dependent entry structures in certain fungal pathogens, such as rice blast.","Boleh mengganggu struktur kemasukan bergantung melanin dalam patogen tertentu seperti karah padi.","可干扰某些真菌病原（如稻瘟病菌）依赖黑色素的侵入结构。"],limit:"Primarily a specific infection-stage mechanism, not general killing of all fungal cells."},
 {code:"19",name:"Polyoxins",ingredients:"Polyoxin D",target:"Chitin synthase",targetType:"wall",scope:"Fungus",effect:["Interferes with synthesis of chitin in sensitive fungal cell walls.","Mengganggu sintesis kitin pada dinding sel kulat rentan.","干扰敏感真菌细胞壁几丁质的合成。"],limit:"Oomycete wall composition differs from true fungi; target presence alone does not establish susceptibility."},
 {code:"40",name:"CAA / carboxylic acid amides",ingredients:"Dimethomorph, mandipropamid",target:"Cellulose synthase",targetType:"wall",scope:"Oomycete",effect:["Disrupts cell-wall formation in susceptible oomycetes.","Mengganggu pembentukan dinding sel oomiset rentan.","干扰敏感卵菌的细胞壁形成。"],limit:"Different oomycete taxa and isolates have different sensitivity; not a general fungal mode."},
 {code:"49",name:"OSBPI / lipid homeostasis inhibitors",ingredients:"Oxathiapiprolin",target:"Oxysterol-binding protein-related target",targetType:"membrane",scope:"Oomycete",effect:["Interferes with lipid regulation and transfer in susceptible oomycetes.","Mengganggu kawalan dan pemindahan lipid dalam oomiset rentan.","干扰敏感卵菌的脂质稳态与转运。"],limit:"Target specificity does not prove efficacy against every oomycete or approval on a crop."},
 {code:"M01",name:"Copper compounds",ingredients:"Copper hydroxide, copper oxychloride",target:"Multiple cellular sites",targetType:"multi",scope:"Both",effect:["Multiple biochemical interactions can affect susceptible microorganisms, including some bacteria.","Interaksi biokimia berbilang boleh menjejaskan mikrob rentan termasuk sesetengah bakteria.","多位点生化作用可影响敏感微生物，包括某些细菌。"],limit:"Activity, crop tolerance, residue and non-target effects differ. Some bacteria show copper resistance."},
 {code:"M02",name:"Sulfur",ingredients:"Elemental sulfur",target:"Multiple cellular processes",targetType:"multi",scope:"Fungus",effect:["Multisite interference can impair susceptible fungal processes.","Gangguan berbilang tapak boleh menjejaskan proses kulat rentan.","多位点干扰可影响敏感真菌的细胞过程。"],limit:"Activity and crop safety vary. A contact material does not cure every systemic disease."},
 {code:"M03",name:"Dithiocarbamates",ingredients:"Mancozeb, metiram",target:"Multiple enzyme processes",targetType:"multi",scope:"Both",effect:["A multisite category that can interfere with several microbial biochemical processes.","Kategori berbilang tapak boleh mengganggu beberapa proses biokimia mikrob.","多位点杀菌剂可干扰多种微生物生化过程。"],limit:"Approvals differ by jurisdiction and crop; an ingredient name does not imply current permission."},
 {code:"M04",name:"Phthalimides",ingredients:"Captan, folpet",target:"Multiple cellular processes",targetType:"multi",scope:"Both",effect:["Interferes at multiple biochemical sites in susceptible targets.","Mengganggu pelbagai tapak biokimia dalam sasaran rentan.","干扰敏感靶标的多个生化位点。"],limit:"Spectrum, compatibility and crop safety must be assessed using approved labels and evidence."},
 {code:"M05",name:"Chloronitriles",ingredients:"Chlorothalonil",target:"Multiple cellular processes",targetType:"multi",scope:"Both",effect:["Multisite biochemical interference affects susceptible fungal or oomycete development.","Gangguan biokimia berbilang menjejaskan kulat atau oomiset rentan.","多位点生化干扰影响敏感真菌或卵菌发育。"],limit:"Country-specific regulatory status can differ. This entry is a mechanism example, not a use recommendation."}
];
expandFungicideGroups();
function targetCompatibility(g,m){
 if(m.type==="Virus")return t("Viruses lack the fungal cell machinery shown. These modes do not establish antiviral efficacy.","Virus tiada jentera sel kulat yang ditunjukkan. Tiada bukti keberkesanan antivirus.","病毒没有图示真菌细胞结构；这些机制不代表抗病毒效果。");
 if(m.type==="Bacterium")return g.code==="M01"?t("Copper compounds can affect some susceptible bacteria, but bacterial copper resistance and product labels matter. No efficacy claim.","Kuprum boleh menjejaskan sesetengah bakteria rentan; kerintangan dan label penting.","铜制剂可影响部分敏感细菌；仍须考虑抗性及标签，不作防效声明。"):t("Bacteria have different cell structures. Do not infer control from a fungal-target mechanism.","Bakteria mempunyai struktur sel berbeza. Jangan anggap kawalan daripada mekanisme kulat.","细菌细胞结构不同；不能据真菌靶点推断防效。");
 if(m.type!=="Fungus"&&m.type!=="Oomycete")return t("No target-scope assessment is provided for this organism group.","Tiada penilaian skop sasaran untuk kumpulan ini.","未提供此类群的靶点适用性评估。");
 if(g.scope===m.type||g.scope==="Both")return t("Mechanism is relevant to some organisms in this broad group. Susceptibility of this profile is NOT established by the classification.","Mekanisme relevan kepada sesetengah organisma dalam kumpulan ini. Kerentanan profil ini tidak dibuktikan.","机制与此大类群中的部分生物有关；分类本身不证明该条目的敏感性。");
 return t("This is not the primary organism group for this mechanism. Do not assume efficacy.","Ini bukan kumpulan sasaran utama mekanisme ini. Jangan anggap keberkesanan.","该机制主要靶标并非此类群，不能假设有效。")
}
function moaDependentHTML(){
 const a=ingredientEntry(efficacyIngredient)||ingredientCatalog()[0],g=a.group,m=profileById(moaPathogen)||microbes[0],state=pairState(m,a);moaCode=g.code;if(!isBeneficialTarget(m))initRotation(m);
 /* A filtered list that no longer holds the assessed organism leaves no verdict on screen:
    the reader picks one of the results first. */
 finderRenderedKey=moaDependentKey();
 if(finderPendingChoice())return finderPendingPanelHTML();
 /* A search that matched nothing keeps this organism, and on a phone its name is a screen
    above: repeat it over the evidence, so nobody reads the verdict against the wrong organism. */
 const echo=finderFiltering()&&!finderMatches().length?finderEchoHTML(m):"";
 const anim=state.positive&&g.targetType!=="host"&&!["guidance"].includes(state.kind)&&state.rows.some(r=>["field","plant","lab"].includes(r.kind));
 return echo+(isBeneficialTarget(m)?protectionPanel(m,a):efficacyPanel(m,a,state)+
 evidenceDirectoryHTML(m)+
 '<section class="eff-mechanism"><h2>'+t("How the ingredient acts","Bagaimana perawis bertindak","有效成分如何作用")+'</h2><div class="labgrid">'+(anim?'<div class="visual scene-visual"><canvas id="moa-canvas" width="800" height="520" aria-label="'+esc(t("Conceptual animation of molecular target in a susceptible cell","Animasi konsep sasaran molekul dalam sel yang rentan","敏感细胞中分子靶点的概念动画"))+'"></canvas><div class="caption">'+t("Illustration of a susceptible target cell only. The animation does not predict efficacy, resistance, dose or field response.","Ilustrasi sel sasaran rentan sahaja; bukan ramalan keberkesanan atau dos.","仅为敏感靶细胞概念图；不预测防效、抗药性、剂量或田间反应。")+'</div></div>':'<div class="card eff-no-animation"><span class="eff-icon" aria-hidden="true">◎</span><h3>'+t("No pathogen-response animation for this match","Tiada animasi tindak balas untuk padanan ini","不显示该匹配的病原反应动画")+'</h3><p>'+t("A generic target illustration would imply a response that is not established here, or a mechanism that involves the host rather than a single cell target.","Ilustrasi umum boleh memberi gambaran tindak balas yang belum dibuktikan, atau mekanisme hos.","通用靶点图可能暗示未经证实的反应，或忽略涉及宿主的机制。")+'</p></div>')+
 '<article class="card sim-controls"><span class="badge">FRAC '+esc(g.code)+'</span><h2>'+esc(a.name)+'</h2>'+field(t("Mode of action","Mekanisme tindakan","作用机制"),esc(L(g.name)))+field(t("Biochemical target","Sasaran biokimia","生化靶点"),esc(L(g.target)))+field(t("Conceptual response in susceptible targets","Tindak balas dalam sasaran rentan","敏感靶标的概念反应"),tr3(g.effect))+field(t("Target limitations","Had sasaran","靶标局限"),esc(L(g.limit)))+(anim?'<button class="btn secondary" data-action="moa-play">'+(moaPlay?t("Pause animation","Jeda animasi","暂停动画"):t("Play animation","Main animasi","播放动画"))+'</button>':'')+refList(["frac2026","fraclist24",...(g.refs||[])])+'</article></div></section>'+
 '<div class="card moa-list"><h2>'+t("Mode-of-action directory","Direktori mekanisme tindakan","作用机制目录")+'</h2><p class="subtle">'+t("Select a group to inspect one ingredient in that group. This does not imply suitability.","Pilih kumpulan untuk melihat satu perawis. Ini tidak membuktikan kesesuaian.","选择分组以查看其中一个成分，不表示适用。")+'</p><input id="moa-query" type="search" placeholder="Search FRAC code, active ingredient, target..." value="'+esc(moaQuery)+'"><div id="moa-results"></div></div>'+
 '<section class="card evidence-ladder"><h2>'+t("How do we know a fungicide works?","Bagaimana mengetahui fungisid berkesan?","如何知道杀菌剂有效？")+'</h2><div class="evidence-steps">'+[
 [t("Confirm the cause","Sahkan punca","确认病因"),t("Different pathogens, nutrient disorders and root damage can look alike. Use crop history and appropriate diagnosis.","Patogen dan masalah nutrien boleh serupa. Gunakan sejarah tanaman dan diagnosis sesuai.","不同病原及缺素、根部损伤可能相似。结合病史与适当诊断。")],
 [t("Review susceptibility","Semak kerentanan","查看敏感性"),t("Published laboratory sensitivity can show inhibition of a specific isolate. EC50 describes a measured 50% response, not a field dose or guaranteed control.","Data makmal boleh menunjukkan perencatan isolat. EC50 bukan dos ladang.","已发表的实验室敏感性数据可显示特定分离株受抑情况。EC50 表示测得的半数效应，不是田间用量。")],
 [t("Look for crop-specific evidence","Cari bukti khusus tanaman","查找作物特定证据"),t("Replicated crop trials are needed to assess disease reduction, crop safety, consistency and yield under relevant conditions.","Ujian tanaman berulang diperlukan untuk menilai pengurangan penyakit, keselamatan tanaman dan konsistensi.","需用重复作物试验评估病害减少、安全性、稳定性及产量。")],
 [t("Check resistance and registration","Semak kerintangan dan pendaftaran","核查抗药性与登记"),t("FRAC groups describe targets and resistance relationships, not a pesticide approval. Verify current local registration for the crop and disease and follow the label.","Kumpulan FRAC menerangkan sasaran dan kerintangan, bukan kelulusan. Semak pendaftaran tempatan dan label.","FRAC 分组描述靶标与抗性关系，不等于登记许可。核实当地作物和病害的现行登记并遵循标签。")]].map(([a,b],i)=>'<div class="evidence-step"><span>'+ (i+1)+'</span><div><h3>'+a+'</h3><p>'+b+'</p></div></div>').join('')+'</div>'+note(t("Fungicides can also affect non-target and beneficial organisms. Compatibility with a microbial product requires product-specific evidence; do not infer it from FRAC group or mix products merely because both are registered.","Fungisid juga boleh menjejaskan organisma bermanfaat. Keserasian produk mikrob memerlukan bukti khusus; jangan anggap campuran serasi.","杀菌剂也可能影响非靶标及有益微生物。微生物产品相容性需特定证据，不应仅凭 FRAC 分组或登记情况假设可以混配。"))+refList(["fracres","frac2026","sismarp"])+'</section>');
}
function moaPage(){
 const m=profileById(moaPathogen)||microbes[0],a=ingredientEntry(efficacyIngredient)||ingredientCatalog()[0];
 /* Everything that follows the picker depends on the assessed organism, so it lives in one
    container the search can replace without touching the live search box. */
 return heading(sectionName("fungicides"),t("Check active ingredient–pathogen evidence, then explore the biochemical mechanism and resistance. FRAC is a mode-of-action classification, not an efficacy rating.","Semak bukti perawis–patogen, mekanisme biokimia dan kerintangan. FRAC bukan penarafan keberkesanan.","查询有效成分与病原的证据、作用机制及抗药性。FRAC 是作用机制分类，不是防效评级。"))+fungicideModeHTML()+(fungicideMode==="ingredient"?reverseFungicideHTML():evidencePickerHTML(m,a)+'<div id="moa-dependent">'+moaDependentHTML()+'</div>');
}
function moaResults(){
 const q=moaQuery.trim().toLowerCase(),found=fungicideGroups.filter(x=>[x.code,x.name,x.ingredients,x.target,x.scope].join(" ").toLowerCase().includes(q));
 $("#moa-results").innerHTML='<p class="subtle">'+found.length+' '+t("FRAC groups","kumpulan FRAC","\u4e2a FRAC \u7ec4")+'</p><div class="moa-group-grid">'+found.map(g=>'<button class="moa-group '+(g.code===moaCode?'active':'')+'" data-moa="'+g.code+'"><span>FRAC '+g.code+'</span><b>'+esc(L(g.name))+'</b><small>'+esc(L(g.target))+'</small><small>'+esc(g.ingredients)+'</small></button>').join('')+'</div>'+(found.length?'':'<p class="empty">No matching group.</p>');
}
function drawMoa(now=0){
 const cv=$("#moa-canvas");if(!cv)return;const c=cv.getContext("2d"),w=cv.width,h=cv.height,g=fungicideGroups.find(x=>x.code===moaCode)||fungicideGroups[0],p=motionReduced()?0:Math.sin(now/500)*.5+.5;
 const grad=c.createRadialGradient(w*.45,h*.4,20,w*.5,h*.5,w*.6);grad.addColorStop(0,"#355b4c");grad.addColorStop(1,"#142a27");c.fillStyle=grad;c.fillRect(0,0,w,h);
 /* The cell is drawn between its two pieces of wording, which are as tall as the reader
    asked for and may each run to two lines. */
 const moaTitleF=canvasUnits(cv,17),moaNoteF=canvasUnits(cv,17);
 c.font="600 "+moaTitleF+"px sans-serif";
 const moaTitle=canvasLines(c,"FRAC "+g.code+" · "+L(g.target),w-28);
 c.font="500 "+moaNoteF+"px sans-serif";
 const moaNote=canvasLines(c,t("Cell schematic  •  highlighted target  •  not to scale","Skema sel  •  sasaran ditandakan  •  bukan skala","细胞示意图  •  已标出靶点  •  非比例图"),w-24);
 const topBand=moaTitle.length*Math.round(moaTitleF*1.25)+Math.round(moaTitleF*.5),
       footBand=moaNote.length*Math.round(moaNoteF*1.25)+Math.round(moaNoteF*.5);
 const cx=w*.5,cy=topBand+(h-topBand-footBand)/2,rx=w*.29,ry=Math.min(h*.32,(h-topBand-footBand)/2-6);
 c.fillStyle="#9fb887";c.strokeStyle="#cadfa9";c.lineWidth=7;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fill();c.stroke();c.strokeStyle="#506c50";c.lineWidth=8;c.beginPath();c.ellipse(cx,cy,rx-13,ry-13,0,0,7);c.stroke();c.fillStyle="#c4d6a7";c.beginPath();c.ellipse(cx,cy,rx-22,ry-22,0,0,7);c.fill();
 // Generic eukaryotic cell cutaway, not the selected organism's measured anatomy.
 c.fillStyle="#839cc2";c.strokeStyle="#4b6e9b";c.lineWidth=3;c.beginPath();c.ellipse(cx-61,cy-19,56,44,0,0,7);c.fill();c.stroke();
 c.strokeStyle="#d1edf5";c.lineWidth=3;c.beginPath();c.moveTo(cx-88,cy-29);c.bezierCurveTo(cx-106,cy+10,cx-34,cy-54,cx-39,cy+10);c.stroke();
 const mx=cx+95,my=cy+47;c.fillStyle="#d4a56a";c.strokeStyle="#8f6b45";c.lineWidth=3;c.beginPath();c.ellipse(mx,my,65,32,-.35,0,7);c.fill();c.stroke();for(let i=0;i<6;i++){c.beginPath();c.moveTo(mx-46+i*15,my-7);c.quadraticCurveTo(mx-58+i*15,my+18,mx-33+i*15,my+8);c.stroke()}
 c.strokeStyle="#6b9777";c.lineWidth=3;c.beginPath();c.moveTo(cx-53,cy+85);c.lineTo(cx+51,cy-70);c.stroke();c.beginPath();c.moveTo(cx-68,cy-60);c.lineTo(cx+60,cy+80);c.stroke();for(let i=0;i<12;i++){c.fillStyle="#889e6b";c.beginPath();c.arc(cx+Math.sin(i*2.3)*rx*.72,cy+Math.cos(i*3)*ry*.68,4,0,7);c.fill()}
 let targets=[];
 switch(g.targetType){case"wall":targets=[V(cx+rx-3,cy,0),V(cx,cy-ry+3,0)];break;case"membrane":targets=[V(cx-rx+15,cy,0),V(cx,cy+ry-15,0)];break;case"rna":targets=[V(cx-61,cy-19,0)];break;case"respiration":targets=[V(mx,my,0)];break;case"division":targets=[V(cx-12,cy-9,0)];break;case"entry":targets=[V(cx,cy+ry,0)];break;case"signal":targets=[V(cx+rx*.47,cy-ry*.46,0),V(cx-80,cy+65,0)];break;case"multi":targets=[V(cx-61,cy-19,0),V(mx,my,0),V(cx-rx+15,cy,0),V(cx+rx*.4,cy-ry*.55,0)];break;default:targets=[V(cx+15,cy-45,0),V(cx-45,cy+73,0)]}
 for(let i=0;i<targets.length;i++){const {x,y}=targets[i];c.strokeStyle="#e74e41";c.lineWidth=4;c.beginPath();c.arc(x,y,23+p*11,0,7);c.stroke();c.globalAlpha=.38*(1-p);c.fillStyle="#ed5c45";c.beginPath();c.arc(x,y,36,0,7);c.fill();c.globalAlpha=1;c.strokeStyle="#ce4a3e";c.lineWidth=3;c.beginPath();c.moveTo(x-8,y-8);c.lineTo(x+8,y+8);c.moveTo(x+8,y-8);c.lineTo(x-8,y+8);c.stroke()}
 c.fillStyle="#f1f6e5";c.font="600 "+moaTitleF+"px sans-serif";c.textAlign="center";
 moaTitle.forEach((line,i)=>c.fillText(line,cx,Math.round(moaTitleF*1.25)+i*Math.round(moaTitleF*1.25),w-28));
 c.fillStyle="#d0e3ce";c.font="500 "+moaNoteF+"px sans-serif";
 moaNote.forEach((line,i)=>c.fillText(line,cx,h-Math.round(moaNoteF*.6)-(moaNote.length-1-i)*Math.round(moaNoteF*1.25),w-24));
}
function visualClick(d){
 if(reverseClick(d))return true;
 if(d.finderProfile){chooseFinderProfile(d.finderProfile);return true}
 if(d.microscopyMode){switchMicroscopyMode(d.microscopyMode);return true}
 if(d.action==="model-spin"){modelSpin=!modelSpin;updateModelView();return true}
 if(d.action==="model-reset"){modelYaw=35;modelPitch=-15;modelZoom=1;modelSpin=false;updateModelView();return true}
 if(d.action==="model-labels"){modelLabels=!modelLabels;updateModelView();return true}
 if(d.action==="infection-play"){infectionPlay=!infectionPlay;syncInfectionTimeline();return true}
 if(d.phase!==undefined){infectionPhase=+d.phase;infectionPlay=false;drawInfection();showResult(".infection-grid");return true}
 if(d.action==="moa-play"){moaPlay=!moaPlay;render();return true}
 if(d.effIngredient){setEvidenceIngredient(d.effIngredient);render();document.querySelector("#eff-summary")?.scrollIntoView?.({block:"start"});return true}
 if(d.effFilter){efficacyFilter=d.effFilter;render();return true}
 /* Back to every record: the category and the crop filter both go, since either can be what
    emptied the list. */
 if(d.effShowAll){efficacyFilter="all";if(typeof pathogenFinder==="object")pathogenFinder.crop="";render();return true}
 if(d.moa){const matches=ingredientCatalog().filter(a=>a.group.code===d.moa),specific=matches.find(a=>evidenceFor(moaPathogen,a.name).length);setEvidenceIngredient((specific||matches[0])?.name);render();document.querySelector("#eff-summary")?.scrollIntoView?.({block:"start"});return true}
 return false;
}
function visualBind(){
 if(page==="microscope"&&microscopyMode!=="optical")bindModelPane();
 if(page==="infection"){
  $("#infection-route").addEventListener("change",e=>{infectionIndex=+e.target.value;let allowed=infectionRoutes[infectionIndex].allowed;if(!allowed.includes(defenceIndex))defenceIndex=allowed[0];infectionPhase=0;render();showResult(".infection-grid")});
  $("#defence-mode").addEventListener("change",e=>{defenceIndex=+e.target.value;infectionPhase=0;render();showResult(".infection-grid")});
  $("#infection-range").addEventListener("input",e=>{infectionPhase=+e.target.value;infectionPlay=false;drawInfection()});
  let last=performance.now();function frame(now){if(page!=="infection")return;if(infectionPlay&&!motionReduced()){infectionPhase=(infectionPhase+Math.min(65,now-last)*.00037)%3.02;drawInfection()}last=now;raf=requestAnimationFrame(frame)}drawInfection();raf=requestAnimationFrame(frame);
 }
 if(page==="fungicides"){
  if(fungicideMode==="ingredient"){bindReverseFungicides();return;}
  bindMoaDependent();  /* which binds the finder too */
 }
}
/* Bound on its own as well, because the search rebuilds this part of the screen when it
   changes the assessed organism. */
function bindMoaDependent(){
 cancelAnimationFrame(raf);
 for(const [id,key] of [["eff-study-scope","scope"],["rot-context","scope"],["rot-first","first"],["rot-second","second"]]){
  bindOnce($("#"+id),"change",e=>{
   rotationState[key]=e.target.value;
   if(key==="scope"){rotationState.first="";rotationState.second="";}
   render();$("#"+id)?.focus?.({preventScroll:true});
  });
 }
 bindOnce($("#eff-ingredient"),"change",e=>{setEvidenceIngredient(e.target.value);render();$("#eff-ingredient")?.focus?.({preventScroll:true})});bindPathogenFinder();
 bindOnce($("#moa-profile"),"change",e=>chooseFinderProfile(e.target.value));
 if(!$("#moa-query")||isBeneficialTarget(profileById(moaPathogen)))return;
 moaResults();bindOnce($("#moa-query"),"input",e=>{moaQuery=e.target.value;moaResults()});
 function frame(now){if(page!=="fungicides")return;if(moaPlay&&!motionReduced())drawMoa(now);raf=requestAnimationFrame(frame)}drawMoa(0);raf=requestAnimationFrame(frame);
}
