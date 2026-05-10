module.exports = {
  compilerOptions: {
    target: 'ES2020',
    module: 'ESNext',
    moduleResolution: 'Node',
    outDir: 'dist',
    strict: true,
    esModuleInterop: true,
    skipLibCheck: true,
    baseUrl: './src',
    allowSyntheticDefaultImports: true,
    paths: {
      '@env': ['.env'],
      '@vitest/config': ['../vitest.config.ts'],
      '@config/*': ['config/*'],
      '@http_client/*': ['http_client/*'],
      '@api/*': ['api/*'],
      '@utils/*': ['utils/*']
    }
  },
  include: ['src']
};
