Cypress.Commands.add('login', (email, password) => {
  cy.visit('/')

  cy.contains('button', 'Sign In').click()

  cy.get('#signinEmail').type(email)
  cy.get('#signinPassword').type(password, { sensitive: true })

  // 👇ловим запрос логина
  cy.intercept('POST', '**/api/auth/signin').as('login')

  cy.contains('Login').click()

  //  ЖДЁМ логин API
  cy.wait('@login').then((interception) => {
    expect(interception.response.statusCode).to.eq(200)
  })

  //  проверяем что реально залогинились
  cy.contains('Garage', { timeout: 10000 }).should('be.visible')
})

Cypress.Commands.add('createExpense', (carId, liters, cost) => {
  return cy.request({
    method: 'POST',
    url: '/api/expenses',
    body: {
  carId: carId,
  liters: liters,
  totalCost: cost,
  mileage: 200, // 
  reportedAt: new Date().toISOString()
}
  })
})