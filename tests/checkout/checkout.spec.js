import { test } from '../../fixtures/pages.fixture'
import { usuarios } from '../../fixtures/usuarios'
import { Checkout } from '../../fixtures/checkout'

test.beforeEach(async ({ loginPage }) => {
  await loginPage.open()
  await loginPage.realizarLogin(usuarios.valido)
})

test('Selecao de produto', async ({ checkoutPage }) => {
  await checkoutPage.acessarShopFourGrid()
  await checkoutPage.selecionarProduto(1)
  await checkoutPage.adicionarProdutoAoCarrinho()
  await checkoutPage.validarProdutoAdicionado()
})

test('Checkout com sucesso', async ({ checkoutPage }) => {
  await checkoutPage.acessarCheckout()
  await checkoutPage.preencherDadosCobranca(Checkout.dadosValidos)
  await checkoutPage.salvarEndereco()
  await checkoutPage.selecionarPagamentoPaypal()
  await checkoutPage.salvarDadosCheckout()
  await checkoutPage.finalizarPedido()
  await checkoutPage.validarPedidoRealizado()
})