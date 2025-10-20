import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { RegisterPage } from '../pages/register.page';

test.describe.configure({ mode: 'serial' });

test.beforeEach(async ({page}) => {
  const homePage = new HomePage(page);
  const registerPage = new RegisterPage(page);

  await homePage.gotoPagatelia();
  await registerPage.acceptCookies();
});

test('Page Load Verification', async ({page}) => {
  const registerPage = new RegisterPage(page);
  await registerPage.assertRegisterPage();
});

test('Email Validation and Confirmation', async ({page}) => {
  const registerPage = new RegisterPage(page);
  const notValidEmail = 'notValidEmail';
  const validEmail = 'aa@aa.com';
  const validEmail2 = 'aabb@aabb.com';

  await test.step('Invalid Email Format', async () => {
    await registerPage.assertRegisterPage();
    await registerPage.fillUserEmail(notValidEmail, notValidEmail);
    await registerPage.assertNotValidEmail();
  });

  await test.step('Mismatched Emails', async () => {
    await registerPage.fillUserEmail(validEmail, validEmail2);
    await registerPage.assertEmailVerification();
  });

  await test.step('Valid Email', async () => {
    await registerPage.fillUserEmail(validEmail, validEmail);
    await registerPage.assertEmailNoErrorAppears();
  });
});

test('Password Validation and Confirmation', async ({page}) => {
  const registerPage = new RegisterPage(page);
  const password = 'password';
  const password2 = 'password2';

  await test.step('Non-matching Passwords', async () => {
    await registerPage.assertRegisterPage();
    await registerPage.fillUserPassword(password, password2);
    await registerPage.assertPasswordVerification();
  });

  await test.step('Matching and Valid Passwords', async () => {
    await registerPage.fillUserPassword(password, password);
    await registerPage.assertPasswordNoErrorAppears();
  });
});

test('Personal Data (ID Document, Name, Surnames) Validation', async ({page}) => {
  const registerPage = new RegisterPage(page);
  
  await test.step('Choose between "Individual" or "Company" to ensure that the corresponding fields', async () => {
    await registerPage.assertRegisterPage();

    await registerPage.selectCompanyRadioButton();
    await registerPage.assertCompanyOptionIsSelected();

    await registerPage.selectIndividualRadioButton();
    await registerPage.assertIndividualOptionIsSelected();    
  });

  await test.step('Enter the NIF or Passport number as per the selection', async () => {
    const number = '71482899A';
    const nif = 'NIF';
    const passport = 'Pasaporte'

    await registerPage.fillDocumentNumber(nif, number);
    await registerPage.assertDocumentTypeIsFilled(nif, number);

    await registerPage.fillDocumentNumber(passport, number);
    await registerPage.assertDocumentTypeIsFilled(passport, number);
  });

  await test.step('Validate that the option "I don’t have a second surname" works correctly', async () => {
    await registerPage.selectNoHasSecondLastNameOption();
    await registerPage.assertIfNoHasSecondLastNameCheckBoxIsSelected(true);
    await registerPage.assertLastNameIsEnabled(true);

    await registerPage.selectNoHasSecondLastNameOption();
    await registerPage.assertIfNoHasSecondLastNameCheckBoxIsSelected(false);
    await registerPage.assertLastNameIsEnabled(false);
  });
});

test('Address and Contact Information Validation', async ({page}) => {
  const registerPage = new RegisterPage(page);
  
  await test.step('Leave required fields empty to check for error prompts.', async () => {
    await registerPage.clickOnContinueButton();
    await registerPage.assertMandatoryFieldsOfContactDirections(false);
  });
  
  await test.step('Enter valid address data and ensure the fields accept the input.', async () => {
    const address = 'Address';
    const country = 'España';
    const state = 'Madrid';
    const city = 'City';
    const postalCode = '28020';
    const mobile = '666666666';

    await registerPage.assertRegisterPage();
    await registerPage.fillcontactDirectionsFields(address, country, state, city, postalCode, mobile);
    await registerPage.clickOnContinueButton();
    await registerPage.assertMandatoryFieldsOfContactDirections(true);
    
  });
});