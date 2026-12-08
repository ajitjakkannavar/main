const fs = require('fs');
const path = require('path');

class Logger {
  constructor(moduleName) {
    this.moduleName = moduleName;
    this.logDir = 'logs';

    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${this.moduleName}] ${message}`;
    console.log(logMessage);

    const logFile = path.join(this.logDir, `${this.moduleName}.log`);
    fs.appendFileSync(logFile, logMessage + '\n');
  }

  info(message) {
    this.log(`INFO: ${message}`);
  }

  error(message) {
    this.log(`ERROR: ${message}`);
  }

  testStart(testName) {
    this.info(`START: ${testName}`);
  }

  testPass(testName) {
    this.info(`PASSED: ${testName}`);
  }

  testFail(testName, error) {
    this.error(`FAILED: ${testName} - ${error.message}`);
  }
}

module.exports = { Logger };
