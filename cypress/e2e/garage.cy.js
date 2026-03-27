import GaragePage from '../pageObjects/GaragePage'

describe('Garage', () => {
  it('should add car', () => {
    cy.login(Cypress.env('email'), Cypress.env('password'))

    GaragePage.open()
    GaragePage.addCar('BMW', '5', '123')

    GaragePage.verifyCarAdded()
  })
})