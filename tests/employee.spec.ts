import { test } from '@playwright/test';
import { loadEmployeeData } from '../utils/testData';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { PimPage } from '../pages/pim.page';
import { EmployeePage } from '../pages/employee.page';

const employeeData = loadEmployeeData();

test.describe('OrangeHRM Employee Management', () => {
    test.only('Add and Edit Employee Details', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const pimPage = new PimPage(page);
        const employeePage = new EmployeePage(page);

        await loginPage.goto();
        await loginPage.login(employeeData.login.username, employeeData.login.password);
        await page.waitForTimeout(10 * 1000);

        await dashboardPage.goToPIM();
        await pimPage.goToAddEmployee();

        await employeePage.addEmployee(
            employeeData.employee.firstName,
            employeeData.employee.middleName,
            employeeData.employee.lastName,
            employeeData.employee.loginUsername,
            employeeData.employee.loginPassword
        );
        await page.waitForTimeout(10 * 1000);
        await pimPage.goToEmployeeList();
        await employeePage.searchEmployee(employeeData.employee.firstName, employeeData.employee.middleName);
        await page.waitForTimeout(10 * 1000);

        await employeePage.updateDetails(
            employeeData.employee.nationality,
            employeeData.employee.maritalStatus,
            employeeData.employee.gender
        );
       
     // ✅ FIX: pass the correct args from employeeData
    //   await employeePage.deleteEmployeeByName(
    //   employeeData.employee.firstName,
    //   employeeData.employee.middleName
    //);


        await page.waitForTimeout(10 * 1000);
        await employeePage.logout();
    });
});
