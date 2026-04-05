import GaragePage from '../pageObjects/GaragePage'
import ExpensesPage from '../pageObjects/ExpensesPage'

describe('Garage', () => {
  it('should add car and create expense via API', () => {
    cy.login(Cypress.env('email'), Cypress.env('password'))

    GaragePage.open()

    cy.intercept('POST', '**/api/cars').as('createCar')

    GaragePage.addCar('BMW', '5', '123')

    cy.wait('@createCar').then((interception) => {
      expect(interception.response.statusCode).to.eq(201)

      const carId = interception.response.body.data.id
      cy.wrap(carId).as('carId')
    })

    // ШАГ 3 — API проверка машины
    cy.get('@carId').then((carId) => {
      cy.request('/api/cars').then((response) => {
        expect(response.status).to.eq(200)

        const cars = response.body.data
        const createdCar = cars.find(car => car.id === carId)

        expect(createdCar).to.exist
        expect(createdCar.brand).to.eq('BMW')
      })
    })

    // ШАГ 4 — создание expense
    cy.get('@carId').then((carId) => {
      cy.createExpense(carId, 10, 200).then((response) => {
        expect(response.status).to.eq(200)
      })
    })

    ExpensesPage.verifyExpenseInUI(10, 200)
  })
})