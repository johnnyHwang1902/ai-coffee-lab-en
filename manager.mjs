import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import fs from 'node:fs'
import vm from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
if(!process.argv.includes('--ask')){
 console.log('Uses your signed-in Codex CLI for one decision. Only the opening brief is sent. To use your allowance, run node manager.mjs --ask');process.exit(0)
}
const read=f=>fs.readFileSync(f,'utf8')
if(fs.existsSync('decision.json'))throw Error('Rename your existing decision.json first.')
const tmp=fs.mkdtempSync(join(tmpdir(),'coffee-')),reply=join(tmp,'reply.txt')
try{
 let args=['exec','--ephemeral','--ignore-user-config','--skip-git-repo-check','--sandbox','read-only','--no-subagents','-c','web_search="disabled"','-c','project_doc_max_bytes=0','-o',reply,'-']
 const data=read('opening-brief.txt')
 console.log('Asking Codex for an opening plan...')
 const r=spawnSync('codex',args,{input:data,encoding:'utf8',cwd:tmp,timeout:180000,maxBuffer:4194304,windowsHide:true})
 if(r.status!==0||!fs.existsSync(reply))throw Error('No reply. Check CLI version, options and login, or use the manual paste option.')
 const d=JSON.parse(read(reply).trim().replace(/^```(?:json)?/i,'').replace(/```$/,''))
 const ctx={d,guests:JSON.parse(read('guests.json')).guests}
 vm.runInNewContext(read('workshop/operations.js')+';simulate(d,guests)',ctx,{timeout:3000})
 fs.writeFileSync('decision.json',JSON.stringify(d,null,2),{flag:'wx'})
 console.log('Prices, supplies and staffing verified.')
 const b=spawnSync(process.execPath,['build.mjs','--decision'],{stdio:'inherit'})
 if(b.status!==0)throw Error('Run node build.mjs --decision to rebuild.')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
