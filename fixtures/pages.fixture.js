import { test as base } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { CheckoutPage } from '../pages/checkoutPage'

export const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page))
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page))
    },
})

export { expect } from '@playwright/test'