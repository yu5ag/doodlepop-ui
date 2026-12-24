# @doodlepop-ui/mcp

[Playground](https://yu5ag.github.io/doodlepop-ui/) · [Examples](https://yu5ag.github.io/doodlepop-ui/examples.html) · [GitHub](https://github.com/yu5ag/doodlepop-ui)

Read-only Doodlepop UI component reference for MCP clients. Requires Node.js 22.13 or newer.

```json
{
  "mcpServers": {
    "doodlepop-ui": {
      "command": "npx",
      "args": ["-y", "@doodlepop-ui/mcp"]
    }
  }
}
```

The stdio server reads a bundled catalog. Use list_components to discover slugs. Use get_component with a name such as TextField or text-field for the types, props and defaults, DOM targets, examples and shadcn registry URL. No API key is required.

MIT.
