// src/screens/ProfileScreen.tsx
import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSavedTasks } from '../storage/taskStorage';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [darkMode, setDarkMode] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  // 🔹 Fungsi untuk memuat jumlah konten tersimpan
  const loadSavedCount = async () => {
    try {
      const savedTasks = await getSavedTasks();
      if (Array.isArray(savedTasks)) {
        setSavedCount(savedTasks.length);
      } else {
        setSavedCount(0);
      }
    } catch (error) {
      console.error('Gagal memuat saved tasks:', error);
      setSavedCount(0);
    }
  };

  // 🔹 Fungsi untuk logout
  const handleLogout = async () => {
    try {
      // (Opsional) Hapus data login / token jika kamu menyimpannya
      // await AsyncStorage.removeItem('@user_token');

      // 🔹 Reset navigation agar user tidak bisa kembali dengan tombol Back
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }], // ⚠️ pastikan 'Login' sama dengan nama route di AppNavigations
      });
    } catch (error) {
      console.error('Logout error:', error);
      navigation.navigate('Login' as never);
    }
  };

  // 🔹 Reload setiap kali halaman difokuskan
  useFocusEffect(
    useCallback(() => {
      loadSavedCount();
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('HomeTab' as never)}
        >
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.containerTitle}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </View>

      {/* Avatar */}
      <View style={styles.profileSection}>
        <View style={styles.avatarCircle}>
          <Image source={require('../asset/profile.jpg')} style={styles.poto} />
        </View>
        <Text style={styles.name}>Rijal Pratama</Text>
        <Text style={styles.email}>rijalpratama216@gmail.com</Text>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Konten Disimpan */}
      <TouchableOpacity
        style={styles.savedBox}
        onPress={() => navigation.navigate('SavedTab' as never)}
      >
        <View style={styles.savedContent}>
          <Icon name="folder-open-outline" size={30} color="#000" />
          <View>
            <Text style={styles.savedTitle}>Konten Disimpan</Text>
            <Text style={styles.savedSubtitle}>{savedCount} item/task</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Pengaturan */}
      <View style={styles.settingsBox}>
        <Text style={styles.sectionTitle}>Pengaturan</Text>

        {/* Dark Mode */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Icon name="moon-outline" size={22} color="#000" />
            <Text style={styles.settingText}>Dark Mode</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={() => setDarkMode(!darkMode)}
          />
        </View>

        {/* Tentang Aplikasi */}
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => navigation.navigate('About' as never)} // ✅ Tambahkan fungsi navigasi
        >
          <View style={styles.settingLeft}>
            <Icon name="information-circle-outline" size={22} color="#000" />
            <Text style={styles.settingText}>Tentang Aplikasi</Text>
          </View>
          <Icon name="chevron-forward" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Tombol Keluar */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

// 🔹 Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B7DDFF',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingTop: 50,
  },
  containerTitle: {
    flex: 1,
    alignItems: 'center',
  },
  poto: {
    width: 90,
    height: 90,
    borderRadius: 50
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    marginLeft: -24
  },
  profileSection: {
    alignItems: 'center',
    marginVertical: 40,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: '#E5EEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  email: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  editButton: {
    backgroundColor: '#C5FF57',
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  editButtonText: {
    fontWeight: '600',
    color: '#000',
  },
  savedBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  savedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  savedTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  savedSubtitle: {
    fontSize: 12,
    color: '#555',
  },
  settingsBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingText: {
    fontSize: 14,
    color: '#000',
  },
  logoutButton: {
    backgroundColor: '#FF5A5A',
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: 20,
  },
  logoutText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
