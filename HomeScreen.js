import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';

const DATA = [
  { id: '1', name: 'Paris', subtitle: 'The city of light', image: require('../assets/images/react-logo.png') },
  { id: '2', name: 'Tokyo', subtitle: 'Vibrant & modern', image: require('../assets/images/react-logo.png') },
  { id: '3', name: 'New York', subtitle: 'The big apple', image: require('../assets/images/react-logo.png') },
];

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Details', { destination: item })}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Discover destinations</Text>
      <FlatList data={DATA} keyExtractor={(i) => i.id} renderItem={renderItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
  card: { flexDirection: 'row', padding: 12, marginBottom: 12, backgroundColor: '#fff', borderRadius: 8, elevation: 2, alignItems: 'center' },
  image: { width: 64, height: 64, borderRadius: 8, marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: '600' },
  subtitle: { color: '#666' },
});
