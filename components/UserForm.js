import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { getUsers, saveUser } from '../data/UserStorage';
import { validateUserForm } from '../data/UserValidation';

// oneTimeCode impede o iOS de sugerir "senha forte" por cima do que foi digitado.
const passwordProps = {
  autoCapitalize: 'none',
  autoComplete: 'off',
  secureTextEntry: true,
  textContentType: 'oneTimeCode',
};

// Sem `user`, cadastra; com `user`, edita o registro recebido da listagem.
export default function UserForm({ user, onBack, onSaved }) {
  const [nome, setNome] = useState(user?.name ?? '');
  const [login, setLogin] = useState(user?.login ?? '');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);

    try {
      const users = await getUsers();
      const formErrors = validateUserForm({ nome, login, senha, confirmarSenha }, users, user);
      setErrors(formErrors);

      if (Object.keys(formErrors).length === 0) {
        await saveUser({
          ...user,
          name: nome.trim(),
          login: login.trim(),
          password: senha || user?.password,
        });
        onSaved();
      }
    } catch {
      setErrors({ geral: 'Não foi possível salvar. Tente novamente.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Appbar.Header style={styles.navbar}>
        <Appbar.BackAction color="#fff" onPress={onBack} accessibilityLabel="Voltar" />
        <Appbar.Content title={user ? 'Editar Usuário' : 'Novo Usuário'} titleStyle={styles.title} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Field placeholder="Nome" value={nome} onChangeText={setNome} error={errors.nome} />
        <Field
          placeholder="Login"
          value={login}
          onChangeText={setLogin}
          error={errors.login}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Field
          placeholder={user ? 'Nova senha (em branco mantém a atual)' : 'Senha'}
          value={senha}
          onChangeText={setSenha}
          error={errors.senha}
          {...passwordProps}
        />
        <Field
          placeholder="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          error={errors.confirmarSenha}
          {...passwordProps}
        />

        {errors.geral ? <Text style={styles.error}>{errors.geral}</Text> : null}

        {/* mode="contained" anima a sombra e quebra no Paper 4 com este React Native */}
        <Button
          mode="text"
          icon="content-save"
          color="#ffffff"
          style={styles.button}
          labelStyle={styles.buttonText}
          disabled={saving}
          onPress={handleSave}>
          Salvar
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ error, placeholder, ...inputProps }) {
  return (
    <>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholder={placeholder}
        placeholderTextColor="#5f6668"
        accessibilityLabel={placeholder}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </>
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
  form: {
    padding: 24,
  },
  input: {
    marginTop: 16,
    width: '100%',
    fontSize: 14,
    color: '#32393b',
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#CCC',
  },
  inputError: {
    borderColor: '#ff8a80',
  },
  error: {
    color: '#ff8a80',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    marginTop: 32,
    width: '100%',
    borderRadius: 8,
    padding: 8,
    backgroundColor: '#297acc',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
