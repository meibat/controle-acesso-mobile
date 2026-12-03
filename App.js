import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';

// You can import supported modules from npm
import { Appbar, Card } from 'react-native-paper';

// or any files within the Snack
import Login from './components/Login';
import Users from './components/Users';
import UserForm from './components/UserForm';
import { mockUsers } from './data/MockUsers';
import { seedUsers } from './data/UserStorage';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [selectedUser, setSelectedUser] = useState(null);
  const [ready, setReady] = useState(false);

  // O login só aparece depois que os usuários iniciais estiverem gravados.
  useEffect(() => {
    seedUsers(mockUsers).finally(() => setReady(true));
  }, []);

  // Botão voltar do Android: do formulário volta à listagem; nas demais, sai do app.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen !== 'form') {
        return false;
      }
      setScreen('users');
      return true;
    });
    return () => subscription.remove();
  }, [screen]);

  function openForm(user) {
    setSelectedUser(user);
    setScreen('form');
  }

  if (screen === 'users') {
    return (
      <Users
        onAddUser={() => openForm(null)}
        onSelectUser={openForm}
        onLogout={() => setScreen('login')}
      />
    );
  }

  if (screen === 'form') {
    return (
      <UserForm
        user={selectedUser}
        onBack={() => setScreen('users')}
        onSaved={() => setScreen('users')}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.navbar}>
        <Appbar.Content title="Controle de Acesso" titleStyle={styles.title} />
      </Appbar.Header>
      <Card style={styles.card}>
        {ready ? <Login onLogin={() => setScreen('users')} /> : null}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 0,
  },
  navbar: {
    backgroundColor: '#32393b',
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  card: {
    height: '100%',
    width:'100%',
    padding: 24,
    backgroundColor:'#505556'
  }
});

