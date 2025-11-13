// src/storage/taskStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@tasks';
const SAVED_KEY = '@saved_tasks';

// Semua fungsi async menangani error dan mengembalikan array jika tidak ada

export const getTasks = async (): Promise<any[]> => {
  try {
    const v = await AsyncStorage.getItem(TASKS_KEY);
    return v ? JSON.parse(v) : [];
  } catch (e) {
    console.error('getTasks error', e);
    return [];
  }
};

export const saveTasks = async (tasks: any[]) => {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('saveTasks error', e);
  }
};

// --- Saved tasks API ---
export const getSavedTasks = async (): Promise<any[]> => {
  try {
    const v = await AsyncStorage.getItem(SAVED_KEY);
    return v ? JSON.parse(v) : [];
  } catch (e) {
    console.error('getSavedTasks error', e);
    return [];
  }
};

export const saveSavedTasks = async (saved: any[]) => {
  try {
    await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  } catch (e) {
    console.error('saveSavedTasks error', e);
  }
};
