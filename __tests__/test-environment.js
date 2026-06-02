// Custom test environment to handle ESM modules
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { jest } from '@jest/globals';

class CustomTestEnvironment {
  constructor(config, context) {
    this.config = config;
    this.context = context;
  }

  async setup() {
    // Make jest available globally
    global.jest = jest;
    
    // Set a default timeout for all tests
    jest.setTimeout(30000);
    
    return Promise.resolve();
  }

  async teardown() {
    // Cleanup
    return Promise.resolve();
  }

  getVmContext() {
    return {};
  }
}

export default CustomTestEnvironment;
