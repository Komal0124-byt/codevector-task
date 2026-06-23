const pool = require("./db");

async function seedProducts() {
  try {
    console.log("Seeding started...");

    await pool.query("DELETE FROM products");

    const categories = ["Electronics", "Fashion", "Books", "Sports", "Home"];

    const totalProducts = 200000;
    const batchSize = 5000;

    console.log("Old products deleted");
    for (let start = 1; start <= totalProducts; start += batchSize) {
  const values = [];
  const placeholders = [];

  for (let i = start; i < start + batchSize && i <= totalProducts; i++) {
    const category = categories[i % categories.length];
    const price = (Math.random() * 10000 + 100).toFixed(2);
    const createdAt = new Date(Date.now() - i * 1000);
    const updatedAt = new Date(Date.now() - i * 1000);

    values.push(
      `Product ${i}`,
      category,
      price,
      createdAt,
      updatedAt
    );

    const index = values.length - 4;

    placeholders.push(
      `($${index}, $${index + 1}, $${index + 2}, $${index + 3}, $${index + 4})`
    );
  }

  await pool.query(
    `
    INSERT INTO products (name, category, price, created_at, updated_at)
    VALUES ${placeholders.join(",")}
    `,
    values
  );

  console.log(`Inserted ${Math.min(start + batchSize - 1, totalProducts)} products`);
}
  } catch (error) {
    console.error(error);
  } finally {
    await pool.end();
  }
}

seedProducts();