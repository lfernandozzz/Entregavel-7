import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Catalogo } from './pages/Catalogo';
import { Sobre } from './pages/Sobre';
import { Button } from './components/Button';

function PaginaNaoEncontrada() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-4">
      <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
        Página não encontrada
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        A rota informada não faz parte da navegação deste aplicativo.
      </p>
      <Link to="/" className="inline-block">
        <Button variant="primary">Voltar ao Início</Button>
      </Link>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="catalogo" element={<Catalogo />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
