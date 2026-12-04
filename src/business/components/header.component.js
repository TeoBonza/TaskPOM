import BaseComponent from '../../core/base.component.js';

export default class HeaderComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="primary-header"]');
    }

    get cartBadge() {
        return this.rootEl.$('.//span[@data-test="shopping-cart-badge"]');
    }
}
