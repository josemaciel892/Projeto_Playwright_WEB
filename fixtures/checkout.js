function obrigatoria(nome) {
  const valor = process.env[nome];
  if (!valor) {
    throw new Error(`Variável ${nome} não definida. Crie o arquivo .env na raiz do projeto.`);
  }
  return valor;
}

export class Checkout {
  static dadosValidos = {
    firstName: obrigatoria('CHECKOUT_FIRST_NAME'),
    lastName: obrigatoria('CHECKOUT_LAST_NAME'),
    companyName: obrigatoria('CHECKOUT_COMPANY_NAME'),
    email: obrigatoria('CHECKOUT_EMAIL'),
    country: 'usa',
    state: 'Aland Islands',
    zipCode: obrigatoria('CHECKOUT_ZIP_CODE'),
    address: obrigatoria('CHECKOUT_ADDRESS'),
    additionalNotes: obrigatoria('CHECKOUT_ADDITIONAL_NOTES'),
  };
}