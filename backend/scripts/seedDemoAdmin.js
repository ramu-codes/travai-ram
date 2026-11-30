/** Creates or promotes a demo administrator using credentials supplied at runtime. */
const path = require('path');
require('dotenv').config({ path: [path.join(__dirname, '..', '.env.local'), path.join(__dirname, '..', '.env')] });
const bcrypt = require('bcrypt');
const { connectDatabase, disconnectDatabase } = require('../config/database');
const User = require('../models/User');

async function run() {
  const name = process.env.DEMO_ADMIN_NAME || 'TravAI Demo Admin';
  const email = process.env.DEMO_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.DEMO_ADMIN_PASSWORD;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) throw new Error('Set a valid DEMO_ADMIN_EMAIL.');
  if (!password || password.length < 10) throw new Error('Set DEMO_ADMIN_PASSWORD to at least 10 characters.');

  await connectDatabase();
  const hash = await bcrypt.hash(password, 12);
  const existing = await User.findOne({ email }).select('+password');
  if (existing) {
    existing.name = name;
    existing.password = hash;
    existing.isAdmin = true;
    await existing.save();
    console.log(`Demo admin updated: ${email}`);
  } else {
    await User.create({ name, email, password: hash, isAdmin: true });
    console.log(`Demo admin created: ${email}`);
  }
  await disconnectDatabase();
}

run().catch(async (error) => {
  console.error(`Demo admin seed failed: ${error.message}`);
  await disconnectDatabase().catch(() => {});
  process.exitCode = 1;
});
