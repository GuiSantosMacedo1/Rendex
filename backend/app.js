require("dotenv").config({ path: require("path").resolve(__dirname, ".env") });
const express = require("express");
const cors = require("cors");
const iaRoutes = require("./routes/ia-router");
const newsRouter = require("./routes/news-router")
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", newsRouter);
app.use("/api/ia", iaRoutes);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
  });
}

module.exports = app;
