import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'), encode=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const setup=JSON.parse(read('shop.json')), guests=JSON.parse(read('guests.json')).guests
const src=read('workshop/operations.js')
const original=JSON.parse(read('video-plan.json'))
let response=original, mine=process.argv[2]==='--decision'
if(mine)response=JSON.parse(read('decision.json'))
if(!/^[\p{L}\p{N} ._-]{1,12}$/u.test(setup.name))throw Error('Use 1 to 12 letters, digits, spaces, dots, dashes or underscores')
let ctx={original,response,guests}
vm.runInNewContext(src+';r=simulate(original,guests);test=simulate(response,guests)',ctx,{timeout:3000})
if(ctx.r.profit!==50546||ctx.r.served!==196)throw Error('Baseline mismatch')
let input={shopName:setup.name,guests,brief:read('opening-brief.txt'),original,response,mine}
let html=read('workshop/page.html').replace('/*inputs*/',()=> 'Object.assign(window,'+encode(input)+')').replace('/*logic*/',()=>src).replace('/*scene*/',()=>read('workshop/shop.js').replace(/<\/script/ig,'<\\/script')).replace('<!--license-->',()=>'<template>'+read('workshop/THREE-LICENSE.txt')+'</template>')
const out=process.argv.includes('--demo')?'cafe.html':'my-cafe.html'
fs.writeFileSync(out,html);if(out==='cafe.html')fs.writeFileSync('index.html',html.replace('<body class="clean">','<body class="clean" data-lab="1">'))
console.log('Built '+out+'　Name '+setup.name+'　Baseline verified: 196 orders / $505.46')
if(mine)console.log('Using decision.json　'+ctx.test.served+' orders / $'+(ctx.test.profit/100).toFixed(2))
