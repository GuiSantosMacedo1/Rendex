const express = require("express");
const { gerarDescricao, perguntarGemini } = require("../controllers/ia-controller");

const router = express.Router();

router.post("/gerar-descricao", gerarDescricao);
router.post("/perguntar", perguntarGemini);

module.exports = router;