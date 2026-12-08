import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type TaskDatePickerProps = {
  initialDate: string;
  onSave: (date: string) => void;
  onRemove: () => void;
  onBack: () => void;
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

  return parseDate(value).toLocaleDateString('pt-BR');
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

export default function TaskDatePicker({
  initialDate,
  onSave,
  onRemove,
  onBack,
}: TaskDatePickerProps) {
  const initialSelectedDate =
    initialDate || toISODate(new Date());

  const [selectedDate, setSelectedDate] =
    useState(initialSelectedDate);

  const [visibleMonth, setVisibleMonth] =
    useState(parseDate(initialSelectedDate));

  function selectDate(date: Date) {
    setSelectedDate(toISODate(date));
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
    <>
      <View style={styles.handle} />

      <View style={styles.dateHeader}>
        <Pressable onPress={onBack}>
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
        <Pressable onPress={onRemove}>
          <Text style={styles.clearDateText}>
            Remover data
          </Text>
        </Pressable>

        <Pressable
          style={styles.saveButton}
          onPress={() => onSave(selectedDate)}
        >
          <Text style={styles.saveButtonText}>Salvar</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#494949',
    marginBottom: 35,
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
  rowIcon: {
    color: '#BDBDBD',
    fontSize: 27,
    width: 24,
    textAlign: 'center',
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