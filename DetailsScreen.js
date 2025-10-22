import React from 'react';
import { View, Text, Image, StyleSheet, Button, ScrollView } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { destination } = route.params || { destination: { name: 'Unknown', subtitle: '' } };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={destination.image} style={styles.image} />
      <Text style={styles.title}>{destination.name}</Text>
      <Text style={styles.subtitle}>{destination.subtitle}</Text>
      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo, justo vitae faucibus luctus, nunc
        massa tempor eros, sed vulputate urna orci in nunc. Explore top attractions, local food, and curated itineraries.
      </Text>
      <View style={styles.button}>
        <Button title="Book Now" onPress={() => navigation.navigate('Booking', { destination })} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  image: { width: '100%', height: 200, borderRadius: 8, marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '700' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 12 },
  description: { fontSize: 14, color: '#333', textAlign: 'center', marginBottom: 20 },
  button: { width: '100%' },
});
