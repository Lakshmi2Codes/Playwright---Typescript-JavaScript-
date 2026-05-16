// ============================================
// ACTIVITY 1: Print Odd Numbers between 1-25
// ============================================

function printOddNumbers() {
  console.log("Odd numbers between 1 and 25:");
  for (let i = 1; i <= 25; i += 2) {
    console.log(i);
  }
}

printOddNumbers();


// ============================================
// ACTIVITY 2: Reverse a String & Check Palindrome
// ============================================

function isPalindrome(value) {
  const reversed = value.split("").reverse().join("");

  console.log(`Original : ${value}`);
  console.log(`Reversed : ${reversed}`);

  if (value === reversed) {
    console.log(`✅ "${value}" is a Palindrome! (${value} = ${reversed})`);
  } else {
    console.log(`❌ "${value}" is NOT a Palindrome! (${value} ≠ ${reversed})`);
  }
}

isPalindrome("madam");   // ✅ Palindrome
isPalindrome("hello");   // ❌ Not a Palindrome
isPalindrome("racecar"); // ✅ Palindrome




