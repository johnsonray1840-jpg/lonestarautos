/**
 * Resets the admin account password using ADMIN_EMAIL and ADMIN_PASSWORD
 * from environment variables (or creates the account if it does not exist).
 */
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const Admin = require('../server/models/Admin');

async function resetAdminPassword() {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('❌ Missing required environment variables: MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    const email = ADMIN_EMAIL.toLowerCase().trim();
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    const admin = await Admin.findOne({ email });
    if (!admin) {
      await Admin.create({
        email,
        password: hashedPassword,
        name: 'Super Administrator',
        role: 'super_admin',
        isActive: true
      });
      console.log(`✅ Created new admin account: ${email}`);
    } else {
      admin.password = hashedPassword;
      admin.isActive = true;
      await admin.save();
      console.log(`✅ Password reset successfully for: ${email}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to reset admin password:', error.message);
    process.exit(1);
  }
}

resetAdminPassword();
