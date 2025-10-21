// In-memory data storage
class InMemoryStore {
  constructor() {
    this.strings = new Map();
  }

  create(stringData) {
    if (this.strings.has(stringData.id)) {
      throw new Error("String already exists");
    }
    this.strings.set(stringData.id, stringData);
    return stringData;
  }

  findById(id) {
    return this.strings.get(id);
  }

  findByValue(value) {
    for (const string of this.strings.values()) {
      if (string.value === value) {
        return string;
      }
    }
    return null;
  }

  findAll() {
    return Array.from(this.strings.values());
  }

  findWithFilters(filters) {
    let results = this.findAll();

    if (filters.is_palindrome !== undefined) {
      results = results.filter(
        (s) => s.properties.is_palindrome === filters.is_palindrome
      );
    }

    if (filters.min_length !== undefined) {
      results = results.filter(
        (s) => s.properties.length >= filters.min_length
      );
    }

    if (filters.max_length !== undefined) {
      results = results.filter(
        (s) => s.properties.length <= filters.max_length
      );
    }

    if (filters.word_count !== undefined) {
      results = results.filter(
        (s) => s.properties.word_count === filters.word_count
      );
    }

    if (filters.contains_character !== undefined) {
      results = results.filter((s) => {
        return (
          s.properties.character_frequency_map[filters.contains_character] > 0
        );
      });
    }

    return results;
  }

  deleteByValue(value) {
    for (const [id, string] of this.strings.entries()) {
      if (string.value === value) {
        this.strings.delete(id);
        return true;
      }
    }
    return false;
  }

  count() {
    return this.strings.size;
  }
}

module.exports = new InMemoryStore();
