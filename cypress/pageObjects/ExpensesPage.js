class ExpensesPage {
  open() {
    cy.visit('/panel/garage')

    cy.contains('Add fuel expense', { timeout: 10000 }).should('be.visible')
  }

  addExpense(liters, cost, mileage) {
  cy.contains('Add fuel expense').click()

  cy.get('#addExpenseLiters').clear().type(liters)
  cy.get('#addExpenseTotalCost').clear().type(cost)

  // ✅ ВАЖНО: mileage больше чем в garage
  cy.get('#addExpenseMileage').clear().type(mileage)

  cy.get('ngb-modal-window')
    .should('be.visible')
    .within(() => {
      cy.contains('Add').click()
    })

  cy.get('ngb-modal-window').should('not.exist')

    // BUG (for qauto2):
    // Expense is not added OR modal does not close
  }

  verifyExpenseAdded() {
    cy.get('app-expense-item').should('exist')
  }
}

export default new ExpensesPage()