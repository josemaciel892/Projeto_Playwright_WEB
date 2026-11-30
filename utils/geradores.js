const aleatorio = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const escolher = (lista) => lista[aleatorio(0, lista.length - 1)];

const PRIMEIROS_NOMES = ['Ana', 'Carlos', 'Maria', 'João', 'Pedro', 'Lucas', 'Juliana', 'Fernanda', 'Rafael', 'Mariana', 'Gabriel', 'Camila', 'Bruno', 'Patrícia', 'Diego', 'Larissa', 'Rodrigo', 'Beatriz', 'Thiago', 'Amanda'];
const SOBRENOMES = ['Silva', 'Souza', 'Costa', 'Santos', 'Oliveira', 'Pereira', 'Almeida', 'Ribeiro', 'Carvalho', 'Gomes', 'Martins', 'Rocha', 'Lima', 'Araújo', 'Barbosa', 'Dias', 'Nascimento', 'Moreira', 'Cardoso', 'Freitas'];

const LOGRADOUROS = ['Avenida Alabama', 'Rua das Flores', 'Avenida Paulista', 'Rua São Joaquim', 'Rua XV de Novembro', 'Avenida Brasil', 'Rua Goiás', 'Avenida Ipiranga', 'Rua dos Lírios', 'Alameda Santos'];
const BAIRROS = ['Centro', 'Jardim América', 'Vila Mariana', 'Liberdade', 'Boa Vista', 'Savassi', 'Moema', 'Batel', 'Petrópolis', 'Jardins'];
const CIDADES = [
  { nome: 'São Paulo', uf: 'SP' },
  { nome: 'Rio de Janeiro', uf: 'RJ' },
  { nome: 'Belo Horizonte', uf: 'MG' },
  { nome: 'Curitiba', uf: 'PR' },
  { nome: 'Porto Alegre', uf: 'RS' },
  { nome: 'Salvador', uf: 'BA' },
  { nome: 'Recife', uf: 'PE' },
  { nome: 'Fortaleza', uf: 'CE' },
  { nome: 'Goiânia', uf: 'GO' },
  { nome: 'Florianópolis', uf: 'SC' },
];

const RAIZES_EMPRESA = ['Ice', 'Alpha', 'Norte', 'Sol', 'Vértice', 'Prime', 'Atlas', 'Horizonte', 'Nova', 'Delta', 'Bravo', 'Vita'];
const ATIVIDADES_EMPRESA = ['Cartões', 'Tecnologia', 'Comércio', 'Serviços', 'Consultoria', 'Soluções', 'Logística', 'Distribuidora', 'Engenharia', 'Alimentos'];
const SUFIXOS_EMPRESA = ['Ltda', 'ME', 'S.A.'];

function gerarPrimeiroNome() {
  return escolher(PRIMEIROS_NOMES);
}

function gerarSobrenome() {
  return escolher(SOBRENOMES);
}

function gerarNomeCompleto() {
  return `${gerarPrimeiroNome()} ${gerarSobrenome()}`;
}

function calcularDigitoCpf(base) {
  const soma = base.reduce((acc, num, i) => acc + num * (base.length + 1 - i), 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

function gerarCpf(formatado = false) {
  let digitos;
  do {
    digitos = Array.from({ length: 9 }, () => aleatorio(0, 9));
  } while (new Set(digitos).size === 1);

  digitos.push(calcularDigitoCpf(digitos));
  digitos.push(calcularDigitoCpf(digitos));

  const cpf = digitos.join('');
  return formatado ? cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : cpf;
}

function gerarCep(formatado = false) {
  const cep = String(aleatorio(10000000, 99999999));
  return formatado ? cep.replace(/(\d{5})(\d{3})/, '$1-$2') : cep;
}

function gerarEndereco() {
  const cidade = escolher(CIDADES);
  const logradouro = escolher(LOGRADOUROS);
  const numero = String(aleatorio(1, 9999));

  return {
    logradouro,
    numero,
    linha: `${logradouro} ${numero}`,
    bairro: escolher(BAIRROS),
    cidade: cidade.nome,
    uf: cidade.uf,
    cep: gerarCep(),
  };
}

function gerarNomeEmpresa() {
  return `${escolher(RAIZES_EMPRESA)} ${escolher(ATIVIDADES_EMPRESA)} ${escolher(SUFIXOS_EMPRESA)}`;
}

module.exports = {
  gerarPrimeiroNome,
  gerarSobrenome,
  gerarNomeCompleto,
  gerarCpf,
  gerarCep,
  gerarEndereco,
  gerarNomeEmpresa,
};