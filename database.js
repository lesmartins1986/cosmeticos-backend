const mongoose = require("mongoose");

async function connectDB() {
    try {
        //await mongoose.connect(process.env.MONGO_URI);
        await mongoose.connect('mongodb://localhost:27017/cosmeticos_db');
        console.log("✅ MongoDB conectado!");
    } catch (err) {
        console.error("❌ Erro ao conectar ao MongoDB:", err);
    }
}

module.exports = connectDB;
