const mongoose = require('mongoose');

const ProdutoSchema = new mongoose.Schema({
    codigo: { type: Number, required: true },
    nome: { type: String, required: true },
    marca: { type: String },
    preco: { type: Number, required: true },
    quantidade: { type: Number, default: 0 },
    descricao: { type: String }
});

module.exports = mongoose.model('Produto', ProdutoSchema);
