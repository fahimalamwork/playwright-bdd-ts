import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async itemCount(): Promise<number> {
    return this.items.count();
  }

  async hasItem(name: string): Promise<boolean> {
    return (await this.page.locator('.cart_item', { hasText: name }).count()) > 0;
  }

  async checkout(): Promise<void> {
    await this.clickWhenStable(this.checkoutButton);
  }
}
