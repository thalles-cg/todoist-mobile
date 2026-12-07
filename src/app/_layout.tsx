import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TaskProvider } from '../contexts/TaskContext';

export default function RootLayout() {
  return (
    <TaskProvider>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#1F1F1F',
          },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="tarefas/nova"
          options={{
            presentation: 'transparentModal',
            animation: 'slide_from_bottom',
            contentStyle: {
              backgroundColor: 'transparent',
            },
          }}
        />
      </Stack>
    </TaskProvider>
  );
}