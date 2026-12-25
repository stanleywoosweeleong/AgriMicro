/* Development only: regenerate the crop-research batch 2 schematic JPEG bundle. Existing thumbnail files remain untouched.
 * Usage: npm install --no-save @napi-rs/canvas; node tools/generate-thumbnails.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createCanvas}=require('@napi-rs/canvas');
const base=path.resolve(__dirname,'..'),noop=()=>{},elements=new Map();
const fakeCtx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
const el=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',value:'',dataset:{},attrs:{},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v},width:700,height:490,getContext:()=>fakeCtx,classList:{add:noop,remove:noop,toggle:noop},querySelectorAll:()=>[],addEventListener:noop,showModal:noop,close:noop,hasAttribute:()=>false});return elements.get(s)};
const document={querySelector:el,querySelectorAll:()=>[],addEventListener:noop,documentElement:{lang:'en'},createTreeWalker:()=>({nextNode:()=>null})};
const box=vm.createContext({console,document,window:{addEventListener:noop,scrollTo:noop},navigator:{onLine:true},URLSearchParams,location:{hash:'#home',search:'',protocol:'file:'},localStorage:{getItem:()=>null,setItem:noop},performance,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,matchMedia:()=>({matches:true}),NodeFilter:{SHOW_TEXT:4},setTimeout:noop,createCanvas});
for(const f of ['data.js','expansion.js','i18n.js','v3-data.js','encyclopedia.js','v2.js','v3.js','fungicide-evidence.js','visual-lab.js','rotation.js','pathogen-finder.js','biocontrol-data.js','biocontrol-match.js','beneficial-protection.js','thumbnail-images.js','virus-images.js','virus-morphology.js','profile-localization.js','crop-research.js','bio-research.js','crop-research-thumbnails.js','crop-research-2.js','app.js'])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),box,{filename:f});
const specimens=vm.runInContext('microbes.filter(m=>cropBatch2Ids.includes(m.id)).sort((a,b)=>a.id.localeCompare(b.id))',box);
const W=400,H=160,encoded={};
const outputDir=path.join(base,"thumbnails-v357");fs.mkdirSync(outputDir,{recursive:true});
for(const m of specimens){
 const tile=createCanvas(W,H);box.tile=tile;box.specimen=m;
 vm.runInContext('specimen.type==="Virus"?paintVirus(tile,specimen,false):paintMicro(tile,specimen,1,100,"natural",false)',box);
 const pixels=tile.getContext("2d").getImageData(0,0,W,H).data;
 const rgb=new Set();for(let p=0;p<pixels.length;p+=64)rgb.add(pixels[p]+","+pixels[p+1]+","+pixels[p+2]);
 if(rgb.size<10)throw Error("Blank or nearly blank image: "+m.id);
 // JPEG is universally supported by browser image decoders, including Safari.
 const bytes=tile.toBuffer("image/jpeg",68);encoded[m.id]=bytes.toString("base64");// New images are embedded in a separate source file, independently encoded.
}
fs.writeFileSync(path.join(base,"crop-research-2-thumbnails.js"),"/* Individual generated morphology schematics, stored offline as JPEGs. */\nObject.assign(THUMBNAIL_IMAGES,"+JSON.stringify(encoded)+");\n");
console.log("Generated "+specimens.length+" independently encoded "+W+" × "+H+" JPEG images.");
