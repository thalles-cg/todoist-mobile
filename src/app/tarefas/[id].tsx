import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import PriorityOptions from '../../components/PriorityOptions';
import TaskDatePicker from '../../components/TaskDatePicker';
import { priorityColors, priorityNames } from '../../constants/task';
import { useTasks } from '../../contexts/TaskContext';

function formatDate(value: string) {
  if (value === '') {
    return 'Data';
  }

  const [year, month, day] = value.split('-').map(Number);

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString('pt-BR');
}

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find((item) => item.id === id);

  const [showPriorities, setShowPriorities] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  if (!task) {
    return (
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={() => router.back()}
        />

        <View style={styles.panel}>
          <Text style={styles.taskTitle}>
            Tarefa não encontrada.
          </Text>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.backButton}>Voltar</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const taskId = task.id;

  function openDatePicker() {
    setShowDatePicker(true);
    setShowPriorities(false);
  }

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={() => router.back()}
      />

      <View style={styles.panel}>
        {showDatePicker ? (
          <TaskDatePicker
            initialDate={task.dueDate}
            onSave={(date) => {
              updateTask(taskId, { dueDate: date });
              setShowDatePicker(false);
            }}
            onRemove={() => {
              updateTask(taskId, { dueDate: '' });
              setShowDatePicker(false);
            }}
            onBack={() => setShowDatePicker(false)}
          />
        ) : (
          <>
            <View style={styles.handle} />

            <View style={styles.header}>
              <View style={styles.location}>
                <Text style={styles.locationIcon}>▣</Text>
                <Text style={styles.locationText}>Entrada</Text>
                <Text style={styles.arrow}>›</Text>
              </View>
            </View>

            <View style={styles.information}>
              <View style={styles.informationRow}>
                <View
                  style={[
                    styles.priorityIndicator,
                    { borderColor: priorityColors[task.priority] },
                  ]}
                />

                <TextInput
                  style={styles.taskTitle}
                  value={task.title}
                  onChangeText={(value) =>
                    updateTask(taskId, { title: value })
                  }
                  placeholder="Título da tarefa"
                  placeholderTextColor="#A0A0A0"
                />
              </View>

              <View style={styles.informationRow}>
                <Text style={styles.rowIcon}>☰</Text>

                <TextInput
                  style={styles.descriptionInput}
                  value={task.description}
                  onChangeText={(value) =>
                    updateTask(taskId, { description: value })
                  }
                  placeholder="Descrição"
                  placeholderTextColor="#A0A0A0"
                  multiline
                  scrollEnabled={false}
                />
              </View>

              <Pressable
                style={styles.informationRow}
                onPress={openDatePicker}
              >
                <Text style={styles.rowIcon}>▣</Text>

                <Text
                  style={[
                    styles.rowText,
                    task.dueDate === '' && styles.placeholder,
                  ]}
                >
                  {formatDate(task.dueDate)}
                </Text>
              </Pressable>

              <Pressable
                style={styles.informationRow}
                onPress={() => setShowPriorities(!showPriorities)}
              >
                <Text
                  style={[
                    styles.flag,
                    { color: priorityColors[task.priority] },
                  ]}
                >
                  ⚑
                </Text>

                <Text style={styles.rowText}>
                  {priorityNames[task.priority]}
                </Text>

                <Text style={styles.menuArrow}>
                  {showPriorities ? '⌃' : '⌄'}
                </Text>
              </Pressable>

              {showPriorities && (
                <PriorityOptions
                  selectedPriority={task.priority}
                  onSelect={(value) => {
                    updateTask(taskId, { priority: value });
                    setShowPriorities(false);
                  }}
                />
              )}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  panel: {
    backgroundColor: '#202020',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    minHeight: 360,
    maxHeight: '90%',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 35,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#494949',
    marginBottom: 35,
  },
  backButton: {
    color: '#D1454B',
    fontSize: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 15,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationIcon: {
    color: '#D1454B',
    fontSize: 22,
  },
  locationText: {
    color: '#E8E8E8',
    fontSize: 17,
    fontWeight: '600',
  },
  arrow: {
    color: '#E8E8E8',
    fontSize: 27,
  },
  information: {
    gap: 4,
  },
  informationRow: {
    minHeight: 72,
    backgroundColor: '#292929',
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 22,
  },
  priorityIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
  },
  taskTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
    flex: 1,
    minWidth: 0,
    flexShrink: 1,
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  descriptionInput: {
    color: '#FFFFFF',
    fontSize: 18,
    flex: 1,
    minHeight: 55,
    paddingVertical: 12,
    textAlignVertical: 'center',
  },
  rowIcon: {
    color: '#BDBDBD',
    fontSize: 27,
    width: 24,
    textAlign: 'center',
  },
  rowText: {
    color: '#FFFFFF',
    fontSize: 18,
    flex: 1,
  },
  placeholder: {
    color: '#A0A0A0',
  },
  flag: {
    fontSize: 29,
    width: 24,
    textAlign: 'center',
  },
  menuArrow: {
    color: '#A0A0A0',
    fontSize: 20,
  },
});