import { $, $$ } from '@wdio/globals';
import BasePage from '../../core/base.page.js';
import HeaderComponent from '../components/header.component.js';
import InventoryItemComponent from '../components/inventory-item.component.js';

class InventoryPage extends BasePage {
    constructor() {
        super('/inventory.html');
        this.header = new HeaderComponent();
    }

    get sortDropdown() {
        return $('//select[@data-test="product-sort-container"]');
    }

    get itemPrices() {
        return $$('//div[normalize-space(@class)="inventory_item_price"]');
    }

    item(productName) {
        return new InventoryItemComponent(productName);
    }

    async sortBy(sortOption) {
        await this.sortDropdown.selectByVisibleText(sortOption);
    }

    async getItemPrices() {
        const priceElements = await this.itemPrices;
        const prices = [];
        for (const priceElement of priceElements) {
            const text = await priceElement.getText();
            prices.push(parseFloat(text.replace('$', '')));
        }
        return prices;
    }
}

export default new InventoryPage();
