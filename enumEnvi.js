"use strict";
// Step 1: Create the Environment enum
var Environment;
(function (Environment) {
    Environment["LOCAL"] = "LOCAL";
    Environment["DEVELOPMENT"] = "DEVELOPMENT";
    Environment["STAGING"] = "STAGING";
    Environment["PRODUCTION"] = "PRODUCTION";
})(Environment || (Environment = {}));
// Step 2 & 3: Function that accepts Environment and returns void
function runTests(env) {
    console.log(`Running tests against the ${env} environment.`);
}
// Step 4: Example calls using different enum values
runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);
