import { test, expect } from '../../fixtures/pages.fixture'
import { usuarios } from '../../fixtures/usuarios'
import { gerarDadosCheckout } from '../../fixtures/dadosCheckout'

test.describe('Checkout', () => {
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
    const dados = gerarDadosCheckout()

    await checkoutPage.acessarCheckout()
    await checkoutPage.preencherDadosCobranca(dados)
    await checkoutPage.salvarEndereco()
    await checkoutPage.selecionarPagamentoPaypal()
    await checkoutPage.salvarDadosCheckout()
    await checkoutPage.finalizarPedido()
    await checkoutPage.validarPedidoRealizado()
  })
})