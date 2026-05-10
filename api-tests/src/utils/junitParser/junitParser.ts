import { XMLParser } from 'fast-xml-parser';

export interface TestFailure {
  suite: string;
  test: string;
  message?: string;
}

export interface JUnitSummary {
  totalTests: number;
  passed: number;
  failed: number;
  skipped: number;
  successRate: number;
  totalTimeSec: number;
  failures: TestFailure[];
  slowTests: { suite: string; test: string; time: number }[];
}

export class JUnitParser {
  private parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: ''
  });

  parse(xml: string): JUnitSummary {
    const parsed = this.parser.parse(xml);
    const suites = this.normalizeSuites(parsed.testsuites.testsuite);

    let totalTests = 0;
    let failed = 0;
    let skipped = 0;
    let totalTime = 0;

    const failures: TestFailure[] = [];
    const slowTests: { suite: string; test: string; time: number }[] = [];

    for (const suite of suites) {
      const suiteName = suite.name || 'Unnamed Suite';
      totalTests += Number(suite.tests || 0);
      failed += Number(suite.failures || 0);
      skipped += Number(suite.skipped || 0);
      totalTime += Number(suite.time || 0);

      const cases = this.normalizeCases(suite.testcase);

      for (const tc of cases) {
        const time = Number(tc.time || 0);

        if (tc.failure) {
          failures.push({
            suite: suiteName,
            test: tc.name,
            message: this.extractMessage(tc.failure)
          });
        }
      }
    }

    const passed = totalTests - failed - skipped;

    return {
      totalTests,
      passed,
      failed,
      skipped,
      successRate: totalTests === 0 ? 0 : Math.round((passed / totalTests) * 100),
      totalTimeSec: Number(totalTime.toFixed(2)),
      failures: failures.slice(0, 5),
      slowTests: slowTests.sort((a, b) => b.time - a.time).slice(0, 5)
    };
  }

  private normalizeSuites(input: any): any[] {
    if (!input) return [];
    return Array.isArray(input) ? input : [input];
  }

  private normalizeCases(input: any): any[] {
    if (!input) return [];
    return Array.isArray(input) ? input : [input];
  }

  private extractMessage(failure: any): string {
    if (typeof failure === 'string') return failure;
    return failure.message || failure['#text'] || '';
  }
}
