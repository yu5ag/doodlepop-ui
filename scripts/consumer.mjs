import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { exercise } from './api-browser.mjs'
import registry from '../dist/site/r/registry.json' with {type:'json'}
import catalog from '../packages/mcp/catalog.json' with {type:'json'}
import root from '../package.json' with {type:'json'}

const work = mkdtempSync(join(tmpdir(),'doodlepop-consumer-'))
const fixture = readFileSync('scripts/fixture.tsx','utf8')
const previews = readFileSync('dist/previews.tsx','utf8')
const read = path=>readFileSync(path,'utf8')
const json = data=>JSON.stringify(data,null,2)
const pack = name=>resolve(process.env.PACKAGE_DIR || 'dist/packages', 'doodlepop-ui-'+name+'-'+root.version+'.tgz')
const cli = process.env.SHADCN_BIN || 'npx'
const prefix = process.env.SHADCN_BIN ? [] : ['-y','shadcn@4.24.1']
async function run(cwd,command,args) {
  const {stdout}=await promisify(execFile)(command,args,{cwd,timeout:150000,maxBuffer:2e6,
    env:{...process.env,SHADCN_TELEMETRY_DISABLED:'1',npm_config_audit:'false',npm_config_fund:'false',npm_config_ignore_scripts:'true'}})
  return stdout
}
const registryServer = createServer((req,res)=>{
  const filename = req.url.slice(3)
  if (!/^\/r\/[a-z-]+\.json$/.test(req.url)) { res.writeHead(404).end(); return }
  const file = read('dist/site/r/'+filename)
  res.setHeader('Content-Type','application/json')
  res.end(file.replaceAll(registry.homepage+'/r/',origin+'/r/'))
})
await new Promise((accept,reject)=>registryServer.on('error',reject).listen(0,'127.0.0.1',accept))
const origin = 'http://127.0.0.1:'+registryServer.address().port
async function prepare(name,dependencies) {
  const cwd=join(work,name)
  mkdirSync(cwd)
  writeFileSync(join(cwd,'package.json'),json({name:'check-'+name,private:true,type:'module',
    dependencies:{react:'19','react-dom':'19',...dependencies},
    devDependencies:{typescript:'5.9.3','@types/react':'19','@types/react-dom':'19'}}))
  writeFileSync(join(cwd,'tsconfig.json'),json({compilerOptions:{
    jsx:'react-jsx',target:'ES2022',module:'ESNext',moduleResolution:'Bundler',strict:true,noEmit:true,
    exactOptionalPropertyTypes:true,noUncheckedIndexedAccess:true,paths:{'@/*':['./*']},
  }}))
  await run(cwd,'npm',['install','--prefer-offline'])
  return cwd
}
async function check(cwd, transform) {
  writeFileSync(join(cwd,'samples.tsx'),transform(previews))
  writeFileSync(join(cwd,'fixture.tsx'),transform(fixture))
  await run(cwd,'node_modules/.bin/tsc',[])
  await exercise(join(cwd,'fixture.tsx'))
}

try {
  const packed=await prepare('packed',{'@doodlepop-ui/react':'file:'+pack('react'),'@doodlepop-ui/mcp':'file:'+pack('mcp'),
    '@modelcontextprotocol/sdk':'^1.32.3'})
  const mcpTest=read('packages/mcp/server.test.mjs').replace("'./catalog.json'", "'@doodlepop-ui/mcp/catalog.json'")
    .replace("'./server.mjs'","'./node_modules/.bin/doodlepop-ui-mcp'")
  writeFileSync(join(packed,'pack.test.mjs'),mcpTest)
  await run(packed,'node',['--test','pack.test.mjs'])
  await run(packed,'node',['--input-type=module','-e',`
    import { createElement } from 'react'
    import { renderToString } from 'react-dom/server'
    import { Button } from '@doodlepop-ui/react'
    if (!renderToString(createElement(Button)).includes('dp-button')) throw Error('SSR failed')
  `])
  const packaged=JSON.parse(read(join(packed,'node_modules/@doodlepop-ui/mcp/catalog.json')))
  assert.deepEqual(packaged,catalog)
  for(const c of catalog) writeFileSync(join(packed,c.slug+'.d.ts'),c.types)
  await check(packed,s=>s)
  console.log('React and MCP tarballs passed (strict types, SSR, stdio, browser)')
  const copy=await prepare('copy',{})
  writeFileSync(join(copy,'components.json'),json({
    style:'new-york',rsc:true,tsx:true,tailwind:{config:'',css:'index.css',baseColor:'neutral',cssVariables:true},
    aliases:{ui:'@/components/ui',components:'@/components',lib:'@/lib',utils:'@/lib/utils',hooks:'@/hooks'},
    registries:{'@doodlepop-ui':origin+'/r/{name}.json'},
  }))
  writeFileSync(join(copy,'index.css'),'')
  const add=(...args)=>run(copy,cli,[...prefix,'add',...args])
  await add('@doodlepop-ui/side-menu','--dry-run')
  await add('@doodlepop-ui/side-menu','-y')
  await run(copy,'node_modules/.bin/tsc',[])
  await add(...catalog.map(c=>'@doodlepop-ui/'+c.slug),'-y','--overwrite')
  assert.equal(readdirSync(join(copy,'components/ui')).length,catalog.length)
  const imports=catalog.map(c=>"import { "+c.exports.join(', ')+" } from './components/ui/"+c.slug+"'").join('\n')
  await check(copy,s=>s.replace(/import \{[^}]+\} from '@doodlepop-ui\/react'/,imports)
    .replace('@doodlepop-ui/react/styles.css','./styles/doodlepop-ui.css'))
  console.log('shadcn CLI passed (isolated navigation, all components, strict types and browser)')
} finally {
  registryServer.close()
  rmSync(work,{recursive:true,force:true})
}
