
require('dotenv').config();

const express = require('express');
const app = express();

const PORT = 3000;

// Disponibiliza os arquivos da pasta public
app.use(express.static('public'));

// Cria uma rota para o frontend consultar
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'Backend funcionando!',
        nomeProjeto: 'Clima',
        status: 'success'
    });
});

app.listen(PORT, () => {
    console.log('Servidor iniciou!');
    console.log('Chave configurada:', !!process.env.API_KEY);
    console.log(`Servidor rodando na porta ${PORT}`);
});
