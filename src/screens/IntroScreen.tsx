import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import LinearGradient from 'react-native-linear-gradient';



const IntroScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Image source={require('../asset/Logo.png')} style={styles.img} />
      </View>
      <View style={styles.box}>
        <Image source={require('../asset/animeBg.png')} style={styles.animeBg} />
      </View>
      <Text style={styles.title}>Welcome to EduTask!</Text>
      <Text style={styles.subtitle}>Tetap Teratur, Tetap Terdepan</Text>
      <Text style={styles.paragraf}>
        Tingkatkan produktivitas Anda dengan aplikasi daftar tugas intuitif
        kami. Untuk Mengelola tugas pembelajaran Anda atau tugas Individu,
        aplikasi kami membantu Anda tetap fokus dengan pengingat cerdas.
      </Text>
      <PrimaryButton
        title="Get Started"
        onPress={() => navigation.navigate('Login')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 23,
    fontWeight: 900,
    color: '#905CFD',
    marginBottom: 10,
  },
  box: {
    flexDirection: 'column',
    width: 350,
    justifyContent: 'center',
    margin: 25
  },
  img: {
    height: 100,
    width: 'auto',
  },
  animeBg: {
    height: 250,
    width: 320
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  paragraf: {
    textAlign: 'center',
  },
});

export default IntroScreen;
