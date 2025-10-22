import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function BookingScreen({ route, navigation }) {
  const { destination } = route.params || { destination: { name: 'Unknown' } };
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('1');

  const submit = () => {
    if (!name) return Alert.alert('Please enter your name');
    Alert.alert('Booked', `Thanks ${name}! Your trip to ${destination.name} for ${guests} guest(s) is booked.`);
    navigation.popToTop();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking for {destination.name}</Text>
      <TextInput placeholder="Your name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Number of guests" value={guests} onChangeText={setGuests} keyboardType="number-pad" style={styles.input} />
      <View style={styles.button}>
        <Button title="Confirm Booking" onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 },
  button: { marginTop: 8 },
});
