// String analysis logic
const crypto = require("crypto");

exports.analyzeString = (value) => {
  const sha256Hash = crypto.createHash("sha256").update(value).digest("hex");

  return {
    id: sha256Hash,
    value: value,
    properties: {
      length: value.length,
      is_palindrome: isPalindrome(value),
      unique_characters: countUniqueCharacters(value),
      word_count: countWords(value),
      sha256_hash: sha256Hash,
      character_frequency_map: getCharacterFrequency(value),
    },
    created_at: new Date().toISOString(),
  };
};

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

function countUniqueCharacters(str) {
  return new Set(str).size;
}

function countWords(str) {
  return str
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
}

function getCharacterFrequency(str) {
  const frequency = {};
  for (const char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }
  return frequency;
}

exports.parseFilters = (queryParams) => {
  const filters = {};

  if (queryParams.is_palindrome !== undefined) {
    if (
      queryParams.is_palindrome !== "true" &&
      queryParams.is_palindrome !== "false"
    ) {
      throw new Error("Invalid is_palindrome: must be true or false");
    }
    filters.is_palindrome = queryParams.is_palindrome === "true";
  }

  if (queryParams.min_length !== undefined) {
    const minLen = parseInt(queryParams.min_length);
    if (isNaN(minLen) || minLen < 0) {
      throw new Error("Invalid min_length: must be a non-negative number");
    }
    filters.min_length = minLen;
  }

  if (queryParams.max_length !== undefined) {
    const maxLen = parseInt(queryParams.max_length);
    if (isNaN(maxLen) || maxLen < 0) {
      throw new Error("Invalid max_length: must be a non-negative number");
    }
    filters.max_length = maxLen;
  }

  if (queryParams.word_count !== undefined) {
    const wordCount = parseInt(queryParams.word_count);
    if (isNaN(wordCount) || wordCount < 0) {
      throw new Error("Invalid word_count: must be a non-negative number");
    }
    filters.word_count = wordCount;
  }

  if (queryParams.contains_character !== undefined) {
    if (queryParams.contains_character.length !== 1) {
      throw new Error("Invalid contains_character: must be a single character");
    }
    filters.contains_character = queryParams.contains_character;
  }

  return filters;
};
