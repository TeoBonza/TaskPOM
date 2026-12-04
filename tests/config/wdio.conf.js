export const config = {
    runner: 'local',
    specs: ['../specs/**/*.spec.js'],
    maxInstances: 4,
    capabilities: [
        { browserName: 'MicrosoftEdge' },
        { browserName: 'firefox' }
    ],
    baseUrl: 'https://www.saucedemo.com',
    logLevel: 'warn',
    waitforTimeout: 10000,
    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    reporters: ['spec'],
    afterTest: async () => {
        await browser.reloadSession();
    }
};
