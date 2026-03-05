export async function fillInput(locator,value){
    await locator.fill(value)
}

export async function click(locator){
    await locator.click();
}