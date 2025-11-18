const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Sample product data
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 1500, inStock: false },
  { id: 4, name: "Desk Chair", category: "Furniture", price: 7500, inStock: true },
  { id: 5, name: "Mouse", category: "Accessories", price: 800, inStock: false }
];

// ----------------- API Endpoints -----------------

// 1. GET /products - return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// 2. GET /products/categories - return unique categories
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// 3. GET /products/instock - return only in-stock products
app.get('/products/instock', (req, res) => {
  const inStockProducts = products.filter(p => p.inStock);
  res.json(inStockProducts);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
