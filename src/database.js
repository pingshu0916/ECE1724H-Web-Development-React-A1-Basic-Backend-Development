const { param } = require("./routes");

const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./paper_management.db", (err) => {
  if (err) {
    console.error("Error connecting to database:", err);
  } else {
    console.log("Connected to SQLite database");
  }
});

const createTableQuery = `
CREATE TABLE IF NOT EXISTS papers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    published_in TEXT NOT NULL,
    year INTEGER NOT NULL CHECK (year > 1900),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`;

db.run(createTableQuery, (err) => {
  if (err) {
    console.error("Error creating table:", err.message);
  } else {
    console.log("Table created successfully.");
  }
});


const dbOperations = {
  createPaper: async (paper) => {
    try {
      const { title, authors, published_in, year } = paper;
      const result = await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO papers (title, authors, published_in, year) VALUES (?, ?, ?, ?)`,
          [title, authors, published_in, year],
          function (err) {
            if (err) reject(err);
            else resolve(this.lastID);
          }
        );
      });

      const newPaper = await new Promise((resolve, reject) => {
        db.get(`SELECT id, title, authors, published_in, year, 
                strftime('%Y-%m-%dT%H:%M:%fZ', created_at) AS created_at,
                strftime('%Y-%m-%dT%H:%M:%fZ', updated_at) AS updated_at
                FROM papers WHERE id = ?`, [result], (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
      });

      return newPaper;
    } catch (error) {
      throw error;
    }
  },

  getAllPapers: async (filters = {}) => {
    try {
      let query = `SELECT id, title, authors, published_in, year,
                  strftime('%Y-%m-%dT%H:%M:%fZ', created_at) AS created_at,
                  strftime('%Y-%m-%dT%H:%M:%fZ', updated_at) AS updated_at
                  FROM papers`;
      const params = [];
      const conditions = [];

      if (filters.year) {
        conditions.push("year = ?");
        params.push(filters.year);
      }
      if (filters.published_in) {
        conditions.push("LOWER(published_in) LIKE LOWER(?)");
        params.push(`%${filters.published_in}%`);
      }

      if (conditions.length > 0) {
        query += " WHERE " + conditions.join(" AND ");
      }

      query += " LIMIT ? OFFSET ?";
      params.push(filters.limit || 10, filters.offset || 0);

      const result = await new Promise((resolve, reject) => {
        db.all(query, params, (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
      return result;
    } catch (error) {
      throw error;
    }
  },

  getPaperById: async (id) => {
    try {
      const paper = await new Promise((resolve, reject) => {
        db.get(
          `SELECT id, title, authors, published_in, year,
          strftime('%Y-%m-%dT%H:%M:%fZ', created_at) AS created_at,
          strftime('%Y-%m-%dT%H:%M:%fZ', updated_at) AS updated_at
          FROM papers WHERE id = ?`,
          [id],
          (err, row) => {
            if (err) {
              reject(err);
            } else {
              resolve(row);
            }
          }
        );
      });
      return paper;
    } catch (error) {
      throw error;
    }
  },

  updatePaper: async (id, paper) => {
    try {
      const { title, authors, published_in, year } = paper;
      return await new Promise((resolve, reject) => {
        db.run(
          `UPDATE papers
            SET title = ?, authors = ?, published_in = ?, year = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?`,
          [title, authors, published_in, year, id],
          function (err) {
            if (err) {
              reject(err);
            } else {
            db.get(
              `SELECT id, title, authors, published_in, year,
                strftime('%Y-%m-%dT%H:%M:%fZ', created_at) AS created_at,
                strftime('%Y-%m-%dT%H:%M:%fZ', updated_at) AS updated_at
                FROM papers WHERE id = ?`,
              [id],
              (err, row) => {
                if (err) reject(err);
                else resolve(row);
              });
            }
          }
        );
      });
    } catch (error) {
      throw error;
    }
  },

  deletePaper: async (id) => {
    try {
      const result = await new Promise((resolve, reject) => {
        db.run(
          `DELETE FROM papers WHERE id = ?`,
          [id],
          function (err) {
            if (err) {
              reject(err);
            } else {
              resolve(this.changes);
            }
          }
        );
      });
    } catch (error) {
      throw error;
    }
  }
};

module.exports = {
  db, // export the database instance
  ...dbOperations, // spreads all operations as individual exports
};
