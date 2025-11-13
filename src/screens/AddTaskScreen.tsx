// src/screens/AddTaskScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import { useNavigation, RouteProp, useRoute } from '@react-navigation/native';
import InputField from '../components/inputField';
import PrimaryButton from '../components/PrimaryButton';
import { getTasks, saveTasks } from '../storage/taskStorage';
import { Task } from '../components/TaskCard';

type ParamList = {
  params?: { taskToEdit?: Task };
};

const AddTaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<
    RouteProp<Record<string, object | undefined>, string>
  >() as unknown as ParamList;
  const taskToEdit = (route.params && (route.params as any).taskToEdit) as
    | Task
    | undefined;

  const [title, setTitle] = useState(taskToEdit?.title ?? '');
  const [category, setCategory] = useState<string>(
    taskToEdit ? 'Work' : 'Work',
  );
  const [notes, setNotes] = useState(taskToEdit?.date ?? '');
  const [time, setTime] = useState<string>(taskToEdit?.time ?? '');
  const [date, setDate] = useState<string>(taskToEdit?.date ?? '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setTime(taskToEdit.time);
      setDate(taskToEdit.date);
    }
  }, [taskToEdit]);

  const generateId = () => Date.now().toString();

  const handleSaveTask = async () => {
    if (!title.trim()) {
      alert('Judul Tugas harus diisi!');
      return;
    }

    setLoading(true);
    try {
      const current = await getTasks();
      const tasks = Array.isArray(current) ? current : [];

      if (taskToEdit) {
        // update
        const updated = tasks.map(t =>
          t.id === taskToEdit.id
            ? { ...t, title, time: time || t.time, date: date || t.date }
            : t,
        );
        await saveTasks(updated);
      } else {
        const newTask: Task = {
          id: generateId(),
          title: title.trim(),
          time: time || new Date().toLocaleTimeString().substring(0, 5),
          date: date || new Date().toLocaleDateString(),
        };
        const newTasks = [newTask, ...tasks];
        await saveTasks(newTasks);
      }

      navigation.goBack();
    } catch (e) {
      console.error('save task error', e);
      alert('Gagal menyimpan tugas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {taskToEdit ? 'Edit Task' : 'Add Task'}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <InputField
          label="🎓 New Task"
          placeholder="Finish next chapter"
          value={title}
          onChangeText={setTitle}
        />
        <InputField
          label="🧑🏻‍💻 Category"
          placeholder="Work / Study / Personal"
          value={category}
          onChangeText={setCategory}
        />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <InputField
            style={{ flex: 1 }}
            label="🗓️ Date (optional)"
            placeholder="YYYY-MM-DD"
            value={date}
            onChangeText={setDate}
          />
          <InputField
            style={{ flex: 1 }}
            label="⏰ Time (optional)"
            placeholder="HH:MM"
            value={time}
            onChangeText={setTime}
          />
        </View>
        <InputField
          label="📝 Notes"
          placeholder="Add notes..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
          style={{ height: 110 }}
        />

        <PrimaryButton
          title={taskToEdit ? 'Update' : 'Simpan'}
          onPress={handleSaveTask}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#B7DDFF', paddingTop: 30 },
  container: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  backIcon: { fontSize: 26, fontWeight: '700', color: '#000' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000' },
});

export default AddTaskScreen;
