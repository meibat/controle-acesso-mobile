import { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Appbar, List } from 'react-native-paper';
import { getUsers } from '../data/UserStorage';

export default function Users({ onAddUser, onLogout, onSelectUser, refreshKey }) {
  const [users, setUsers] = useState([]);

  const loadUsers = useCallback(async () => {
    setUsers(await getUsers());
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers, refreshKey]);

  const renderUser = ({ item }) => (
    <List.Item
      title={item.name}
      description={item.login}
      titleStyle={styles.userName}
      descriptionStyle={styles.userLogin}
      onPress={() => onSelectUser?.(item)}
      right={(props) => <List.Icon {...props} icon="chevron-right" color="#bdbdbd" />}
      style={styles.userItem}
    />
  );

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.navbar}>
        {onLogout ? <Appbar.Action icon="logout" color="#fff" onPress={onLogout} /> : null}
        <Appbar.Content title="Usuários" titleStyle={styles.title} />
        <Appbar.Action icon="account-plus" color="#fff" onPress={onAddUser} />
      </Appbar.Header>

      {users.length === 0 ? (
        <Text style={styles.emptyMessage}>Nenhum usuário cadastrado.</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderUser}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#303030',
  },
  navbar: {
    backgroundColor: '#32393b',
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 16,
  },
  userItem: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#555555',
  },
  userName: {
    color: '#ffffff',
    fontSize: 16,
  },
  userLogin: {
    color: '#bdbdbd',
    fontSize: 12,
  },
  emptyMessage: {
    color: '#bdbdbd',
    fontSize: 14,
    padding: 24,
  },
});
