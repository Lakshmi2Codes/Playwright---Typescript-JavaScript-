// STEP 1 - Declare global variable
let browser = "Chrome";
console.log("Browser:", browser);
// STEP 2 - Create checkBrowserVersion function
//          that accepts a callback function as argument
function checkBrowserVersion(callback) {
    console.log("Checking browser version...");
//     2 second delay
    setTimeout(() => {
        callback(browser);
    }, 2000)
}
// STEP 3 - Write callback function
function displayBrowser(browser) {
    console.log("Browser version using callback:", browser);
}
// STEP 4 - Call checkBrowserVersion and pass callback function
checkBrowserVersion(displayBrowser);
