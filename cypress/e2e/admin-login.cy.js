describe('Admin Login Testing', () => {

    it('Should successfully log in and access the dashboard', () => {
        cy.visit('https://hidayatulislamcollege.vercel.app/login')

        cy.get('#email').type(Cypress.env('ADMIN_EMAIL'), { log: false })

        cy.get('#password').type(Cypress.env('ADMIN_PASSWORD'), { log: false })

        cy.get('.mt-8 > .w-full').click()

        cy.location('pathname', { timeout: 20000 })
            .should('eq', '/staff/dashboard')
    })

})