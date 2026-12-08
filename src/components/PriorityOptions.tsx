import { Pressable, StyleSheet, Text, View } from 'react-native';

import { priorityColors } from '../constants/task';
import { Priority } from '../types/Task';

type PriorityOptionsProps = {
  onSelect: (priority: Priority) => void;
  selectedPriority?: Priority;
};

export default function PriorityOptions({
  onSelect,
  selectedPriority,
}: PriorityOptionsProps) {
  return (
    <View style={styles.container}>
      {([1, 2, 3, 4] as Priority[]).map((priority) => (
        <Pressable
          key={priority}
          style={styles.option}
          onPress={() => onSelect(priority)}
        >
          <Text
            style={[
              styles.flag,
              { color: priorityColors[priority] },
            ]}
          >
            ⚑
          </Text>

          <Text style={styles.label}>
            Prioridade {priority}
          </Text>

          {selectedPriority === priority && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#303030',
    borderRadius: 12,
    paddingVertical: 6,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 15,
  },
  flag: {
    fontSize: 23,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    flex: 1,
  },
  checkmark: {
    color: '#D1454B',
    fontSize: 20,
  },
});