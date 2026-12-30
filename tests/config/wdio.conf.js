import { ReportAggregator, ReportEvents } from '@wdio/html-reporter';

let reportAggregator;

export const config = {
    runner: 'local',
    specs: ['../specs/**/*.spec.js'],
    maxInstances: 4,
    // On CI (GitHub Actions) there is no screen, so the browsers run headless
    capabilities: [
        {
            browserName: 'MicrosoftEdge',
            'ms:edgeOptions': { args: process.env.CI ? ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] : [] }
        },
        { browserName: 'firefox', 'moz:firefoxOptions': { args: process.env.CI ? ['-headless'] : [] } }
    ],
    baseUrl: 'https://www.saucedemo.com',
    logLevel: 'warn',
    waitforTimeout: 10000,
    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    reporters: [
        'spec',
        [
            'html',
            {
                outputDir: './reports/html-reports/',
                filename: 'report.html',
                reportTitle: 'Test Report Title',
                logFile: './reports/html-reports/reporter.log',
                useOnAfterCommandForScreenshot: false
            }
        ]
    ],

    onPrepare: function () {
        reportAggregator = new ReportAggregator({
            outputDir: './reports/html-reports/',
            filename: 'master-report.html',
            reportTitle: 'Master Report',
            linkScreenshots: true,
            collapseTests: true,
            showInBrowser: !process.env.CI
        });
        reportAggregator.clean();
    },

    onComplete: async function () {
        await reportAggregator.createReport();
    },

    afterTest: async (test, context, result) => {
        // Screenshot of the page when a test fails, added to the HTML report
        if (!result.passed) {
            const screenshot = `./reports/html-reports/screenshots/${Date.now()}.png`;
            await browser.saveScreenshot(screenshot);
            new ReportEvents().logScreenshot(screenshot);
        }
        await browser.reloadSession();
    }
};
