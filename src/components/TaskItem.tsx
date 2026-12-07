import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Task } from '../types/Task';

type TaskItemProps = {
  task: Task;
};

const priorityColors = {
  1: '#D1453B',
  2: '#EB8909',
  3: '#246FE0',
  4: '#808080',
};

export default function TaskItem({ task }: TaskItemProps) {
  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push(`/tarefas/${task.id}`)}
    >
      <View
        style={[
          styles.priorityIndicator,
          { borderColor: priorityColors[task.priority] },
        ]}
      />

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            task.completed && styles.completedText,
          ]}
        >
          {task.title}
        </Text>

        {task.description !== '' && (
          <Text style={styles.description}>
            {task.description}
          </Text>
        )}

        {task.dueDate !== '' && (
          <Text style={styles.dueDate}>
            {task.dueDate}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#363636',
  },
  priorityIndicator: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    marginRight: 12,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#E8E8E8',
    fontSize: 16,
  },
  description: {
    color: '#A0A0A0',
    fontSize: 13,
    marginTop: 4,
  },
  dueDate: {
    color: '#808080',
    fontSize: 12,
    marginTop: 7,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#808080',
  },
});