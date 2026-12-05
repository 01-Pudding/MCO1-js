import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

const COLORS = [
  { label: 'Blue', value: '#4a90e2' },
  { label: 'Green', value: '#2e9e5b' },
  { label: 'Purple', value: '#8e44ad' },
];

export default function ProfileTab() {
  // Read and update shared data via context
  const { profile, saving, error, updateProfile } = useContext(AppContext);

  // Local draft values for the form
  const [name, setName] = useState(profile.name);
  const [color, setColor] = useState(profile.color);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />

      <Text style={styles.label}>Theme color</Text>
      <View style={styles.row}>
        {COLORS.map((c) => (
          <View key={c.value} style={styles.colorButton}>
            <Button
              title={c.label + (color === c.value ? ' ✓' : '')}
              color={c.value}
              onPress={() => setColor(c.value)}
            />
          </View>
        ))}
      </View>

      <Button
        title="Save"
        onPress={() => updateProfile({ name, color })}
        disabled={saving}
      />

      {saving && <Text style={styles.status}>Saving...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  colorButton: {
    marginRight: 8,
  },
  status: {
    marginTop: 12,
  },
  error: {
    marginTop: 12,
    color: 'red',
  },
});