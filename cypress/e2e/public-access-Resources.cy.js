describe('Public Resources Testing', () => {

    it('Should display the learning resources page', () => {

        cy.visit('https://hidayatulislamcollege.vercel.app/resources')

        cy.contains('Learning Resources').should('be.visible')

        cy.contains('Grade-Specific Resources').should('be.visible')

    })
    it('Should display Grade 4 resources', () => {

    cy.visit('https://hidayatulislamcollege.vercel.app/resources')

    cy.contains('button', /^Grade 4$/).click()

    cy.contains('Grade 4 Math Lessons Multiplication & Division')
        .should('be.visible')

})

it('Should open the worksheet resource', () => {

    cy.visit('https://hidayatulislamcollege.vercel.app/resources')

    cy.contains('a', 'Open Resource')
        .should('be.visible')
        .and('have.attr', 'href')
        .then((url) => {

            cy.request(url).then((response) => {

                expect(response.status).to.eq(200)

                expect(response.headers['content-type'])
                    .to.include('application/pdf')

            })

        })

})
it('Should provide the correct YouTube video link', () => {

    cy.visit('https://hidayatulislamcollege.vercel.app/resources')

    cy.contains('a', 'Watch Video')
        .should('be.visible')
        .should('have.attr', 'href')
        .and('eq', 'https://www.youtube.com/watch?v=JJ8RTTCnDtc')

})
})