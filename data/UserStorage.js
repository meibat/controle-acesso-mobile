import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@controle-acesso/users';

// Na primeira abertura, grava os usuários iniciais para que alguém consiga entrar.
export async function seedUsers(initialUsers) {
  const storedUsers = await AsyncStorage.getItem(USERS_KEY);
  if (storedUsers === null) {
    await saveUsers(initialUsers);
  }
}

export async function getUsers() {
  const storedUsers = await AsyncStorage.getItem(USERS_KEY);
  return storedUsers ? JSON.parse(storedUsers) : [];
}

export async function saveUsers(users) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function saveUser(user) {
  const users = await getUsers();
  const existingIndex = users.findIndex((item) => item.id === user.id);

  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push({ ...user, id: user.id ?? createUserId() });
  }

  await saveUsers(users);
  return users;
}

export async function deleteUser(userId) {
  const users = await getUsers();
  const updatedUsers = users.filter((user) => user.id !== userId);
  await saveUsers(updatedUsers);
  return updatedUsers;
}

function createUserId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
