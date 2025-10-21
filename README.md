# String Analyzer API ✨

> Built for HNG Internship Stage 1 - A REST API that analyzes strings and makes them searchable.

[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.18-blue.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## What This Does

Ever wondered if a string is a palindrome? How many unique characters it has? This API does that and more - it analyzes strings, stores their properties, and lets you search through them with filters or even natural language queries.

**The cool part?** Ask it "show me all single word palindromic strings" and it actually understands you.

---

## Quick Start 🚀
```bash
# Clone this repo
git clone https://github.com/yasmincreates/string-analyzer-api.git
cd string-analyzer-api

# Install dependencies
npm install

# Start the server
npm start

# Server runs on http://localhost:3000
```

---

## What It Analyzes

For each string you send, it computes:

- **Length** - Total characters
- **Is Palindrome** - Reads the same forwards and backwards (case-insensitive)
- **Unique Characters** - Count of distinct characters
- **Word Count** - Number of words (split by spaces)
- **SHA-256 Hash** - Unique identifier
- **Character Frequency** - How many times each character appears

Example:
```json
{
  "value": "hello world",
  "properties": {
    "length": 11,
    "is_palindrome": false,
    "unique_characters": 8,
    "word_count": 2,
    "sha256_hash": "b94d27b...",
    "character_frequency_map": {
      "h": 1, "e": 1, "l": 3, "o": 2, " ": 1, "w": 1, "r": 1, "d": 1
    }
  }
}
```

---

## API Endpoints

### 1. Create/Analyze a String
```http
POST /strings
Content-Type: application/json

{
  "value": "hello world"
}
```

**Response (201):**
```json
{
  "id": "hash...",
  "value": "hello world",
  "properties": { ... },
  "created_at": "2025-10-20T..."
}
```

**Errors:**
- `400` - Missing or invalid value
- `409` - String already exists
- `422` - Value is not a string

---

### 2. Get a Specific String
```http
GET /strings/hello%20world
```

**Response (200):** Returns the stored string data

**Errors:**
- `404` - String not found

---

### 3. Get All Strings (with Filters)
```http
GET /strings?is_palindrome=true&word_count=1
```

**Available Filters:**
- `is_palindrome` - true/false
- `min_length` - Minimum string length
- `max_length` - Maximum string length
- `word_count` - Exact number of words
- `contains_character` - Single character to search for

**Response (200):**
```json
{
  "data": [ ... ],
  "count": 5,
  "filters_applied": {
    "is_palindrome": true,
    "word_count": 1
  }
}
```

---

### 4. Natural Language Search 🧠

This is the fun one. Ask in plain English:
```http
GET /strings/filter-by-natural-language?query=all single word palindromic strings
```

**What it understands:**
- "single word palindromic strings" → `word_count=1, is_palindrome=true`
- "strings longer than 10 characters" → `min_length=11`
- "strings containing the letter z" → `contains_character=z`
- "palindromic strings with the first vowel" → `is_palindrome=true, contains_character=a`

**Response (200):**
```json
{
  "data": [ ... ],
  "count": 3,
  "interpreted_query": {
    "original": "all single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}
```

**Errors:**
- `400` - Can't parse the query
- `422` - Conflicting filters (e.g., min > max)

---

### 5. Delete a String
```http
DELETE /strings/hello%20world
```

**Response (204):** No content (success)

**Errors:**
- `404` - String not found

---

## Tech Stack

| What | Why |
|------|-----|
| **Node.js + Express** | Fast, simple, I already know JavaScript |
| **In-Memory Storage** | No database setup needed, perfect for this task |
| **Crypto (SHA-256)** | Built into Node, generates unique IDs |

---

## Project Structure
```
src/
├── controllers/      # Request handlers
├── routes/          # API route definitions
├── services/        # Business logic (analysis, NLP)
├── middleware/      # Error handling
├── storage/         # In-memory data store
└── server.js        # Entry point
```

Clean separation of concerns. Each file does one thing.

---

## Running Locally

### Prerequisites
- Node.js v16 or higher
- npm (comes with Node)

### Setup
```bash
# Install dependencies
npm install

# Start server (production mode)
npm start

# Or development mode with auto-reload
npm run dev
```

### Testing
Use curl, Postman, or Thunder Client:
```bash
# Create a string
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value":"racecar"}'

# Get all palindromes
curl "http://localhost:3000/strings?is_palindrome=true"

# Natural language search
curl "http://localhost:3000/strings/filter-by-natural-language?query=single%20word%20palindromes"
```

---

## Deployment

Deployed on Railway because it's simple and works.

**Steps:**
1. Push code to GitHub
2. Connect Railway to your repo
3. Railway auto-detects Node.js
4. Generate domain
5. Done

No environment variables needed (everything's in-memory).

---

## What I Learned

This was Stage 1 of HNG Internship. Harder than Stage 0.

**Technical:**
- In-memory data structures (Map for fast lookups)
- String algorithms (palindrome detection, character frequency)
- Query parameter parsing and validation
- Basic natural language processing (regex patterns, keyword matching)
- Proper HTTP status codes (400, 404, 409, 422)

**The hard parts:**
- Natural language parsing (so many edge cases)
- Making sure routes are in the right order (filter-by-natural-language before /:value)
- Handling all the different error scenarios
- Testing every single filter combination

**The biggest lesson:**
Sometimes all you need is to walk away for a bit and come back with "fresh eyes"
---

## Known Limitations

- **Data doesn't persist** - When the server restarts, all data is lost. That's fine for this task, but a real app would use a database.
- **No authentication** - Anyone can add/delete strings
- **Basic NLP** - The natural language parser uses regex patterns, not actual NLP models

For a learning project? These are features, not bugs. Keeps it simple.

---

## Contributing

This is a learning project for HNG Internship, so I'm not accepting PRs. But if you're learning backend too, feel free to fork it and build on it!

---

## Author

**Yasmin Abdulrahman**

Building in public. Learning backend development through HNG Internship.

- GitHub: [@yasmincreates](https://github.com/yasmincreates)
- Linkedin: https://www.linkedin.com/in/yasminabdulrahman/


---

## License
MIT 

---

**Built for HNG Internship Cohort 13**

Learn more: [hng.tech](https://hng.tech)

*Stage 0 taught me APIs and deployment. Stage 1 taught me everything else.*