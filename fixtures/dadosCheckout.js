const { gerarNomeCompleto, gerarPrimeiroNome, gerarSobrenome, gerarNomeEmpresa, gerarCep, gerarEndereco } = require('../utils/geradores');

function gerarDadosCheckout() {
  const endereco = gerarEndereco();

  return {
    firstName: gerarPrimeiroNome(),
    lastName: gerarSobrenome(),
    companyName: gerarNomeEmpresa(),
    email: 'teste.automacao@exemplo.com',
    country: 'usa',
    state: 'Aland Islands',
    zipCode: gerarCep(),
    address: endereco.linha,
    additionalNotes: 'Pedido de teste automatizado',
  };
}

module.exports = { gerarDadosCheckout };