import { test } from '../../fixtures/pages.fixture'
import { usuarios } from '../../fixtures/usuarios'

test('Login com sucesso', async ({ loginPage }) => {
  await loginPage.open()
  await loginPage.realizarLogin(usuarios.valido)
})

test('Login com senha inválida', async ({ loginPage }) => {
  await loginPage.open()
  await loginPage.realizarLoginSenhaInvalida(usuarios.valido)
})

test('Login com email inválido', async ({ loginPage }) => {
  await loginPage.open()
  await loginPage.realizarLoginEmailInvalido(usuarios.valido)
})