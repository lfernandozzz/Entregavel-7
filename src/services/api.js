const BASE_URL = 'https://dummyjson.com';

/**
 * Busca a lista inicial de produtos da API pública para alimentar o catálogo.
 * Centraliza a lógica de requisição e tratamento de status HTTP.
 */
export async function buscarProdutos(limite = 6) {
  const resposta = await fetch(`${BASE_URL}/products?limit=${limite}`);

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar a API (HTTP ${resposta.status}).`);
  }

  const dados = await resposta.json();
  return dados.products || [];
}

/**
 * Busca os detalhes de um produto específico pelo seu ID.
 */
export async function buscarProdutoPorId(id) {
  const resposta = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`);

  if (!resposta.ok) {
    throw new Error(`Produto não encontrado ou erro na API (HTTP ${resposta.status}).`);
  }

  return resposta.json();
}
