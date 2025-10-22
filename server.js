const http = require("http");



http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });

    if(req.url === '/produto') {
        res.end(JSON.stringify({
            message: "Rota de Produto"
        }));
    }

    if(req.url === "/usuarios") {
        res.end(JSON.stringify({
            message: "Rota de Usuarios"
        }));
    }

    res.end(JSON.stringify({
        message: "Qualquer outra rota"
    }));

    res.end(JSON.stringify({
        message: 'Minha primeira aplicação com node node js'
    }));
}).listen(8080, () => console.log("Servidor rodando na porta 8080"));