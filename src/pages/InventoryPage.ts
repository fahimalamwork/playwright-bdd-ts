import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private readonly heading: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('.title');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async isLoaded(): Promise<boolean> {
    return (await this.heading.textContent()) === 'Products';
  }

  async addItemToCart(itemName: string): Promise<void> {
    const id = itemName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`[data-test="add-to-cart-${id}"]`).click();
  }

  async cartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) return 0;
    return parseInt((await this.cartBadge.textContent()) ?? '0', 10);
  }

  async openCart(): Promise<void> {
    await this.clickWhenStable(this.cartLink);
  }
}
