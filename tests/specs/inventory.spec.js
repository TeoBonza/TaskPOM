import { expect } from '@wdio/globals';
import LoginPage from '../../src/business/pages/login.page.js';
import InventoryPage from '../../src/business/pages/inventory.page.js';
import { users } from '../../src/business/data/users.js';
import { cartProducts } from '../../src/business/data/products.js';
import { sortOptions } from '../../src/business/data/sort-options.js';

describe('Inventory logic', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login(users.standard);
    });

    it('UC-1: should sort items by price from low to high', async () => {
        await InventoryPage.sortBy(sortOptions.priceLowToHigh);

        const prices = await InventoryPage.getItemPrices();
        expect(prices.length).toBeGreaterThan(0);

        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedPrices);
    });

    cartProducts.forEach((products) => {
        it(`UC-2: should update the cart badge with "${products.first}" and "${products.second}"`, async () => {
            await InventoryPage.item(products.first).addToCart();
            await InventoryPage.item(products.second).addToCart();
            await expect(InventoryPage.header.cartBadge).toHaveText('2');

            await InventoryPage.item(products.first).removeFromCart();
            await expect(InventoryPage.header.cartBadge).toHaveText('1');
        });
    });
});
