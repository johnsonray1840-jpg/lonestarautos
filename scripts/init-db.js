/**
 * Initializes the database with the primary super_admin account
 * using ADMIN_EMAIL and ADMIN_PASSWORD from environment variables.
 */
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const Admin = require('../server/models/Admin');

async function initDB() {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('❌ Missing required environment variables: MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    const email = ADMIN_EMAIL.toLowerCase().trim();
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log(`ℹ️  Admin user already exists: ${email}`);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await Admin.create({
      email,
      password: hashedPassword,
      name: 'Super Administrator',
      role: 'super_admin'
    });

    console.log(`✅ Initial admin user created: ${email}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  }
}

initDB();
