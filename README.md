# 📒 Lista de Contatos

Aplicação de gerenciamento de contatos construída com **React**, **Redux** e **Styled Components**.

## Estrutura do Projeto

```
contacts-app/
├── index.html                        # Entry point HTML
├── vite.config.js                    # Configuração do Vite
├── package.json                      # Dependências e scripts
└── src/
    ├── main.jsx                      # Bootstrap da aplicação (Provider Redux)
    ├── App.jsx                       # Componente raiz
    ├── redux/
    │   ├── actionTypes.js            # Constantes das actions
    │   ├── actions.js                # Action creators
    │   ├── reducer.js                # Reducer puro dos contatos
    │   ├── store.js                  # Criação da store Redux
    │   └── selectors.js              # Seletores de estado
    ├── components/
    │   ├── Header.jsx                # Cabeçalho com contagem de contatos
    │   ├── AddContactForm.jsx        # Formulário de adição com validação
    │   ├── SearchBar.jsx             # Campo de busca em tempo real
    │   ├── ContactList.jsx           # Lista / estado vazio
    │   └── ContactCard.jsx           # Card com edição inline e remoção
    └── styles/
        └── GlobalStyles.js           # Estilos globais (createGlobalStyle)
```

## Funcionalidades

- ✅ **Adicionar** contato com validação de campos
- ✏️  **Editar** inline diretamente no card
- 🗑️  **Remover** contato via Redux
- 🔍  **Buscar** por nome, e-mail ou telefone em tempo real

## Como Rodar

```bash
npm install
npm run dev
```
