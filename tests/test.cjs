const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
;(async()=>{
let browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-timer-throttling']})
try{
let page=await browser.newPage({viewport:{width:1280,height:720},offline:true,hasTouch:true})
page.on('pageerror',e=>console.log('ERROR',e.stack?.slice(0,500)))
await page.goto(require('url').pathToFileURL(require('path').resolve('outputs/The Last Inference.html')).href)
let ev=s=>page.evaluate(s),wait=ms=>page.waitForTimeout(ms),snap=async s=>{await wait(320);await page.screenshot({path:'work/'+s+'.png'})}
await snap('start')
if(process.argv[2])await eval('(async()=>{'+require('fs').readFileSync('work/'+process.argv[2],'utf8')+'})()')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

