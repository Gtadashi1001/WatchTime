# WatchTime

## 📱 Sobre o Projeto

WatchTime é uma aplicação móvel desenvolvida com Ionic/Angular que oferece uma experiência única para os usuários visualizarem e interagirem com uma loja virtual de roupas temáticas. O aplicativo conta com um sistema de autenticação, catálogo de produtos e interface amigável.

## 🚀 Tecnologias Utilizadas

- [Ionic 6](https://ionicframework.com/)
- [Angular 14](https://angular.io/)
- [TypeScript](https://www.typescriptlang.org/)
- [Firebase](https://firebase.google.com/) para autenticação e banco de dados
- [Capacitor](https://capacitorjs.com/) para recursos nativos

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) (geralmente vem com o Node.js)
- [Git](https://git-scm.com/)
- [Ionic CLI](https://ionicframework.com/docs/cli)

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/WatchTime.git
cd WatchTime
```

2. Instale as dependências:
```bash
npm install
```

3. Instale o Ionic CLI globalmente (caso ainda não tenha):
```bash
npm install -g @ionic/cli
```

## ⚙️ Configuração

1. Configure o Firebase:
   - Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
   - Copie as credenciais do seu projeto Firebase
   - Atualize o arquivo `src/environments/environment.ts` com suas credenciais

## 🎮 Executando o Projeto

### Desenvolvimento local

Para executar o projeto em modo de desenvolvimento:

```bash
ionic serve
```

O aplicativo será aberto em seu navegador padrão no endereço `http://localhost:8100/`

### Build para Produção

Para gerar uma versão de produção:

```bash
ionic build --prod
```

### Build para Android

1. Adicione a plataforma Android:
```bash
ionic capacitor add android
```

2. Gere o build:
```bash
ionic capacitor build android
```

### Build para iOS

1. Adicione a plataforma iOS:
```bash
ionic capacitor add ios
```

2. Gere o build:
```bash
ionic capacitor build ios
```

## 📱 Funcionalidades

- **Autenticação**: Sistema completo de login e cadastro de usuários
- **Catálogo**: Visualização de roupas temáticas
- **Navegação**: Interface intuitiva com tabs e menus
- **Perfil**: Gerenciamento de informações do usuário
- **Responsividade**: Layout adaptável para diferentes tamanhos de tela

## 🔄 Estrutura do Projeto

```
src/
├── app/
│   ├── bem-vindo/       # Página de boas-vindas
│   ├── cadastro/        # Página de cadastro
│   ├── home/           # Página inicial
│   ├── login/          # Página de login
│   ├── model/          # Modelos e interfaces
│   ├── roupas/         # Componentes de roupas
│   ├── services/       # Serviços da aplicação
│   ├── sobre/          # Página sobre
│   └── tabs/           # Navegação por tabs
├── assets/            # Imagens e recursos
├── environments/      # Configurações de ambiente
└── theme/            # Estilos globais
```

## 🧪 Testes

Para executar os testes unitários:

```bash
ng test
```

Para executar os testes end-to-end:

```bash
ng e2e
```

## 📝 Desenvolvimento

Para contribuir com o projeto:

1. Crie uma branch para sua feature
```bash
git checkout -b feature/nome-da-feature
```

2. Faça commit das suas alterações
```bash
git commit -m 'Adiciona nova feature'
```

3. Faça push para a branch
```bash
git push origin feature/nome-da-feature
```

## ⚠️ Versão

- Versão atual: 0.0.1

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

## 🙏 Agradecimentos

* Ionic Framework
* Angular Team
* Firebase
