require('dotenv').config();
const pool = require('./db');

const coffeeProducts = [
  // Espresso
  { name: 'Single Espresso', description: 'Strong and intense single shot', price: 2.50, category: 'espresso' },
  { name: 'Double Espresso', description: 'Double shot of rich espresso', price: 3.00, category: 'espresso' },
  { name: 'Triple Espresso', description: 'Triple shot for true coffee lovers', price: 4.00, category: 'espresso' },

  // Latte
  { name: 'Classic Latte', description: 'Smooth espresso with steamed milk', price: 4.50, category: 'latte' },
  { name: 'Vanilla Latte', description: 'Latte with vanilla syrup', price: 5.00, category: 'latte' },
  { name: 'Caramel Latte', description: 'Latte with caramel drizzle', price: 5.00, category: 'latte' },

  // Cappuccino
  { name: 'Classic Cappuccino', description: 'Equal parts espresso, steamed milk, and foam', price: 4.50, category: 'cappuccino' },
  { name: 'Mocha Cappuccino', description: 'Cappuccino with chocolate', price: 5.00, category: 'cappuccino' },

  // Cold Brew
  { name: 'Iced Coffee', description: 'Cold brew coffee with ice', price: 4.00, category: 'cold_brew' },
  { name: 'Cold Brew Latte', description: 'Cold brew with cold milk', price: 4.50, category: 'cold_brew' },

  // Specialty
  { name: 'Americano', description: 'Espresso diluted with hot water', price: 3.00, category: 'americano' },
  { name: 'Macchiato', description: 'Espresso marked with foam', price: 3.50, category: 'macchiato' },
];

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Delete existing products (optional)
    await pool.query('DELETE FROM coffee_products');

    // Insert new products
    for (const product of coffeeProducts) {
      await pool.query(
        'INSERT INTO coffee_products (name, description, price, category, available) VALUES ($1, $2, $3, $4, $5)',
        [product.name, product.description, product.price, product.category, true]
      );
    }

    console.log(`✅ Successfully added ${coffeeProducts.length} coffee products to database`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
