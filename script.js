document.addEventListener("DOMContentLoaded", function() {
    const estados = [
        { sigla: "AC", nome: "Acre" },
        { sigla: "AL", nome: "Alagoas" },
        { sigla: "AP", nome: "Amapá" },
        { sigla: "AM", nome: "Amazonas" },
        { sigla: "BA", nome: "Bahia" },
        { sigla: "CE", nome: "Ceará" },
        { sigla: "DF", nome: "Distrito Federal" },
        { sigla: "ES", nome: "Espírito Santo" },
        { sigla: "GO", nome: "Goiás" },
        { sigla: "MA", nome: "Maranhão" },
        { sigla: "MS", nome: "Mato Grosso do Sul" },
        { sigla: "MT", nome: "Mato Grosso" },
        { sigla: "MG", nome: "Minas Gerais" },
        { sigla: "PA", nome: "Pará" },
        { sigla: "PB", "nome": "Paraíba" },
        { sigla: "PR", nome: "Paraná" },
        { sigla: "PE", nome: "Pernambuco" },
        { sigla: "PI", nome: "Piauí" },
        { sigla: "RJ", nome: "Rio de Janeiro" },
        { sigla: "RN", nome: "Rio Grande do Norte" },
        { sigla: "RS", nome: "Rio Grande do Sul" },
        { sigla: "RO", nome: "Rondônia" },
        { sigla: "RR", nome: "Roraima" },
        { sigla: "SC", nome: "Santa Catarina" },
        { sigla: "SP", nome: "São Paulo" },
        { sigla: "SE", nome: "Sergipe" },
        { sigla: "TO", nome: "Tocantins" }
    ];

    if (document.getElementById('uf_orcamento')) {
        const selectUf = document.getElementById('uf_orcamento');
        estados.forEach(estado => {
            const option = document.createElement('option');
            option.value = estado.sigla;
            option.textContent = estado.nome;
            selectUf.appendChild(option);
        });
    }

    const idsOrcamento = ["orcamento_1", "orcamento_2", "orcamento_3"];
    idsOrcamento.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.addEventListener("click", function() {
                gravaOrcamento();
            });
        }
    });

    const enviarMensagemElemento = document.getElementById("enviar_mensagem");
    if (enviarMensagemElemento) {
        enviarMensagemElemento.addEventListener("click", function() {
            gravaMensagem();
        });
    }

    async function gravaOrcamento() {
        let servico = document.getElementById('servico_orcamento').value;
        let nome = document.getElementById('nome_orcamento').value;
        let email = document.getElementById('email_orcamento').value;
        let telefone = document.getElementById('telefone_orcamento').value;
        let endereco = document.getElementById('endereco_orcamento').value;
        let cidade = document.getElementById('cidade_orcamento').value;
        let uf = document.getElementById('uf_orcamento').value;
        let observacoes = document.getElementById('obs_orcamento').value;
        let dataInput = document.getElementById('data_orcamento').value; 
        let data;

        if (dataInput.includes('/')) {
            data = dataInput.split('/').reverse().join('-'); 
        } else {
            data = dataInput;
        }

        let url = `./back-php/inserir_orcamento.php?servico=${servico}&nome=${nome}&email=${email}&telefone=${telefone}&endereco=${endereco}&cidade=${cidade}&uf=${uf}&data_servico=${data}&observacoes=${observacoes}`;
            
        try {
            let resposta = await fetch(url);
            let dados = await resposta.json();

            if (dados.status === 'sucesso') {
                exibirMensagem('Sucesso: ' + dados.mensagem, 'sucesso');
                setTimeout(() => {
                    const modalElement = document.getElementById('modalOrcamento');                    
                    const modalInstance = bootstrap.Modal.getInstance(modalElement);
                    if (modalInstance) {
                        modalInstance.hide();
                    } else {
                        new bootstrap.Modal(modalElement).hide();
                    }

                    const formulario = document.getElementById('formulario_orcamento');
                    if (formulario) {
                        formulario.reset();
                        return;
                    }
                    location.reload();
                }, 3000);
            } else {
                exibirMensagem('Erro: ' + dados.mensagem, 'erro');
            }
            
        } catch (e) {
            console.error("Erro na requisição ou parsing da resposta:", e);
            exibirMensagem("Ocorreu um erro inesperado de rede.", 'erro');
        }
    };

    async function gravaMensagem() {
        let nome = document.getElementById('nome_mensagem').value;
        let email = document.getElementById('email_mensagem').value;
        let mensagem = document.getElementById('conteudo_mensagem').value;

        let url = `./back-php/inserir_mensagem.php?nome=${nome}&email=${email}&mensagem=${mensagem}`;

        try {
            let resposta = await fetch(url);
            let dados = await resposta.json();

            if (dados.status === 'sucesso') {
                exibirMensagem('Sucesso: ' + dados.mensagem, 'sucesso');
                setTimeout(() => {
                    const formulario = document.getElementById('formulario_contato');
                    if (formulario) {
                        formulario.reset();
                        return;
                    }
                    location.reload();
                }, 3000);
            } else {
                exibirMensagem('Erro: ' + dados.mensagem, 'erro');
            }
            
        } catch (e) {
            console.error("Erro na requisição ou parsing da resposta:", e);
            exibirMensagem("Ocorreu um erro inesperado de rede.", 'erro');
        }
    };
});

async function listarOrcamentos() {
    let url = './back-php/listar_orcamentos.php';
    let resposta = await fetch(url);
    let dados = await resposta.json();
    let tagPai = document.getElementById('tabela');
    let filhos = '';

    for (let item of dados) {
        let nomeServico = (item.servico === 1) 
            ? 'Aplicação de textura'
            : (item.servico === 2) 
                ? 'Pintura residencial' 
                : 'Pintura predial';

        const dataLcto = new Date(item.data_lcto);
        const dataLctoFormatada = new Intl.DateTimeFormat('pt-BR').format(dataLcto);
        const dataSrvc = new Date(item.data_servico);
        const dataSrvcFormatada = new Intl.DateTimeFormat('pt-BR').format(dataSrvc);
        let statusOrcamento = (item.status === 0) ? 'Não aprovado' : 'Aprovado';
        let statusBotao = (item.status === 1) ? 'disabled' : '';

        filhos += `<tr class="table-light">
                       <td>${item.codigo}</td>
                       <td>${nomeServico}</td>
                       <td>${dataLctoFormatada}</td>
                       <td>${item.nome}</td>
                       <td>${item.email}</td>
                       <td>${item.telefone}</td>
                       <td>${item.endereco}</td>
                       <td>${item.cidade}</td>
                       <td>${item.uf}</td>
                       <td>${dataSrvcFormatada}</td>
                       <td>${item.observacoes}</td>
                       <td>${statusOrcamento}</td>
                       <td>
                           <button type="button"
                                   class="btn btn-primary btn-sm"
                                   onclick="aprovarOrcamento(${item.codigo})"
                                   ${statusBotao}>
                               Aprovar
                           </button>
                       </td>
                   </tr>`;
    }

    tagPai.innerHTML = filhos;
}

async function listarMensagens() {
    let url = './back-php/listar_mensagens.php';
    let resposta = await fetch(url);
    let dados = await resposta.json();
    let tagPai = document.getElementById('tabela');
    let filhos = '';

    for (let item of dados) {
        const dataLcto = new Date(item.data_lcto);
        const dataLctoFormatada = new Intl.DateTimeFormat('pt-BR').format(dataLcto);
        let statusMensagem = (item.status === 0) ? 'Não respondida' : 'Respondida';
        let statusBotao = (item.status === 1) ? 'disabled' : '';

        filhos += `<tr class="table-light">
                       <td>${item.nome}</td>
                       <td>${item.email}</td>
                       <td>${item.mensagem}</td>
                       <td>${dataLctoFormatada}</td>
                       <td>${statusMensagem}</td>
                       <td class="text-center">
                           <button type="button"
                                   class="btn btn-primary btn-sm"
                                   onclick="atualizaStatusMensagem(${item.codigo})"
                                   ${statusBotao}>
                               Marcar como Respondida
                           </button>
                       </td>
                   </tr>`;

    }

    tagPai.innerHTML = filhos;
} 

async function aprovarOrcamento(codigo) {

    let url = `./back-php/aprovar_orcamento.php?codigo=${codigo}`;

    try {
        let resposta = await fetch(url);
        let dados = await resposta.json();

        if (dados.status === 'sucesso') {
            exibirMensagem('Sucesso: ' + dados.mensagem, 'sucesso');
            setTimeout(() => {
                location.reload();
            }, 3000);
        } else {
            exibirMensagem('Erro: ' + dados.mensagem, 'erro');
        }
        
    } catch (e) {
        console.error("Erro na requisição ou parsing da resposta:", e);
        exibirMensagem("Ocorreu um erro inesperado de rede.", 'erro');
    }
};

async function atualizaStatusMensagem(codigo) {

    let url = `./back-php/atualiza_status_mensagem.php?codigo=${codigo}`;

    try {
        let resposta = await fetch(url);
        let dados = await resposta.json();

        if (dados.status === 'sucesso') {
            exibirMensagem('Sucesso: ' + dados.mensagem, 'sucesso');
            setTimeout(() => {
                location.reload();
            }, 3000);
        } else {
            exibirMensagem('Erro: ' + dados.mensagem, 'erro');
        }
        
    } catch (e) {
        console.error("Erro na requisição ou parsing da resposta:", e);
        exibirMensagem("Ocorreu um erro inesperado de rede.", 'erro');
    }
};

function exibirMensagem(mensagem, tipo) {
    const elemento = document.getElementById('mensagem-flutuante');

    elemento.textContent = mensagem;
    elemento.className = '';
    elemento.classList.add(tipo);
    elemento.style.display = 'block';

    setTimeout(() => {
        elemento.style.opacity = '1';
    }, 10); 

    setTimeout(() => {
        elemento.style.opacity = '0'; 
        setTimeout(() => {
            elemento.style.display = 'none';
        }, 500); 
    }, 3000);
}
