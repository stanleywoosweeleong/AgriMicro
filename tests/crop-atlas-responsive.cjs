const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.env.APP_TEST_URL||'http://127.0.0.1:4179/';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  for(const width of [320,393,768,1440]){
   const ctx=await browser.newContext({viewport:{width,height:900},isMobile:width<650,hasTouch:width<650,reducedMotion:'reduce'});
   const tab=await ctx.newPage(),errors=[];tab.on('pageerror',e=>errors.push(e.message));
   for(const locale of ['en','ms','zh']){
    await tab.goto(base+'#crops');
    await tab.locator('#language').selectOption(locale);
    await tab.locator('.crop-options [data-atlas="Durian"]').click();
    const dir=tab.locator('.atlas-disease-register');await dir.waitFor();
    assert.equal(await dir.locator('.atlas-disease-card').count(),10);
    const dims=await tab.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,buttons:[...document.querySelectorAll('.atlas-evidence-button')].map(e=>({height:e.offsetHeight,width:e.clientWidth,scroll:e.scrollWidth}))}));
    assert.ok(dims.scroll<=width+1,'Page overflow '+width+' '+locale+' '+JSON.stringify(dims));
    assert.ok(dims.buttons.every(b=>b.height>=44&&b.scroll<=b.width+1),'Evidence buttons overflow '+width+' '+locale+' '+JSON.stringify(dims.buttons));
    await tab.locator('.atlas-audit summary').click();assert.equal(await tab.locator('.atlas-audit-crop').count(),18);await tab.locator('.atlas-audit summary').click();
    if(locale==='en'&&(width===393||width===1440)&&process.env.APP_TEST_SCREENSHOTS){await dir.scrollIntoViewIfNeeded();await tab.screenshot({path:process.env.APP_TEST_SCREENSHOTS+'/atlas-'+width+'.png'});}
    await dir.locator('[data-atlas-fungicide="rhizoctonia"][data-atlas-scope="Durian · Rhizoctonia foliar blight"]').click();
    await tab.locator('#eff-study-scope').waitFor();
    assert.equal(await tab.locator('#eff-study-scope').inputValue(),'Durian · Rhizoctonia foliar blight');
    assert.equal(await tab.locator('#moa-profile').inputValue(),'rhizoctonia');
    await tab.locator('#eff-ingredient').selectOption('Azoxystrobin');
    assert.match(await tab.locator('.eff-scope-context').textContent(),locale==='en'?/No evidence for this exact ingredient/:locale==='ms'?/Tiada bukti perawis ini/:/暂无证据/);
    await tab.locator('#eff-study-scope').selectOption('Rice · sheath blight');
    assert.equal(await tab.locator('#rot-context').inputValue(),'Rice · sheath blight');
    await tab.goto(base+'#crops');await tab.locator('.crop-options [data-atlas="Durian"]').click();
    await tab.locator('.atlas-disease-register [data-atlas-bio="phytophthora"]').click();
    await tab.locator('#bio-context').waitFor();assert.equal(await tab.locator('#bio-context').inputValue(),'Durian · root / stem rot');
   }
   await tab.goto(base+'#encyclopedia');await tab.locator('#search').fill('Colletotrichum scovillei');
   const img=tab.locator('img[data-thumbnail="cscovillei"]');await img.waitFor();
   await img.evaluate(e=>e.decode());
   assert.equal(await img.evaluate(e=>e.naturalWidth),400);
   assert.equal(errors.length,0,errors.join('; '));
   console.log('PASS: '+width+'px across EN/BM/ZH, crop directory, evidence scope, biological deep link, new image decoding & no horizontal overflow');
   await ctx.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
