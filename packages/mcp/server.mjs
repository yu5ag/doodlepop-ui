#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import catalog from './catalog.json' with { type: 'json' }
import manifest from './package.json' with { type: 'json' }

const server = new McpServer({ name: manifest.name, version: manifest.version })
const reply = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data) }] })
const annotations = { readOnlyHint: true, openWorldHint: false }

server.registerTool('list_components', {
  description: 'List component slugs and public exports.',
  annotations,
}, () => reply(catalog.map(({ slug, exports, description }) => ({ slug, exports, description }))))

server.registerTool('get_component', {
  description: 'Read public types, props, defaults, control examples, DOM targets, imports and registry URL by export name or slug.',
  inputSchema: { name: z.string().trim().min(1) },
  annotations,
}, ({ name }) => {
  const component = catalog.find(entry => entry.slug === name || entry.exports.includes(name))
  if (component) return reply(component)
  return { isError: true, content: [{ type: 'text', text: 'Unknown component. Use list_components.' }] }
})

await server.connect(new StdioServerTransport())
