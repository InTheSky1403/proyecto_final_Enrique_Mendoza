import { test, expect } from "../fixtures";
import employeesData from "../../test-data/data-employees.json";

test.describe("Registro de Empleado", () => {
  test.beforeEach(async ({
    loginPage,
    credentials,
    homePage,
    pimPage,
    employeePage,
  }) => {
    await loginPage.login(credentials.username, credentials.password);
    await expect(loginPage.page).toHaveURL(/.*dashboard.*/, { timeout: 20000 });
    await expect(loginPage.textDashboard).toBeVisible({ timeout: 20000 });
    await homePage.linkPIM();
    await pimPage.linkEmployeeList();
    await expect(employeePage.buttonCancel).toBeVisible();
});
  
  for (const emp of employeesData) {
    test(
      `EMP004 - Registrar empleado exitosamente: ${emp.id} - ${emp.firstName}`,
      async ({ employeePage }) => {
        await employeePage.completeFormJson(
          emp.firstName,
          emp.lastName,
          emp.employeeId
        );
      }
    );
  }

  test("EMP005 - Nombre con más de 30 caracteres", async ({ employeePage }) => {
    await employeePage.completeFormMaxCharactersName();
    await expect(employeePage.maxCharactersMessage).toBeVisible();
  });

  test("EMP006 - Nombre con valor nulo", async ({ employeePage }) => {
    await employeePage.completeFormNullName();
    await expect(employeePage.requiredMessage).toBeVisible();
  });
});
