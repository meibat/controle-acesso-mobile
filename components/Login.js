import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { Button } from 'react-native-paper';
import { useState } from 'react';
import { getUsers } from '../data/UserStorage';

export default function Login({ onLogin }) {

  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  async function handleLogin() {

    const users = await getUsers();
    const user = users.find(
      (item) =>
        item.login.toLowerCase() === login.trim().toLowerCase() &&
        item.password === senha
    );

    if (user) {
      onLogin(user);
    } else {
      Alert.alert(
        'Erro',
        'Login ou senha inválidos.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.paragraph} value={login}
        onChangeText={setLogin} autoCapitalize='none' autoCorrect={false} placeholder='Login'></TextInput>
      <TextInput style={styles.paragraph} value={senha}
        onChangeText={setSenha} secureTextEntry placeholder='Senha'></TextInput>
      <Button mode="text"
        style={styles.Button}
        labelStyle={styles.buttonText} onPress={handleLogin}>Entrar</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width:'100%',
    alignItems: 'flex-start',
    padding: 24,
  },
  paragraph: {
    marginTop: 16,
    width: '100%',
    fontSize: 14,
    color: '#32393b',
    fontWeight: 'bold',
    textAlign: 'start',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    backgroundColor:'#CCC'
  },
  Button: {
    marginTop: 32,
    width: '100%',
    borderRadius: 8,
    marginTop: 32,
    borderColor: '#297acc',
    padding: 8,
    backgroundColor: '#297acc'
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  }
});
