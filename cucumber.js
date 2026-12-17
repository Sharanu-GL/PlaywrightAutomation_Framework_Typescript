module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['hooks/**/*.ts', 'steps/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: [
      'progress',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html',
      'allure-cucumberjs/reporter'
    ],
    formatOptions: {
      resultsDir: 'reports/allure-results'
    }
  }
};