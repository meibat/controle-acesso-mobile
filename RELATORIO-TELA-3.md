# Tela 3 — Cadastro e edição de usuário, com as três telas integradas

<img src="assets/tela-3-novo-usuario.png" alt="Tela Novo Usuário no simulador de iPhone" width="260">

## Como rodar

```bash
npm install
npx expo start
```

Na primeira abertura, o app grava dois usuários: `admin` / `123456` e `mei` / `123`.

## O que o app faz

1. **Acesso:** confere login e senha nos usuários salvos no aparelho.
2. **Usuários:** lista os cadastrados. O ícone de adicionar abre o cadastro, tocar em um usuário abre a edição e o ícone de saída volta ao login.
3. **Novo Usuário / Editar Usuário:** valida, salva e volta para a lista já atualizada.

| Conceito | Onde está |
|---|---|
| Componentes | `Login`, `Users`, `UserForm` |
| Estado | `useState` nos campos, nos erros e na tela atual |
| Eventos | `onPress`, `onChangeText` e os callbacks entre telas |
| Navegação | estado `screen` em `App.js` |
| Armazenamento local | AsyncStorage, em `data/UserStorage.js` |

## Decisões

| Decisão | Motivo | Custo |
|---|---|---|
| Um só formulário para cadastro e edição | O `saveUser` já cria ou atualiza conforme o `id` | O título e o campo de senha mudam conforme o modo |
| Navegação por estado, sem biblioteca | São três telas, e a listagem já usava callbacks | Sem animação de transição; o voltar do Android é tratado em `App.js` |
| Login lê do AsyncStorage | Com a lista fixa, quem fosse cadastrado não conseguiria entrar | O app precisa gravar usuários iniciais (`seedUsers`) |
| Senha nova com 6 caracteres ou mais | Regra simples de entender e demonstrar | Não exige letras e números |
| Na edição, senha em branco mantém a atual | Permite corrigir o nome sem redigitar a senha | Nenhum relevante |
| Login não diferencia maiúsculas | Evita `admin` e `ADMIN` como pessoas diferentes | Nenhum relevante |

## O que mudou nas telas 1 e 2

- **`App.js` e `components/Login.js`:** o título ficava sob a barra de status do iPhone e agora usa o mesmo cabeçalho da listagem. O login válido abre a lista em vez de mostrar um alerta.
- **Botão Entrar:** usa `mode="text"` com fundo azul. O `mode="contained"` do React Native Paper 4.9.2 gera erro de animação (`shadowOffset`) nesta versão do React Native.
- **`data/UserStorage.js`:** ganhou a função `seedUsers`. As demais não mudaram.
- **`components/Users.js`:** não mudou. A propriedade `refreshKey` não foi necessária, porque a lista é montada de novo ao voltar do formulário.
- **`package.json`:** ganhou `@react-native-async-storage/async-storage` 2.2.0.

## Riscos e limitações

- **Senhas em texto puro no aparelho.** Aceitável neste trabalho acadêmico. Em produção, a autenticação ficaria em um servidor, com hash de senha.
- **Sem níveis de permissão.** Qualquer usuário logado pode editar os outros.
- **A sessão não é mantida.** Ao fechar o app, é preciso entrar de novo. Os cadastros permanecem.
- **Sem exclusão na interface.** O enunciado não pede. A função `deleteUser` já existe.
- **React Native Paper 4.9.2 é uma versão antiga.** Funciona nas três telas, mas vale atualizar se o app continuar.

## Testes

**Simulador de iPhone 18 Pro (iOS 27), com Expo Go:** login, cadastro, login repetido, senha curta, senhas diferentes, edição mantendo a senha, logout e permanência dos dados depois de fechar o app.

**Android:** o pacote compila, mas o app **não foi executado**. Falta conferir o botão voltar.
