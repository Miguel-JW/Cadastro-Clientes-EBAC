export function exibirMensagem(mensagemEl, texto, tipo = 'sucesso') {
  mensagemEl.textContent = texto;
  mensagemEl.className = tipo;
  
  setTimeout(() => {
    mensagemEl.textContent = '';
    mensagemEl.className = '';
  }, 3000);
}

export function toggleVazio(vazioEl, listaEl) {
  vazioEl.style.display = listaEl.children.length === 0 ? 'block' : 'none';
}

// Função pura: cria o elemento HTML do cliente
export function criarElementoCliente(cliente, onExcluir) {
  const li = document.createElement('li');
  li.className = 'cliente-item';
  li.innerHTML = `
    <div class="info">
      <span class="nome">${cliente.nome}</span>
      <span class="email">${cliente.email}</span>
    </div>
    <button class="btn-excluir" title="Excluir cliente">✕</button>
  `;

  li.querySelector('.btn-excluir').addEventListener('click', () => {
    onExcluir(cliente._id, li);
  });

  return li;
}
