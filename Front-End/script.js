const url = 'DailyCheck.sql';
const tarefas = [];
let tarefaAtual = null;
carregarTarefas();

function carregarTarefas(){
    fetch(url + '/tarefas')
    .then(response => response.json())
    .then(data =>{
        receitas.length = 0;
        receitas.push(...data);
        listarCards();
    })
    .catch(() =>alert('Problemas com a conexão da API'));
}

function listarCards(){
    const container = document.querySelector('main');
    container.innerHTML = '';

    tarefas.forEach(tarefa =>{
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
        <h3>${tarefa.nome}</h3>
        <img src="${tarefa.img}"alt="${tarefa.nome}">
        `;
        card.onclick = () => abrirTarefa(tarefa);
        container.appendChild(card);
    });
}
function abrirtarefa(tarefa){
    tarefaAtual = tarefa;
    tituloTarefa.innerHTML = tarefa.nome;
    nomeEdit.value = tarefa.nome;
    dataInicioEdit.value = tarefa.dataInicio;
    dataFimEdit.value = tarefa.dataFim;
    descricaoEdit.value = receita.descricao;
    detalhes.classList.remove('oculto');

}

document.querySelector('#formCad').addEventListener('submit',function(e){
e.preventDefault();
const novaReceita = {
    nome: nome.value,
    dataInicio: dataInicio.value,
    dataFim: dataFim.value,
    descricao: descricao.value,
};

fetch(url + '/tarefas',{
    method:'POST',

    headers:{
        'Content-Type':'application/json'
    },

    body: JSON.stringify(novaTarefa)
})
.then(()=>{
    alert("Tarefa adicionada com sucesso!");

    cadastro.classList.add('oculto');

    carregarTarefas();
})
.catch(()=>alert("Erro ao salvar tarefa."));

});