import BaseComponent from '../../core/base.component.js';

// A single product card on the inventory page, located by the product name
export default class InventoryItemComponent extends BaseComponent {
    constructor(productName) {
        super(`//div[normalize-space(@class)="inventory_item"][.//div[normalize-space(@class)="inventory_item_name" and normalize-space()="${productName}"]]`);
    }

    get addToCartButton() {
        return this.rootEl.$('.//button[normalize-space()="Add to cart"]');
    }

    get removeButton() {
        return this.rootEl.$('.//button[normalize-space()="Remove"]');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }
}
