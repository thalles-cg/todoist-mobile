import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTasks } from '../../contexts/TaskContext';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks } = useTasks();

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tarefa não encontrada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backButton}>← Voltar</Text>
      </Pressable>

      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.label}>Descrição</Text>
      <Text style={styles.value}>
        {task.description || 'Sem descrição'}
      </Text>

      <Text style={styles.label}>Prioridade</Text>
      <Text style={styles.value}>P{task.priority}</Text>

      <Text style={styles.label}>Data de conclusão</Text>
      <Text style={styles.value}>
        {task.dueDate || 'Sem data definida'}
      </Text>

      <Text style={styles.label}>Etiquetas</Text>
      <Text style={styles.value}>
        {task.labels.length > 0
          ? task.labels.join(', ')
          : 'Nenhuma etiqueta'}
      </Text>

      <Text style={styles.label}>Status</Text>
      <Text style={styles.value}>
        {task.completed ? 'Concluída' : 'Pendente'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F1F1F',
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    color: '#E8A04B',
    fontSize: 16,
    marginBottom: 32,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 30,
  },
  label: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 20,
    marginBottom: 5,
  },
  value: {
    color: '#E8E8E8',
    fontSize: 16,
  },
});