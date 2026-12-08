import { browser } from '@wdio/globals';

// Base class for all pages
export default class BasePage {
    constructor(url) {
        this.url = url;
    }

    async open() {
        await browser.url(this.url);
    }
}
