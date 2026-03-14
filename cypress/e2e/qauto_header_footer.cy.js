describe('QAuto Header and Footer elements verification', () => {

  beforeEach(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/')
  })

  it('Should find header and footer elements', () => {

    // HEADER
    cy.contains('button', 'Sign up')
      .as('signUpButton')

    cy.get('@signUpButton')
      .should('be.visible')


    // SOCIAL ICONS (они не в footer)
    cy.get('a[href*="facebook"]').as('facebookLink')
    cy.get('a[href*="t.me"]').as('telegramLink')
    cy.get('a[href*="youtube"]').as('youtubeLink')
    cy.get('a[href*="instagram"]').as('instagramLink')
    cy.get('a[href*="linkedin"]').as('linkedinLink')

    cy.get('@facebookLink').should('be.visible')
    cy.get('@telegramLink').should('be.visible')
    cy.get('@youtubeLink').should('be.visible')
    cy.get('@instagramLink').should('be.visible')
    cy.get('@linkedinLink').should('be.visible')


    // FOOTER
    cy.get('footer')
      .scrollIntoView()

    cy.contains('ithillel.ua')
      .as('hillelLink')

    cy.contains('support@ithillel.ua')
      .as('emailLink')

    cy.get('@hillelLink').should('be.visible')
    cy.get('@emailLink').should('be.visible')

  })

})
