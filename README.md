# Projeto Playwright WEB

Projeto de automação de testes web com Playwright e JavaScript. A suíte cobre os fluxos de login, seleção de produtos e checkout em uma aplicação web de demonstração.

## Tecnologias

- [Node.js](https://nodejs.org/)
- [Playwright](https://playwright.dev/)
- JavaScript
- dotenv

## Estrutura do projeto

```text
.
├── fixtures/               # Dados de teste e fixtures das Page Objects
├── locators/               # Locators das páginas
├── pages/                  # Page Objects do projeto
├── tests/
│   ├── checkout/           # Cenários de seleção de produto e checkout
│   └── login/              # Cenário de autenticação
├── utils/                  # Utilitários e geradores de dados
├── .env.example            # Modelo das variáveis de ambiente
├── playwright.config.js    # Configuração do Playwright
└── package.json
```

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/josemaciel892/Projeto_Playwright_WEB.git
cd Projeto_Playwright_WEB
npm install
```

Instale os navegadores utilizados pelo Playwright:

```bash
npx playwright install
```

Para instalar apenas os navegadores principais e suas dependências no Linux:

```bash
npx playwright install --with-deps
```

## Configuração

Crie o arquivo `.env` na raiz do projeto a partir do modelo:

```bash
cp .env.example .env
```

Informe as credenciais válidas:

```dotenv
USUARIO_EMAIL=seu-email@example.com
USUARIO_SENHA=sua-senha
```

O arquivo `.env` é carregado automaticamente pelo `playwright.config.js`.

## Executando os testes

Execute toda a suíte:

```bash
npx playwright test
```

Execute um navegador específico:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Execute uma suíte específica:

```bash
npx playwright test tests/login
npx playwright test tests/checkout
```

Execute em modo interativo:

```bash
npx playwright test --ui
```

Execute com o Playwright Inspector:

```bash
npx playwright test --debug
```

## Cenários automatizados

### Login

- Login com sucesso

### Checkout

- Seleção e adição de produto ao carrinho
- Preenchimento dos dados de cobrança
- Seleção do método de pagamento
- Finalização e validação do pedido

## Arquitetura dos testes

O projeto utiliza o padrão Page Object para separar a interação com a interface da definição dos cenários.

- `pages/`: encapsula ações das páginas Login e Checkout.
- `locators/`: concentra os seletores dos elementos.
- `fixtures/`: disponibiliza dados e instancia as Page Objects em cada teste.
- `utils/`: contém funções auxiliares para geração de dados aleatórios.
- `tests/`: contém os cenários executados pelo Playwright.

## Relatórios e evidências

A configuração atual gera:

- relatório HTML;
- vídeo de todos os testes;
- screenshots somente nos testes que falharem;
- trace na primeira repetição de um teste com falha.

Visualize o relatório HTML após a execução:

```bash
npx playwright show-report
```

## Configuração dos navegadores

Os testes são configurados para os seguintes projetos:

- Chromium — Desktop Chrome
- Firefox — Desktop Firefox
- WebKit — Desktop Safari

Em ambiente de CI, o projeto executa os testes de forma não paralela, com até uma tentativa adicional por falha e um máximo de 2 novas tentativas.

## Contribuição

1. Crie uma branch a partir da branch `main`.
2. Faça suas alterações e adicione ou ajuste os testes.
3. Execute a suíte completa antes de abrir um Pull Request.
4. Abra o Pull Request descrevendo o cenário ou alteração realizada.
