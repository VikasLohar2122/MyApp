import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
export default RegisterScreen = () => {
    const [name, setName] = useState('');

    const onPressButton = () => {
        Alert.alert('Hello!', `Welcome ${name || 'Guest'} 👋`);

        return (
            <View style={styles.container}>
                <Text style={styles.welcomeTitle}>Welcome to</Text>
                <Text style={styles.registerTitle}>Register</Text>
                <TextInput

                    style={styles.emailInput}
                    placeholder="Enter email here..."
                    value={name}
                    onChangeText={setName}
                />
                <TextInput
                    style={styles.passwordInput}
                    placeholder="Enter password here..."
                    value={name}
                    onChangeText={setName}
                />
                <TouchableOpacity style={{ backgroundColor: '#4f8bcc', padding: 15, borderRadius: 12 }} onPress={onPressButton}>
                    <Text style={styles.buttonText}>Register</Text>
                </TouchableOpacity>
            </View>
        );
    };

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
        registerTitle: {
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
    }
    );
}

