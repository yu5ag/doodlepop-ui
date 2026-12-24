import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import ts from 'typescript'

const directory = 'packages/react/dist/'
const program = ts.createProgram([directory + 'index.d.ts'], {
  module: ts.ModuleKind.NodeNext, target: ts.ScriptTarget.ES2022, strict: true,
})
const checker = program.getTypeChecker()

// Follow type aliases only. Hook implementations and unrelated helper types stay private.
export function describe(slug, name, defaults = {}) {
  const file = program.getSourceFile(directory + slug + '.d.ts')
  const alias = file.statements.find(n=>ts.isTypeAliasDeclaration(n) && n.name.text === name + 'Props')
  const component = file.statements.find(n=>ts.isFunctionDeclaration(n) && n.name.text === name)
  assert(alias && component, 'Missing public declaration for ' + slug)
  const hooks = file.statements.filter(n=>ts.isFunctionDeclaration(n) && n !== component)
  const react = new Set(['JSX'])
  const declarations = new Map()
  function visit(node) {
    if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
      let symbol = checker.getSymbolAtLocation(node.typeName)
      if (symbol?.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol)
      const declaration = symbol?.declarations?.[0]
      const source = declaration?.getSourceFile().fileName ?? ''
      if (source.includes('@types/react/')) react.add(node.typeName.text)
      if (source.includes(directory) && ts.isTypeAliasDeclaration(declaration) && !declarations.has(symbol.name)) {
        visit(declaration.type)
        declarations.set(symbol.name,declaration.getText())
      }
    }
    ts.forEachChild(node,visit)
  }
  for (const node of [alias.type, ...hooks]) visit(node)
  const types = [
    react.size && "import type { " + [...react].sort().join(', ') + " } from 'react';",
    ...declarations.values(), alias.getText(), component.getText(), ...hooks.map(hook=>hook.getText()),
  ].filter(Boolean).join('\n')

  const path = 'packages/react/src/' + slug + '.tsx'
  const root = ts.createSourceFile(path,readFileSync(path,'utf8'),ts.ScriptTarget.Latest)
  const fn = root.statements.find(n=>ts.isFunctionDeclaration(n) && n.name.text===name)
  const values = { ...defaults }
  for (const binding of fn.parameters[0].name.elements ?? []) {
    if (binding.initializer && binding.name.text !== 'className') {
      values[binding.name.text] = binding.initializer.getText(root)
    }
  }
  const members = checker.getPropertiesOfType(checker.getTypeAtLocation(alias))
  for (const key of ['className','style','id','ref',...Object.keys(values)]) {
    assert(members.some(member=>member.name===key), name + ' is missing ' + key)
  }
  const props = []
  for (const member of members) {
    const declaration = member.declarations?.[0]
    const key = member.name
    const local = declaration?.getSourceFile().fileName.includes(directory)
    if (!local && !['className','id','ref','disabled','required','readOnly','autoComplete','name','onBlur','placeholder',...Object.keys(values)].includes(key)) continue
    const type = local ? declaration.type.getText() :
      checker.typeToString(checker.getTypeOfSymbolAtLocation(member,alias), alias, ts.TypeFormatFlags.NoTruncation)
        .replace(/import\("[^"]+"\)\./g, 'React.').replace(/ \| undefined$/, '')
    const required = !(member.flags & ts.SymbolFlags.Optional)
    const state = ['checked','value','open','pressed','page'].includes(key)
    const fallback = values[key] ?? (!state && type==='boolean' ? 'false' : '')
    props.push({ name:key, type:type.replace(/\s+/g,' '), required, default: fallback })
  }
  return { types, props:props.sort((a,b)=>Number(b.required)-Number(a.required)) }
}
