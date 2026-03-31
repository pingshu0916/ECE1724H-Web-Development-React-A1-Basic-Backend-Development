// Request logger middleware
const requestLogger = (req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
};

// Validate paper input
const validatePaper = (paper) => {
  // TODO: Implement paper validation
  // Return an array of error messages, empty array if validation passes
  //
  // Required fields validation:
  // - title: non-empty string
  // - authors: non-empty string
  // - published_in: non-empty string
  // - year: integer greater than 1900
  //
  // Error message format should match the handout, for example:
  // - "Title is required"
  // - "Authors are required"
  // - "Published venue is required"
  // - "Published year is required"
  // - "Valid year after 1900 is required"
  const errors = [];

  if (!paper.title || typeof paper.title !== 'string' || paper.title.trim() === '') {
    errors.push("Title is required");
  }
  if (!paper.authors || typeof paper.authors !== 'string' || paper.authors.trim() === '') {
    errors.push("Authors are required");
  }
  if (!paper.published_in || typeof paper.published_in !== 'string' || paper.published_in.trim() === '') {
    errors.push("Published venue is required");
  }
  if (paper.year === undefined || paper.year === null) {
    errors.push("Published year is required");
  }
  else if (!Number.isInteger(paper.year) || paper.year <= 1900) {
    errors.push("Valid year after 1900 is required");
  }

  return errors;
};

// Error handler middleware
const errorHandler = (err, req, res, next) => {
  // TODO: Implement error handling
  // Hint: Return errors in these exact formats as specified in the handout:
  //
  // 1. Validation Errors (400):
  // {
  //   "error": "Validation Error",
  //   "messages": ["Title is required", "Valid year after 1900 is required"]
  // }
  //
  // 2. Not Found Error (404):
  // {
  //   "error": "Paper not found"
  // }
  //
  // 3. Invalid Query Parameter (400):
  // {
  //   "error": "Validation Error",
  //   "message": "Invalid query parameter format"
  // }
  //
  // Remember to:
  // - Log errors for debugging (console.error)
  // - Send appropriate status codes (400, 404)
  console.error(err);

  if (err.validationErrors) {
    return res.status(400).json({
        error: "Validation Error",
        messages: err.validationErrors
    });
  }

  if (err.message === "Paper not found") {
    return res.status(404).json({ error: "Paper not found" });
  }

  if (err.message === "Invalid query parameter format") {
    return res.status(400).json({
      error: "Validation Error",
      message: "Invalid query parameter format"
    });
  }
};

// Validate ID parameter middleware
const validateId = (req, res, next) => {
  // TODO: Implement ID validation
  //
  // If ID is invalid, return:
  // Status: 400
  // {
  //   "error": "Validation Error",
  //   "message": "Invalid ID format"
  // }
  //
  // If valid, call next()

  const errors = [];
  const { id } = req.params;

  if (!/^\d+$/.test(id) || parseInt(id) <= 0)  {
    errors.push("Invalid ID format");
  }
  return errors;
};

// Validate the query parameters in GET /api/papers
const validateQueryParams = (req, res, next) => {
  const { year, limit, offset } = req.query;
  const errors = [];

  // Validate 'year'
  if (year) {
      if (!/^\d+$/.test(year)) {
          errors.push("Year must be an integer");
      } else if (parseInt(year) <= 1900) {
          errors.push("Year must be greater than 1900");
      }
  }

  // Validate 'limit'
  if (limit) {
      if (!/^\d+$/.test(limit)) {
          errors.push("Limit must be an integer");
      } else if (parseInt(limit) <= 0) {
          errors.push("Limit must be a positive integer");
      } else if (parseInt(limit) > 100) {
          errors.push("Limit cannot exceed 100");
      }
  }

  // Validate 'offset'
  if (offset) {
      if (!/^\d+$/.test(offset)) {
          errors.push("Offset must be an integer");
      } else if (parseInt(offset) < 0) {
          errors.push("Offset must be a non-negative integer");
      }
  }

  // Reject range queries (e.g., year=2019-2024, limit=10-20)
  if (year && year.includes("-")) {
      errors.push("Range queries for 'year' are not supported");
  }
  if (limit && limit.includes("-")) {
      errors.push("Range queries for 'limit' are not supported");
  }

  return errors;
};


module.exports = {
  requestLogger,
  validatePaper,
  errorHandler,
  validateId,
  validateQueryParams
};
