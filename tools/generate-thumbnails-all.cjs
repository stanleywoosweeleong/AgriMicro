/* Development only: redraw every organism schematic and refresh the three offline
 * bundles that hold the same pictures as base64.
 * Usage: npm install --no-save @napi-rs/canvas; node tools/generate-thumbnails-all.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createCanvas}=require('@napi-rs/canvas');
const base=path.resolve(__dirname,'..'),noop=()=>{},elements=new Map();
const fakeCtx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
const el=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',value:'',dataset:{},attrs:{},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v},width:700,height:490,getContext:()=>fakeCtx,classList:{add:noop,remove:noop,toggle:noop},querySelectorAll:()=>[],addEventListener:noop,showModal:noop,close:noop,hasAttribute:()=>false});return elements.get(s)};
const document={querySelector:el,querySelectorAll:()=>[],addEventListener:noop,documentElement:{lang:'en'},createTreeWalker:()=>({nextNode:()=>null})};
const box=vm.createContext({console,document,window:{addEventListener:noop,scrollTo:noop},navigator:{onLine:true},URLSearchParams,location:{hash:'#home',search:'',protocol:'file:'},localStorage:{getItem:()=>null,setItem:noop},performance,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,matchMedia:()=>({matches:true}),NodeFilter:{SHOW_TEXT:4},setTimeout:noop,MutationObserver:function(){this.observe=noop},CSS:{escape:x=>x},createCanvas});
const html=fs.readFileSync(path.join(base,'index.html'),'utf8');
const files=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1].split('?')[0]).filter(f=>!['shell-ui.js','choice-ui.js'].includes(f));
for(const f of files)vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),box,{filename:f});

/* Each bundle keeps the ids it already holds, so the split between them does not move. */
const bundles=[
 ['thumbnail-images.js','/* Offline morphology schematics, stored as independently encoded JPEGs. */\nconst THUMBNAIL_IMAGES=',';\n'],
 ['crop-research-thumbnails.js','/* Individual generated morphology schematics, stored offline as JPEGs. */\nObject.assign(THUMBNAIL_IMAGES,',');\n'],
 ['crop-research-2-thumbnails.js','/* Batch 2 generated morphology schematics, stored offline as JPEGs. */\nObject.assign(THUMBNAIL_IMAGES,',');\n']
];
const W=400,H=160,outDir=path.join(base,'thumbnails-v357');
const isVirus=id=>vm.runInContext('Object.prototype.hasOwnProperty.call(virusVisualInfo,'+JSON.stringify(id)+')',box);
let drawn=0,kept=0;
for(const [file,header,footer] of bundles){
 const text=fs.readFileSync(path.join(base,file),'utf8');
 const current=JSON.parse(text.slice(text.indexOf('{"'),text.lastIndexOf('}')+1));
 const next={};
 for(const id of Object.keys(current)){
  if(isVirus(id)){next[id]=current[id];kept++;continue}
  const tile=createCanvas(W,H);box.tile=tile;box.specimen=vm.runInContext('profileById('+JSON.stringify(id)+')',box);
  if(!box.specimen)throw Error('Unknown organism: '+id);
  vm.runInContext('paintMicro(tile,specimen,1,100,"natural",false)',box);
  const px=tile.getContext('2d').getImageData(0,0,W,H).data;
  const rgb=new Set();for(let p=0;p<px.length;p+=64)rgb.add(px[p]+','+px[p+1]+','+px[p+2]);
  if(rgb.size<10)throw Error('Blank or nearly blank image: '+id);
  const bytes=tile.toBuffer('image/jpeg',68);
  fs.writeFileSync(path.join(outDir,id+'.jpg'),bytes);
  next[id]=bytes.toString('base64');drawn++;
 }
 fs.writeFileSync(path.join(base,file),header+JSON.stringify(next)+footer);
}
console.log('Redrew '+drawn+' schematics ('+W+' × '+H+'), kept '+kept+' virus images.');
