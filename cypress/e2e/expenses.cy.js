import GaragePage from '../pageObjects/GaragePage'
import ExpensesPage from '../pageObjects/ExpensesPage'

describe('Expenses', () => {
  it('should add fuel expense', () => {
    cy.login(Cypress.env('email'), Cypress.env('password'))

    // ✅ ждём, что мы реально в системе
    cy.url().should('include', '/panel')

    // или так (ещё стабильнее)
    cy.get('body').should('contain', 'Garage')

    GaragePage.open()
    GaragePage.addCar('BMW', 'X5', '123')

    ExpensesPage.open()
    ExpensesPage.addExpense('10', '200', '321')

    ExpensesPage.verifyExpenseAdded()
  })
})