const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../amazon.db');
const db = new Database(dbPath);

console.log('Initializing database at ' + dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT,
    rating REAL DEFAULT 0
  )
`);

const insert = db.prepare(`
  INSERT INTO products (name, description, price, category, image_url, rating)
  VALUES (@name, @description, @price, @category, @image_url, @rating)
`);

const products = [
    {
        name: 'The Great Gatsby',
        description: 'A classic novel of the Roaring Twenties by F. Scott Fitzgerald. Hardcover edition.',
        price: 12.99,
        category: 'Books',
        image_url: '/images/book_gatsby.png',
        rating: 4.7
    },
    {
        name: 'JavaScript: The Good Parts',
        description: 'Unearthing the texture and elegance of JavaScript. A must-read for developers.',
        price: 24.50,
        category: 'Books',
        image_url: '/images/book_js.png',
        rating: 4.5
    },
    {
        name: 'Classic White Ceramic Mug',
        description: 'Durable 11 oz white ceramic coffee mug. Microwave and dishwasher safe.',
        price: 9.99,
        category: 'Home & Kitchen',
        image_url: '/images/mug_ceramic.png',
        rating: 4.8
    },
    {
        name: 'Premium Aviator Sunglasses',
        description: 'Gold frame aviator sunglasses with polarized lenses. 100% UV protection.',
        price: 145.00,
        category: 'Fashion',
        image_url: '/images/sunglasses_aviator.png',
        rating: 4.9
    },
    {
        name: 'Insulated Travel Coffee Tumbler',
        description: 'Stainless steel vacuum insulated tumbler. Keeps coffee hot for 6 hours.',
        price: 18.99,
        category: 'Home & Kitchen',
        image_url: '/images/mug_travel.png',
        rating: 4.3
    }
];

// Clear existing data to avoid duplicates on re-run
db.exec('DELETE FROM products');
db.exec("DELETE FROM sqlite_sequence WHERE name='products'"); // Reset ID counter

const insertTransaction = db.transaction((products) => {
    for (const product of products) insert.run(product);
});

insertTransaction(products);

console.log('Database initialized with ' + products.length + ' products.');
db.close();
