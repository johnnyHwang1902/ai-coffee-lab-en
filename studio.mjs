// Optional single-user local demo. Only the fixed opening brief can be sent to Codex.
import http from 'node:http'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {execFile} from 'node:child_process'
import {randomUUID} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8'),key=randomUUID()
let busy=false
const server=http.createServer((req,res)=>{
 const host='127.0.0.1:'+server.address().port
 const done=(s,type='text/plain',status=200)=>{res.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'"});res.end(s)}
 if(req.headers.host!==host)return done('Blocked','text/plain',403)
 if(req.method==='GET'){
 if(req.url==='/')return done(read('workshop/studio.html').replace('ACCESS_KEY',key),'text/html')
 if(req.url==='/my-cafe.html'&&fs.existsSync('my-cafe.html'))return done(read('my-cafe.html'),'text/html')
 if(req.url==='/build-prompt.txt')return done(read('build-prompt.txt'))
 return done('Not found','text/plain',404)
 }
 if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['x-coffee']!==key||!['/ask','/build'].includes(req.url))return done('Blocked','text/plain',403)
 let text=''
 req.setEncoding('utf8');req.on('data',d=>{text+=d;if(text.length>12000)req.destroy()})
 req.on('end',()=>{
 if(busy)return done('Busy. Wait for the previous request.','text/plain',409)
 let ask=req.url==='/ask'
 if(ask){
 if(text.trim()!==read('opening-brief.txt').trim())return done('Paste the unedited opening brief.','text/plain',400)
 if(fs.existsSync('decision.json'))return done('Save and rename decision.json before asking again.','text/plain',409)
 }else{
 if(!/^[a-zA-Z0-9 ._-]{1,12}$/.test(text)||!text.trim())return done('Use 1 to 12 letters, spaces or digits.','text/plain',400)
 fs.writeFileSync('shop.json',JSON.stringify({name:text.trim()}))
 }
 busy=true
 execFile(process.execPath,ask?['manager.mjs','--ask']:['build.mjs'],{timeout:200000},(e,out)=>{
 busy=false
 if(e)return done('Could not finish. Check Node and your Codex CLI login. Try manual paste instead.','text/plain',502)
 done(ask?read('decision.json'):out)
 })
 })
})
server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port))
