import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useTasks } from '../../contexts/TaskContext';
import { Priority } from '../../types/Task';

const priorityColors: Record<Priority, string> = {
  1: '#D1454B',
  2: '#EB8909',
  3: '#246FE0',
  4: '#808080',
};

export default function NewTaskScreen() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>(4);

  const [prioritySelected, setPrioritySelected] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showPriorities, setShowPriorities] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  function handleSelectPriority(value: Priority) {
    setPriority(value);
    setPrioritySelected(true);
    setShowPriorities(false);
  }

  function handleCreateTask() {
    const cleanTitle = title.trim();

    if (cleanTitle === '') {
      Alert.alert('Campo obrigatório', 'Digite o título da tarefa.');
      return;
    }

    addTask({
      title: cleanTitle,
      description: description.trim(),
      priority,
      dueDate: '',
      labels: [],
    });

    Keyboard.dismiss();
    router.back();
  }

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={() => router.back()}
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.composer}>
          <View style={styles.handle} />

          <View style={styles.titleRow}>
            {prioritySelected && (
              <Text
                style={[
                  styles.priorityMarker,
                  { color: priorityColors[priority] },
                ]}
              >
                !!{priority}
              </Text>
            )}

            <TextInput
              autoFocus
              style={styles.titleInput}
              placeholder="Ex: Estudar matemática todo dia 16h"
              placeholderTextColor="#929292"
              value={title}
              onChangeText={setTitle}
              onSubmitEditing={handleCreateTask}
              returnKeyType="done"
            />
          </View>

          {showDescription && (
            <TextInput
              style={styles.descriptionInput}
              placeholder="Descrição"
              placeholderTextColor="#929292"
              value={description}
              onChangeText={setDescription}
              multiline
            />
          )}

          <View style={styles.actions}>
            <Pressable
              style={styles.addOptionButton}
              onPress={() => {
                setShowOptions(!showOptions);
                setShowPriorities(false);
              }}
            >
              <Text style={styles.addOptionText}>+</Text>
            </Pressable>

            <View style={styles.destinationChip}>
              <Text style={styles.destinationIcon}>▣</Text>
              <Text style={styles.chipText}>Entrada</Text>
            </View>

            <Pressable
              style={styles.createButton}
              onPress={handleCreateTask}
            >
              <Text style={styles.createButtonText}>✓</Text>
            </Pressable>
          </View>

          {showOptions && (
            <View style={styles.optionsMenu}>
              <Pressable
                style={styles.option}
                onPress={() => {
                  setShowDescription(true);
                  setShowOptions(false);
                }}
              >
                <Text style={styles.optionIcon}>☰</Text>
                <Text style={styles.optionText}>Descrição</Text>
              </Pressable>

              <Pressable
                style={styles.option}
                onPress={() => {
                  setShowOptions(false);
                  setShowPriorities(true);
                }}
              >
                <Text style={styles.optionIcon}>⚑</Text>
                <Text style={styles.optionText}>Prioridade</Text>
              </Pressable>
            </View>
          )}

          {showPriorities && (
            <View style={styles.priorityMenu}>
              {([1, 2, 3, 4] as Priority[]).map((value) => (
                <Pressable
                  key={value}
                  style={styles.priorityOption}
                  onPress={() => handleSelectPriority(value)}
                >
                  <Text
                    style={[
                      styles.priorityFlag,
                      { color: priorityColors[value] },
                    ]}
                  >
                    ⚑
                  </Text>

                  <Text style={styles.priorityText}>
                    Prioridade {value}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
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
  keyboardContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  composer: {
    backgroundColor: '#242424',
    borderRadius: 28,
    marginHorizontal: 14,
    marginBottom: 14,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 20,
    elevation: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#666666',
    marginBottom: 25,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityMarker: {
    fontSize: 17,
    fontWeight: '700',
    marginRight: 8,
  },
  titleInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '500',
    minHeight: 45,
    paddingVertical: 5,
  },
  descriptionInput: {
    color: '#E8E8E8',
    fontSize: 15,
    minHeight: 55,
    textAlignVertical: 'top',
    marginTop: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#3B3B3B',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
  },
  addOptionButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#414141',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addOptionText: {
    color: '#E8E8E8',
    fontSize: 32,
    lineHeight: 38,
  },
  destinationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#414141',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
  },
  destinationIcon: {
    color: '#AAAAAA',
    fontSize: 20,
  },
  chipText: {
    color: '#E8E8E8',
    fontSize: 15,
    fontWeight: '600',
  },
  createButton: {
    marginLeft: 'auto',
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#D1454B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '600',
  },
  optionsMenu: {
    position: 'absolute',
    bottom: 88,
    left: 22,
    width: 245,
    backgroundColor: '#303030',
    borderRadius: 14,
    paddingVertical: 8,
    elevation: 15,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 17,
    gap: 18,
  },
  optionIcon: {
    color: '#D0D0D0',
    fontSize: 22,
    width: 25,
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  priorityMenu: {
    position: 'absolute',
    bottom: 88,
    left: 22,
    width: 245,
    backgroundColor: '#303030',
    borderRadius: 14,
    paddingVertical: 8,
    elevation: 15,
  },
  priorityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 15,
  },
  priorityFlag: {
    fontSize: 23,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});