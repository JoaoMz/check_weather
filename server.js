
require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.static('public'));

// ROTA PARA CONSULTAR O CLIMA
app.get('/clima', async (req, res) => {

    const cidade = req.query.cidade;

    if (!cidade) {
        return res.status(400).json({
            erro: 'Informe uma cidade.'
        });
    }

    try {

        const url = new URL(
            'https://api.openweathermap.org/data/2.5/weather'
        );

        url.searchParams.set('q', cidade);
        url.searchParams.set('appid', process.env.API_KEY);
        url.searchParams.set('units', 'metric');
        url.searchParams.set('lang', 'pt_br');

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (!resposta.ok) {
            return res.status(resposta.status).json({
                erro: dados.message
            });
        }

        return res.json(dados);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: 'Erro interno no servidor.'
        });

    }

});

// INICIALIZAÇÃO DO SERVIDOR
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
