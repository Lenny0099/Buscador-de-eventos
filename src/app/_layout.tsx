import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Esto configura una barra superior simple para nuestra pantalla de inicio */}
      <Stack.Screen 
        name="index" 
        options={{ title: 'Buscador de Eventos' }} 
      />
    </Stack>
  );
}