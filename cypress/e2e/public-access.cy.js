describe('Public Website Testing', () => {

    it('Should open the homepage', () => {
        cy.visit('https://hidayatulislamcollege.vercel.app/')
        cy.location('pathname').should('eq', '/')
        cy.screenshot('Homepage')
    })

    it('Should open the About page', () => {
        cy.visit('https://hidayatulislamcollege.vercel.app/')
        cy.get('.nav-toggle').click()
      cy.get('#mobile-navigation > .flex > [href="/about"]').click()
        cy.location('pathname').should('eq', '/about')
        cy.screenshot('About-page')
    })

    it('Should open the Academics page', () => {
    cy.visit('https://hidayatulislamcollege.vercel.app/')
    cy.get('.nav-toggle').click()
    cy.get('#mobile-navigation > .flex > [href="/academics"]').click()
    cy.location('pathname').should('eq', '/academics')
    cy.screenshot('Academics-page')
})

const pages = [
    'admissions',
    'fees',
    'news',
    'resources',
    'gallery',
    'contact'
]

pages.forEach((page) => {

    it(`Should open the ${page} page`, () => {
        cy.visit('https://hidayatulislamcollege.vercel.app/')
        cy.get('.nav-toggle').click()
        cy.get(`#mobile-navigation > .flex > [href="/${page}"]`).click()
        cy.location('pathname').should('eq', `/${page}`)
        cy.screenshot(`${page}-page`)
    })

})
it('Should navigate back to the homepage', () => {
    cy.visit('https://hidayatulislamcollege.vercel.app/about')
    cy.get('.nav-toggle').click()
    cy.get('#mobile-navigation > .flex > [href="/"]').click()
    cy.location('pathname').should('eq', '/')
    cy.screenshot('Home-navigation')
})
it('Should open and close the navigation menu', () => {
    cy.visit('https://hidayatulislamcollege.vercel.app/')

    cy.get('.nav-toggle').click()
    cy.get('#mobile-navigation').should('be.visible')
    cy.screenshot('Menu-open')

    cy.get('.nav-toggle').click()
    cy.get('#mobile-navigation').should('not.exist')
    cy.screenshot('Menu-closed')
})

})