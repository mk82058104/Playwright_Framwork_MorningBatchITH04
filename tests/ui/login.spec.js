import {test} from "@playwright/test";
import {HomePage} from "../../page/HomePage.js";
import {LoginPage} from "../../page/LoginPage.js";
import {getTestData} from "../../utils/dataReader.js";
import {assertText,assertUrl, assertVisible}  from "../../utils/assertHelper.js";
import { fillInput,click } from "../../utils/uiHelper.js";
//import {getEnv} from "../../utils/envHelper.js";
import {getEnv} from "../../utils/envReader.js";

test("Login test",async({page})=>{

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const testData = getTestData("login"); 
    const baseUrl = getEnv("BASE_URL");
    await page.goto(baseUrl)
    await click(loginPage.loginlink);
    await page.waitForTimeout(2000);
   // await loginPage.login("mk82058105@gmail.com","Mohit@123");
   //await loginPage.login(testData.username,testData.password);
    await fillInput(loginPage.usernameInput,testData.username);
    await fillInput(loginPage.passwordInput,testData.password);
   await click(loginPage.loginButton);
    await page.waitForTimeout(1000);
    await assertVisible(homePage.homePageScreenImage);
    
});


