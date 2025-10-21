describe("Login Test", () => {
  it("Login Sucess", () => {
    cy.visit("https://practicetestautomation.com/practice-test-login/");
    cy.get("#username").type("student");
    cy.get("#password").type("Password123");
    cy.get("#submit").click();
    cy.url().should("eq", "https://practicetestautomation.com/logged-in-successfully/");
    cy.get(".post-title").should("have.text", "Logged In Successfully");
  });

  it("Login Sucess", () => {
    cy.visit("/");
    cy.get("#username").type("damn_student");
    cy.get("#password").type("Password123");
    cy.get("#submit").click();
    cy.get("#error").should("have.text", "Your username is invalid!");
  });

  it("Login Fail", () => {
    cy.visit("/");
    cy.get("#username").type("student");
    cy.get("#password").type("fail.Password123");
    cy.get("#submit").click();
    cy.get("#error").should("have.text", "Your password is invalid!");
  });
});
