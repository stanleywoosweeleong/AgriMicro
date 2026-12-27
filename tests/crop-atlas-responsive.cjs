const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.APP_TEST_URL||'http://127.0.0.1:4179/';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  for(const width of [320,393,768,1440]){
   const ctx=await browser.newContext({viewport:{width,height:900},isMobile:width<650,hasTouch:width<650,reducedMotion:'reduce'});
   /* The first launch asks for a language and covers the page, so the test arrives with one chosen. */
   await ctx.addInitScript(()=>localStorage.setItem('agrimicro-lang',JSON.stringify('en')));
   const tab=await ctx.newPage(),errors=[];tab.on('pageerror',e=>errors.push(e.message));
   for(const locale of ['en','ms','zh']){
    await tab.goto(base+'#crops');
    await tab.evaluate(l=>setLanguage(l),locale);
    await tab.locator('.crop-options [data-atlas="Durian"]').click();
    const dir=tab.locator('.atlas-disease-register');await dir.waitFor();
    assert.equal(await dir.locator('.atlas-disease-card').count(),10);
    const dims=await tab.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,buttons:[...document.querySelectorAll('.atlas-evidence-button')].map(e=>({height:e.offsetHeight,width:e.clientWidth,scroll:e.scrollWidth}))}));
    assert.ok(dims.scroll<=width+1,'Page overflow '+width+' '+locale+' '+JSON.stringify(dims));
    assert.ok(dims.buttons.every(b=>b.height>=44&&b.scroll<=b.width+1),'Evidence buttons overflow '+width+' '+locale+' '+JSON.stringify(dims.buttons));
    await tab.locator('.atlas-audit summary').click();assert.equal(await tab.locator('.atlas-audit-crop').count(),18);await tab.locator('.atlas-audit summary').click();
    if(locale==='en'&&(width===393||width===1440)&&process.env.APP_TEST_SCREENSHOTS){await dir.scrollIntoViewIfNeeded();await tab.screenshot({path:process.env.APP_TEST_SCREENSHOTS+'/atlas-'+width+'.png'});}
    /* The evidence opens where the reader is, so the screen must not change under them. */
    const chem=dir.locator('details.fold[data-fold="fungi"][data-fold-args*="rhizoctonia"]').first();
    await chem.locator('summary').click();
    const chemBody=chem.locator('.fold-body');await chemBody.locator('*').first().waitFor();
    assert.match(await chemBody.textContent(),/Azoxystrobin|Difenoconazole|FRAC/,'chemical fold names its ingredients');
    const bio=dir.locator('details.fold[data-fold="bio"][data-fold-args*="phytophthora"]').first();
    await bio.locator('summary').click();
    const bioBody=bio.locator('.fold-body');await bioBody.locator('*').first().waitFor();
    assert.match(await bioBody.textContent(),/Trichoderma|Bacillus|Streptomyces/,'biological fold names its isolates');
    assert.equal(await tab.evaluate(()=>location.hash),'#crops','the folds opened in place');
    assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no overflow with the folds open '+width+' '+locale);
    for(const fold of [chem,bio])await fold.locator('summary').click();
   }
   await tab.goto(base+'#encyclopedia');await tab.locator('#search').fill('Colletotrichum scovillei');
   const img=tab.locator('img[data-thumbnail="cscovillei"]');await img.waitFor();
   await img.evaluate(e=>e.decode());
   assert.equal(await img.evaluate(e=>e.naturalWidth),800,'the sharp schematic decoded');
   assert.equal(errors.length,0,errors.join('; '));
   console.log('PASS: '+width+'px across EN/BM/ZH, crop directory, evidence folds opening in place, new image decoding & no horizontal overflow');
   await ctx.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
