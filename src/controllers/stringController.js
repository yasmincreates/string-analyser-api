// Controllers - Handle HTTP requests
const store = require("../storage/inMemoryStore");
const stringService = require("../services/stringService");
const nlpService = require("../services/nlpService");

// POST /strings
exports.createString = async (req, res, next) => {
  try {
    const { value } = req.body;

    if (value === undefined) {
      return res.status(400).json({ error: 'Missing "value" field' });
    }

    if (typeof value !== "string") {
      return res.status(422).json({ error: "Value must be a string" });
    }

    if (value.trim().length === 0) {
      return res.status(422).json({ error: "Value cannot be empty" });
    }

    const existing = store.findByValue(value);
    if (existing) {
      return res.status(409).json({
        error: "String already exists",
        existing_id: existing.id,
      });
    }

    const analysis = stringService.analyzeString(value);
    store.create(analysis);

    res.status(201).json(analysis);
  } catch (error) {
    next(error);
  }
};

// GET /strings/:value
exports.getString = async (req, res, next) => {
  try {
    const { value } = req.params;
    const string = store.findByValue(value);

    if (!string) {
      return res.status(404).json({ error: "String not found" });
    }

    res.status(200).json(string);
  } catch (error) {
    next(error);
  }
};

// GET /strings
exports.getAllStrings = async (req, res, next) => {
  try {
    let results;
    let filters = {};

    if (Object.keys(req.query).length > 0) {
      filters = stringService.parseFilters(req.query);
      results = store.findWithFilters(filters);
    } else {
      results = store.findAll();
    }

    res.status(200).json({
      data: results,
      count: results.length,
      filters_applied: filters,
    });
  } catch (error) {
    if (error.message.includes("Invalid")) {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
};

// GET /strings/filter-by-natural-language
exports.filterByNaturalLanguage = async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: "Missing query parameter" });
    }

    let parsedFilters;
    try {
      parsedFilters = nlpService.parseNaturalLanguage(query);
    } catch (error) {
      if (error.message.includes("Conflicting")) {
        return res.status(422).json({ error: error.message });
      }
      return res.status(400).json({ error: error.message });
    }

    const filters = stringService.parseFilters(parsedFilters);
    const results = store.findWithFilters(filters);

    res.status(200).json({
      data: results,
      count: results.length,
      interpreted_query: {
        original: query,
        parsed_filters: filters,
      },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /strings/:value
exports.deleteString = async (req, res, next) => {
  try {
    const { value } = req.params;
    const deleted = store.deleteByValue(value);

    if (!deleted) {
      return res.status(404).json({ error: "String not found" });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
