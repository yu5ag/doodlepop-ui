import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { publicURL } from './release-url.mjs'
import root from '../package.json' with { type: 'json' }

const homepage = publicURL('SITE_ORIGIN')
const repository = publicURL('REPOSITORY_URL')
const run = (bin,args,cwd) => execFileSync(bin,args,{cwd,stdio:'inherit',timeout:240000})
run('pnpm',['check'])
const destination = mkdtempSync(resolve('dist/release-'))
cpSync('dist/site', destination + '/site', {recursive:true})

function validateFiles(dir) {
  for (const file of readdirSync(dir, { recursive:true, withFileTypes:true })) {
    if (!file.isFile()) continue
    const content = readFileSync(resolve(file.parentPath, file.name),'utf8')
    assert(!/localhost|127\.0\.0\.1|\[::1\]|\/home\/|\/Users\/|workspace:\*/i.test(content),
      'Local reference in ' + file.name)
  }
}
validateFiles(destination + '/site')
for (const name of ['react','mcp']) {
  const source = 'packages/' + name
  const stage = destination + '/' + name
  mkdirSync(stage)
  const manifest = JSON.parse(readFileSync(source+'/package.json','utf8'))
  assert(!manifest.private && manifest.license === 'MIT' && manifest.version === root.version)
  manifest.homepage = homepage
  manifest.repository = {type:'git', url:'git+' + repository, directory:source}
  for (const file of ['README.md','LICENSE',...manifest.files]) {
    if (file === 'dist') {
      mkdirSync(stage+'/dist')
      for (const entry of readdirSync(source+'/src')) {
        const files = entry.endsWith('.css') ? [entry] : ['.js','.d.ts'].map(ext=>entry.replace(/\.tsx?$/,ext))
        for (const output of files) cpSync(source+'/dist/'+output,stage+'/dist/'+output)
      }
    } else cpSync(source+'/'+file,stage+'/'+file)
  }
  writeFileSync(stage+'/package.json',JSON.stringify(manifest,null,2)+'\n')
  validateFiles(stage)
  run('npm',['pack','--ignore-scripts','--pack-destination',destination],stage)
}
console.log('Release files prepared in ' + destination)
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'directory=' + destination + '\n')
