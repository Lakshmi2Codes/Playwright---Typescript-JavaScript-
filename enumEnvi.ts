// Step 1: Create the Environment enum
enum Environment {
  LOCAL      = 'LOCAL',
  DEVELOPMENT = 'DEVELOPMENT',
  STAGING    = 'STAGING',
  PRODUCTION = 'PRODUCTION'
}
// Step 2 & 3: Function that accepts Environment and returns void
function runTests(env: Environment): void {
  console.log(`Running tests against the ${env} environment.`);
}
// Step 4: Example calls using different enum values
runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);

