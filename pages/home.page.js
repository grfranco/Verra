import { expect } from "@playwright/test";

export class HomePage  {
    constructor(page) {
        this.page = page;
    }
   
    async gotoPagatelia() {
        await this.page.goto('https://development.pagatelia.com/alta');
    }  
}