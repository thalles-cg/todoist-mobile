import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import TaskItem from '../components/TaskItem';
import { useTasks } from '../contexts/TaskContext';

const navigationItems = [
  { label: 'Entrada', icon: '▣' },
  { label: 'Hoje', icon: '▦' },
  { label: 'Em breve', icon: '▤' },
  { label: 'Navegar', icon: '☰' },
];

export default function HomeScreen() {
  const { tasks } = useTasks();
  const pendingTasks = tasks.filter((task) => !task.completed);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Entrada</Text>

        <View style={styles.headerActions}>
          <Pressable style={styles.headerIcon}>
            <Text style={styles.headerIconText}>▤</Text>
          </Pressable>

          <Pressable style={styles.headerIcon}>
            <Text style={styles.headerIconText}>⋮</Text>
          </Pressable>
        </View>
      </View>

      {tasks.length > 0 ? (
        <FlatList
          data={pendingTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TaskItem task={item} />}
          contentContainerStyle={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📥</Text>

          <Text style={styles.emptyTitle}>
            Anote agora, planeje depois
          </Text>

          <Text style={styles.emptyDescription}>
            A Entrada é o seu lugar para adicionar tarefas.
            Esvazie sua mente agora, organize tudo quando
            estiver pronto(a) para isso.
          </Text>
        </View>
      )}

      <Pressable
        style={styles.addButton}
        onPress={() => router.push('/tarefas/nova')}
      >
        <Text style={styles.addButtonText}>+</Text>
      </Pressable>

      <View style={styles.bottomNavigation}>
        {navigationItems.map((item, index) => (
          <View
            key={item.label}
            style={styles.navigationItem}
          >
            <View
              style={[
                styles.navigationIconContainer,
                index === 0 && styles.activeNavigation,
              ]}
            >
              <Text
                style={[
                  styles.navigationIcon,
                  index === 0 && styles.activeNavigationText,
                ]}
              >
                {item.icon}
              </Text>
            </View>

            <Text
              style={[
                styles.navigationLabel,
                index === 0 && styles.activeNavigationText,
              ]}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F1F1F',
    paddingTop: 45,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    height: 65,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  headerIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 28,
    height: 40,
  },
  headerIconText: {
    color: '#D0D0D0',
    fontSize: 27,
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 150,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
    paddingBottom: 100,
  },
  emptyIcon: {
    fontSize: 120,
    marginBottom: 55,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
  },
  emptyDescription: {
    color: '#BDBDBD',
    fontSize: 17,
    lineHeight: 25,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    right: 24,
    bottom: 112,
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: '#D1454B',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '300',
    lineHeight: 46,
  },
  bottomNavigation: {
    height: 85,
    backgroundColor: '#1F1F1F',
    borderTopWidth: 1,
    borderTopColor: '#292929',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  navigationItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  navigationIconContainer: {
    minWidth: 64,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeNavigation: {
    backgroundColor: '#54272B',
  },
  navigationIcon: {
    color: '#AFAFAF',
    fontSize: 25,
  },
  navigationLabel: {
    color: '#AFAFAF',
    fontSize: 14,
    fontWeight: '600',
  },
  activeNavigationText: {
    color: '#E57373',
  },
});