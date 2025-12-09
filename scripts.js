function getById(id) {
    return document.getElementById(id);
}

let selectTema = document.getElementById('selectTema');
let corpo = document.getElementById('corpo');

selectTema.addEventListener('change', mudarTema);

function mudarTema() {
    let novoTema = selectTema.value; 

    corpo.classList.remove('tema-padrao', 'tema-preto', 'tema-colorido');
    corpo.classList.add(`tema-${novoTema}`);
};

let botaoAdicionar = document.getElementById('botaoAdicionar');
let tabela = document.getElementById('tabela_filmes'); 
let campoTitulo = document.getElementById('campoTitulo');
let campoDiretor = document.getElementById('campoDiretor');
let campoAno = document.getElementById('campoAno');

botaoAdicionar.addEventListener('click', adicionarFilme);

function adicionarFilme() {
    
    let titulo = campoTitulo.value.trim();
    let diretor = campoDiretor.value.trim();
    let ano = campoAno.value.trim();

    if (titulo === '' || diretor === '' || ano === '') {
        alert('É obrigatório preencher Título, Diretor e Ano!');
        return; 
    }
    
    let novaLinha = document.createElement('tr');
    
    novaLinha.innerHTML = `
        <td>${titulo}</td>
        <td>${diretor}</td>
        <td>${ano}</td>
        <td class="status-cell">Pendente</td>
        <td>
            <button class="btn-assistir" onclick="marcarAssistido(this)">Marcar Assistido</button> 
            <button class="btn-excluir" onclick="excluirLinha(this)">Excluir</button>
        </td>
    `;
    
    tabela.appendChild(novaLinha);
    
    campoTitulo.value = '';
    campoDiretor.value = '';
    campoAno.value = '';
}

function excluirLinha(botao) {
    let linha = botao.closest('tr');
    linha.remove(); 
}

    let linha = botao.closest('tr');
    let statusCell = linha.querySelector('.status-cell');
    
    linha.classList.toggle('assistido'); 
    
    if (linha.classList.contains('assistido')) {
        statusCell.textContent = 'ASSISTIDO';
        botao.textContent = 'Desmarcar';
    } else {
        statusCell.textContent = 'Pendente';
        botao.textContent = 'Marcar Assistido';
    }
;

function marcarAssistido(botao) {
    
    
    let linha = botao.closest('tr');
    
   
    let statusCell = linha.querySelector('.status-cell');
    
    
    linha.classList.toggle('assistido'); 
    
   
    if (linha.classList.contains('assistido')) {
        statusCell.textContent = 'Assistido';
        botao.textContent = 'Desmarcar';
    } else {
        statusCell.textContent = 'Pendente';
        botao.textContent = 'Marcar Assistido';
    }
}