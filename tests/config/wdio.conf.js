import { ReportAggregator } from '@wdio/html-reporter'

let reportAggregator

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
    reporters: ['spec',
        ['html', {
            outputDir: './reports/html-reports/',
            filename: 'report.html',
            reportTitle: 'Test Report Title',
            logFile: './reports/html-reports/reporter.log',
            useOnAfterCommandForScreenshot: false
        }]
    ],

    onPrepare: function (config, capabilities) {
        reportAggregator = new ReportAggregator({
            outputDir: './reports/html-reports/',
            filename: 'master-report.html',
            reportTitle: 'Master Report',
            linkScreenshots: true,
            collapseTests: true,
            showInBrowser: true
        })
        reportAggregator.clean()
    },

    onComplete: async function () {
        await reportAggregator.createReport()
    },

    afterTest: async () => {
        await browser.reloadSession();
    }
};
