class GaragePage {
open() {
  cy.visit('/panel/garage')

  // BUG: On qauto2 API /api/cars is not always triggered
  // This causes UI elements to load inconsistently

  cy.contains('Add car', { timeout: 10000 }).should('be.visible')
}

  addCar(brand, model, mileage) {
  cy.contains('Add car').click()

  cy.get('#addCarBrand').select(brand)
  cy.get('#addCarModel').select(model)
  cy.get('#addCarMileage').clear().type(mileage)

  cy.get('ngb-modal-window')
    .should('be.visible')
    .within(() => {
      cy.contains('Add').click()
    })

    // BUG: Modal window does not close after adding a car
    // Expected: modal should close and car should be added
    // Actual: modal remains open and blocks UI
  }

  verifyCarAdded() {
    cy.get('app-car-item').should('exist')
  }
}

export default new GaragePage()