import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'NOTES_LIST';

// Read: get the saved string and parse it back into an array
export async function loadNotes() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.log('Failed to load notes:', error);
    return [];
  }
}

// Create / Update / Delete all end here: stringify the whole array and save it
export async function saveNotes(notes) {
  try {
    const jsonValue = JSON.stringify(notes);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.log('Failed to save notes:', error);
  }
}