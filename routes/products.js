const express = require("express");
const pool = require("../db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category, cursorTime, cursorId, limit = 20 } = req.query;

    const values = [];
    let where = "";

    if (category) {
      values.push(category);
      where = `WHERE category = $${values.length}`;
    }

    if (cursorTime && cursorId) {
      values.push(cursorTime, cursorId);

      where += where ? " AND " : "WHERE ";
      where += `(updated_at, id) < ($${values.length - 1}, $${values.length})`;
    }

    values.push(limit);

    const result = await pool.query(
      `
      SELECT id, name, category, price, created_at, updated_at
      FROM products
      ${where}
      ORDER BY updated_at DESC, id DESC
      LIMIT $${values.length}
      `,
      values
    );

    const products = result.rows;
    const lastProduct = products[products.length - 1];

    res.json({
      count: products.length,
      products,
      nextCursor: lastProduct
        ? {
            cursorTime: lastProduct.updated_at,
            cursorId: lastProduct.id,
          }
        : null,
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;