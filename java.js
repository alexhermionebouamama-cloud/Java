
// =================================================================
// 1. STRING REVERSE FUNCTION
// =================================================================
// Reverse a String: Loops backwards through the letters
function reverseString(str) {
    let reversedText = "";
    // Start at the last character and count down to 0
    for (let i = str.length - 1; i >= 0; i--) {
        reversedText = reversedText + str[i];
    }
    return reversedText;
}
// Count Characters: Returns the total count of letters/spaces
function countCharacters(str) {
    let totalCount = str.length;
    return totalCount;
}
// Capitalize Words: Capitalizes the first letter of every word
function capitalizeWords(Nour) {
    let wordsArray = Nour.split(" "); // Split Nour into individual words
    
    for (let i = 0; i < wordsArray.length; i++) {
        let currentWord = wordsArray[i];
        // Upper case the first letter, then add the rest of the word
        let CapitalLetter = currentWord.charAt(0).toUpperCase();
        let restOfWord = currentWord.slice(1);
        
        wordsArray[i] = CapitalLetter + restOfWord;
    }
    return wordsArray.join(" "); // Put the words back into a sentence
}
// =================================================================
// 2. ARRAY FUNCTIONS
// =================================================================
// Find Maximum: Compares numbers to find the biggest
function findMax(arr) {
    let MaxNumber = arr[0]; // Start by assuming index 0 is the biggest
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > MaxNumber) {
            MaxNumber = arr[i]; // Found a bigger number, update our variable
        }
    }
    return MaxNumber;
}
// Find Minimum: Compares numbers to find the smallest
function findMin(arr) {
    let MinNumber = arr[0]; // Start by assuming index 0 is the smallest
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < MinNumber) {
            MinNumber = arr[i]; // Found a smaller number, update our variable
        }
    }
    return MinNumber;
}
// Sum of Array: Adds all the numbers together
function sumArray(arr) {
    let runningTotal = 0;
    for (let i = 0; i < arr.length; i++) {
        runningTotal = runningTotal + arr[i];
    }
    return runningTotal;
}
// Filter Array: Keeps numbers that pass a custom condition
function filterArray(arr, conditionFn) {
    let filteredResults = [];
    for (let i = 0; i < arr.length; i++) {
        // If the number matches the criteria rule, save it
        if (conditionFn(arr[i]) === true) {
            filteredResults.push(arr[i]);
        }
    }
    return filteredResults;
}
// =================================================================
// 3. MATHEMATICAL FUNCTIONS
// =================================================================
// Factorial: Multiplies down to 1 (e.g., 4! = 4 * 3 * 2 * 1)
function factorial(n) {
    let finalAnswer = 1;
    for (let i = 2; i <= n; i++) {
        finalAnswer = finalAnswer * i;
    }
    return finalAnswer;
}
// Prime Number Check: Checks if a number can only be divided by 1 and itself
function isPrime(n) {
    if (n <= 1) return false; // 0 and 1 are never prime

    // Try to divide n by every number from 2 
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false; 
    }
    return true; 
}
}
// The Fibonacci sequence is a mathematical series where each number is the sum of the two preceding ones.
//  It typically starts with (0) and (1), generating the pattern: (0, 1, 1, 2, 3, 5, 8, 13, 21, 34), and so on.
// This definition is from the net as you suggested in the project's instructions.
function generateFibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];

    let fibList = [0, 1]; // Baseline starting sequence

    for (let i = 2; i < terms; i++) {
        let lastNumber = fibList[i - 1];
        let secondToLast = fibList[i - 2];
        
        let nextNumber = lastNumber + secondToLast;
        fibList.push(nextNumber); // Add the new calculation to the list
    }
    return fibList;
}