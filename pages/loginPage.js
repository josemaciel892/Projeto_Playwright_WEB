import { expect } from '@playwright/test'
import { BasePage } from './BasePage'
import { LoginLocators } from '../locators/loginLocators'
export class LoginPage extends BasePage {
  constructor(page) {
    super(page)
    this.locators = new LoginLocators(page)
  }

  async open() {
    await this.goto('login')
  }

  async preencherCredenciais(email, senha) {
    await this.locators.userInput.fill(email)
    await this.locators.passwordInput.fill(senha)
    await this.locators.loginButton.click()
  }

  async confirmarLoginRealizado() {
    await expect(this.locators.successMessage).toBeVisible()
    await this.locators.okButton.click()
  }

    async senhaInvalida() {
    await expect(this.locators.senhaInvalidaMessage).toBeVisible()
  }

  async emailInvalido() {
    await expect(this.locators.emailInvalidoMessage).toBeVisible()
  }

  async realizarLogin(usuario) {
    await this.preencherCredenciais(usuario.email, usuario.senha)
    await this.confirmarLoginRealizado()
  }

    async realizarLoginSenhaInvalida(usuario) {
    await this.preencherCredenciais(usuario.email, '123')
    await this.senhaInvalida()
  }

    async realizarLoginEmailInvalido(usuario) {
    await this.preencherCredenciais('teste.br', usuario.senha)
    await this.emailInvalido()
  }
}