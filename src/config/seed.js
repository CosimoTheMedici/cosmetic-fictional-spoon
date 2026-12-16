require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool } = require('./database');

async function seed() {
  console.log('🌱 Seeding Cosmetix database...\n');

  // Default admin credentials — CHANGE THESE AFTER FIRST LOGIN
  const adminPassword = await bcrypt.hash('sales', 12);

  // Insert admin user
  // await pool.query(`
  //   INSERT IGNORE INTO users (name, email, password, role)
  //   VALUES ('Sales person', 'sales', ?, 'attendant')
  // `, [adminPassword]);
  // console.log('  ✅ Admin user created: admin@cosmetix.co.ke / Admin@2024!');

    const [[cosmeticsModule]] = await pool.query(`SELECT id FROM modules WHERE key_name = 'cosmetics'`);
  const [[bookshopModule]] = await pool.query(`SELECT id FROM modules WHERE key_name = 'bookshop'`);
  const [[adminUser]] = await pool.query(`SELECT id FROM users WHERE email = 'admin'`);
  await pool.query(

    `INSERT IGNORE INTO user_modules (user_id, module_id) VALUES (?, ?), (?, ?)`,
    [adminUser.id, cosmeticsModule.id, adminUser.id, bookshopModule.id]
  );
  console.log('  ✅ Modules ready: cosmetics, bookshop (admin has access to both)');

  process.exit(0);
  }

  seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});