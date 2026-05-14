require("dotenv").config();
const mongoose = require("mongoose");

const Category = require("./models/Category");
const SubCategory = require("./models/SubCategory");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Category.deleteMany();
    await SubCategory.deleteMany();

    const science = await Category.create({ name: "Science" });
    const technology = await Category.create({ name: "Technology" });
    const business = await Category.create({ name: "Business" });

    await SubCategory.insertMany([
      { name: "Space", category_id: science._id },
      { name: "Biology", category_id: science._id },
      { name: "Physics", category_id: science._id },

      { name: "Web Development", category_id: technology._id },
      { name: "Artificial Intelligence", category_id: technology._id },
      { name: "Cyber Security", category_id: technology._id },

      { name: "Marketing", category_id: business._id },
      { name: "Entrepreneurship", category_id: business._id },
      { name: "Finance", category_id: business._id },
    ]);

    console.log("Seed data inserted successfully");
    process.exit();
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedData();