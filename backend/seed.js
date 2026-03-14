/**
 * Database Seed Script
 * Populates MongoDB with initial roles data
 */

const mongoose = require('mongoose');
require('dotenv').config();
const Role = require('./models/Role');
const rolesData = require('../data/roles.json');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/skill-gap-detector'
    );

    console.log('✅ Connected to MongoDB');

    // Clear existing roles
    await Role.deleteMany({});
    console.log('🗑️  Cleared existing roles');

    // Insert roles from JSON
    const roles = await Role.insertMany(rolesData.roles);
    console.log(`✅ Inserted ${roles.length} roles`);

    // Display inserted roles
    console.log('\n📚 Inserted Roles:');
    roles.forEach(role => {
      console.log(`  - ${role.roleName} (${role.category})`);
    });

    console.log('\n✨ Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed script
seedDatabase();
