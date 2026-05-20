import { When, Then } from '@cucumber/cucumber';
import { strict as assert } from 'node:assert';
import { TestWorld } from '../support/world';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

When('I add {string} to the cart', async function (this: TestWorld, item: string) {
  const inventory = new InventoryPage(this.page);
  await inventory.addItemToCart(item);
});

Then('the cart badge shows {int}', async function (this: TestWorld, count: number) {
  const inventory = new InventoryPage(this.page);
  assert.equal(await inventory.cartCount(), count);
});

When('I open the cart', async function (this: TestWorld) {
  const inventory = new InventoryPage(this.page);
  await inventory.openCart();
});

Then('the cart contains {string}', async function (this: TestWorld, name: string) {
  const cart = new CartPage(this.page);
  assert.equal(await cart.hasItem(name), true, `cart does not contain "${name}"`);
});
