import { useState, useEffect } from 'react';
import { Loader2, AlertTriangle, RefreshCw, Star, Tag } from 'lucide-react';
import { buscarProdutos } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [selecionadoId, setSelecionadoId] = useState(null);

  const carregarDados = async () => {
    setLoading(true);
    setErro(null);

    try {
      const lista = await buscarProdutos(6);
      setProdutos(lista);
    } catch (err) {
      setErro(err.message || 'Não foi possível carregar os itens da API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <div className="space-y-6">
      {/* Cabeçalho da Página */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
            Rota Conectada • services/api.js
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Catálogo de Produtos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dados carregados externamente via <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">buscarProdutos()</code> e renderizados com os componentes base <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">Card</code> e <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">Button</code>.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={carregarDados} disabled={loading}>
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Recarregar API
        </Button>
      </div>

      {/* Estado de Loading */}
      {loading && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 flex flex-col items-center justify-center text-center space-y-3">
          <Loader2 className="w-9 h-9 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Buscando dados em services/api.js...
          </p>
        </div>
      )}

      {/* Estado de Erro */}
      {erro && !loading && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-red-200 dark:border-red-900/60 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Falha na comunicação com a API
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{erro}</p>
          </div>
          <Button variant="primary" size="sm" onClick={carregarDados}>
            Tentar Novamente
          </Button>
        </div>
      )}

      {/* Sucesso: Grid de Cards */}
      {!loading && !erro && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtos.map((item) => {
            const estaMarcado = selecionadoId === item.id;

            return (
              <Card
                key={item.id}
                badge={item.category}
                title={item.title}
                subtitle={`US$ ${item.price.toFixed(2)}`}
                footer={
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {item.rating}
                    </span>

                    <Button
                      variant={estaMarcado ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() =>
                        setSelecionadoId((atual) => (atual === item.id ? null : item.id))
                      }
                    >
                      <Tag className="w-3.5 h-3.5" />
                      {estaMarcado ? 'Interesse Marcado' : 'Selecionar Item'}
                    </Button>
                  </div>
                }
              >
                <div className="space-y-3">
                  <div className="h-36 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-3 overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
