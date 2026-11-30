import { test } from '../../fixtures/pages.fixture'
import { usuarios } from '../../fixtures/usuarios'

test('Login com sucesso', async ({ loginPage }) => {
  await loginPage.open()
  await loginPage.realizarLogin(usuarios.valido)
})