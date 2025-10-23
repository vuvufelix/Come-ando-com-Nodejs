const express = require("express");
const { randomUUID } = require("crypto")

const app = express();

app.use(express.json());

const products = [];

/**
 *  POST: para inserir dados
 *  GET: para buscar dados
 *  PUT: para alterar dados
 *  DELET: para remover dados
*/

/**
 * BODY: Sempre que eu quizer enviar dados para a minha aplicação
 * PARAMS: /products/fvdfvfdvdfvdf
 * QUERY: /products?id=ffvfvgyfvhij  
*/

app.post("/product", (req, res) => {
    // nome, preço
    const { name, price } = req.body;

    const product = {
        id: randomUUID(),
        name,
        price
    };

    products.push(product);
    return res.json(product);
});

app.get("/products", (req , res) => {
    return res.json(products);
})

app.get("/products/:id", (req, res) => {
    const { id } = req.params;

    const product = products.find((produt) => produt.id === id);

    return res.json(product);
})

app.put("/products/:id", (req, res) => {
    const { id } = req.params;
    const { name, price } = req.body;

    const index = products.findIndex((product) => product.id === id)

    products[index] = {
        id: products[index].id,
        name,
        price
    };

    return res.json({
        message: "Produto alterado com sucesso"
    });
})

app.delete("/products/:id", (req, res) => {
    const { id } = req.params;

    const index = products.findIndex((product) => product.id === id)

    products.splice(index, 1);

    return res.json({
        message: "Produto removido com sucesso"
    });
})

app.listen(8080, () => console.log("Servidor rodando na porta 8080"));