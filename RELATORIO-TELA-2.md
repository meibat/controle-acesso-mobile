# Tela 2 — Listagem de usuários

## Prévia visual

![Prévia estática da tela 2 — listagem de usuários](assets/tela-2-preview.svg)

Esta é uma prévia estática da interface, feita a partir do componente e do padrão visual da tela 1. Os nomes exibidos são dados ilustrativos; a captura do app rodando poderá ser acrescentada quando as telas forem integradas ao projeto executável.

## Implementação

A tela está em `components/Users.js`. Ela apresenta os usuários salvos em uma lista no padrão visual da tela de login: barra superior `#32393b`, fundo escuro e textos claros. O botão de adicionar chama `onAddUser`; tocar em uma linha chama `onSelectUser(user)`, permitindo abrir a tela de cadastro/edição. O botão de saída é opcional e chama `onLogout`.

Ao montar e sempre que `refreshKey` mudar, a tela recarrega a lista do armazenamento. Assim, quando a tela 3 salvar um cadastro e retornar, a parte 3 pode incrementar essa propriedade e os dados atualizados aparecem sem reiniciar o app. A tela não define rotas: os callbacks deixam a integração com a navegação escolhida pelo grupo.

## Armazenamento compartilhado com a tela 3

`data/UserStorage.js` centraliza as operações AsyncStorage:

- `getUsers()` lê a lista;
- `saveUser(user)` cria ou atualiza um usuário;
- `saveUsers(users)` grava uma lista completa;
- `deleteUser(id)` remove um registro.

Na tela 3, importe `saveUser` para salvar o formulário. Para editar, passe o usuário selecionado pela tela 2 à tela 3 e mantenha seu `id`; `saveUser` substituirá esse registro. Para criar, envie os campos `name` e `login` (e os campos adicionais usados pelo projeto) sem `id`; a função cria um identificador.

Exemplo de ligação na tela 3:

```js
import { saveUser } from '../data/UserStorage';

await saveUser({ id: user?.id, name, login, password });
navigation.goBack();
```

## Integração com a tela 1 e dependência

No componente raiz, após o login válido, renderize `Users` e conecte `onAddUser` e `onSelectUser` à abertura da tela 3; conecte `onLogout` ao retorno para o login. Depois de salvar e retornar da tela 3, incremente `refreshKey` para recarregar a listagem. Esse contrato não exige uma biblioteca de navegação específica; a branch pronta ainda não contém configuração de navegação.

Adicione também ao `package.json` a dependência `@react-native-async-storage/async-storage` (a mesma biblioteca exigida no enunciado). A branch pronta atualmente só lista `react-native-paper`, então essa dependência precisa ser instalada no projeto integrado.

## Arquivos desta parte

- `components/Users.js` — tela 2 e seus callbacks de integração;
- `data/UserStorage.js` — armazenamento comum que a tela 3 pode reutilizar;
- `RELATORIO-TELA-2.md` — orientações para a parte 3 e pontos de integração.
