// Natural Language Processing
exports.parseNaturalLanguage = (query) => {
  const lowerQuery = query.toLowerCase().trim();
  const filters = {};

  // Palindrome detection
  if (lowerQuery.includes("palindrom")) {
    filters.is_palindrome = "true";
  }

  // Word count detection
  if (lowerQuery.match(/\bsingle word\b|\bone word\b/)) {
    filters.word_count = "1";
  } else if (lowerQuery.match(/\btwo words?\b/)) {
    filters.word_count = "2";
  } else if (lowerQuery.match(/\bthree words?\b/)) {
    filters.word_count = "3";
  }

  // Length - "longer than X"
  const longerMatch = lowerQuery.match(/longer than (\d+)/);
  if (longerMatch) {
    filters.min_length = String(parseInt(longerMatch[1]) + 1);
  }

  // Length - "shorter than X"
  const shorterMatch = lowerQuery.match(/shorter than (\d+)/);
  if (shorterMatch) {
    filters.max_length = String(parseInt(shorterMatch[1]) - 1);
  }

  // Length - "at least X characters"
  const atLeastMatch = lowerQuery.match(/at least (\d+)/);
  if (atLeastMatch) {
    filters.min_length = atLeastMatch[1];
  }

  // Character contains
  const containsMatch = lowerQuery.match(
    /contain(?:s|ing)? (?:the letter |the character )?([a-z])/
  );
  if (containsMatch) {
    filters.contains_character = containsMatch[1];
  }

  // "first vowel" = 'a'
  if (lowerQuery.includes("first vowel")) {
    filters.contains_character = "a";
  }

  // Check for conflicts
  if (filters.min_length && filters.max_length) {
    if (parseInt(filters.min_length) > parseInt(filters.max_length)) {
      throw new Error(
        "Conflicting filters: min_length cannot be greater than max_length"
      );
    }
  }

  // No filters parsed = error
  if (Object.keys(filters).length === 0) {
    throw new Error("Unable to parse natural language query");
  }

  return filters;
};
