/**
 * Hello Tool - Example MCP tool
 */

export function createHelloTool() {
  return {
    name: 'hello',
    description: 'Returns a hello message',
    
    execute: async (params = {}) => {
      const name = params.name || 'Hermes';
      return {
        success: true,
        message: `Hello, ${name}!`,
        timestamp: new Date().toISOString()
      };
    }
  };
}