# TechStore Explorer – Projeto Final (Entrega Parcial)

Aplicação web desenvolvida em **React** com **Tailwind CSS** e **React Router DOM**, estruturada como entrega parcial do projeto final com foco em arquitetura limpa, separação de responsabilidades, integração de API e gerenciamento de tema global via Context API.

---

## 🎯 Planejamento do Escopo do Projeto

O **TechStore Explorer** tem como objetivo oferecer uma interface responsiva e modular para consulta de catálogo de produtos a partir de uma API REST pública, servindo como base sólida para futuras evoluções (como detalhamento individual de itens, filtros avançados e lista de favoritos).

### Funcionalidades Implementadas nesta Etapa

- **Navegação Multi-Página (React Router):** Estrutura de rotas aninhadas utilizando `BrowserRouter`, `Routes`, `Route` e um componente `Layout` compartilhado com `Header`, `Footer` e `Outlet`.
- **Três Páginas Conectadas no Menu:**
  - **Início (`/`):** Visão geral do projeto e atalhos para as demais áreas.
  - **Catálogo (`/catalogo`):** Página integrada ao serviço de API com tratamento de carregamento (`loading`), erro (`error`) e listagem em grade responsiva.
  - **Arquitetura & Escopo (`/sobre`):** Documentação visual da organização das pastas e checklist da entrega parcial.
- **Componentes Base Reutilizáveis:** Criação dos componentes `Button` (com variantes `primary`, `secondary`, `outline` e `ghost`) e `Card` (com suporte a `badge`, `title`, `subtitle` e `footer`) estilizados com Tailwind CSS.
- **Camada de Serviço de API (`src/services/api.js`):** Isolamento das requisições `fetch` com verificação de `response.ok` e tratamento centralizado de falhas HTTP.
- **Tema Claro e Escuro (`ThemeContext`):** Alternância dinâmica entre modos `light` e `dark` em toda a aplicação, persistindo a escolha do usuário no `localStorage`.

---

## 📁 Estrutura de Pastas

```text
src/
├── components/        # Componentes visuais reutilizáveis (Button, Card, Header, Footer, Layout)
├── contexts/          # Provedores de estado global com Context API (ThemeContext.jsx)
├── hooks/             # Hooks customizados para consumo limpo de contextos/lógicas (useTheme.js)
├── pages/             # Páginas principais conectadas às rotas (Home.jsx, Catalogo.jsx, Sobre.jsx)
├── services/          # Comunicação com APIs externas e manipulação de respostas (api.js)
├── App.jsx            # Configuração do ThemeProvider e das rotas do React Router
├── index.css          # Diretivas base do Tailwind CSS
└── main.jsx           # Ponto de entrada da aplicação React
```

---

## 🤔 Reflexão (Para Pensar)

> **Pergunta:** *Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?*

**Resposta:**

À medida que um projeto React cresce em número de telas, regras de negócio e integrantes na equipe, concentrar tudo dentro de poucos arquivos torna o código difícil de ler, testar e manter. Separar a aplicação em camadas bem definidas traz benefícios fundamentais:

1. **Reutilização e Consistência Visual (`components`):**
   Ao isolar elementos genéricos como `Button`, `Card`, `Header` e `Footer` na pasta `components/`, evitamos duplicação de código e estilização. Se o design de um botão ou cartão precisar mudar no futuro, basta atualizar um único arquivo para que toda a aplicação reflita a melhoria de forma padronizada.

2. **Clareza na Orquestração das Telas (`pages`):**
   Os arquivos em `pages/` passam a atuar apenas como **composições de alto nível**, responsáveis por organizar o layout daquela rota específica, gerenciar o estado da tela e conectar os componentes visuais aos dados. Isso torna o código das páginas muito mais enxuto e legível.

3. **Desacoplamento e Manutenibilidade das Requisições (`services`):**
   Quando a lógica de comunicação HTTP (`fetch`, URLs base, cabeçalhos, tratamento de `response.ok` e formatação de dados) fica encapsulada em `services/api.js`, os componentes não precisam saber *como* os dados são buscados — apenas *o que* fazer com eles. Caso o endpoint da API mude ou seja necessário migrar para outra biblioteca HTTP, a alteração fica restrita à camada de serviço, sem quebrar dezenas de componentes de interface.

4. **Facilidade de Testes e Trabalho em Equipe:**
   Com responsabilidades bem delimitadas (Princípio da Responsabilidade Única), diferentes desenvolvedores podem evoluir o design system (`components`), construir novas rotas (`pages`) e integrar novos endpoints (`services`) em paralelo com baixo risco de conflitos e maior facilidade para escrever testes unitários isolados.
