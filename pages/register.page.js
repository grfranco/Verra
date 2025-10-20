import { expect } from "@playwright/test";

export class RegisterPage {
    constructor(page) {
        this.page = page;

        this.acceptCookiesButton = page.getByRole('button', { name: 'Aceptar todas las cookies' });
        this.wizardInformation = page.locator('#wizardInformation');
        this.welcomePagateliaMessage = page.getByText('Bienvenido a Pagatelia');
        this.logo = page.getByRole('link', { name: 'Pagatelia' });
        this.registerFormTitle = page.locator('#jsEnabledContentDiv').getByText('Datos Personales', { exact: true });
        this.registerForm = page.locator('.formAlta');
        this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
        this.repeatEmailInput = page.getByRole('textbox', { name: 'Repetir email' });
        this.notValidEmailMessage = page.locator('#Email-error');
        this.emailVerification = page.locator('#EmailCheck-error');
        this.passwordInput = page.getByRole('textbox', { name: 'Contraseña', exact: true });
        this.repeatPasswordInput = page.getByRole('textbox', { name: 'Repetir contraseña' });
        this.passwordVerification = page.locator('#PasswordCheck-error');
        this.individualRadioButton = page.getByRole('radio', { name: 'Particular' });
        this.companyRadioButton = page.getByRole('radio', { name: 'Empresa' });
        this.companyInput = page.getByPlaceholder('Ej: A14341358');
        this.individualInput = page.getByPlaceholder('Ej: 01234567L');
        this.typeDocumentSelect = page.getByLabel('Tipo de documento');
        this.documentTypeInput = page.getByRole('textbox', { name: 'NIF / Pasaporte' });
        this.nameInput = page.getByRole('textbox', { name: 'Nombre Nombre' });
        this.firstLastNameInput = page.getByRole('textbox', { name: 'Primer apellido' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Segundo apellido' });
        this.noHasSecondLastNameCheckBox = page.getByRole('checkbox', { name: 'No tengo segundo apellido' });
        this.continueButton = page.getByRole('button', { name: 'Continuar' });
        this.addressInput = page.getByRole('textbox', { name: 'Dirección' });
        this.cityInput = page.getByRole('textbox', { name: 'Ciudad' });
        this.postalCodeInput = page.getByRole('textbox', { name: 'Código Postal' });
        this.mobilePhoneInput = page.getByRole('textbox', { name: 'Teléfono móvil' });
        this.countrySelect = page.locator('#Country');
        this.statesSelect = page.locator('#states');
        this.notValidAddressMessage = page.locator('#Address-error');
        this.notValidCityMessage = page.locator('#City-error');
        this.notValidPostalCodeMessage = page.locator('#PostalCode-error');
        this.notValidMobilPhoneMessage = page.locator('#MobilePhone-error');
        this.acceptLegalConditionsButton = page.getByRole('checkbox', { name: 'Declaro que he leído y acepto' });
    }
    
    async acceptCookies() {
        await this.acceptCookiesButton.click();
    }

    async fillUserEmail(email, repeatEmail) {
        await expect(this.emailInput).toBeVisible();
        await this.emailInput.fill(email);

        await expect(this.repeatEmailInput).toBeVisible();
        await this.repeatEmailInput.fill(repeatEmail);
        await this.repeatEmailInput.press('Enter');
    }

    async fillUserPassword(pwd, repeatPwd) {
        await expect(this.passwordInput).toBeVisible();
        await this.passwordInput.fill(pwd);

        await expect(this.repeatPasswordInput).toBeVisible();
        await this.repeatPasswordInput.fill(repeatPwd);
        await this.repeatPasswordInput.press('Enter');
    }

    async selectIndividualRadioButton() {
        await this.individualRadioButton.click();
    }

    async selectCompanyRadioButton() {
        await this.companyRadioButton.click();
    }

    async fillDocumentNumber(documentType, documentNumber) {
        await this.typeDocumentSelect.selectOption(documentType);
        await this.documentTypeInput.fill(documentNumber);
        await this.documentTypeInput.press('Enter');
    }

    async fillNameAndLastName(name, lastName) {
        await this.nameInput.fill(name);
        await this.firstLastNameInput.fill(lastName);
    }

    async selectNoHasSecondLastNameOption() {
        await this.noHasSecondLastNameCheckBox.click();
    }

    async fillcontactDirectionsFields(address, country, state, city, postalCode, mobile) {
        await this.addressInput.fill(address);
        await this.countrySelect.selectOption(country);
        await this.statesSelect.selectOption(state);
        await this.cityInput.fill(city);
        await this.postalCodeInput.fill(postalCode);
        await this.mobilePhoneInput.fill(mobile);
        await this.mobilePhoneInput.press('Enter');
    }

    async clickOnContinueButton() {
        await this.continueButton.click();
    }

    async acceptLegalConditions() {
        await this.acceptLegalConditionsButton.click();
        await expect(this.acceptLegalConditionsButton).toBeChecked();
    }

    async assertRegisterPage() {
        await expect(this.wizardInformation).toBeVisible();
        await expect(this.welcomePagateliaMessage).toBeVisible();
        await expect(this.logo).toBeVisible();
        await expect(this.registerFormTitle).toBeVisible();
        await expect(this.registerForm).toBeVisible();
    }

    async assertNotValidEmail() {
        await expect(this.notValidEmailMessage).toBeVisible();
        await expect(this.notValidEmailMessage).toHaveText('Email no válido');
    }

    async assertEmailVerification() {
        await expect(this.emailVerification).toBeVisible();
        await expect(this.emailVerification).toHaveText('Las direcciones de email no coinciden');
    }

    async assertEmailNoErrorAppears() {
        await expect(this.emailVerification).not.toBeVisible();
        await expect(this.notValidEmailMessage).not.toBeVisible();
    }

    async assertPasswordVerification() {
        await expect(this.passwordVerification).toBeVisible();
        await expect(this.passwordVerification).toHaveText('Las contraseñas no coinciden');
    }

    async assertPasswordNoErrorAppears() {
        await expect(this.passwordVerification).not.toBeVisible();
    }

    async assertIndividualOptionIsSelected() {
        await expect(this.individualRadioButton).toBeChecked();
        await expect(this.individualInput).toBeVisible();
        const options = await this.typeDocumentSelect.locator('option').count();
        await expect(options).toBe(2);
    }

    async assertCompanyOptionIsSelected() {
        await expect(this.companyRadioButton).toBeChecked();
        await expect(this.companyInput).toBeVisible();
        const options = await this.typeDocumentSelect.locator('option').count();
        await expect(options).toBe(1);
    }

    async assertDocumentTypeIsFilled(doc, number) {
        await expect(this.typeDocumentSelect.locator('option:checked')).toHaveText(doc);
        await expect(this.documentTypeInput).toHaveValue(number);
    }

    async assertIfNoHasSecondLastNameCheckBoxIsSelected(optionSelected) {
         if (optionSelected) {
             await expect(this.noHasSecondLastNameCheckBox).toBeChecked();
        } else {
            await expect(this.noHasSecondLastNameCheckBox).not.toBeChecked();
        }
    }

    async assertLastNameIsEnabled(optionSelected) {
        if (optionSelected) {
            await expect(this.lastNameInput).toBeDisabled();
        } else {
            await expect(this.lastNameInput).toBeEnabled();
        }
    }

    async assertMandatoryFieldsOfContactDirections(filled) {
        const mandatory = '* Obligatorio';
        if (filled) {
            await expect(this.notValidAddressMessage).not.toBeVisible();
            await expect(this.notValidCityMessage).not.toBeVisible();
            await expect(this.notValidPostalCodeMessage).not.toBeVisible();
            await expect(this.notValidMobilPhoneMessage).not.toBeVisible();
        } else {
            await expect(this.notValidAddressMessage).toBeVisible();
            await expect(this.notValidAddressMessage).toHaveText(mandatory);
            await expect(this.notValidCityMessage).toBeVisible();
            await expect(this.notValidCityMessage).toHaveText(mandatory);
            await expect(this.notValidPostalCodeMessage).toBeVisible();
            await expect(this.notValidPostalCodeMessage).toHaveText(mandatory);
            await expect(this.notValidMobilPhoneMessage).toBeVisible();
            await expect(this.notValidMobilPhoneMessage).toHaveText(mandatory);
        }
        
    }
}