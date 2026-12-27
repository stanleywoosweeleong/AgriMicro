/* Local browser regression: run with Node and Playwright installed.
   Start a static server in the app directory, then supply its URL. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
/* Every list in the app is a row of buttons over a hidden select, so a test picks a
   value the way the buttons do. */
const pick=(tab,sel,value)=>tab.evaluate(([s,v])=>{const el=document.querySelector(s);el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}))},[sel,value]);
const base=process.env.APP_TEST_URL||'http://127.0.0.1:4179/';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try {
  const widths=[320,375,393,430,768,1024,1440];
  for(const width of widths){
   const mobile=width<=650,ctx=await browser.newContext({viewport:{width,height:width<=430?844:900},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1,reducedMotion:'reduce'})
   /* The first launch asks for a language and covers the page, so the test arrives with one chosen. */
   ;await ctx.addInitScript(()=>localStorage.setItem('agrimicro-lang',JSON.stringify('en'))),tab=await ctx.newPage();
   const errors=[];tab.on('pageerror',e=>errors.push(e.message));
   for(const lang of ['en','ms','zh']){
    await tab.goto(base+'?microbe=bacillus#microscope/compare');
    await tab.evaluate(l=>setLanguage(l),lang);
    await tab.locator('#model-canvas').waitFor();
    const state=await tab.evaluate(()=>{
     const a=document.querySelector('#scope').getBoundingClientRect(),b=document.querySelector('#model-canvas').getBoundingClientRect(),controls=[...document.querySelectorAll('.micro-compare-control')],modes=[...document.querySelectorAll('.micro-mode-btn')];
     return {width:innerWidth,scroll:document.documentElement.scrollWidth,a:{x:a.x,y:a.y,w:a.width,h:a.height,bottom:a.bottom},b:{x:b.x,y:b.y,w:b.width,h:b.height,bottom:b.bottom},controls:controls.map(d=>({open:d.open,y:d.getBoundingClientRect().y})),buttons:modes.map(el=>({scroll:el.scrollWidth,width:el.clientWidth,height:el.getBoundingClientRect().height,pressed:el.getAttribute('aria-pressed')})),selected:document.querySelector('#organism').value};
    });
    assert.ok(state.scroll<=width+1,`Horizontal overflow: ${width} ${lang}: ${JSON.stringify(state)}`);
    /* On a phone the two pictures stand one above the other, each the width of the screen:
       side by side left each drawing about 150px wide, which is what made them cramped. */
    if(mobile){
     assert.ok(Math.abs(state.a.x-state.b.x)<=1,`Stacked canvases share a left edge: ${width} ${lang} ${JSON.stringify(state)}`);
     assert.ok(state.a.bottom<=state.b.y+1,`The field sits above the model: ${width} ${lang}`);
     assert.ok(state.a.w>=state.width*.85,`Each picture has the width of the screen: ${width} ${lang} ${JSON.stringify(state.a)}`);
    }else{
     assert.ok(Math.abs(state.a.y-state.b.y)<=1,`Canvas vertical alignment: ${width} ${lang} ${JSON.stringify(state)}`);
     assert.ok(state.a.x+state.a.w<=state.b.x+1,`Canvas overlap ${width} ${lang}`);
    }
    assert.ok(Math.abs(state.a.w-state.b.w)<=1&&Math.abs(state.a.h-state.b.h)<=1,`Matched canvas sizes ${width} ${lang}`);
    assert.ok(state.controls.every(c=>c.y>=Math.max(state.a.bottom,state.b.bottom)&&c.open===!mobile),`Controls below both canvases, responsive disclosure ${width} ${lang}`);
    assert.ok(state.buttons.every(b=>b.height>=44&&b.scroll<=b.width+1),`Tap target / label overflow ${width} ${lang} ${JSON.stringify(state.buttons)}`);
    assert.equal(state.buttons.filter(b=>b.pressed==='true').length,1);assert.equal(state.selected,'bacillus');
    const opticalControls=tab.locator('[data-compare-controls="optical"]');
    if(mobile)await opticalControls.locator('summary').click();
    const choices=tab.locator('[data-colour-mode]');
    assert.equal(await choices.count(),2);
    assert.equal(await tab.locator('#stain').count(),0);
    const geom=await choices.evaluateAll(buttons=>buttons.map(b=>({height:b.getBoundingClientRect().height,width:b.clientWidth,scroll:b.scrollWidth})));
    assert.ok(geom.every(b=>b.height>=44&&b.scroll<=b.width+1),`Colour buttons overflow: ${width} ${lang} ${JSON.stringify(geom)}`);
    await choices.filter({hasText:lang==='zh'?'明场示意':lang==='ms'?'Medan cerah':'Brightfield'}).click();
    const before=await tab.locator('#scope').evaluate(c=>c.toDataURL());
    const focusBefore=await tab.locator('#focus').inputValue();
    const zoomBefore=await tab.locator('#zoom').inputValue();
    await tab.locator('[data-colour-mode="gram"]').click();
    assert.equal(await tab.locator('[data-colour-mode][aria-pressed="true"]').count(),1);
    assert.equal(await tab.locator('[data-colour-mode="gram"]').getAttribute('aria-pressed'),'true');
    assert.equal(await tab.locator('[data-colour-mode="gram"] .colour-mode-mark').textContent(),'✓');
    assert.notEqual(await tab.locator('#scope').evaluate(c=>c.toDataURL()),before);
    assert.equal(await tab.locator('#zoom').inputValue(),zoomBefore);
    assert.equal(await tab.locator('#focus').inputValue(),focusBefore);
    assert.equal(await opticalControls.getAttribute('open'),'');
    if(mobile)await opticalControls.locator('summary').click();
    if(lang==='en'&&width===393&&process.env.APP_TEST_SCREENSHOTS)await tab.screenshot({path:process.env.APP_TEST_SCREENSHOTS+'/microscopy-mobile.png',fullPage:true});
    if(lang==='en'&&width===1440&&process.env.APP_TEST_SCREENSHOTS)await tab.screenshot({path:process.env.APP_TEST_SCREENSHOTS+'/microscopy-desktop.png',fullPage:true});
   }
   await tab.evaluate(()=>setLanguage('en'));
   if(mobile){await tab.locator('[data-compare-controls="optical"] summary').click();await tab.locator('[data-compare-controls="model"] summary').click();}
   await tab.locator('#zoom').fill('2');
   assert.equal(await tab.locator('#zoomval').textContent(),'200%');
   await tab.locator('#model-yaw').fill('50');
   assert.equal(await tab.locator('#model-yaw-value').textContent(),'50°');
   await tab.locator('#model-canvas').focus();await tab.keyboard.press('ArrowRight');
   assert.equal(await tab.locator('#model-yaw-value').textContent(),'58°');
   await tab.locator('[data-microscopy-mode="3d"]').click();assert.equal(await tab.locator('#scope').count(),0);
   assert.equal(await tab.locator('#model-yaw-value').textContent(),'58°');
   await tab.locator('[data-microscopy-mode="compare"]').click();assert.equal(await tab.locator('#zoomval').textContent(),'200%');
   assert.equal(await tab.locator('[data-colour-mode="gram"]').getAttribute('aria-pressed'),'true');
   await pick(tab,'#organism','prsv');
   assert.equal(await tab.locator('#zoom').count(),0);assert.equal(await tab.locator('[data-colour-mode]').count(),0);
   assert.equal(await tab.locator('#scope').count(),1);assert.equal(await tab.locator('#model-canvas').count(),1);
   assert.equal(await tab.locator('.micro-viral-alert').count(),1);
   assert.equal(errors.length,0,errors.join('; '));
   console.log('PASS: '+width+'px, all 3 languages, aligned canvases, no overflow, controls, one-tap colour modes, state continuity, virus guardrail');
   await ctx.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
