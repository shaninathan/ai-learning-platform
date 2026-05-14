const Prompt = require("../models/Prompt");
const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");
const { generateLesson } = require("../services/aiService");

const createPrompt = async (req, res) => {
  try {
    const { user_id, category_id, sub_category_id, prompt } = req.body;

    if (!user_id || !category_id || !sub_category_id || !prompt) {
      return res.status(400).json({
        message: "user_id, category_id, sub_category_id and prompt are required",
      });
    }

    const category = await Category.findById(category_id);
    const subCategory = await SubCategory.findById(sub_category_id);

    if (!category || !subCategory) {
      return res.status(404).json({ message: "Category or sub-category not found" });
    }

    const aiResponse = await generateLesson({
      categoryName: category.name,
      subCategoryName: subCategory.name,
      prompt,
    });

    const savedPrompt = await Prompt.create({
      user_id,
      category_id,
      sub_category_id,
      prompt,
      response: aiResponse,
    });

    res.status(201).json(savedPrompt);
  } catch (error) {
    res.status(500).json({ message: "Failed to create prompt" });
  }
};

const getUserPrompts = async (req, res) => {
  try {
    const { userId } = req.params;

    const prompts = await Prompt.find({ user_id: userId })
      .populate("category_id", "name")
      .populate("sub_category_id", "name")
      .sort({ created_at: -1 });

    res.json(prompts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get user prompts" });
  }
};

const getAllPrompts = async (req, res) => {
  try {
    const prompts = await Prompt.find()
      .populate("user_id", "name phone")
      .populate("category_id", "name")
      .populate("sub_category_id", "name")
      .sort({ created_at: -1 });

    res.json(prompts);
  } catch (error) {
    res.status(500).json({ message: "Failed to get prompts" });
  }
};

module.exports = {
  createPrompt,
  getUserPrompts,
  getAllPrompts,
};