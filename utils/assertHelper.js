import {expect} from '@playwright/test'

export async function assertText(locator,expected){
    await expect(locator).toHaveText(expected);
}

export async function assertUrl(page,value){
    await expect(page).toHaveText(value);
}

export async function assertVisible(locator){
await expect(locator).toBeVisible();
}