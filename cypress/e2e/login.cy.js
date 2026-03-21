describe('Login', () => {
  it('should login with valid credentials', () => {
    const email = 'abbiesun806test@gmail.com'
    const password = 'Password123'

    cy.login(email, password)

    cy.url().should('include', '/panel')
  })
})