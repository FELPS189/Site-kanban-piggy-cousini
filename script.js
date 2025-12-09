//adicionando os botoes de adicionar e criar
var btnAdicionar = document.getElementById('btnAdicionar');
var btnLimpar = document.getElementById('btnLimpar');

//seleciona as colunas
var afazer = document.getElementById('tarefasAfazer');       
var progresso = document.getElementById('tarefasProgresso'); 
var concluido = document.getElementById('tarefasConcluido'); 

// contadores
var countAfazer = document.getElementById('contadorAfazer');       
var countProgresso = document.getElementById('contadorProgresso'); 
var countConcluido = document.getElementById('contadorConcluido'); 

// Função para atualizar os contadores de tarefas de cada coluna
function atualizarContadores() {
    countAfazer.textContent = afazer.children.length;       
    countProgresso.textContent = progresso.children.length; 
    countConcluido.textContent = concluido.children.length; 
}

// Função de criar tarefas
function criarTarefa(texto, prioridade) {
    var tarefa = document.createElement('div'); 
    tarefa.className = 'tarefa';                
    tarefa.textContent = texto;                 

    // definindo a cor de prioridade de tarefa
    if (prioridade === "1") tarefa.style.backgroundColor = "#ff6b6b"; 
    if (prioridade === "2") tarefa.style.backgroundColor = "#ffd93d"; 
    if (prioridade === "3") tarefa.style.backgroundColor = "#6bcf63"; 

    //estilo da tarefa
    tarefa.style.color = "#000";        
    tarefa.style.fontWeight = "bold";   

    //click da tarefa
    tarefa.addEventListener('click', function() {
        if (afazer.contains(tarefa)) {          
            progresso.appendChild(tarefa);     
        } else if (progresso.contains(tarefa)) { 
            concluido.appendChild(tarefa);      
        } else {                                
            afazer.appendChild(tarefa);         
        }
        atualizarContadores(); 
    });

    return tarefa; 
}

//botao de adicionar tarefas
btnAdicionar.addEventListener('click', function() {
    var texto = prompt('Digite a tarefa:'); // Solicita o texto da tarefa
    if (!texto) return; // Se não digitar nada, sai da função

    // Solicita a prioridade da tarefa
    var prioridade = prompt(
        'Defina a prioridade:\n1 - Alta (Vermelha)\n2 - Média (Amarela)\n3 - Baixa (Verde)'
    );

   //validando a opçao de prioridade
    if (!["1", "2", "3"].includes(prioridade)) {
        alert("Prioridade inválida!"); 
        return; 
    }

    //cria a tarefa com prioridade
    var tarefa = criarTarefa(texto, prioridade);
    afazer.appendChild(tarefa); 
    atualizarContadores();      
});

//botao de limpar tarefas
btnLimpar.addEventListener('click', function() {
    afazer.innerHTML = '';       
    progresso.innerHTML = '';    
    concluido.innerHTML = '';    
    atualizarContadores();       
});

//atualiza o contador
atualizarContadores();
