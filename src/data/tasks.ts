import { Task } from '../types/Task';

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Estudar React Native',
    description: 'Revisar componentes e navegação do Expo Router.',
    priority: 1,
    dueDate: '2026-12-07',
    labels: ['estudos'],
    completed: false,
  },
  {
    id: '2',
    title: 'Entregar trabalho de mobile',
    description: 'Finalizar as três telas do aplicativo.',
    priority: 2,
    dueDate: '2026-12-09',
    labels: ['faculdade'],
    completed: false,
  },
  {
    id: '3',
    title: 'Organizar o projeto',
    description: 'Revisar a estrutura de pastas e os componentes.',
    priority: 3,
    dueDate: '2026-12-10',
    labels: ['pessoal'],
    completed: false,
  },
  {
    id: '4',
    title: 'Ler documentação do Expo',
    description: 'Consultar a documentação sobre formulários.',
    priority: 4,
    dueDate: '',
    labels: [],
    completed: true,
  },
];