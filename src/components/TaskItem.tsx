import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text
} from 'react-native';

import { useTasks } from '../contexts/TaskContext';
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
  const { updateTask } = useTasks();
  const [showCheckmark, setShowCheckmark] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;

  function completeTask() {
    if (task.completed || showCheckmark) {
      return;
    }

    setShowCheckmark(true);

    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }).start(() => {
        updateTask(task.id, {
          completed: true,
        });
      });
    }, 500);
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
        },
      ]}
    >
      <Pressable
        style={[
          styles.priorityIndicator,
          {
            borderColor: priorityColors[task.priority],
            backgroundColor: showCheckmark
              ? priorityColors[task.priority]
              : 'transparent',
          },
        ]}
        onPress={completeTask}
        disabled={showCheckmark}
      >
        {showCheckmark && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </Pressable>

      <Pressable
        style={styles.content}
        onPress={() => router.push(`/tarefas/${task.id}`)}
      >
        <Text style={styles.title}>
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
      </Pressable>
    </Animated.View>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#1F1F1F',
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    minWidth: 0,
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
});