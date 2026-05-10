import { defineConfig } from 'vitest/config';
import { REPORTS_DIR } from './src/config/env';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 10000,
    reporters: ['default', 'junit', 'html'],
    outputFile: {
      junit: `${REPORTS_DIR}/junit.xml`,
      html: `${REPORTS_DIR}/html/index.html`
    }
  }
});
