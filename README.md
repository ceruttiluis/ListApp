# 📋 ListApp

Aplicativo mobile desenvolvido com **React Native + Expo** para o Trabalho Prático de Desenvolvimento Mobile.

---

## 📱 Funcionalidades

### Tela de Login
- Campos de usuário e senha com foco animado
- Validação de campos vazios
- Mensagem de erro com animação de shake
- Persistência de sessão via AsyncStorage (mantém login ao reabrir o app)
- **Credenciais de demo:** usuário `admin` / senha `123`

### Tela de Dashboard
- Campo de input + botão para adicionar itens
- Lista dinâmica com `FlatList`
- Cada item possui **ID único** gerado automaticamente
- **Avatar colorido** com iniciais do item
- Remoção individual de itens com animação
- Botão "Limpar tudo" com confirmação
- Contador de itens em tempo real
- Persistência dos itens via AsyncStorage
- Logout com confirmação

### Diferenciais implementados
- ✅ Validação de campos (não permite campos ou login vazios)
- ✅ Estilização personalizada (dark theme + accent roxo)
- ✅ Persistência de dados com AsyncStorage
- ✅ Logout
- ✅ Animações (entrada de tela, shake no erro, entrada/saída de itens)

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js LTS](https://nodejs.org/) instalado
- [Expo CLI](https://docs.expo.dev/get-started/installation/) ou `npx` disponível
- Para mobile: app **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Instalação

```bash
# Clone o repositório
git clone <URL_DO_REPOSITORIO>
cd ListApp

# Instale as dependências
npm install
```

### Execução

```bash
# Rodar no navegador (web) — recomendado para testes rápidos no PC
npm run web

# Rodar no celular via Expo Go (escanear QR code)
npx expo start

# Rodar no emulador Android
npm run android

# Rodar no simulador iOS (somente macOS)
npm run ios
```

---

## 🗂️ Estrutura do Projeto

```
ListApp/
├── App.js                        # Entrada principal, navegação
├── app.json                      # Configurações do Expo
├── src/
│   ├── context/
│   │   └── AuthContext.js        # Contexto de autenticação global
│   ├── screens/
│   │   ├── LoginScreen.js        # Tela de login
│   │   └── DashboardScreen.js    # Tela de dashboard com lista
│   ├── components/
│   │   └── ListItem.js           # Componente de item da lista
│   └── utils/
│       └── theme.js              # Cores, espaçamentos, bordas
└── assets/                       # Ícones e splash screen
```

---

## 🧰 Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| React Native + Expo | Framework principal |
| React Navigation (Native Stack) | Navegação entre telas |
| AsyncStorage | Persistência de dados |
| React Context API | Gerenciamento de estado global (auth) |
| useState / useEffect / useRef | Estado local e animações |
| Animated API | Animações nativas |
| FlatList | Renderização eficiente da lista |

---

## 🎨 Design

- **Tema:** Dark mode com accent roxo (`#6C63FF`)
- **Paleta:** Fundo `#0D0D0F`, superfícies `#18181C`, texto `#F0EFF8`
- **Animações:** Entrada de tela (fade + slide), shake em erro, entrada/saída de itens na lista

---

## 📸 Telas

| Login | Dashboard | Lista com itens |
|---|---|---|
| Tela de login com campos animados e hint de credenciais | Dashboard vazio com contador | Lista populada com avatares coloridos e botão de remoção |

---

## 👤 Credenciais de Acesso

```
Usuário: admin
Senha:   123
```
