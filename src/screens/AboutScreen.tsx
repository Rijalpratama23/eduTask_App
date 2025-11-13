import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const AboutScreen = ({ navigation }: any) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tentang Aplikasi</Text>
        <View style={{ width: 24 }} /> {/* spacer kanan */}
      </View>

      <View style={styles.containerContent}>
        <View style={styles.logoContainer}>
          <Image source={require('../asset/Logo.png')} style={styles.logo} />
        </View>

        {/* Deskripsi */}
        <View style={styles.card}>
          <Text style={styles.description}>
            Aplikasi ini membantu pengguna untuk mencatat semua tugas ataupun
            hal-hal penting yang ingin dilakukan. Melalui pencatatan ini, dapat
            membantu produktivitas pengguna.
          </Text>
        </View>

        {/* Versi dan Pengembang */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Versi</Text>
            <Text style={styles.infoValue}>: 1.0.0</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pengembang</Text>
            <Text style={styles.infoValue}>: Rijal Pratama</Text>
          </View>
        </View>
      </View>
      {/* Logo & Nama Aplikasi */}
    </ScrollView>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#B7DDFF',
    paddingHorizontal: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#000',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'center',
  },
  containerContent: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 700
  },
  logo: {
    height: 200,
    width: 500,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#A8C6FF',
    padding: 16,
    width: '100%',
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: '#000',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#A8C6FF',
    padding: 16,
    width: '100%',
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginVertical: 4,
  },
  infoLabel: {
    fontWeight: '700',
    fontSize: 14,
    color: '#000',
    width: 100,
  },
  infoValue: {
    fontSize: 14,
    color: '#000',
  },
});
