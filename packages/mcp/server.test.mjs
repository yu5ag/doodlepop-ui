import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import catalog from './catalog.json' with { type: 'json' }

test('stdio serves the built API from outside the package', async () => {
  const client = new Client({ name: 'test', version: '0.0.0' })
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL('./server.mjs', import.meta.url))],
  })
  try {
    await client.connect(transport)
    const { tools } = await client.listTools()
    for (const name of ['list_components', 'get_component']) assert(tools.some(tool => tool.name === name))
    const list = await client.callTool({ name: 'list_components', arguments: {} })
    assert.deepEqual(JSON.parse(list.content[0].text).map(c => c.slug), catalog.map(c => c.slug))
    const get = name => client.callTool({ name: 'get_component', arguments: { name } })
    for (const entry of catalog) {
      for (const key of [entry.slug, ...entry.exports]) {
        const result = await get(key)
        assert.deepEqual(JSON.parse(result.content[0].text), entry)
      }
    }
    const missing = await get('missing component')
    assert.equal(missing.isError, true)
  } finally {
    await client.close()
  }
})
