import { expect } from "@playwright/test";

export class ConfirmEmailPage  {
    constructor(page) {
        this.page = page;

        this.confirmEmailMessageText = page.getByText('Te acabamos de enviar un mail para comprobar tu dirección.');
    }
   
    async assertConfirmEmailPage() {
        await expect(this.confirmEmailMessageText).toBeVisible();
    }  
}