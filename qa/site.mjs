import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try{
for(const width of [1440,390,320]){
 const page=await browser.newPage({viewport:{width,height:950},reducedMotion:'reduce'})
 const url=process.env.SITE||'http://localhost:3000'
 page.setDefaultTimeout(7500)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url,{waitUntil:'networkidle'})
 await page.screenshot({path:width+'.jpg'})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.locator('.controles button').last().click()
 await page.locator('input[name=q]').fill('capitolio')
 await page.locator('.search-filter-inner button').click()
 const card=page.locator('article')
 await card.first().waitFor()
 assert.equal(await card.count(),1)
 await card.locator('.fav').click()
 await card.locator('a').click()
 await page.waitForURL('**/guia/capitolio')
 await page.waitForLoadState('networkidle')
 await page.screenshot({path:width+'-guia.jpg'})
 await page.getByRole('button',{name:'Consultar viagem'}).click()
 assert.equal(await page.locator('dialog[open] select').inputValue(),'Capitólio')
 await page.keyboard.press('Escape')
 await page.goto(url+'/#favoritos',{waitUntil:'networkidle'})
 assert.equal(await card.count(),1)
 assert.equal(await card.locator('h3').innerText(),'Capitólio')
 assert.deepEqual(errors,[])
 console.log('OK',width)
 await page.close()
}
}finally{await browser.close()}
