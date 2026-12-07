import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useTasks } from '../../contexts/TaskContext';
import { Priority } from '../../types/Task';

const priorityColors: Record<Priority, string> = {
  1: '#D1453B',
  2: '#EB8909',
  3: '#246FE0',
  4: '#808080',
};

const priorityNames: Record<Priority, string> = {
  1: 'Prioridade 1',
  2: 'Prioridade 2',
  3: 'Prioridade 3',
  4: 'Prioridade 4',
};

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

function toISODate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function parseDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);

  return new Date(year, month - 1, day);
}

function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);

  return result;
}

function formatDate(value: string) {
  if (value === '') {
    return 'Data';
  }

  const date = parseDate(value);

  return date.toLocaleDateString('pt-BR');
}

function getWeekendDate(today: Date) {
  const daysUntilSaturday = (6 - today.getDay() + 7) % 7;

  return addDays(today, daysUntilSaturday);
}

function getNextWeekDate(today: Date) {
  const daysUntilMonday = (8 - today.getDay()) % 7 || 7;

  return addDays(today, daysUntilMonday);
}

function getSelectedDateLabel(
  selectedDate: string,
  today: Date,
  tomorrow: Date,
  weekend: Date,
  nextWeek: Date
) {
  if (selectedDate === toISODate(today)) {
    return 'Hoje';
  }

  if (selectedDate === toISODate(tomorrow)) {
    return 'Amanhã';
  }

  if (selectedDate === toISODate(weekend)) {
    return 'Este fim de semana';
  }

  if (selectedDate === toISODate(nextWeek)) {
    return 'Próxima semana';
  }

  return formatDate(selectedDate);
}

function getCalendarDays(month: Date) {
  const firstDay = new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  );

  const lastDay = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0
  );

  const offset = firstDay.getDay();
  const totalDays = lastDay.getDate();
  const totalCells = Math.ceil((offset + totalDays) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    return new Date(
      month.getFullYear(),
      month.getMonth(),
      index - offset + 1
    );
  });
}

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find((item) => item.id === id);

  const [showPriorities, setShowPriorities] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [selectedDate, setSelectedDate] = useState('');
  const [visibleMonth, setVisibleMonth] = useState(new Date());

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
  const taskDueDate = task.dueDate;

  function openDatePicker() {
    const date = taskDueDate || toISODate(new Date());

    setSelectedDate(date);
    setVisibleMonth(parseDate(date));
    setShowDatePicker(true);
    setShowPriorities(false);
  }

  function selectDate(date: Date) {
    setSelectedDate(toISODate(date));
  }

  function saveDate() {
    updateTask(taskId, { dueDate: selectedDate });
    setShowDatePicker(false);
  }

  function changeMonth(amount: number) {
    setVisibleMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + amount,
          1
        )
    );
  }

  const today = new Date();
  const todayISO = toISODate(today);
  const tomorrow = addDays(today, 1);
  const weekend = getWeekendDate(today);
  const nextWeek = getNextWeekDate(today);

  const calendarDays = getCalendarDays(visibleMonth);

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={() => router.back()}
      />

      <View style={styles.panel}>
        {showDatePicker ? (
          <>
            <View style={styles.handle} />

            <View style={styles.dateHeader}>
              <Pressable
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={styles.backButton}>‹</Text>
              </Pressable>

              <Text style={styles.dateTitle}>Vencimento</Text>
            </View>

            <ScrollView
              style={styles.dateContent}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.dateShortcuts}>
                <Pressable
                  style={styles.quickDateInput}
                  onPress={() => selectDate(today)}
                >
                  <Text style={styles.rowIcon}>▣</Text>

                  <Text style={styles.quickDateText}>
                    {getSelectedDateLabel(
                      selectedDate,
                      today,
                      tomorrow,
                      weekend,
                      nextWeek
                    )}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.shortcutRow}
                  onPress={() => selectDate(today)}
                >
                  <Text style={styles.shortcutIcon}>▣</Text>
                  <Text style={styles.shortcutText}>Hoje</Text>
                  <Text style={styles.shortcutDate}>
                    {today.toLocaleDateString('pt-BR', {
                      weekday: 'short',
                    })}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.shortcutRow}
                  onPress={() => selectDate(tomorrow)}
                >
                  <Text style={styles.shortcutIcon}>☼</Text>
                  <Text style={styles.shortcutText}>Amanhã</Text>
                  <Text style={styles.shortcutDate}>
                    {tomorrow.toLocaleDateString('pt-BR', {
                      weekday: 'short',
                    })}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.shortcutRow}
                  onPress={() => selectDate(weekend)}
                >
                  <Text style={styles.shortcutIcon}>▱</Text>
                  <Text style={styles.shortcutText}>
                    Este fim de semana
                  </Text>
                  <Text style={styles.shortcutDate}>
                    {weekend.toLocaleDateString('pt-BR', {
                      weekday: 'short',
                    })}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.shortcutRow}
                  onPress={() => selectDate(nextWeek)}
                >
                  <Text style={styles.shortcutIcon}>▣</Text>
                  <Text style={styles.shortcutText}>
                    Próxima semana
                  </Text>
                  <Text style={styles.shortcutDate}>
                    {nextWeek.toLocaleDateString('pt-BR', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </Text>
                </Pressable>
              </View>

              <View style={styles.calendar}>
                <View style={styles.monthHeader}>
                  <Pressable onPress={() => changeMonth(-1)}>
                    <Text style={styles.monthArrow}>‹</Text>
                  </Pressable>

                  <Text style={styles.monthTitle}>
                    {visibleMonth.toLocaleDateString('pt-BR', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </Text>

                  <Pressable onPress={() => changeMonth(1)}>
                    <Text style={styles.monthArrow}>›</Text>
                  </Pressable>
                </View>

                <View style={styles.calendarGrid}>
                  {weekdays.map((day, index) => (
                    <View key={index} style={styles.calendarCell}>
                      <Text style={styles.weekdayText}>{day}</Text>
                    </View>
                  ))}

                  {calendarDays.map((date, index) => {
                    const dateISO = toISODate(date);
                    const isSelected = dateISO === selectedDate;
                    const isToday = dateISO === todayISO;
                    const isCurrentMonth =
                      date.getMonth() === visibleMonth.getMonth();

                    return (
                      <Pressable
                        key={index}
                        style={styles.calendarCell}
                        onPress={() => selectDate(date)}
                      >
                        <View
                          style={[
                            styles.dayCircle,
                            isSelected && styles.selectedDay,
                          ]}
                        >
                          <Text
                            style={[
                              styles.dayText,
                              !isCurrentMonth && styles.otherMonthDay,
                              isToday && styles.todayText,
                              isSelected && styles.selectedDayText,
                            ]}
                          >
                            {date.getDate()}
                          </Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </ScrollView>

            <View style={styles.dateFooter}>
              <Pressable
                onPress={() => {
                  updateTask(taskId, { dueDate: '' });
                  setShowDatePicker(false);
                }}
              >
                <Text style={styles.clearDateText}>
                  Remover data
                </Text>
              </Pressable>

              <Pressable
                style={styles.saveButton}
                onPress={saveDate}
              >
                <Text style={styles.saveButtonText}>Salvar</Text>
              </Pressable>
            </View>
          </>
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
                <View style={styles.priorityMenu}>
                  {([1, 2, 3, 4] as Priority[]).map((value) => (
                    <Pressable
                      key={value}
                      style={styles.priorityOption}
                      onPress={() => {
                        updateTask(taskId, { priority: value });
                        setShowPriorities(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.flag,
                          { color: priorityColors[value] },
                        ]}
                      >
                        ⚑
                      </Text>

                      <Text style={styles.priorityText}>
                        {priorityNames[value]}
                      </Text>

                      {task.priority === value && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </Pressable>
                  ))}
                </View>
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
  priorityMenu: {
    backgroundColor: '#303030',
    borderRadius: 12,
    paddingVertical: 6,
    marginTop: 4,
  },
  priorityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 13,
    gap: 16,
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 16,
    flex: 1,
  },
  checkmark: {
    color: '#D1454B',
    fontSize: 20,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 22,
    paddingHorizontal: 8,
  },
  backButton: {
    color: '#D1454B',
    fontSize: 32,
  },
  dateTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '700',
  },
  dateContent: {
    flexShrink: 1,
  },
  dateShortcuts: {
    gap: 3,
  },
  quickDateInput: {
    height: 76,
    backgroundColor: '#414141',
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 18,
    marginBottom: 25,
  },
  quickDateText: {
    color: '#E0E0E0',
    fontSize: 18,
  },
  shortcutRow: {
    minHeight: 70,
    backgroundColor: '#292929',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 20,
  },
  shortcutIcon: {
    color: '#D1454B',
    fontSize: 27,
    width: 24,
    textAlign: 'center',
  },
  shortcutText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    flex: 1,
  },
  shortcutDate: {
    color: '#BDBDBD',
    fontSize: 16,
  },
  calendar: {
    backgroundColor: '#292929',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 15,
    marginTop: 20,
    marginBottom: 15,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingHorizontal: 8,
  },
  monthTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  monthArrow: {
    color: '#D0D0D0',
    fontSize: 30,
    paddingHorizontal: 8,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarCell: {
    width: '14.2857%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekdayText: {
    color: '#BDBDBD',
    fontSize: 15,
  },
  dayCircle: {
    width: 39,
    height: 39,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  otherMonthDay: {
    color: '#777777',
  },
  todayText: {
    color: '#D1454B',
    fontWeight: '700',
  },
  selectedDay: {
    backgroundColor: '#D1454B',
  },
  selectedDayText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  dateFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
  },
  clearDateText: {
    color: '#D1454B',
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#D1454B',
    borderRadius: 13,
    paddingHorizontal: 25,
    paddingVertical: 14,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});