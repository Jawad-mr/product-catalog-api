Got it! You want the **entire README content as plain text** (no Markdown code blocks). Here’s a version fully in text format:

---

# Product Catalog API

1. Project Description
   This project is a simple Product Display API built with Node.js and Express. It provides endpoints to fetch all products, unique product categories, and products currently in stock. A frontend HTML page allows users to view products by fetching data from the API.
   Technologies Used: Node.js, Express.js, HTML, CSS, JavaScript (Frontend)

2. Project Structure
   product-catalog-api/

* public/

  * index.html (Frontend HTML page)
* server.js (Main server file)
* package.json
* package-lock.json
* .gitignore

3. API Documentation

GET /products

* Description: Returns a list of all products
* HTTP Method: GET
* Sample Response:
  [
  { "id": 1, "name": "Laptop", "category": "Electronics", "price": 45000, "inStock": true },
  { "id": 2, "name": "Smartphone", "category": "Electronics", "price": 25000, "inStock": true },
  { "id": 3, "name": "Headphones", "category": "Accessories", "price": 1500, "inStock": false },
  { "id": 4, "name": "Desk Chair", "category": "Furniture", "price": 7500, "inStock": true },
  { "id": 5, "name": "Mouse", "category": "Accessories", "price": 800, "inStock": false }
  ]

GET /products/categories

* Description: Returns all unique product categories
* HTTP Method: GET
* Sample Response:
  { "categories": ["Electronics", "Accessories", "Furniture"] }

GET /products/instock

* Description: Returns only products that are currently in stock
* HTTP Method: GET
* Sample Response:
  [
  { "id": 1, "name": "Laptop", "category": "Electronics", "price": 45000, "inStock": true },
  { "id": 2, "name": "Smartphone", "category": "Electronics", "price": 25000, "inStock": true },
  { "id": 4, "name": "Desk Chair", "category": "Furniture", "price": 7500, "inStock": true }
  ]

4. Installation & Setup Instructions

* Clone the repository: git clone <your-github-repo-link>
* Change directory: cd product-catalog-api
* Install dependencies: npm install
* Run the server: npm run dev
* Access the API endpoints:

  * All products: [http://localhost:3000/products](http://localhost:3000/products)
  * Unique categories: [http://localhost:3000/products/categories](http://localhost:3000/products/categories)
  * In-stock products: [http://localhost:3000/products/instock](http://localhost:3000/products/instock)
* Access the frontend page: [http://localhost:3000](http://localhost:3000)
  Click the "Load All Products" button to view products.

5. GitHub Repository Link
   [https://github.com/your-username/product-catalog-api](https://github.com/your-username/product-catalog-api)

6. Author Information
   Name: Your Name

---

If you want, I can also make a **fully submission-ready version** where you just copy-paste it into `README.md` with proper spacing and no extra formatting. Do you want me to do that?
