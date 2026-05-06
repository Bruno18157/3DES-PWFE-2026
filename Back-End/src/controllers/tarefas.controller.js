const db = require("../data/connection");

const listar = async (req, res) => {
    const listar = await db.query("SELECT * FROM tarefa");
    res.send(listar[0]).end();
}

const cadastrar = async (req, res) => {
    const { nome, imagem, dataInicio, dataFim, descricao } = req.body;
    const cadastrar = await db.query("INSERT INTO produto VALUES (DEFAULT, ?, ?, ?, ?, ?)", [nome, imagem, dataInicio, dataFim, descricao]);
    res.send({
        id: cadastrar[0].insertId,
        nome: nome,
        imagem: imagem,
        dataInicio: dataInicio,
        dataFim: dataFim,
        descricao: descricao
    }).end();
};

const excluir = async (req, res) => {
    const id = req.params.id;

    const excluir = await db.query("DELETE FROM tarefa WHERE id = ?", [id]);
    if (excluir[0].affectedRows === 1) {
        res.send('Tarefa excluída com sucesso.').end();
    } else if (excluir[0].affectedRows === 0) {
        res.send("Erro ao excluir tarefa.").status(500).end();
    }
}

const buscar = async (req, res) => {
    const id = req.params.id;

    const buscar = await db.query("SELECT * FROM tarefa WHERE id = " + id);

    res.send(buscar[0]).end();
}

const atualizar = async (req, res) => {
    const id = req.params.id;
    const {nome, imagem, dataInicio, dataFim, descricao} = req.body;
    try {
        const atualizar = await db.query("UPDATE tarefa SET nome = ?, imagem = ?, dataInicio = ?, dataFim = ?, descricao = ? WHERE id = ?", [nome, imagem, dataInicio, dataFim, descricao, id]);

        res.send({
            id: id,
            nome: nome,
            imagem: imagem,
            dataInicio: dataInicio,
            dataFim: dataFim,
            descricao: descricao
        }).end();
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    listar,
    cadastrar,
    excluir,
    buscar, 
    atualizar
}