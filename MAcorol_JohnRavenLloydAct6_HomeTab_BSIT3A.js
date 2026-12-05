import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function HomeTab() {
  // Read shared data directly from context (no props passed in)
  const { profile, saving } = useContext(AppContext);

  if (saving) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Saving...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.center, { backgroundColor: profile.color }]}>
      <Text style={styles.title}>Welcome, {profile.name}!</Text>
      <Text style={styles.text}>Change your profile in the Profile tab.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: '#fff',
  },
});