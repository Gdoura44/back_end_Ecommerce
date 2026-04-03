const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js"); 
 
module.exports = function createMcpServer() { 
 
  const server = new McpServer({ 
    name: "ecommerce-mcp-server", 
    version: "1.0.0" 
  });

  // charger les tools 
  require("./tools/user.tools")(server);

   return server; 
}; 