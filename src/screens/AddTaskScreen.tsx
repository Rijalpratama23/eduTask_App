// src/screens/AddTaskScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation, RouteProp, useRoute } from '@react-navigation/native';
import InputField from '../components/inputField';
import PrimaryButton from '../components/PrimaryButton';
import { getTasks, saveTasks } from '../storage/taskStorage';
import { Task } from '../components/TaskCard';
import Icon from 'react-native-vector-icons/Ionicons';

type ParamList = {
  params?: { taskToEdit?: Task };
};

const AddTaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;

  const taskToEdit = route.params?.taskToEdit as Task | undefined;

  const [title, setTitle] = useState(taskToEdit?.title ?? '');
  const [jenisKegiatan, setJenisKegiatan] = useState(taskToEdit?.jenisKegiatan ?? '');
  const [catatan, setCatatan] = useState(taskToEdit?.catatan ?? '');
  const [date, setDate] = useState<string>(taskToEdit?.date ?? '');
  const [time, setTime] = useState<string>(taskToEdit?.time ?? '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setJenisKegiatan(taskToEdit.jenisKegiatan ?? '');
      setCatatan(taskToEdit.catatan ?? '');
      setDate(taskToEdit.date ?? '');
      setTime(taskToEdit.time ?? '');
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
        const updated = tasks.map(t =>
          t.id === taskToEdit.id
            ? {
                ...t,
                title,
                jenisKegiatan,
                catatan,
                date: date || t.date,
                time: time || t.time,
              }
            : t,
        );

        await saveTasks(updated);
      } else {
        const newTask: Task = {
          id: generateId(),
          title: title.trim(),
          jenisKegiatan,
          catatan,
          date: date || new Date().toLocaleDateString(),
          time: time || new Date().toLocaleTimeString().substring(0, 5),
        };

        await saveTasks([newTask, ...tasks]);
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
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back-outline" size={25} style={styles.back} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {taskToEdit ? 'Edit Task' : 'Add Task'}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <InputField
          label="🎓 Nama Kegiatan"
          placeholder="Belajar, Mengaji, dll"
          value={title}
          onChangeText={setTitle}
        />

        <InputField
          label="🧩 Jenis Kegiatan"
          placeholder="Wajib / Tambahan / Lainnya"
          value={jenisKegiatan}
          onChangeText={setJenisKegiatan}
        />

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <InputField
            style={{ flex: 1, width: 150 }}
            label="🗓️ Tanggal"
            placeholder="YYYY-MM-DD"
            value={date}
            onChangeText={setDate}
          />
          <InputField
            style={{ flex: 1, width: 100 }}
            label="⏰ Waktu"
            placeholder="HH:MM"
            value={time}
            onChangeText={setTime}
          />
        </View>

        <InputField
          label="📝 Catatan"
          placeholder="Tambahkan catatan..."
          value={catatan}
          onChangeText={setCatatan}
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
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000' },
});

export default AddTaskScreen;
