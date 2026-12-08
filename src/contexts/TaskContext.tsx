import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from 'react';

import { initialTasks } from '../data/tasks';
import { Priority, Task } from '../types/Task';

type NewTaskData = {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  labels: string[];
};

type EditableTaskData = Partial<
  Pick<Task, 'title' | 'description' | 'priority' | 'dueDate' | 'completed'>
>;

type TaskContextData = {
  tasks: Task[];
  addTask: (taskData: NewTaskData) => void;
  updateTask: (id: string, updates: EditableTaskData) => void;
};

type TaskProviderProps = {
  children: ReactNode;
};

const TaskContext = createContext<TaskContextData | undefined>(undefined);

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(taskData: NewTaskData) {
    const newTask: Task = {
      id: Date.now().toString(),
      ...taskData,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function updateTask(id: string, updates: EditableTaskData) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, ...updates }
          : task
      )
    );
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks deve ser utilizado dentro de TaskProvider.');
  }

  return context;
}