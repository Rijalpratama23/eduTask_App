import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

interface Task {
  id: string;
  title: string;
  category?: string;
  date?: string;
  time?: string;
  notes?: string;
}

const DetailScreen = () => {
  // ✅ Akses route dan navigation
  const route = useRoute<RouteProp<{ DetailScreen: { task: Task } }, 'DetailScreen'>>();
  const { task } = route.params;
  const navigation = useNavigation();

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        // Gunakan kata kunci sesuai judul kegiatan
        const query = encodeURIComponent(task.title);
        const imageUrl = `https://loremflickr.com/640/480/${query}`;
        setImageUrl(imageUrl);
      } catch (error) {
        console.error('Gagal ambil gambar:', error);
        setImageUrl('https://via.placeholder.com/300x200.png?text=Error');
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
  }, [task.title]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* 🔙 Tombol Kembali */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back-outline" size={26} color="#000" />
      </TouchableOpacity>

      <Text style={styles.title}>Detail Tugas</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <Image
          source={{
            uri: imageUrl || 'https://via.placeholder.com/300x200.png?text=Image',
          }}
          style={styles.image}
        />
      )}

      <View style={styles.infoBox}>
        <Text style={styles.label}>
          Nama Kegiatan: <Text style={styles.value}>{task.title}</Text>
        </Text>
        <Text style={styles.label}>
          Jenis Kegiatan: <Text style={styles.value}>{task.category || '-'}</Text>
        </Text>
        <Text style={styles.label}>
          Tanggal Berakhir: <Text style={styles.value}>{task.date || '-'}</Text>
        </Text>
        <Text style={styles.label}>
          Jam: <Text style={styles.value}>{task.time || '-'}</Text>
        </Text>
        <Text style={styles.label}>
          Catatan: <Text style={styles.value}>{task.notes || '-'}</Text>
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#cde9ff',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 20
  },
  backText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 4,
    marginTop:  20
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  image: { width: 280, height: 180, borderRadius: 10, marginBottom: 20 },
  infoBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    elevation: 3,
  },
  label: { fontWeight: '600', fontSize: 16, marginBottom: 5, color: '#444' },
  value: { fontWeight: '400', color: '#000' },
});

export default DetailScreen;
