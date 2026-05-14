/**
 * Simple HTTP server with routing for MCP
 */

import { createServer } from 'http';

export function createMcpServer() {
  const routes = new Map();

  function get(path, handler) {
    routes.set(`GET:${path}`, handler);
  }

  function route(method, path, ctx) {
    const handler = routes.get(`${method}:${path}`);
    if (handler) {
      return handler(ctx);
    }
    return { error: 'Not found', status: 404 };
  }

  async function handler(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const ctx = {
      method: req.method,
      path: url.pathname,
      query: Object.fromEntries(url.searchParams),
      params: {}
    };

    try {
      const result = await route(req.method, url.pathname, ctx);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  const server = createServer(handler);

  return {
    get,
    listen: (port, cb) => server.listen(port, cb),
    close: () => server.close()
  };
}