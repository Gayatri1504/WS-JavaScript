let sentence = prompt("Enter a sentence:");

let charCount = 0;
let vowelCount = 0;
let consonantCount = 0;
let spaceCount = 0;
let reversedSentence = "";

let currentWord = "";
let longestWord = "";

// Loop through the sentence from start to end
for (let i = 0; i < sentence.length; i++) {
  let ch = sentence[i];

  // 1 & 4. Count spaces vs characters (excluding spaces)
  if (ch === " ") {
    spaceCount++;

    // Check if the word that just ended is the longest word
    if (currentWord.length > longestWord.length) {
      longestWord = currentWord;
    }
    currentWord = ""; // Reset for the next word
  } else {
    charCount++;
    currentWord = currentWord + ch; // Build the current word

    // Check if character is an alphabet (a-z or A-Z)
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {

      if (
        ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u' ||
        ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U'
      ) {
        vowelCount++;
      } else {

        consonantCount++;
      }
    }
  }
}

// Check the very last word after the loop finishes
if (currentWord.length > longestWord.length) {
  longestWord = currentWord;
}

// 5. Reverse the sentence using a backward loop
for (let i = sentence.length - 1; i >= 0; i--) {
  reversedSentence = reversedSentence + sentence[i];
}

console.log("Sentence: " + sentence);
console.log("Total characters (excluding spaces): " + charCount);
console.log("Number of vowels: " + vowelCount);
console.log("Number of consonants: " + consonantCount);
console.log("Number of spaces: " + spaceCount);
console.log("Reversed sentence: " + reversedSentence);
console.log("Longest word: " + longestWord);