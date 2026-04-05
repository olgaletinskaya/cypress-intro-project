class ExpensesPage {
  open() {
    cy.visit('/panel/expenses')

    cy.contains('Add fuel expense', { timeout: 10000 }).should('be.visible')
  }

  addExpense(liters, cost, mileage) {
    cy.contains('Add fuel expense').click()

    cy.get('#addExpenseLiters').clear().type(liters)
    cy.get('#addExpenseTotalCost').clear().type(cost)
    cy.get('#addExpenseMileage').clear().type(mileage)

    cy.get('ngb-modal-window')
      .should('be.visible')
      .within(() => {
        cy.contains('Add').click()
      })

    cy.get('ngb-modal-window').should('not.exist')
  }

  verifyExpenseAdded() {
    cy.get('app-expense-item').should('exist')
  }

  verifyExpenseInUI(liters, cost) {
    cy.visit('/panel/expenses')

    cy.contains('Fuel expenses').should('be.visible')

    cy.get('tbody tr').first().within(() => {
      cy.contains(liters)
      cy.contains(cost)
    })
  }
}

export default new ExpensesPage()