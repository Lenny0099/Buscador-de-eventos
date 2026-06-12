import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function HomeScreen() {
  // Estado para guardar la ubicación del usuario
  const [location, setLocation] = useState(null);
  // Estado para saber si la app está cargando el GPS
  const [cargando, setCargando] = useState(true);

  // Eventos de prueba cercanos a ti (los dejaremos fijos por ahora)
  const eventosFalsos = [
    {
      id: '1',
      titulo: 'Concierto Secreto',
      descripcion: 'Música en vivo cerca de ti',
      // Estos pines aparecerán muy cerca de donde tú estés gracias a la lógica de abajo
      latOffset: 0.002,
      lngOffset: 0.002
    },
    {
      id: '2',
      titulo: 'Feria Gastronómica',
      descripcion: 'Food trucks en la esquina',
      latOffset: -0.003,
      lngOffset: -0.003
    }
  ];

  useEffect(() => {
    async function obtenerUbicacion() {
      // 1. Pedir permiso para usar el GPS
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        alert('Se necesitan permisos de ubicación para mostrar el mapa.');
        setCargando(false);
        return;
      }

      // 2. Obtener la posición actual del celular
      let ubicacionActual = await Location.getCurrentPositionAsync({});
      
      // 3. Guardar la posición en el estado para mover el mapa
      setLocation({
        latitude: ubicacionActual.coords.latitude,
        longitude: ubicacionActual.coords.longitude,
        latitudeDelta: 0.01, // Zoom más cercano para ver tu calle
        longitudeDelta: 0.01,
      });
      
      setCargando(false);
    }

    obtenerUbicacion();
  }, []);

  // Si el GPS está cargando, mostramos una pantalla de espera
  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{ marginTop: 10 }}>Buscando tu ubicación...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        initialRegion={location} // El mapa inicia exactamente donde estás tú
        showsUserLocation={true} // Dibuja el círculo azul brillante de tu posición real
      >
        {/* Dibujamos los pines de prueba ajustados a tu posición actual */}
        {location && eventosFalsos.map((evento) => (
          <Marker
            key={evento.id}
            coordinate={{
              latitude: location.latitude + evento.latOffset,
              longitude: location.longitude + evento.lngOffset
            }}
            title={evento.titulo}
            description={evento.descripcion}
            pinColor="red"
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});