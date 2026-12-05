import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { loadNotes, saveNotes } from './StorageService';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null); // null = adding, otherwise editing
  const [loading, setLoading] = useState(true);

  // READ: load saved notes once when the app mounts
  useEffect(() => {
    const init = async () => {
      const saved = await loadNotes();
      setNotes(saved);
      setLoading(false);
    };
    init();
  }, []);

  // Keeps state and storage in sync after every change
  const updateNotes = async (newNotes) => {
    setNotes(newNotes);
    await saveNotes(newNotes);
  };

  // CREATE or UPDATE, depending on whether a note is being edited
  const handleSubmit = async () => {
    if (!text.trim()) return;

    if (editingId === null) {
      const newNote = { id: Date.now().toString(), text: text.trim() };
      await updateNotes([...notes, newNote]);
    } else {
      const edited = notes.map((note) =>
        note.id === editingId ? { ...note, text: text.trim() } : note
      );
      await updateNotes(edited);
      setEditingId(null);
    }
    setText('');
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setText(note.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setText('');
  };

  // DELETE
  const handleDelete = async (id) => {
    await updateNotes(notes.filter((note) => note.id !== id));
    if (editingId === id) cancelEdit();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Notes</Text>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Write a note..."
      />
      <View style={styles.row}>
        <Button
          title={editingId === null ? 'Add Note' : 'Update Note'}
          onPress={handleSubmit}
        />
        {editingId !== null && (
          <View style={styles.gap}>
            <Button title="Cancel" color="gray" onPress={cancelEdit} />
          </View>
        )}
      </View>

      <ScrollView style={styles.list}>
        {notes.length === 0 && <Text>No notes yet.</Text>}
        {notes.map((note) => (
          <View key={note.id} style={styles.item}>
            <Text style={styles.noteText}>{note.text}</Text>
            <Button title="Edit" onPress={() => startEdit(note)} />
            <View style={styles.gap}>
              <Button
                title="Delete"
                color="red"
                onPress={() => handleDelete(note.id)}
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  row: { flexDirection: 'row', marginBottom: 16 },
  gap: { marginLeft: 8 },
  list: { flex: 1 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  noteText: { flex: 1 },
});