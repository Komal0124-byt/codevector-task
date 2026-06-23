const express = require("express");
const pool = require("./db");
const productRoutes = require("./routes/products");

const app = express();

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "Database Connected Successfully",
      time: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      error: "Database Connection Failed",
    });
  }
});

app.use("/products", productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  async function createTable() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id BIGSERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP NOT NULL,
        updated_at TIMESTAMP NOT NULL
      );
    `);
    await pool.query(`
  CREATE INDEX IF NOT EXISTS idx_products_pagination
  ON products (updated_at DESC, id DESC);
`);

    console.log("Products table created successfully");
  } catch (error) {
    console.error(error);
  }
}

createTable();
});