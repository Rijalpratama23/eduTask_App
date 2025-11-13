import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  Alert, // ✅ Tambahkan ini!
} from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import Icon from 'react-native-vector-icons/Ionicons';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  // 🔹 Fungsi validasi sebelum login
  const handleLogin = () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Peringatan', 'Semua kolom harus diisi!');
      return;
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Peringatan', 'Format email tidak valid!');
      return;
    }

    // Pastikan password dan confirm password sama
    if (password !== confirmPassword) {
      Alert.alert('Peringatan', 'Password dan konfirmasi tidak cocok!');
      return;
    }

    // ✅ Jika semua valid → lanjut ke halaman utama
    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      <View style={styles.containerContent}>
        <View style={styles.box}>
          <Image source={require('../asset/Logo.png')} style={styles.img} />
        </View>

        {/* EMAIL */}
        <View style={styles.content}>
          <View style={styles.title}>
            <Icon name="person-outline" size={28} color="#905CFD" />
            <Text style={styles.txt}>Email</Text>
          </View>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.content}>
          <View style={styles.title}>
            <Icon name="lock-closed-outline" size={28} color="#905CFD" />
            <Text style={styles.txt}>Password</Text>
          </View>
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!passwordVisible}
              style={[styles.input, { flex: 1, marginVertical: 0 }]}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
              style={styles.eyeIcon}
            >
              <Icon
                name={passwordVisible ? 'eye-outline' : 'eye-off-outline'}
                size={24}
                color="#905CFD"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* CONFIRM PASSWORD */}
        <View style={styles.content}>
          <View style={styles.title}>
            <Icon name="lock-closed-outline" size={28} color="#905CFD" />
            <Text style={styles.txt}>Confirm Your Password</Text>
          </View>
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!confirmVisible}
              style={[styles.input, { flex: 1, marginVertical: 0 }]}
            />
            <TouchableOpacity
              onPress={() => setConfirmVisible(!confirmVisible)}
              style={styles.eyeIcon}
            >
              <Icon
                name={confirmVisible ? 'eye-outline' : 'eye-off-outline'}
                size={24}
                color="#905CFD"
              />
            </TouchableOpacity>
          </View>
        </View>

        <PrimaryButton title="Login" onPress={handleLogin} />
      </View>

      {/* Bagian bawah (Sign Up dan Sosmed) */}
      <View style={styles.setAccount}>
        <Text style={styles.text}>
          DON'T HAVE AN ACCOUNT?{' '}
          <TouchableOpacity>
            <Text style={styles.up}>SIGN UP</Text>
          </TouchableOpacity>
        </Text>
        <Text style={styles.or}>OR</Text>
        <Text style={styles.text}>CONTINUE WITH</Text>
      </View>

      <View style={styles.containerSosmed}>
        <View style={styles.contentSosmed}>
          <TouchableOpacity>
            <Image source={require('../asset/google.png')} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={require('../asset/facebook.png')} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={require('../asset/instagram.png')} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={require('../asset/twitter.png')} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingHorizontal: 20 },
  containerContent: { flexDirection: 'column' },
  title: { flexDirection: 'row' },
  content: { marginVertical: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 15,
    marginVertical: 6,
    color: '#000',
    backgroundColor: '#DBDDFD',
  },
  txt: {
    flexDirection: 'row',
    marginTop: 5,
    marginLeft: 6,
    fontSize: 15,
    fontWeight: '800',
    color: '#905CFD',
  },
  box: { flexDirection: 'column', width: 350, justifyContent: 'center', marginBottom: 10 },
  siUp: { alignContent: 'center' },
  setAccount: { marginVertical: 20 },
  img: { height: 100, width: 'auto' },
  text: { flexDirection: 'row', alignItems: 'center', textAlign: 'center' },
  up: { fontWeight: '900', fontSize: 12 },
  or: { textAlign: 'center', marginVertical: 10 },
  containerSosmed: { marginVertical: 8 },
  contentSosmed: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
  icon: { width: 40, height: 40 },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    backgroundColor: '#DBDDFD',
    paddingHorizontal: 10,
  },
  eyeIcon: { paddingHorizontal: 5 },
});

export default LoginScreen;
