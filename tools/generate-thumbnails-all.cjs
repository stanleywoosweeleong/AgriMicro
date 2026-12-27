/* Development only: redraw every organism schematic and refresh the three offline
 * bundles that hold the same pictures as base64.
 * Usage: npm install --no-save @napi-rs/canvas; node tools/generate-thumbnails-all.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createCanvas}=require('@napi-rs/canvas');
const base=path.resolve(__dirname,'..'),noop=()=>{},elements=new Map();
const fakeCtx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
const el=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',value:'',style:{},dataset:{},attrs:{},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v},width:700,height:490,getContext:()=>fakeCtx,classList:{add:noop,remove:noop,toggle:noop},querySelectorAll:()=>[],addEventListener:noop,showModal:noop,close:noop,hasAttribute:()=>false});return elements.get(s)};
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
/* The card is drawn in 400 x 160 units, as it always was, but the file is written at twice
   that so it stays sharp on a phone, where one card is about 1,000 screen dots wide. The
   drawing is scaled, not enlarged: paintMicro counts its marks from the canvas's own pixels,
   so a bigger canvas would hold many more, smaller microbes instead of the same picture.
   WebP keeps four times the pixels for about half again the bytes, which matters to a farmer
   on mobile data. The copy kept inside the app stays the small JPEG it has always been, so
   the app itself is no heavier to load and still has a picture when a file cannot be had. */
const W=400,H=160,FILE_SCALE=2,FILE_QUALITY=76,KEPT_QUALITY=68;
const outDir=path.join(base,'thumbnails-v382');
fs.mkdirSync(outDir,{recursive:true});
function render(id,scale){
 const sheet=createCanvas(Math.round(W*scale),Math.round(H*scale));
 const paper=sheet.getContext('2d');paper.scale(scale,scale);
 /* paintMicro asks the canvas how wide it is, so it is told the drawing's own units. */
 box.tile={width:W,height:H,getContext:()=>paper};
 box.specimen=vm.runInContext('profileById('+JSON.stringify(id)+')',box);
 if(!box.specimen)throw Error('Unknown organism: '+id);
 vm.runInContext('paintMicro(tile,specimen,1,100,"natural",false)',box);
 return sheet;
}
const isVirus=id=>vm.runInContext('Object.prototype.hasOwnProperty.call(virusVisualInfo,'+JSON.stringify(id)+')',box);
let drawn=0,kept=0;
for(const [file,header,footer] of bundles){
 const text=fs.readFileSync(path.join(base,file),'utf8');
 const current=JSON.parse(text.slice(text.indexOf('{"'),text.lastIndexOf('}')+1));
 const next={};
 for(const id of Object.keys(current)){
  if(isVirus(id)){next[id]=current[id];kept++;continue}
  const sharp=render(id,FILE_SCALE);
  const px=sharp.getContext('2d').getImageData(0,0,sharp.width,sharp.height).data;
  const rgb=new Set();for(let p=0;p<px.length;p+=64)rgb.add(px[p]+','+px[p+1]+','+px[p+2]);
  if(rgb.size<10)throw Error('Blank or nearly blank image: '+id);
  fs.writeFileSync(path.join(outDir,id+'.webp'),sharp.toBuffer('image/webp',FILE_QUALITY));
  next[id]=render(id,1).toBuffer('image/jpeg',KEPT_QUALITY).toString('base64');drawn++;
 }
 fs.writeFileSync(path.join(base,file),header+JSON.stringify(next)+footer);
}
const written=fs.readdirSync(outDir).filter(f=>f.endsWith('.webp'));
const bytes=written.reduce((n,f)=>n+fs.statSync(path.join(outDir,f)).size,0);
console.log('Redrew '+drawn+' schematics at '+(W*FILE_SCALE)+' × '+(H*FILE_SCALE)+' ('+written.length+' files, '+(bytes/1e6).toFixed(2)+' MB), kept '+kept+' virus images.');
