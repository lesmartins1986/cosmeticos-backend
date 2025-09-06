const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto');

// Criar novo produto
router.post('/', async (req, res) => {
    try {
        const produto = new Produto(req.body);
        await produto.save();
        res.status(201).json(produto);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
});

// Listar todos os produtos
router.get('/', async (req, res) => {
    const produtos = await Produto.find();
    res.json(produtos);
});

// Buscar por ID
router.get('/:id', async (req, res) => {
    try {
        const produto = await Produto.findById(req.params.id);
        if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json(produto);
    } catch (err) {
        res.status(400).json({ erro: 'ID inválido' });
    }
});

// Atualizar produto
router.put('/:id', async (req, res) => {
    try {
        const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json(produto);
    } catch (err) {
        res.status(400).json({ erro: 'Erro ao atualizar produto' });
    }
});

// Deletar produto
router.delete('/:id', async (req, res) => {
    try {
        const produto = await Produto.findByIdAndDelete(req.params.id);
        if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json({ mensagem: 'Produto deletado com sucesso' });
    } catch (err) {
        res.status(400).json({ erro: 'Erro ao deletar produto' });
    }
});

module.exports = router;
