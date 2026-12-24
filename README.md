# Layered WebdriverIO framework

Refactoring of the "Inventory Logic" suite for [saucedemo.com](https://www.saucedemo.com/) using the Page Object pattern and a layered architecture (DRY, KISS, YAGNI).

## Layers

```
src/
  core/
    base.page.js
    base.component.js
  business/          
    components/
      header.component.js  
      inventory-item.component.js
    pages/
      login.page.js
      inventory.page.js          
    data/
      users.js                   
      products.js                
      sort-options.js            
tests/                     
  config/wdio.conf.js
  specs/inventory.spec.js
```

## Patterns used

- **Page Object** for pages and **Page Component** for reusable UI parts (header, product card).
- **Inheritance**: every page extends `BasePage` and every component extends `BaseComponent`.
- **Singleton**: each page module exports a single instance.
- **Data Provider**: UC-2 runs once for every product pair in `cartProducts`.

## Running

```
npm install
npm test
```

Specs run in Edge and Firefox in parallel. Each test starts from an empty cart because
`afterTest` opens a new browser session after every test.

## Reports

- **Spec report**: printed in the console during the run.
- **HTML report**: `reports/html-reports/master-report.html`, created at the end of every run
  (it opens in the browser automatically, except on CI). When a test fails, a screenshot of the
  page is added to that test in the report.

The `reports` folder is generated on every run and is excluded from Git.

## Scenarios

- **UC-1 Sorting**: log in as `standard_user`, sort by "Price (low to high)", read all prices,
  and assert they equal an ascending-sorted copy of themselves.
- **UC-2 Cart state**: add two different products, check the badge shows `2`, remove one with the
  "Remove" button, check the badge shows `1`.
