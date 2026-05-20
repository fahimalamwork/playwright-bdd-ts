import { Given, When, Then } from '@cucumber/cucumber';
import { strict as assert } from 'node:assert';
import { TestWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

Given('I am on the login page', async function (this: TestWorld) {
  const login = new LoginPage(this.page);
  await login.open();
});

When(
  'I sign in as {string} with password {string}',
  async function (this: TestWorld, user: string, pass: string) {
    const login = new LoginPage(this.page);
    await login.loginAs(user, pass);
  }
);

Then('I see the inventory page', async function (this: TestWorld) {
  const inventory = new InventoryPage(this.page);
  assert.equal(await inventory.isLoaded(), true, 'inventory page did not load');
});

Then('I see the error message {string}', async function (this: TestWorld, expected: string) {
  const login = new LoginPage(this.page);
  const actual = await login.getErrorText();
  assert.ok(
    actual.includes(expected),
    `expected error to include "${expected}", got "${actual}"`
  );
});
