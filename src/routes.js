const express = require("express");
const router = express.Router();
const db = require("./database");
const { validatePaper, validateId, validateQueryParams } = require("./middleware");

// GET /api/papers
router.get("/papers", async (req, res, next) => {
  try {
    const filters = {
      year: req.query.year ? parseInt(req.query.year) : null,
      published_in: req.query.published_in || null,
      limit: req.query.limit ? parseInt(req.query.limit) : 10,
      offset: req.query.offset ? parseInt(req.query.offset) : 0,
    };

    // Your implementation here
    const errors = validateQueryParams(req);
    if (errors.length > 0) {
      return res
        .status(400)
        .json({ error: "Validation Error", messages: errors });
    }

    const papers = await db.getAllPapers(filters);
    return res.json(papers);
  } catch (error) {
    next(error);
  }
});

// GET /api/papers/:id
router.get("/papers/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const errors = validateId(req);
    if (errors.length > 0) {
        return res.status(400).json({ error: "Validation Error", message: errors.join("") });
    }

    const paper = await db.getPaperById(id);
    if (!paper) {
        return res.status(404).json({ error: "Paper not found" });
    }
    return res.json(paper);
  } catch (error) {
    next(error);
  }
});

// POST /api/papers
router.post("/papers", async (req, res, next) => {
  try {
    const errors = validatePaper(req.body);
    if (errors.length > 0) {
      return res
        .status(400)
        .json({ error: "Validation Error", messages: errors });
    }

    // Your implementation here
    const newPaper = await db.createPaper(req.body); 
    res.status(201).json(newPaper);
  
  } catch (error) {
    next(error);
  }
});

// PUT /api/papers/:id
router.put("/papers/:id", async (req, res, next) => {
  try {
    const errors = validatePaper(req.body);
    if (errors.length > 0) {
      return res
        .status(400)
        .json({ error: "Validation Error", messages: errors });
    }

    const { id } = req.params;

    const idErrors = validateId(req);
    if (idErrors.length > 0) {
      return res.status(400).json({ error: "Validation Error", message: idErrors.join("") });
    }

    const existingPaper = await db.getPaperById(id);
    if (!existingPaper) {
      return res.status(404).json({ error: "Paper not found" });
    }

    const updatedPaper = await db.updatePaper(id, req.body);
    return res.json(updatedPaper);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/papers/:id
router.delete("/papers/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const errors = validateId(req);
    if (errors.length > 0) {
        return res.status(400).json({ error: "Validation Error", message: errors.join("") });
    }

    const paper = await db.getPaperById(id);
    if (!paper) {
        return res.status(404).json({ error: "Paper not found" });
    }

    await db.deletePaper(id);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
