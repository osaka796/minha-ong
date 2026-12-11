import express from "express";
import { db } from "./database.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ===============================
// TESTE DA API
// ===============================
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    date: new Date().toLocaleString("pt-BR"),
  });
});

// ===============================
// TESTE DA CONEXÃO COM MYSQL
// ===============================
app.get("/api/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT DATABASE() AS banco");

    res.json({
      status: "Conectado ao MySQL!",
      banco: rows[0].banco,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "Erro na conexão com MySQL",
      mensagem: error.message,
    });
  }
});

// ===============================
// LISTAR ANIMAIS
// ===============================
app.get("/api/animais", async (req, res) => {
  try {
    const [animais] = await db.query("SELECT * FROM animal ORDER BY id_animal DESC");

    res.json(animais);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao buscar animais",
    });
  }
});

// ===============================
// CADASTRAR ANIMAL
// ===============================
app.post("/api/animais", async (req, res) => {
  try {
    const { nome, especie, raca, sexo, idade_aproximada, porte, status, descricao } = req.body;

    if (!nome || !especie) {
      return res.status(400).json({
        mensagem: "Nome e espécie são obrigatórios.",
      });
    }

    const [resultado] = await db.query(
      `INSERT INTO animal
      (nome, especie, raca, sexo, idade_aproximada, porte, status, descricao)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nome,
        especie,
        raca || null,
        sexo || null,
        idade_aproximada || null,
        porte || null,
        status || "Disponível",
        descricao || null,
      ],
    );

    res.status(201).json({
      mensagem: "Animal cadastrado com sucesso!",
      id_animal: resultado.insertId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao cadastrar animal.",
      erro: error.message,
    });
  }
});

// ===============================
// INICIAR SERVIDOR
// ===============================
app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});
