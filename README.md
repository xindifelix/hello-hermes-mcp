# hello-hermes-mcp

A simple hello world project for Hermes MCP workspace integration.

## Project Structure

```
hello-hermes-mcp/
├── src/
│   ├── index.js          # Entry point
│   ├── server.js         # MCP server setup
│   └── tools/            # Custom tools
│       └── hello.js
├── .mcp.json             # MCP configuration
├── package.json
├── README.md
└── .gitignore
```

## Quick Start

```bash
# Install dependencies
npm install

# Run the MCP server
node src/server.js

# Or use with Hermes Agent
# Add to ~/.hermes/mcp.json config
```

## MCP Server Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/hello` | GET | Hello world endpoint |
| `/hello?name=<name>` | GET | Personalized greeting |

## Example Response

```json
{
  "success": true,
  "message": "Hello from Hermes MCP!",
  "timestamp": "2026-05-14T12:00:00.000Z"
}
```