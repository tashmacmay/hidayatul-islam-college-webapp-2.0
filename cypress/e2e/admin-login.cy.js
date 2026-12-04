describe('Admin Login Testing', () => {

    it('Should successfully log in and access the dashboard', () => {

        cy.visit('https://hidayatulislamcollege.vercel.app/login')

        cy.env(['ADMIN_EMAIL', 'ADMIN_PASSWORD']).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {

            cy.get('#email').type(ADMIN_EMAIL, { log: false })

            cy.get('#password').type(ADMIN_PASSWORD, { log: false, parseSpecialCharSequences: false })

        })

        cy.get('.mt-8 > .w-full').click()

        cy.location('pathname', { timeout: 20000 })
            .should('eq', '/staff/dashboard')

    })
    it('Should reject invalid login credentials', () => {

    cy.visit('https://hidayatulislamcollege.vercel.app/login')

    cy.get('#email').type('invalid@example.com')

    cy.get('#password').type('WrongPassword123')

    cy.get('.mt-8 > .w-full').click()

    cy.contains('The email address or password is incorrect.',
        { timeout: 20000 })
        .should('be.visible')

    cy.location('pathname').should('eq', '/login')

    cy.screenshot('Invalid-login')

})

})