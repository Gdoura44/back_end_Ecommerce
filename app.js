const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const userRouter = require("./routes/user.route");
const path = require("path");
const {
  StreamableHTTPServerTransport,
} = require("@modelcontextprotocol/sdk/server/streamableHttp.js");
const createMcpServer = require("./mcp/server");

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
//app.use(express.static(__dirname + "/"));

//cnx bd
mongoose
  .connect(process.env.mongodbatlas)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  });

// Routes
app.use("/api/categories", require("./routes/categorie.route"));
app.use("/api/scategories", require("./routes/scategorie.route"));
app.use("/api/articles", require("./routes/article.route"));
app.use("/api/users", userRouter);

//dist reactjs

// Route pour les pages non trouvées, redirige vers index.html
//app.use(express.static(path.join(__dirname, "./client/build")));
//app.use((req, res) => {
 // res.sendFile(path.join(__dirname, "./client/build/index.html"));
//});

app.post("/mcp", async (req, res) => {
  try {
    // créer serveur MCP
    const mcpServer = createMcpServer();

    const transport = new StreamableHTTPServerTransport(req, res);

    await mcpServer.connect(transport);

    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP error:", error);

    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    }
  }
});

// Start the server
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
  console.log(`MCP endpoint: http://localhost:${process.env.PORT}/mcp`);
});

// Export the app for testing or further usage
module.exports = app;
