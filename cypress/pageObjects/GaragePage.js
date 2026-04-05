class GaragePage {
open() {
  cy.visit('/panel/garage')

  cy.url({ timeout: 20000 }).should('include', '/garage')

  cy.contains('Add car', { timeout: 20000 }).should('be.visible')
}

  addCar(brand, model, mileage) {
  cy.contains('Add car').click()

  cy.get('#addCarBrand').select(brand)
  cy.get('#addCarModel').select(model)
  cy.get('#addCarMileage').clear().type(mileage)

  cy.get('ngb-modal-window')
  .should('be.visible')
  .within(() => {
    cy.contains('button', 'Add').click({ force: true })
  })

    // BUG: Modal window does not close after adding a car
    // Expected: modal should close and car should be added
    // Actual: modal remains open and blocks UI
  }

  verifyCarAdded() {
    cy.get('app-car-item').should('exist')
    // BUG: After creating a car, UI does not update and new car is not displayed
// Expected: newly created car should appear in the list
// Actual: car is created (201), but not shown in UI due to modal not closing
  }
}

export default new GaragePage()