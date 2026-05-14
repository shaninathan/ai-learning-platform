const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to get categories" });
  }
};

const getSubCategoriesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const subCategories = await SubCategory.find({
      category_id: categoryId,
    }).sort({ name: 1 });

    res.json(subCategories);
  } catch (error) {
    res.status(500).json({ message: "Failed to get sub-categories" });
  }
};

module.exports = {
  getCategories,
  getSubCategoriesByCategory,
};