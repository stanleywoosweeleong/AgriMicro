/* Morphology drawings, one per organism group, keyed by profile id.
   Each routine draws around the origin inside paintMicro's per-cell transform:
   the pen is already translated, rotated and scaled, and stroke and fill carry
   the view's colour. Shapes follow published descriptions of the group, so a
   reader comparing two cards sees the features that actually separate them. */
const MICRO_ART={

 /* Glomeraceae: a thick-walled spore borne on the end of a subtending hypha,
    aseptate hyphae, and an arbuscule branching inside a root cell. */
 amGlomus(c,r,color){
  c.lineWidth=2.4;c.beginPath();c.moveTo(-26,10);c.quadraticCurveTo(-16,4,-4,2);c.stroke();
  c.beginPath();c.ellipse(6,0,11,10,0,0,Math.PI*2);c.lineWidth=3.4;c.stroke();
  c.globalAlpha*=.45;c.fill();c.globalAlpha/=.45;
  c.lineWidth=2;c.beginPath();c.moveTo(-4,2);c.lineTo(-4,-6);c.stroke();
  c.lineWidth=1.3;const base=[-18,-14];
  c.beginPath();c.moveTo(base[0],base[1]+12);c.lineTo(base[0],base[1]);
  for(let i=0;i<4;i++){const a=-Math.PI/2+(i-1.5)*.5;c.moveTo(base[0],base[1]);
   const x=base[0]+Math.cos(a)*9,y=base[1]+Math.sin(a)*9;c.lineTo(x,y);
   c.moveTo(x,y);c.lineTo(x+Math.cos(a-.4)*5,y+Math.sin(a-.4)*5);
   c.moveTo(x,y);c.lineTo(x+Math.cos(a+.4)*5,y+Math.sin(a+.4)*5)}
  c.stroke();
 },

 /* Gigasporaceae: one large spore on a bulbous suspensor cell, no vesicles. */
 amGigaspora(c,r,color){
  c.lineWidth=3.6;c.beginPath();c.ellipse(4,0,13,12,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.4;c.fill();c.globalAlpha/=.4;
  c.lineWidth=2.4;c.beginPath();c.ellipse(-12,4,6,5,0,0,Math.PI*2);c.stroke();
  c.beginPath();c.moveTo(-18,6);c.lineTo(-28,10);c.stroke();
 },

 /* Acaulospora: the spore forms on the side of the neck of a sporiferous saccule. */
 amAcaulospora(c,r,color){
  c.lineWidth=3.2;c.beginPath();c.ellipse(-2,4,10,9,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.4;c.fill();c.globalAlpha/=.4;
  c.lineWidth=2;c.beginPath();c.moveTo(-2,-5);c.lineTo(0,-14);c.stroke();
  c.beginPath();c.ellipse(2,-20,7,6,0,0,Math.PI*2);c.stroke();
  c.beginPath();c.moveTo(-10,9);c.lineTo(-26,13);c.stroke();
 },

 /* Sebacinales root endophyte: thin hyphae with clustered pear-shaped chlamydospores. */
 sebacina(c,r,color){
  c.lineWidth=1.8;c.beginPath();c.moveTo(-26,8);c.quadraticCurveTo(-4,14,22,6);c.stroke();
  for(const [x,y,a] of [[-10,0,-.5],[-1,-4,-.1],[8,-1,.3]]){
   c.save();c.translate(x,y);c.rotate(a);c.lineWidth=2.2;
   c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-7,3,-6,-7,0,-8);c.bezierCurveTo(6,-7,7,3,0,7);c.stroke();
   c.globalAlpha*=.35;c.fill();c.restore()}
 },

 /* Trichoderma-type conidiophore: side branches in whorls, flask-shaped phialides,
    wet conidial heads at the tips. */
 trichoHead(c,r,color){
  c.lineWidth=2.6;c.beginPath();c.moveTo(0,22);c.lineTo(0,-20);c.stroke();
  c.lineWidth=1.8;
  for(const [y,d] of [[12,1],[4,-1],[-4,1],[-12,-1]]){
   c.beginPath();c.moveTo(0,y);c.lineTo(11*d,y-7);c.stroke();
   c.beginPath();c.moveTo(11*d,y-7);c.lineTo(16*d,y-12);c.stroke();
   c.beginPath();c.ellipse(18*d,-14+y*.9,4,4.6,0,0,Math.PI*2);c.globalAlpha*=.55;c.fill();c.globalAlpha/=.55;c.stroke()}
  c.beginPath();c.ellipse(0,-23,4.5,5,0,0,Math.PI*2);c.globalAlpha*=.55;c.fill();c.globalAlpha/=.55;c.stroke();
 },

 /* Penicillium: the brush, with chains of conidia off each phialide. */
 penicillium(c,r,color){
  c.lineWidth=2.4;c.beginPath();c.moveTo(0,22);c.lineTo(0,-2);c.stroke();
  c.lineWidth=1.6;
  for(const d of [-1,1]){
   c.beginPath();c.moveTo(0,-2);c.lineTo(7*d,-9);c.stroke();
   for(const e of [0,1]){const bx=7*d,by=-9,tx=bx+(3+e*5)*d,ty=by-7;
    c.beginPath();c.moveTo(bx,by);c.lineTo(tx,ty);c.stroke();
    for(let k=0;k<3;k++){c.beginPath();c.ellipse(tx,ty-5-k*5.4,2.6,2.6,0,0,Math.PI*2);c.stroke()}}}
 },

 /* Whorled phialides with dry conidial chains (Akanthomyces, Cordyceps, Purpureocillium). */
 verticillate(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(0,20);c.lineTo(0,-16);c.stroke();
  c.lineWidth=1.5;
  for(const y of [10,0,-10]) for(const d of [-1,1]){
   c.beginPath();c.moveTo(0,y);c.lineTo(9*d,y-6);c.stroke();
   for(let k=0;k<3;k++){c.beginPath();c.ellipse(9*d+k*4.6*d,y-9-k*3,2.4,2.8,.5*d,0,Math.PI*2);c.stroke()}}
 },

 /* Aspergillus: a swollen vesicle with phialides radiating all round it. */
 aspergillus(c,r,color){
  c.lineWidth=2.8;c.beginPath();c.moveTo(0,24);c.lineTo(0,6);c.stroke();
  c.beginPath();c.ellipse(0,-2,9,8,0,0,Math.PI*2);c.stroke();c.globalAlpha*=.35;c.fill();c.globalAlpha/=.35;
  c.lineWidth=1.4;
  for(let i=0;i<11;i++){const a=-Math.PI*1.08+i*(Math.PI*1.16/10);
   const x1=Math.cos(a)*8,y1=-2+Math.sin(a)*7,x2=Math.cos(a)*15,y2=-2+Math.sin(a)*14;
   c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
   c.beginPath();c.ellipse(x2+Math.cos(a)*3.4,y2+Math.sin(a)*3.4,2.7,2.7,0,0,Math.PI*2);c.stroke()}
 },

 /* Botrytis: a tall branched conidiophore with grape-like clusters at the tips. */
 botrytis(c,r,color){
  c.lineWidth=2.6;c.beginPath();c.moveTo(0,24);c.lineTo(0,-6);c.stroke();
  c.lineWidth=1.8;
  for(const d of [-1,1]){
   c.beginPath();c.moveTo(0,-6);c.lineTo(12*d,-14);c.stroke();
   const cxp=15*d,cyp=-17;
   for(let k=0;k<6;k++){const a=k*Math.PI/3;
    c.beginPath();c.ellipse(cxp+Math.cos(a)*5,cyp+Math.sin(a)*5,3.2,2.8,a,0,Math.PI*2);c.globalAlpha*=.5;c.fill();c.globalAlpha/=.5;c.stroke()}}
 },

 /* Colletotrichum acervulus: hyaline cylindrical conidia with rounded ends,
    among dark bristle-like setae. */
 acervulus(c,r,color){
  c.lineWidth=2.6;
  for(const [x,y,a] of [[-16,-2,.2],[-2,6,-.3],[12,-4,.5],[2,-10,-.1]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.beginPath();c.moveTo(-10,0);c.lineTo(7,0);c.stroke();
   c.lineWidth=1.2;c.beginPath();c.ellipse(-1,0,9,3.4,0,0,Math.PI*2);c.stroke();c.restore();c.lineWidth=2.6}
  c.lineWidth=2;
  for(const [x,d] of [[-20,-1],[16,1]]){
   c.beginPath();c.moveTo(x,14);c.quadraticCurveTo(x+3*d,0,x+5*d,-14);c.stroke()}
 },

 /* The same acervulus, but with the falcate (sickle) conidia of C. truncatum. */
 acervulusFalcate(c,r,color){
  c.lineWidth=2.4;
  for(const [x,y,a] of [[-14,-3,.3],[0,7,-.4],[13,-6,.6],[-2,-12,0]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.beginPath();c.moveTo(-11,3);c.quadraticCurveTo(0,-7,11,2);c.stroke();
   c.beginPath();c.moveTo(-11,3);c.quadraticCurveTo(0,-2,11,2);c.stroke();c.restore()}
  c.lineWidth=2;c.beginPath();c.moveTo(-20,14);c.quadraticCurveTo(-17,0,-15,-14);c.stroke();
 },

 /* Dark, several-celled conidia tapering to a tip (Bipolaris, Exserohilum,
    Pseudocercospora, Passalora). */
 darkSeptate(c,r,color){
  for(const [x,y,a,L] of [[-14,-4,.25,22],[4,6,-.35,26],[14,-8,.5,18],[-4,-14,-.1,24]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.6;c.beginPath();c.moveTo(-L/2,0);c.quadraticCurveTo(0,-4.6,L/2,-1);c.quadraticCurveTo(0,4.2,-L/2,0);c.globalAlpha*=.42;c.fill();c.globalAlpha/=.42;c.stroke();
   c.lineWidth=1.1;
   for(let k=1;k<4;k++){const px=-L/2+k*L/4;c.beginPath();c.moveTo(px,-3.4);c.lineTo(px,3.2);c.stroke()}
   c.restore()}
 },

 /* Curvularia: curved, with one swollen darker cell off centre. */
 curvularia(c,r,color){
  for(const [x,y,a] of [[-14,-2,.3],[4,8,-.4],[12,-9,.6]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.6;c.beginPath();c.moveTo(-13,5);c.quadraticCurveTo(0,-9,13,4);c.quadraticCurveTo(0,0,-13,5);c.stroke();
   c.globalAlpha*=.3;c.fill();c.globalAlpha/=.3;
   c.beginPath();c.ellipse(2,-1.5,4.4,3.6,-.3,0,Math.PI*2);c.globalAlpha*=.6;c.fill();c.globalAlpha/=.6;
   c.lineWidth=1;c.beginPath();c.moveTo(-5,1.2);c.lineTo(-4,-3.6);c.moveTo(7,0);c.lineTo(6,-4);c.stroke();
   c.restore()}
 },

 /* Corynespora: a very long conidium with faint cross-walls and a blunt base. */
 corynespora(c,r,color){
  for(const [x,y,a] of [[-6,-4,.2],[2,8,-.45],[8,-12,.7]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.4;c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(0,-4,24,-1.5);c.quadraticCurveTo(0,3.4,-24,0);c.stroke();
   c.lineWidth=1;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(k*6,-2.6);c.lineTo(k*6,2.4);c.stroke()}
   c.restore()}
 },

 /* Powdery mildew: an erect conidiophore carrying a chain of barrel-shaped conidia. */
 powderyChain(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(0,24);c.lineTo(0,14);c.stroke();
  c.lineWidth=1.8;
  for(let k=0;k<5;k++){c.beginPath();c.ellipse(0,10-k*9,6,4.4,0,0,Math.PI*2);c.stroke();
   if(k<2){c.globalAlpha*=.3;c.fill();c.globalAlpha/=.3}}
 },

 /* Smut and false smut: dark, round, warty spores. */
 smutSpore(c,r,color){
  for(const [x,y,R] of [[-12,-4,8],[6,6,9],[13,-9,6.5],[-4,-13,7]]){
   c.lineWidth=2.4;c.beginPath();c.ellipse(x,y,R,R*.94,0,0,Math.PI*2);c.stroke();
   c.globalAlpha*=.4;c.fill();c.globalAlpha/=.4;
   c.lineWidth=1.1;
   for(let k=0;k<10;k++){const a=k*Math.PI/5;
    c.beginPath();c.moveTo(x+Math.cos(a)*R,y+Math.sin(a)*R*.94);c.lineTo(x+Math.cos(a)*(R+2.6),y+Math.sin(a)*(R*.94+2.6));c.stroke()}}
 },

 /* Lasiodiplodia: thick-walled two-celled conidia with lengthwise striations. */
 lasiodiplodia(c,r,color){
  for(const [x,y,a] of [[-13,-3,.3],[5,7,-.3],[12,-10,.6]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=3;c.beginPath();c.ellipse(0,0,12,6.4,0,0,Math.PI*2);c.stroke();
   c.globalAlpha*=.42;c.fill();c.globalAlpha/=.42;
   c.lineWidth=1.6;c.beginPath();c.moveTo(0,-6.2);c.lineTo(0,6.2);c.stroke();
   c.lineWidth=.9;for(const yy of [-3,0,3]){c.beginPath();c.moveTo(-9,yy);c.lineTo(9,yy);c.stroke()}
   c.restore()}
 },

 /* Phomopsis: fusiform alpha conidia with two oil drops, and curved thread-like
    beta conidia. */
 phomopsis(c,r,color){
  for(const [x,y,a] of [[-14,-2,.25],[2,6,-.3],[11,-9,.5]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.2;c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(0,-4,9,0);c.quadraticCurveTo(0,4,-9,0);c.stroke();
   c.beginPath();c.ellipse(-4,0,1.6,1.6,0,0,Math.PI*2);c.fill();
   c.beginPath();c.ellipse(4,0,1.6,1.6,0,0,Math.PI*2);c.fill();c.restore()}
  c.lineWidth=1.6;
  for(const [x,y] of [[-6,-13],[9,9]]){
   c.beginPath();c.moveTo(x-11,y);c.bezierCurveTo(x-2,y-7,x+4,y+5,x+11,y-3);c.stroke()}
 },

 /* Beauveria: round conidia on a zig-zag rachis. */
 beauveria(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(-22,12);c.lineTo(-12,8);c.stroke();
  c.lineWidth=1.6;let x=-12,y=8;
  for(let k=0;k<6;k++){const nx=x+6,ny=y-(k%2?5:-2);
   c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.stroke();
   c.beginPath();c.ellipse(nx+1.5,ny-3.4,3,2.8,0,0,Math.PI*2);c.stroke();
   if(k%2){c.globalAlpha*=.45;c.fill();c.globalAlpha/=.45}
   x=nx;y=ny}
 },

 /* Metarhizium: cylindrical conidia packed into parallel columns. */
 metarhizium(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(-20,18);c.lineTo(-20,8);c.stroke();
  c.lineWidth=1.6;
  for(let col=0;col<4;col++) for(let k=0;k<4;k++){
   c.beginPath();c.ellipse(-18+col*9,4-k*7.6,3,3.4,0,0,Math.PI*2);c.stroke();
   if(col%2===0&&k<2){c.globalAlpha*=.4;c.fill();c.globalAlpha/=.4}}
 },

 /* Pochonia: thick-walled chlamydospores beside whorled phialides. */
 pochonia(c,r,color){
  c.lineWidth=3.2;c.beginPath();c.ellipse(-12,2,8,7,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.45;c.fill();c.globalAlpha/=.45;
  c.lineWidth=2.2;c.beginPath();c.moveTo(10,20);c.lineTo(10,-12);c.stroke();
  c.lineWidth=1.4;
  for(const y of [10,0,-8]) for(const d of [-1,1]){
   c.beginPath();c.moveTo(10,y);c.lineTo(10+8*d,y-6);c.stroke();
   c.beginPath();c.ellipse(10+10*d,y-9,2.4,2.6,0,0,Math.PI*2);c.stroke()}
 },

 /* Sarocladium: slender conidia cut off singly from simple phialides. */
 sarocladium(c,r,color){
  c.lineWidth=2;c.beginPath();c.moveTo(-18,16);c.quadraticCurveTo(-6,10,8,12);c.stroke();
  c.lineWidth=1.5;
  for(const [x,y] of [[-12,12],[-2,10],[6,11]]){
   c.beginPath();c.moveTo(x,y);c.lineTo(x+2,y-13);c.stroke();
   c.beginPath();c.ellipse(x+3,y-18,2.4,4.6,.1,0,Math.PI*2);c.stroke()}
  for(const [x,y,a] of [[12,-6,.7],[-12,-10,-.4]]){
   c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(0,0,2.4,5,0,0,Math.PI*2);c.stroke();c.restore()}
 },

 /* Thielaviopsis: chains of pale endoconidia and dark thick-walled chlamydospores. */
 thielaviopsis(c,r,color){
  c.lineWidth=1.8;c.beginPath();c.moveTo(-24,8);c.lineTo(-10,8);c.stroke();
  for(let k=0;k<4;k++){c.beginPath();c.ellipse(-6+k*7,8,3.2,3,0,0,Math.PI*2);c.stroke()}
  c.lineWidth=3;
  for(const [x,y] of [[-8,-8],[2,-13],[12,-6]]){
   c.beginPath();c.ellipse(x,y,5.6,5,0,0,Math.PI*2);c.stroke();c.globalAlpha*=.5;c.fill();c.globalAlpha/=.5}
 },

 /* Rhizoctonia-type: branches leave the main hypha at a right angle, pinched at
    the base with a cross-wall just above it. */
 rhizoctonia(c,r,color){
  c.lineWidth=3;c.beginPath();c.moveTo(-26,6);c.lineTo(26,6);c.stroke();
  for(const x of [-10,8]){
   c.lineWidth=3;c.beginPath();c.moveTo(x,6);c.lineTo(x,-16);c.stroke();
   c.lineWidth=1.3;
   c.beginPath();c.moveTo(x-3.4,1.5);c.lineTo(x-1.6,1.5);c.moveTo(x+1.6,1.5);c.lineTo(x+3.4,1.5);c.stroke();
   c.beginPath();c.moveTo(x-3.4,-3);c.lineTo(x+3.4,-3);c.stroke()}
  c.lineWidth=1.3;c.beginPath();c.moveTo(-1,2.4);c.lineTo(-1,9.6);c.stroke();
 },

 /* Ganoderma: the pore surface, with a basidium bearing truncate basidiospores. */
 ganoderma(c,r,color){
  c.lineWidth=1.6;
  for(let col=0;col<5;col++) for(let row=0;row<2;row++){
   c.beginPath();c.ellipse(-20+col*8,-12+row*8,3.2,3.2,0,0,Math.PI*2);c.stroke()}
  c.lineWidth=2.4;c.beginPath();c.moveTo(6,12);c.quadraticCurveTo(10,4,8,-2);c.stroke();
  c.lineWidth=1.6;
  for(const d of [-1,1]){c.beginPath();c.moveTo(8,-2);c.lineTo(8+4*d,-7);c.stroke();
   c.save();c.translate(8+7*d,-11);c.rotate(.4*d);
   c.beginPath();c.moveTo(-3.4,3.4);c.quadraticCurveTo(-4.4,-3,0,-4.4);c.quadraticCurveTo(4.4,-3,3.4,3.4);c.closePath();c.stroke();
   c.globalAlpha*=.4;c.fill();c.globalAlpha/=.4;c.restore()}
 },

 /* Athelia (Sclerotium rolfsii): clamp connections on the hypha and round sclerotia. */
 athelia(c,r,color){
  c.lineWidth=2.6;c.beginPath();c.moveTo(-26,10);c.lineTo(8,10);c.stroke();
  c.lineWidth=1.6;
  for(const x of [-16,-4]){c.beginPath();c.arc(x,7,3.4,Math.PI*.15,Math.PI*.85,true);c.stroke();
   c.beginPath();c.moveTo(x-3.2,10);c.lineTo(x+3.2,10);c.stroke()}
  c.lineWidth=3;
  for(const [x,y,R] of [[2,-9,7],[14,-2,5.5],[16,-14,4.5]]){
   c.beginPath();c.ellipse(x,y,R,R*.95,0,0,Math.PI*2);c.stroke();c.globalAlpha*=.5;c.fill();c.globalAlpha/=.5}
 },

 /* Coniothyrium: a pycnidium that releases small one-celled conidia through a pore. */
 coniothyrium(c,r,color){
  c.lineWidth=3;c.beginPath();c.ellipse(-6,2,12,11,0,Math.PI*.35,Math.PI*2.65);c.stroke();
  c.globalAlpha*=.3;c.fill();c.globalAlpha/=.3;
  c.lineWidth=1.4;
  for(const [x,y] of [[8,-6],[14,-11],[18,-3],[11,-16]]){
   c.beginPath();c.ellipse(x,y,2.6,2.2,.3,0,Math.PI*2);c.stroke()}
 },

 /* Streptomyces: a filamentous bacterium, aerial hyphae ending in spiral spore chains. */
 streptomycesChain(c,r,color){
  c.lineWidth=2.4;c.beginPath();c.moveTo(-26,14);c.lineTo(12,14);c.stroke();
  c.lineWidth=1.6;
  for(const x of [-16,-2,10]){
   c.beginPath();c.moveTo(x,14);c.lineTo(x,2);c.stroke();
   c.beginPath();
   for(let k=0;k<=24;k++){const t=k/24,yy=2-t*18,xx=x+Math.sin(t*Math.PI*3.2)*4.6;
    k?c.lineTo(xx,yy):c.moveTo(xx,yy)}
   c.stroke()}
 },

 /* Alternaria: club-shaped conidia with cross and lengthwise walls and a beak,
    formed in short chains. */
 alternaria(c,r,color){
  for(const [x,y,a] of [[-12,-2,.2],[6,8,-.35],[10,-11,.55]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.4;c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(-8,-6.4,0,-6);c.quadraticCurveTo(8,-5.4,10,0);
   c.quadraticCurveTo(8,5.4,0,6);c.quadraticCurveTo(-8,6.4,-11,0);c.stroke();
   c.globalAlpha*=.35;c.fill();c.globalAlpha/=.35;
   c.lineWidth=1;
   for(const px of [-5,0,5]){c.beginPath();c.moveTo(px,-5.4);c.lineTo(px,5.4);c.stroke()}
   c.beginPath();c.moveTo(-5,0);c.lineTo(5,0);c.stroke();
   c.lineWidth=1.6;c.beginPath();c.moveTo(10,0);c.lineTo(17,-2);c.stroke();
   c.restore()}
 },

 /* Fusarium solani: wide macroconidia with a blunt apex and a foot-shaped base. */
 fusSolani(c,r,color){
  for(const [x,y,a] of [[-12,-2,.2],[4,8,-.3],[10,-10,.5]]){
   c.save();c.translate(x,y);c.rotate(a);
   c.lineWidth=2.4;c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(0,-8,14,-1);c.quadraticCurveTo(0,2,-14,2);c.stroke();
   c.lineWidth=1;for(const px of [-7,0,7]){c.beginPath();c.moveTo(px,-3.6);c.lineTo(px,1.4);c.stroke()}
   c.beginPath();c.moveTo(-14,2);c.lineTo(-17,4.6);c.stroke();
   c.restore()}
  c.lineWidth=1.6;
  for(const [x,y] of [[-18,10],[14,12]]){c.beginPath();c.ellipse(x,y,4.4,3,0,0,Math.PI*2);c.stroke()}
 },


 /* Bacterivorous soil flagellate: a small cell drawn along by one or two whips. */
 flagellate(c,r,color){
  c.lineWidth=2.4;c.beginPath();c.ellipse(0,0,8,5.4,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.3;c.fill();c.globalAlpha/=.3;
  c.lineWidth=1.3;
  c.beginPath();c.moveTo(8,-1);
  for(let k=1;k<=18;k++){const t=k/18;c.lineTo(8+t*20,-1+Math.sin(t*Math.PI*2.6)*3.4)}
  c.stroke();
  c.beginPath();c.moveTo(-8,1);c.quadraticCurveTo(-16,4,-22,2);c.stroke();
  c.beginPath();c.ellipse(-2,-1,2,2,0,0,Math.PI*2);c.fill();
 },

 /* Soil ciliate: cilia all round the cell, an oral groove and a large macronucleus. */
 ciliate(c,r,color){
  c.lineWidth=2.6;c.beginPath();c.ellipse(0,0,14,8.4,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.22;c.fill();c.globalAlpha/=.22;
  c.lineWidth=1.1;
  for(let k=0;k<22;k++){const a=k*Math.PI/11,x=Math.cos(a)*14,y=Math.sin(a)*8.4;
   c.beginPath();c.moveTo(x,y);c.lineTo(x*1.3,y*1.45);c.stroke()}
  c.lineWidth=1.8;c.beginPath();c.ellipse(3,0,4.4,3.2,0,0,Math.PI*2);c.globalAlpha*=.5;c.fill();c.globalAlpha/=.5;c.stroke();
  c.lineWidth=1.4;c.beginPath();c.moveTo(-10,-3);c.quadraticCurveTo(-4,0,-9,3.4);c.stroke();
 },

 /* Soil amoeba: no fixed outline, blunt pseudopodia, a nucleus and a vacuole. */
 amoeba(c,r,color){
  c.lineWidth=2.4;c.beginPath();
  const pts=[[-14,2],[-9,-8],[0,-11],[9,-7],[15,0],[18,8],[8,11],[-2,8],[-10,12]];
  c.moveTo(pts[0][0],pts[0][1]);
  for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k];
   c.quadraticCurveTo((a[0]+b[0])/2+(k%2?5:-5),(a[1]+b[1])/2+(k%2?-5:5),b[0],b[1])}
  c.quadraticCurveTo(-18,8,pts[0][0],pts[0][1]);c.stroke();
  c.globalAlpha*=.2;c.fill();c.globalAlpha/=.2;
  c.lineWidth=1.6;c.beginPath();c.ellipse(1,0,3.6,3.2,0,0,Math.PI*2);c.globalAlpha*=.55;c.fill();c.globalAlpha/=.55;c.stroke();
  c.beginPath();c.ellipse(9,4,2.6,2.6,0,0,Math.PI*2);c.stroke();
 },

 /* Budding yeast: a daughter cell pinching off the mother, with bud scars. */
 buddingYeast(c,r,color){
  c.lineWidth=2.6;c.beginPath();c.ellipse(-3,1,9,7.4,0,0,Math.PI*2);c.stroke();
  c.globalAlpha*=.3;c.fill();c.globalAlpha/=.3;
  c.beginPath();c.ellipse(9,-5,5,4.4,0,0,Math.PI*2);c.stroke();
  c.lineWidth=1.2;c.beginPath();c.moveTo(3.4,-3.4);c.lineTo(5.4,-5.4);c.stroke();
  c.beginPath();c.ellipse(-10,-4,1.6,1.6,0,0,Math.PI*2);c.stroke();
 },

 /* Aureobasidium: hyphae that give off blastoconidia in clumps, plus dark
    thick-walled chlamydospores. */
 aureobasidium(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(-26,6);c.quadraticCurveTo(-4,12,20,4);c.stroke();
  c.lineWidth=1.5;
  for(const [x,y] of [[-14,8],[0,10],[11,7]]) for(let k=0;k<4;k++){
   const a=k*Math.PI/2.4-1.1;
   c.beginPath();c.ellipse(x+Math.cos(a)*6,y-6+Math.sin(a)*4,2.6,2.2,0,0,Math.PI*2);c.stroke()}
  c.lineWidth=3;
  for(const [x,y] of [[-8,-11],[6,-14]]){
   c.beginPath();c.ellipse(x,y,5,4.4,0,0,Math.PI*2);c.stroke();c.globalAlpha*=.55;c.fill();c.globalAlpha/=.55}
 },

 /* Fusarium verticillioides: slender microconidia in long chains off the hypha. */
 fusChains(c,r,color){
  c.lineWidth=2.2;c.beginPath();c.moveTo(-26,12);c.lineTo(16,12);c.stroke();
  c.lineWidth=1.5;
  for(const x of [-16,-2,12]){
   c.beginPath();c.moveTo(x,12);c.lineTo(x,4);c.stroke();
   for(let k=0;k<4;k++){c.beginPath();c.ellipse(x,-1-k*6.4,2.4,3,0,0,Math.PI*2);c.stroke()}}
  c.lineWidth=2.2;c.save();c.translate(10,-16);c.rotate(.3);
  c.beginPath();c.moveTo(-12,1);c.quadraticCurveTo(0,-6,12,0);c.quadraticCurveTo(0,0,-12,1);c.stroke();c.restore();
 }
};

/* Which drawing each profile uses. Anything not listed keeps the shape-based
   drawing in paintMicro. */
const MICRO_ART_BY_ID={
 protflag:'flagellate', protciliate:'ciliate', protamoeba:'amoeba',
 metsch:'buddingYeast', metsfr:'buddingYeast', aureo:'aureobasidium',
 mycorrhiza:'amGlomus', funneliformis:'amGlomus', claro:'amGlomus',
 gigaspora:'amGigaspora', scut:'amGigaspora',
 acaul:'amAcaulospora',
 serendipita:'sebacina',
 tricho:'trichoHead', asperellum:'trichoHead', trivir:'trichoHead', triatr:'trichoHead',
 trireesei:'trichoHead', clonoro:'trichoHead',
 penicillium:'penicillium',
 akan:'verticillate', cordf:'verticillate', purp:'verticillate',
 aspergillus:'aspergillus',
 botrytis:'botrytis',
 colletotrichum:'acervulus', cgloeos:'acervulus', duriananthrac:'acervulus',
 cnymphaeae:'acervulus', cfioriniae:'acervulus', cfructicola:'acervulus',
 cscovillei:'acervulus', csiamense:'acervulus', cmusae:'acervulus', cOrbiculare:'acervulus',
 ctruncatum:'acervulusFalcate',
 bipolaris:'darkSeptate', exsero:'darkSeptate', sigatoka:'darkSeptate',
 peanutEarly:'darkSeptate', peanutLate:'darkSeptate',
 palmcurv:'curvularia',
 corynespora:'corynespora',
 podos:'powderyChain',
 ustilago:'smutSpore', falseSmut:'smutSpore',
 lasioTheo:'lasiodiplodia', lasioPseudo:'lasiodiplodia',
 phomdur:'phomopsis',
 beauveria:'beauveria',
 metarhizium:'metarhizium', metrob:'metarhizium', metbrun:'metarhizium',
 pochonia:'pochonia',
 sarocladium:'sarocladium',
 pineblack:'thielaviopsis',
 rhizoctonia:'rhizoctonia', cocoaVsd:'rhizoctonia',
 ganoderma:'ganoderma',
 athelia:'athelia',
 coniom:'coniothyrium',
 streptomyces:'streptomycesChain', stlyd:'streptomycesChain',
 alternaria:'alternaria',
 fusSolani:'fusSolani',
 fusVert:'fusChains'
};

/* A drawing stands for one species only when exactly one profile uses it;
   anything shared by two or more profiles keeps the group caption. */
const MICRO_ART_SPECIES=(()=>{
 const count={};
 Object.values(MICRO_ART_BY_ID).forEach(k=>count[k]=(count[k]||0)+1);
 return new Set(Object.keys(MICRO_ART_BY_ID).filter(id=>count[MICRO_ART_BY_ID[id]]===1));
})();
