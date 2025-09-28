// cypress/e2e/orangehrm.cy.js
describe('OrangeHRM Fitur Login', () => {

  it('TC01 - Login dengan username & password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.url({ timeout: 20000 }).should('include', '/dashboard')
    cy.contains('Time at Work', { timeout: 20000 }).should('be.visible')
    cy.screenshot('login-valid')
  })

  it('TC02 - Login dengan username valid & password salah', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin1234')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.get('.oxd-alert-content', { timeout: 15000 }).should('contain.text', 'Invalid credentials')
    cy.screenshot('login-password-salah')
  })

  it('TC03 - Login dengan username salah & password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="username"]').type('Admin123')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.get('.oxd-alert-content', { timeout: 15000 }).should('contain.text', 'Invalid credentials')
    cy.screenshot('login-username-salah')
  })

  it('TC04 - Logout', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.url({ timeout: 20000 }).should('include', '/dashboard')
    cy.contains('Time at Work', { timeout: 20000 }).should('be.visible')
    cy.get('.oxd-userdropdown-tab', { timeout: 15000 }).should('be.visible').click()
    cy.contains('Logout', { timeout: 10000 }).should('be.visible').click()
    cy.url({ timeout: 20000 }).should('include', '/auth/login')
    cy.get('input[name="username"]').should('be.visible')
    cy.screenshot('logout')
  })

  it('TC05 - Login dengan username kosong & password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.get('.oxd-input-group .oxd-text', { timeout: 15000 }).should('contain.text', 'Required')
    cy.screenshot('login-username-empty')
  })

  it('TC06 - Login dengan username valid & password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { timeout: 120000 })
    cy.get('input[name="username"]').type('Admin')
    cy.get('button[type="submit"]').should('be.enabled').click()
    cy.get('.oxd-input-group .oxd-text', { timeout: 15000 }).should('contain.text', 'Required')
    cy.screenshot('login-password-empty')
  })

})
