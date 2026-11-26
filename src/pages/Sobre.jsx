import { CheckCircle2, Folder } from 'lucide-react';
import { Card } from '../components/Card';

const PASTAS_PROJETO = [
  {
    nome: 'src/components/',
    descricao: 'Componentes visuais reutilizáveis e agnósticos a regras de negócio (Button, Card, Header, Footer, Layout).',
  },
  {
    nome: 'src/pages/',
    descricao: 'Telas completas mapeadas nas rotas da aplicação (Home, Catalogo, Sobre).',
  },
  {
    nome: 'src/services/',
    descricao: 'Camada responsável por chamadas HTTP externas (fetch) e validação de respostas (api.js).',
  },
  {
    nome: 'src/contexts/',
    descricao: 'Provedores de estado global via React Context API (ThemeContext com persistência em localStorage).',
  },
  {
    nome: 'src/hooks/',
    descricao: 'Hooks customizados para encapsular lógica reutilizável entre componentes (useTheme.js).',
  },
];

const ENTREGAVEIS_PARCIAIS = [
  'Estrutura de pastas definida (components, pages, services, contexts, hooks)',
  'React Router configurado com Layout principal (Header, Footer e Outlet)',
  'Três páginas conectadas na barra de navegação com destaque de rota ativa',
  'Arquivo de serviço (src/services/api.js) com função fetch integrada ao Catálogo',
  'Componentes base (Button e Card) estilizados com Tailwind CSS',
  'Context API (ThemeContext) alternando tema claro/escuro e salvando no localStorage',
];

export function Sobre() {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 mb-2">
          Planejamento &amp; Arquitetura
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Escopo do Projeto Final &amp; Estrutura de Pastas
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">
          O <strong>TechStore Explorer</strong> é uma aplicação web modular para consulta e exploração de produtos,
          construída para consolidar boas práticas de organização de código, roteamento SPA, consumo de APIs REST e gerenciamento de tema global.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <Card
            badge="Parte 1 – Organização"
            title="Estrutura de Diretórios"
            subtitle="Responsabilidade de cada camada dentro de src/"
          >
            <ul className="space-y-3">
              {PASTAS_PROJETO.map((pasta) => (
                <li
                  key={pasta.nome}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70"
                >
                  <p className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <Folder className="w-3.5 h-3.5" />
                    {pasta.nome}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {pasta.descricao}
                  </p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card
            badge="Checklist"
            title="Requisitos da Entrega Parcial"
            subtitle="Itens implementados nesta etapa"
          >
            <ul className="space-y-3">
              {ENTREGAVEIS_PARCIAIS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
