describe('Public Website Testing', () => {

    it('Should open the homepage', () => {
        cy.visit('https://hidayatulislamcollege.vercel.app/')
        cy.location('pathname').should('eq', '/')
        cy.screenshot('Homepage')
    })
})
