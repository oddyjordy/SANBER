class LoginPage {
  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  }

  // fillUsername(username) {
  //   cy.get('input[name="username"]').clear().type(username)
  // }

  // fillPassword(password) {
  //   cy.get('input[name="password"]').clear().type(password)
  // }
  fillUsername(username) {
  if (username) {
    cy.get('input[name="username"]').clear().type(username)
  } else {
    cy.get('input[name="username"]').clear() // biarkan kosong
  }
}

fillPassword(password) {
  if (password) {
    cy.get('input[name="password"]').clear().type(password)
  } else {
    cy.get('input[name="password"]').clear() // biarkan kosong
  }
}

  clickLogin() {
    cy.get('button[type="submit"]').should('be.enabled').click()
  }

  validateDashboard() {
    cy.url({ timeout: 20000 }).should('include', '/dashboard')
    cy.contains('Time at Work', { timeout: 20000 }).should('be.visible')
  }

  validateInvalidCreds() {
    cy.get('.oxd-alert-content', { timeout: 15000 })
      .should('contain.text', 'Invalid credentials')
  }

  // logout() {
  //   cy.get('.oxd-userdropdown-tab', { timeout: 15000 }).should('be.visible').click()
  //   cy.contains('Logout', { timeout: 10000 }).should('be.visible').click()
  // }
  logout() {
  // Intercept request yang pasti dipanggil saat logout
  cy.intercept('GET', '**/web/index.php/auth/logout*').as('logoutRequest')

  // klik menu dropdown user
  cy.get('.oxd-userdropdown-tab', { timeout: 15000 })
    .should('be.visible')
    .click()

  // klik tombol logout
  cy.contains('Logout', { timeout: 10000 })
    .should('be.visible')
    .click()

  // tunggu request logout dan validasi status code redirect
  cy.wait('@logoutRequest').then((interception) => {
    expect([200, 302]).to.include(interception.response.statusCode)
  })

  // pastikan redirect balik ke halaman login
  cy.url({ timeout: 20000 }).should('include', '/auth/login')
  cy.get('input[name="username"]').should('be.visible')
}

}

module.exports = new LoginPage()
