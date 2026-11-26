import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Layers, Home, ShoppingBag, Info, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { Button } from './Button';

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Marca */}
        <Link
          to="/"
          onClick={() => setMenuAberto(false)}
          className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900 dark:text-white"
        >
          <span className="p-2 rounded-xl bg-indigo-600 text-white">
            <Layers className="w-5 h-5" />
          </span>
          <span>
            TechStore<span className="text-indigo-600 dark:text-indigo-400">Explorer</span>
          </span>
        </Link>

        {/* Menu Desktop (3 páginas conectadas) */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Navegação Principal">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-4 h-4" />
            Início
          </NavLink>
          <NavLink to="/catalogo" className={navLinkClass}>
            <ShoppingBag className="w-4 h-4" />
            Catálogo (API)
          </NavLink>
          <NavLink to="/sobre" className={navLinkClass}>
            <Info className="w-4 h-4" />
            Arquitetura &amp; Escopo
          </NavLink>
        </nav>

        {/* Ações: Alternador de Tema (Context API) + Menu Mobile */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Escuro</span>
              </>
            )}
          </Button>

          <button
            type="button"
            onClick={() => setMenuAberto((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <nav
          className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-1.5"
          aria-label="Navegação Mobile"
        >
          <NavLink to="/" end onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <Home className="w-4 h-4" />
            Início
          </NavLink>
          <NavLink to="/catalogo" onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <ShoppingBag className="w-4 h-4" />
            Catálogo (API)
          </NavLink>
          <NavLink to="/sobre" onClick={() => setMenuAberto(false)} className={mobileNavLinkClass}>
            <Info className="w-4 h-4" />
            Arquitetura &amp; Escopo
          </NavLink>
        </nav>
      )}
    </header>
  );
}
