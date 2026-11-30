# Projeto Playwright WEB

![Playwright](https://img.shields.io/badge/Playwright-Testes%20E2E-45ba4b?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-100%25-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)

Projeto de automação de testes web com Playwright e JavaScript. A suíte cobre os fluxos de login, seleção de produtos e checkout em uma aplicação web de demonstração.

## 📋 Sobre o projeto

A aplicação demonstra uma estrutura organizada com os seguintes conceitos:

- Testes E2E com Playwright;
- Padrão Page Object Model;
- Locators centralizados;
- Dados reutilizáveis em fixtures;
- Fixture customizada para disponibilizar as páginas nos testes;
- Execução em Chromium, Firefox e WebKit;
- Geração de relatório HTML;
- Capturas de tela em falhas;
- Gravação de vídeo dos testes;
- Trace na primeira tentativa após falha;
- Execução automática no GitHub Actions em `push` e manualmente pelo workflow dispatch.

## 🛠️ Tecnologias

- Node.js 22;
- JavaScript;
- Playwright Test;
- Chromium;
- Firefox;
- WebKit;
- GitHub Actions.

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

## ⚙️ Configuração

A configuração principal está em `playwright.config.js`:

- Diretório dos testes: `tests`;
- Execução paralela habilitada;
- Navegadores configurados: Chromium, Firefox e WebKit;
- Relatório no formato HTML;
- Vídeos gravados para todos os testes;
- Screenshots capturados somente em falhas;
- Trace coletado na primeira tentativa após falha;
- Até 2 retries em ambientes de CI;
- Apenas 1 worker em ambientes de CI;
- Bloqueio de `test.only` em ambientes de CI.

## 📌 Observação

Como os testes utilizam um site externo, os resultados podem variar caso o ambiente alvo seja alterado ou fique indisponível.

## 🤝 Contribuição

1. Crie uma branch a partir da branch `main`;
2. Desenvolva ou atualize os cenários;
3. Execute os testes antes de enviar as alterações;
4. Abra um Pull Request com uma descrição clara do que foi alterado.

## 👤 Autor

Projeto desenvolvido por [josemaciel892](https://github.com/josemaciel892).


