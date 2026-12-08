# Todoist Mobile - Reprodução de Interface

Reprodução de uma interface mobile inspirada no aplicativo **Todoist**, desenvolvida como Trabalho Prático I da disciplina de Desenvolvimento de Aplicativos.

O projeto utiliza React Native, Expo e TypeScript para reproduzir parte da experiência de gerenciamento de tarefas do aplicativo de referência, com dados armazenados localmente em memória.

## Aplicativo de referência

**[Todoist](https://todoist.com/)**

O Todoist é um aplicativo de gerenciamento de tarefas e organização pessoal. A reprodução foi baseada principalmente na interface da lista de tarefas, na visualização de detalhes e no fluxo de criação de novas tarefas.

## Telas implementadas

### 1. Entrada

Tela principal que apresenta a lista de tarefas pendentes.

Funcionalidades:
- Exibição das tarefas utilizando `FlatList`.
- Indicadores visuais de prioridade.
- Exibição de título, descrição e data de vencimento.
- Acesso aos detalhes de uma tarefa.
- Conclusão de tarefas por meio do indicador lateral.
- Botão para iniciar a criação de uma nova tarefa.
- Navegação inferior representada visualmente.

### 2. Detalhes da tarefa

Tela apresentada ao selecionar uma tarefa da lista.

Funcionalidades:
- Edição do título.
- Edição da descrição.
- Alteração da prioridade.
- Seleção de data de vencimento.
- Remoção da data de vencimento.
- Atualização automática das informações na lista principal.

O seletor de data oferece atalhos para hoje, amanhã, este fim de semana e próxima semana, além de um calendário com navegação entre meses.

### 3. Nova tarefa

Tela de criação de tarefas apresentada como um painel sobre a tela principal.

Funcionalidades:
- Campo controlado para o título.
- Campo opcional para a descrição.
- Seleção de prioridade entre quatro níveis.
- Indicação visual da prioridade selecionada.
- Validação do título obrigatório.
- Feedback quando o título não é informado.
- Inclusão da nova tarefa na lista principal.

## Capturas de tela

As imagens abaixo devem ser adicionadas ao diretório `screenshots/` na raiz do projeto.

### Tela Entrada

![Tela principal com a lista de tarefas](screenshots/tela-inicial.png)

### Detalhes da tarefa

![Tela de detalhes da tarefa](screenshots/editar-tarefa.png)

### Nova tarefa

![Painel de criação de tarefa](screenshots/adição-de-tarefa.png)

## Funcionalidades gerais

- Gerenciamento local das tarefas.
- Atualização compartilhada dos dados entre as telas.
- Navegação entre telas utilizando Expo Router.
- Passagem do identificador da tarefa pela rota de detalhes.
- Identificação visual das prioridades:
  - Prioridade 1: vermelho.
  - Prioridade 2: laranja.
  - Prioridade 3: azul.
  - Prioridade 4: cinza.
- Interface em tema escuro inspirada no aplicativo de referência.

## Tecnologias utilizadas

- **React Native:** desenvolvimento da interface mobile.
- **Expo:** ambiente e ferramentas de desenvolvimento.
- **TypeScript:** tipagem estática.
- **Expo Router:** navegação baseada em arquivos.
- **React Context API:** compartilhamento do estado das tarefas.
- **React Hooks:** gerenciamento de estado e referências.
- **FlatList:** renderização da lista de tarefas.

## Estrutura do projeto

```text
src/
├── app/
│   ├── tarefas/
│   │   ├── [id].tsx
│   │   └── nova.tsx
│   ├── _layout.tsx
│   ├── +html.tsx
│   └── index.tsx
├── components/
│   ├── PriorityOptions.tsx
│   ├── TaskDatePicker.tsx
│   └── TaskItem.tsx
├── constants/
│   └── task.ts
├── contexts/
│   └── TaskContext.tsx
├── data/
│   └── tasks.ts
└── types/
    └── Task.ts
```

## Instalação e execução

### Pré-requisitos

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### 1. Clonar o repositório

```bash
git clone https://github.com/thalles-cg/todoist-mobile.git
```

Entre no diretório do projeto:

```bash
cd todoist-mobile
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Executar o projeto

Para iniciar a aplicação no navegador:

```bash
npx expo start --web
```

Para iniciar o ambiente Expo e executar a aplicação em um dispositivo ou emulador:

```bash
npx expo start
```

### 4. Verificar os tipos TypeScript

Para verificar possíveis erros de tipagem:

```bash
npx tsc --noEmit
```

## Dados locais

Os dados iniciais utilizados pela aplicação estão definidos em:

```text
src/data/tasks.ts
```

Esse arquivo contém a lista de tarefas simuladas, incluindo identificador, título, descrição, prioridade, data de vencimento, etiquetas e estado de conclusão.

O gerenciamento dos dados é realizado pelo contexto:

```text
src/contexts/TaskContext.tsx
```

O `TaskContext` disponibiliza as tarefas e as operações de criação e atualização para as diferentes telas.

**Observação:** os dados são armazenados apenas em memória. Portanto, alterações realizadas durante a execução não são persistidas após o encerramento ou reinicialização da aplicação.

## Componentes reutilizáveis

Os componentes compartilhados estão organizados em `src/components/`.

| Componente | Responsabilidade |
|---|---|
| `TaskItem.tsx` | Apresenta uma tarefa na lista, com título, descrição, data e indicador de prioridade. |
| `PriorityOptions.tsx` | Apresenta as opções de prioridade disponíveis para seleção. |
| `TaskDatePicker.tsx` | Disponibiliza atalhos e calendário para selecionar a data de vencimento. |

As constantes relacionadas às prioridades, incluindo cores e nomes, estão centralizadas em:

```text
src/constants/task.ts
```

Os tipos utilizados para representar as tarefas e suas prioridades estão definidos em:

```text
src/types/Task.ts
```

## Limitações da reprodução

A aplicação reproduz as funcionalidades selecionadas do Todoist para atender ao escopo do trabalho.

Alguns recursos do aplicativo original não foram implementados, como:
- Sincronização entre dispositivos.
- Persistência dos dados.
- Autenticação de usuários.
- Notificações e lembretes.
- Recorrência de tarefas.
- Etiquetas funcionais.
- Comentários e subtarefas.

A navegação inferior é apenas visual e não representa outras telas funcionais.

## Objetivo acadêmico

O projeto tem como objetivo aplicar conceitos de desenvolvimento de aplicativos móveis utilizando React Native, Expo e TypeScript, a partir da análise e reprodução de uma interface existente.

Foram trabalhados conceitos de componentização, tipagem, gerenciamento de estado, formulários controlados, renderização de listas e navegação entre telas.