// src/screens/SavedScreen.tsx
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import TaskCard, { Task } from '../components/TaskCard';
import { getSavedTasks, saveSavedTasks } from '../storage/taskStorage';

// 🔹 Definisikan tipe navigation (pastikan cocok dengan Stack utama kamu)
type RootStackParamList = {
  AddTaskScreen: { taskToEdit?: Task } | undefined;
  SavedScreen: undefined;
};
type SavedScreenNavProp = StackNavigationProp<RootStackParamList, 'SavedScreen'>;

const SavedScreen = () => {
  const [savedTasks, setSavedTasks] = useState<Task[]>([]);
  const navigation = useNavigation<SavedScreenNavProp>();

  const loadSavedTasks = async () => {
    const stored = await getSavedTasks();
    setSavedTasks(Array.isArray(stored) ? stored : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadSavedTasks();
    }, []),
  );

  const handleRemoveSaved = (taskId: string) => {
    Alert.alert('Hapus dari Saved', 'Yakin ingin menghapus tugas ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          const newSaved = savedTasks.filter(t => t.id !== taskId);
          setSavedTasks(newSaved);
          await saveSavedTasks(newSaved);
        },
      },
    ]);
  };

  const renderSavedList = () => {
    if (savedTasks.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Icon name="bookmark-outline" size={50} color="#aaa" />
          <Text style={styles.emptyText}>Belum ada tugas yang disimpan.</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={savedTasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onDelete={() => handleRemoveSaved(item.id)}
            onEdit={() => {
              console.log('Navigating to AddTaskScreen for:', item.title);
              navigation.navigate('AddTaskScreen', { taskToEdit: item });
            }}
            hideSaveButton
          />
        )}
        contentContainerStyle={styles.listContainer}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Saved Tasks</Text>
          <TouchableOpacity onPress={loadSavedTasks}>
            <Icon name="refresh" size={28} color="#6c63ff" />
          </TouchableOpacity>
        </View>

        {renderSavedList()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#B7DDFF', paddingTop: 30 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: { fontSize: 28, fontWeight: '900', color: '#000' },
  listContainer: { paddingBottom: 100 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: { marginTop: 12, fontSize: 16, color: '#888' },
});

export default SavedScreen;
