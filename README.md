# Todo Recoil

Lista de tarefas em React com gerenciamento de estado global usando Recoil. Exercício da EBAC.

## Funcionalidades

- Adicionar tarefas
- Marcar tarefas como concluídas
- Remover tarefas
- Filtrar por Todas, Pendentes ou Concluídas

## Como o estado é organizado

- `src/atoms/tarefasAtom.js`: átomo com a lista de tarefas.
- `src/atoms/filtroAtom.js`: átomo com o filtro ativo.
- `src/seletores/tarefasFiltradasSelector.js`: selector que combina a lista e o filtro e devolve as tarefas filtradas.
- `src/componentes`: formulário, filtro, lista e item de tarefa.

## Como rodar

    npm install
    npm run dev

Depois, abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Tecnologias

React, Recoil e Vite.