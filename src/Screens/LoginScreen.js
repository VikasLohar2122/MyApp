import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState('');

  const onPressButton = () => {
    navigation.navigate('RegisterScreen');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.welcomeTitle}>Welcome Back!</Text>

      <Text style={styles.loginTitle}>Login to access to you account!</Text>

      {/* <Text style={styles.label}>Enter your name:</Text> */}

      <TextInput
        style={styles.emailInput}
        placeholder="Enter email here..."
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.passwordInput}
        placeholder="Enter password here..."
        value={password}
        onChangeText={setName}
      />
      
      {/* <Button style={styles.button}>"Login"</Button> */}

      {/* <Button title="Say Hello" onPress={onPressButton} /> */}

      <TouchableOpacity style={{backgroundColor: '#4f8bcc', padding: 15, borderRadius: 12}} onPress={onPressButton}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'left',
  },
  loginTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'left',
  },
  emailInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 12,
  },
  passwordInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});
