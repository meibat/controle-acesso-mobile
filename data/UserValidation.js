// Regras do formulário de usuário. Cada função devolve a mensagem de erro
// ou null quando o valor é válido.

const MIN_PASSWORD_LENGTH = 6;

export function validatePassword(senha) {
  return senha.length < MIN_PASSWORD_LENGTH
    ? `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
    : null;
}

export function validateUserForm({ nome, login, senha, confirmarSenha }, users, currentUser) {
  const errors = {};
  const normalizedLogin = login.trim().toLowerCase();

  if (!nome.trim()) {
    errors.nome = 'Informe o nome.';
  }

  if (!normalizedLogin) {
    errors.login = 'Informe o login.';
  } else if (
    users.some(
      (item) => item.id !== currentUser?.id && item.login.toLowerCase() === normalizedLogin
    )
  ) {
    errors.login = 'Este login já está em uso.';
  }

  // Na edição, as duas senhas em branco significam "manter a senha atual".
  const keepPassword = Boolean(currentUser) && !senha && !confirmarSenha;

  if (!keepPassword) {
    const passwordError = senha ? validatePassword(senha) : 'Informe a senha.';

    if (passwordError) {
      errors.senha = passwordError;
    }
    if (senha !== confirmarSenha) {
      errors.confirmarSenha = 'As senhas não conferem.';
    }
  }

  return errors;
}
