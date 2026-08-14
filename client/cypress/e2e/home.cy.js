describe("Portfolio Home Page", () => {

    it("loads the home page and displays the introduction", () => {
        
        cy.visit("http://localhost:5173");
        
        cy.contains("Introduction").should("be.visible");
        
        cy.contains("Welcome to my Portfolio").should("be.visible");
        
        cy.contains("Learn More About Me").should("be.visible");
        
        // Click the Learn More About Me button
        cy.contains("button", "Learn More About Me").click();
        
        // Check that the About Me page loaded
        cy.get("#root h1")
          .should("contain.text", "About Me");
        
        cy.get("#root h2")
          .should("contain.text", "Brandon Ortiz-Nguyen");
        
        cy.get("#root h3")
          .should("contain.text", "Resume");
        
        cy.contains("Click below to view my resume:")
          .should("be.visible");
        
        cy.contains("View My Resume")
          .should("be.visible");
        
        cy.get('#root a[href="/"]').click();
        // The page heading is now 'Introduction'.
        cy.get('#root section:nth-child(2) h1')
          .should('contain.text', 'Introduction')
        // The introductory paragraph now welcomes the user to the portfolio.
        cy.get('#root section:nth-child(2) p')
          .should('contain.text', 'Welcome to my Portfolio. My name is Brandon Ortiz-Nguyen and I am currently a student at Centennial College in the Software Technician program. This portfolio will display my projects, education, and goals as a software developer.')
        // A 'Learn More About Me' button is now visible.
        cy.get('#root section:nth-child(2) a')
          .should('contain.text', 'Learn More About Me')
        
    });

});