const express = require('express'); 
const path = require('path');

const app = express();
const router = express.Router();

router.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
})

router.get(['/contato', '/contato.html'], (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'contato.html'));
})

app.use(router)

app.listen(3333, () => {
    console.log('Servidor rodando na porta 3333')
})