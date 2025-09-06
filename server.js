// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const connectDB = require("./database");
const Produto = require("./models/Produto");

app.use(cors()); // permite que o Angular acesse
app.use(express.json());

connectDB();

// GET todos os produtos
app.get("/api/produtos", async (req, res) => {
    const produtos = await Produto.find();
    res.json(produtos);
});

// POST criar produto
app.post("/api/produtos", async (req, res) => {
    try {
        const novo = await Produto.create(req.body);
        res.status(201).json(novo);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT atualizar produto pelo ID
app.put("/api/produtos/:id", async (req, res) => {
    try {
        const atualizado = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!atualizado) return res.status(404).json({ error: "Produto não encontrado" });
        res.json(atualizado);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE remover produto pelo ID
app.delete("/api/produtos/:id", async (req, res) => {
    try {
        const removido = await Produto.findByIdAndDelete(req.params.id);
        if (!removido) return res.status(404).json({ error: "Produto não encontrado" });
        res.json(removido);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT} 🚀`));

/*
const produtos = [
    { id: 1, nome: "Batom", marca: "Marca X", preco: 29.9, quantidade: 10 },
    { id: 2, nome: "Perfume", marca: "Marca Y", preco: 120.0, quantidade: 5 },
];

// rota GET
app.get("/api/produtos", (req, res) => {
    res.json(produtos);
});

// rota POST
app.post("/api/produtos", (req, res) => {
    const novo = req.body;
    produtos.push({ id: produtos.length + 1, ...novo });
    res.status(201).json(novo);
});

// rota PUT - atualizar produto pelo ID
app.put("/api/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Produto não encontrado" });
    }

    // substitui o produto antigo pelos novos dados (mantendo o ID)
    produtos[index] = { id, ...req.body };
    res.json(produtos[index]);
});

// rota DELETE - remover produto pelo ID
app.delete("/api/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Produto não encontrado" });
    }

    const removido = produtos.splice(index, 1); // remove do array
    res.json(removido[0]); // retorna o produto removido
});

app.listen(3000, () => console.log("API rodando na porta 3000 🚀"));
*/