describe('Registration', () => {
  it('should register new user', () => {
    const uniqueEmail = `abbiesun806test+1@gmail.com`

    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space')

    cy.contains('Sign up').click()

    cy.get('#signupName').type('Test')
    cy.get('#signupLastName').type('User')
    cy.get('#signupEmail').type(uniqueEmail)
    cy.get('#signupPassword').type('Password123!', { sensitive: true })
    cy.get('#signupRepeatPassword').type('Password123!', { sensitive: true })

    cy.contains('Register').click()

    // проверка успешной регистрации
    cy.url().should('include', '/panel')
  })
})