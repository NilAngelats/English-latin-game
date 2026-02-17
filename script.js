const sentence = process.argv.slice(2);

/** If the input is empty */
if (!sentence.length) {
  console.log("Please enter a sentence to translate!");
  return;
}

const vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

/**
 * Capitalizes the first letter of the word.
 *
 * @param {string} word
 * @returns {string} The same word with the first letter capitalized.
 */

const capitalize = (word) => {
  return word[0].toUpperCase() + word.slice(1);
};

/**
 * Extracts non-letter characters from a word.
 *
 * @param {string} word - The input word to process.
 * @returns {[string, string]} An array where:
 *   - The first element is the word without trailing symbols.
 *   - The second element is the extracted trailing symbol(s), or an empty string if none exist.
 */

const checkSymbol = (word) => {
  /** The match check if there is a symbol, and returns the symbol/s */
  const match = word.match(/[^a-zA-Z]+$/);

  if (match) {
    return [word.slice(0, -match[0].length), match[0]];
  } else {
    return [word, ""];
  }
};

const convertWord = function (initialWord, index) {
  /** It checks if it has a symbol and extract it. */
  let [word, symbol] = checkSymbol(initialWord);

  /** It checks if it's the first letter of the sentence or if the word before had a "." */
  if (!index || sentence[index - 1].endsWith(".")) {
    word = capitalize(word);
  }

  /** If it's just one letter, return the letter */
  if (word.length === 1) return word + symbol;

  const [firstLetter, secondLetter, ...rest] = word;

  if (vowels.includes(firstLetter)) {
    return word + "way" + symbol;
  } else if (vowels.includes(secondLetter)) {
    const [moved, ...restElseIf] = word;
    return restElseIf.join("") + moved + "ay" + symbol;
  } else {
    return rest.join("") + firstLetter + secondLetter + symbol;
  }
};

console.log(sentence.map((word, index) => convertWord(word, index)).join(" "));
