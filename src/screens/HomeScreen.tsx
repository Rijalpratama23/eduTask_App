// src/screens/HomeScreen.tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image
} from 'react-native';
import TaskCard, { Task } from '../components/TaskCard';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import {
  getTasks,
  saveTasks,
  getSavedTasks,
  saveSavedTasks,
} from '../storage/taskStorage';
import Icon from 'react-native-vector-icons/Ionicons';

const HomeScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigation = useNavigation();

  const loadTasks = async () => {
    try {
      const stored = await getTasks();
      if (Array.isArray(stored)) {
        setTasks(stored);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.log('Gagal memuat task:', error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, []),
  );

  const filteredTasks = tasks.filter(t =>
    t.title?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleAddTask = () => {
    navigation.navigate('AddTaskScreen' as never);
  };

  const handleDeleteTask = async (taskId: string) => {
    Alert.alert('Hapus Tugas', 'Yakin ingin menghapus tugas ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            const newTasks = tasks.filter(t => t.id !== taskId);
            setTasks(newTasks);
            await saveTasks(newTasks);
            Alert.alert('Tugas berhasil dihapus!');
          } catch (error) {
            console.log('Gagal menghapus task:', error);
          }
        },
      },
    ]);
  };

  const handleSaveTask = async (task: Task) => {
    try {
      const currentSaved = (await getSavedTasks()) ?? [];

      const alreadySaved = currentSaved.find(t => t.id === task.id);

      if (alreadySaved) {
        Alert.alert('Tugas ini sudah ada di daftar Saved!');
        return;
      }

      const newSaved = [...currentSaved, task];
      await saveSavedTasks(newSaved);

      Alert.alert('Tugas berhasil disimpan ke daftar Saved!');
    } catch (error) {
      console.log('Gagal menyimpan task:', error);
    }
  };

  const renderTaskList = () => {
    if (tasks.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Klik + untuk menambahkan tugas pertamamu
          </Text>
        </View>
      );
    }

    if (filteredTasks.length === 0) {
      return (
        <Text style={styles.noTaskText}>
          Tidak ada tugas yang cocok dengan pencarian.
        </Text>
      );
    }

    return (
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onDelete={handleDeleteTask}
            onEdit={() =>
              navigation.navigate(
                'AddTaskScreen' as never,
                { taskToEdit: item } as never,
              )
            }
            onSave={handleSaveTask}
            onPress={() =>
              navigation.navigate('DetailScreen' as never, { task: item } as never)
            }
          />
        )}
        contentContainerStyle={styles.taskList}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Home</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('ProfileTab' as never)}
          >
            <Image source={require('../asset/profile.jpg')} style={styles.profileImg} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Icon name="search" size={24} style={styles.searchIconPlaceholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="search..."
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Text style={styles.allTaskTitle}>All Task</Text>

        {renderTaskList()}

        <TouchableOpacity style={styles.fab} onPress={handleAddTask}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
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
  title: { fontSize: 32, fontWeight: '900', color: '#000' },
  profileIconPlaceholder: { fontSize: 55, color: '#6c63ff' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0EDED',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 48,
    elevation: 1,
  },
  profileImg: {
    width: 60,
    height: 60,
    borderRadius: 50,
    paddingTop: 10
  },
  searchIconPlaceholder: { fontSize: 25, color: '#444', marginRight: 8 },
  searchInput: { flex: 1, fontSize: 16, color: '#333' },
  allTaskTitle: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 10,
    color: '#333',
  },
  taskList: { paddingBottom: 100 },
  emptyContainer: { alignItems: 'center', marginTop: 40 },
  emptyText: {
    fontSize: 15,
    color: '#777',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    borderRadius: 6,
  },
  noTaskText: { textAlign: 'center', marginTop: 20, color: '#888' },
  fab: {
    position: 'absolute',
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
    right: 18,
    bottom: 24,
    backgroundColor: '#6c63ff',
    borderRadius: 31,
    elevation: 6,
  },
  fabText: { fontSize: 34, color: 'white', lineHeight: 34 },
});

export default HomeScreen;
