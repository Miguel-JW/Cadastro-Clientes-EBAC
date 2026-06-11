import { Cliente } from './classes.js';
import { exibirMensagem, toggleVazio, criarElementoCliente } from './utils.js';

// ==================== CONFIGURAÇÃO ====================
const BASE_URL = 'https://crudcrud.com/api/1ce8d8203fb247d393e015f8efd71b40/clientes';

// ==================== ELEMENTOS DOM ====================
const formCliente    = document.getElementById('formCliente');
const inputNome      = document.getElementById('nome');
const inputEmail     = document.getElementById('email');
const listaClientes  = document.getElementById('listaClientes');
const mensagem       = document.getElementById('mensagem');
const avisoVazio     = document.getElementById('vazio');

// ==================== REPOSITÓRIO (Camada de Dados) ====================
class ClienteRepository {
  async listar() {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    return data.map(cliente => Cliente.fromAPI(cliente));
  }

  async cadastrar(cliente) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente.toJSON())
    });
    return Cliente.fromAPI(await res.json());
  }

  async excluir(id) {
    await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  }
}

// ==================== SERVIÇO ====================
class ClienteService {
  constructor(repository) {
    this.repository = repository;
  }

  async listarClientes() {
    return await this.repository.listar();
  }

  async cadastrarCliente(nome, email) {
    const cliente = new Cliente(nome, email);
    return await this.repository.cadastrar(cliente);
  }

  async excluirCliente(id) {
    return await this.repository.excluir(id);
  }
}

// ==================== UI CONTROLLER ====================
class ClienteUI {
  constructor(service) {
    this.service = service;
  }

  async carregarClientes() {
    listaClientes.innerHTML = '';
    try {
      const clientes = await this.service.listarClientes();
      
      // Exemplo de uso de .map()
      const elementos = clientes.map(cliente => 
        criarElementoCliente(cliente, (id, el) => this.excluirCliente(id, el))
      );

      elementos.forEach(el => listaClientes.appendChild(el));
      toggleVazio(avisoVazio, listaClientes);
    } catch (err) {
      console.error(err);
      exibirMensagem(mensagem, 'Erro ao carregar clientes.', 'erro');
    }
  }

  async cadastrar(nome, email) {
    try {
      const novoCliente = await this.service.cadastrarCliente(nome, email);
      const elemento = criarElementoCliente(novoCliente, (id, el) => this.excluirCliente(id, el));
      
      listaClientes.appendChild(elemento);
      toggleVazio(avisoVazio, listaClientes);
      exibirMensagem(mensagem, 'Cliente cadastrado com sucesso!');
    } catch (err) {
      console.error(err);
      exibirMensagem(mensagem, 'Erro ao cadastrar cliente.', 'erro');
    }
  }

  async excluirCliente(id, itemEl) {
    try {
      await this.service.excluirCliente(id);
      
      itemEl.classList.add('removendo');
      itemEl.addEventListener('animationend', () => {
        itemEl.remove();
        toggleVazio(avisoVazio, listaClientes);
      });

      exibirMensagem(mensagem, 'Cliente removido com sucesso!');
    } catch (err) {
      console.error(err);
      exibirMensagem(mensagem, 'Erro ao excluir cliente.', 'erro');
    }
  }
}

// ==================== INICIALIZAÇÃO ====================
const repository = new ClienteRepository();
const service = new ClienteService(repository);
const ui = new ClienteUI(service);

formCliente.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();

  if (!nome || !email) return;

  await ui.cadastrar(nome, email);
  
  formCliente.reset();
  inputNome.focus();
});

// Carregar clientes ao iniciar
ui.carregarClientes();
