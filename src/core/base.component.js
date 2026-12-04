import { $ } from '@wdio/globals';

// Base class for all components
export default class BaseComponent {
    constructor(rootSelector) {
        this.rootSelector = rootSelector;
    }

    get rootEl() {
        return $(this.rootSelector);
    }
}
