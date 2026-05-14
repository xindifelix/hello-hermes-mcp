/**
 * hello-hermes-mcp - Entry Point
 * Simple MCP server for Hermes integration
 */

import { createMcpServer } from './server.js';

const PORT = process.env.PORT || 3000;

async function main() {
  console.log('🚀 Starting hello-hermes-mcp server...');
  
  const server = createMcpServer();
  
  server.get('/health', async (ctx) => {
    return {
      success: true,
      status: 'healthy',
      service: 'hello-hermes-mcp',
      timestamp: new Date().toISOString()
    };
  });

  server.get('/hello', async (ctx) => {
    const name = ctx.query.name || 'Hermes';
    return {
      success: true,
      message: `Hello, ${name}!`,
      timestamp: new Date().toISOString()
    };
  });

  server.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/health`);
    console.log(`   Hello:  http://localhost:${PORT}/hello?name=World`);
  });
}

main().catch(console.error);