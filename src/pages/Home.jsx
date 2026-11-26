import { Link } from 'react-router-dom';
import { ArrowRight, FolderTree, Palette, PlugZap, LayoutGrid } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTheme } from '../hooks/useTheme';

export function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-8">
      {/* Seção Principal */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm transition-colors">
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 mb-4">
          Entrega Parcial – Projeto Final
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-2xl">
          Esqueleto arquitetural pronto para escalar com{' '}
          <span className="text-indigo-600 dark:text-indigo-400">React &amp; Tailwind</span>
        </h1>

        <p className="mt-4 text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Esta base reúne a estrutura de pastas definida, componentes reutilizáveis (
          <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm">Button</code> e{' '}
          <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm">Card</code>
          ), roteamento com <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm">Outlet</code>,
          serviço de API conectado e tema global persistido via Context API.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to="/catalogo">
            <Button variant="primary" size="lg">
              Testar Rota da API
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <Link to="/sobre">
            <Button variant="outline" size="lg">
              Ver Escopo &amp; Pastas
            </Button>
          </Link>
        </div>
      </section>

      {/* Cards de Destaque usando o componente base Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card
          badge="Parte 1"
          title="Estrutura Limpa"
          subtitle="Separação por responsabilidade"
        >
          <div className="flex items-start gap-3">
            <FolderTree className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <p>
              Pastas dedicadas para <strong>components</strong>, <strong>pages</strong>,{' '}
              <strong>services</strong>, <strong>contexts</strong> e <strong>hooks</strong>.
            </p>
          </div>
        </Card>

        <Card
          badge="Parte 2"
          title="Componentes Base"
          subtitle="UI consistente e reutilizável"
        >
          <div className="flex items-start gap-3">
            <LayoutGrid className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p>
              Componentes <strong>Button</strong> e <strong>Card</strong> padronizados com variantes e suporte nativo a dark mode.
            </p>
          </div>
        </Card>

        <Card
          badge="Parte 2"
          title="Serviço de API"
          subtitle="Camada isolada em services/api.js"
        >
          <div className="flex items-start gap-3">
            <PlugZap className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p>
              Função assíncrona com validação <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 rounded">response.ok</code> conectada à página de Catálogo.
            </p>
          </div>
        </Card>

        <Card
          badge="Parte 3"
          title="ThemeContext"
          subtitle={`Tema atual: ${theme === 'dark' ? 'Escuro' : 'Claro'}`}
          footer={
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="w-full">
              Alternar Tema Agora
            </Button>
          }
        >
          <div className="flex items-start gap-3">
            <Palette className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
            <p>
              Estado global compartilhado via Context API com persistência automática no{' '}
              <strong>localStorage</strong>.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
