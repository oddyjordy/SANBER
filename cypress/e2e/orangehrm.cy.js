// cypress/e2e/orangehrm.cy.js

const LoginPage = require('../pages/LoginPage')
const users = require('../fixtures/users.json')

describe('OrangeHRM Login Feature - POM + Intercept', () => {

  it('TC01 - Login dengan username & password valid', () => {
    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.visit()
    LoginPage.fillUsername(users.validUser.username)
    LoginPage.fillPassword(users.validUser.password)
    LoginPage.clickLogin()

    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302)

    LoginPage.validateDashboard()
    cy.screenshot('TC01-login-valid')
  })

  it('TC02 - Login dengan username valid & password salah', () => {
   cy.intercept('POST', '**/auth/validate').as('loginFail')

    LoginPage.visit()
    LoginPage.fillUsername(users.invalidPassword.username)
    LoginPage.fillPassword(users.invalidPassword.password)
    LoginPage.clickLogin()

    cy.wait('@loginFail').its('response.statusCode').should('eq', 302)
    LoginPage.validateInvalidCreds()
    cy.screenshot('TC02-password-salah')
  })

  it('TC03 - Login dengan username salah & password valid', () => {
    cy.intercept('POST', '**/auth/validate').as('wrongUser')

    LoginPage.visit()
    LoginPage.fillUsername(users.invalidUser.username)
    LoginPage.fillPassword(users.invalidUser.password)
    LoginPage.clickLogin()

    cy.wait('@wrongUser').its('response.statusCode').should('eq', 302)
    LoginPage.validateInvalidCreds()
    cy.screenshot('TC03-username-salah')
  })

  it('TC04 - Logout', () => {
    cy.intercept('GET', '**/web/index.php/core/i18n/messages').as('logoutRequest')

  LoginPage.visit()
  LoginPage.fillUsername(users.validUser.username)
  LoginPage.fillPassword(users.validUser.password)
  LoginPage.clickLogin()

  cy.url().should('include', '/dashboard')
  cy.contains('Time at Work').should('be.visible')

  // Trigger logout
  LoginPage.logout()

  // Tunggu request yang memang dipanggil saat logout
  cy.wait('@logoutRequest').its('response.statusCode').should('be.oneOf', [200, 304])

  // Validasi berhasil logout
  cy.url().should('include', '/auth/login')
  cy.get('input[name="username"]').should('be.visible')

  cy.screenshot('TC04-logout')
  })

  it('TC05 - Login dengan username kosong & password valid', () => {
     cy.intercept('POST', '**/auth/validate').as('emptyLogin')

  LoginPage.visit()
  LoginPage.fillUsername("")             // kosong
  LoginPage.fillPassword(users.validUser.password)
  LoginPage.clickLogin()

  cy.wait('@emptyLogin').its('response.statusCode').should('eq', 200)
  cy.get('.oxd-input-group__message', { timeout: 10000 }).should('be.visible')
  cy.screenshot('TC05-empty-username')
})

it('TC06 - Login dengan username valid & password kosong', () => {
  cy.intercept('POST', '**/auth/validate').as('emptyLogin')

  LoginPage.visit()
  LoginPage.fillUsername(users.validUser.username)
  LoginPage.fillPassword("")             // kosong
  LoginPage.clickLogin()

  cy.wait('@emptyLogin').its('response.statusCode').should('eq', 200)
  cy.get('.oxd-input-group__message', { timeout: 10000 }).should('be.visible')
  cy.screenshot('TC06-empty-password')
  })

})
