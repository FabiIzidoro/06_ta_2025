const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Servir arquivos estáticos (frontend)
app.use(express.static('public'));

// Gerar métricas de forma aleatória
function gerarMetricas() {
    return {
        cpu: Math.random() * 100,  // simula 0 a 100% de uso de CPU
        memoria: Math.random() * 100,  // simula 0 a 100% de uso de RAM
        requisicoes: Math.floor(Math.random() * 100),  // número de requisições por segundo
        tempoResposta: Math.floor(Math.random() * 200),  // tempo de resposta em milissegundos
    };
}

// Enviar métricas para os clientes a cada 1 segundo
setInterval(() => {
    const metricas = gerarMetricas();
    io.emit('metricas', metricas);  // envia as métricas para os clientes conectados
}, 1000);

// Gerar logs aleatórios a cada 3 segundos
function gerarLogs() {
    const tipos = ['info', 'warning', 'error'];
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];
    return { tipo, mensagem: `Log de tipo ${tipo}`, timestamp: new Date().toISOString() };
}

setInterval(() => {
    const log = gerarLogs();
    io.emit('log', log); // Envia os logs para os clientes
}, 3000);

// Inicia o servidor na porta 3000
server.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
