function obrigatoria(nome) {
  const valor = process.env[nome];
  if (!valor) {
    throw new Error(`Variável ${nome} não definida. Crie o arquivo .env na raiz do projeto.`);
  }
  return valor;
}

const usuarios = {
  valido: {
    email: obrigatoria('USUARIO_EMAIL'),
    senha: obrigatoria('USUARIO_SENHA'),
  },
};

module.exports = { usuarios };