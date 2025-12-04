import Product from '../models/product.js';
import { Op } from 'sequelize';
import SubCategory from '../models/sub-category.js';
import SubSubCategory from '../models/sub-sub-category.js';

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, subcategory } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = { is_active: true };
    if (search) {
      whereClause = {
        ...whereClause,
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { short_desc: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    // Use ONLY the highest-priority filter: subsub > subcategory > category
    // Do NOT combine multiple filters
    const { subsub, category: categorySlug } = req.query;
    
    if (subsub) {
      // Filter by sub-subcategory ONLY
      const subsubRec = await SubSubCategory.findOne({ where: { slug: subsub } });
      if (subsubRec) {
        whereClause = { ...whereClause, final_sub_sub_cat_id: subsubRec.sub_sub_cat_id };
      }
    } else if (subcategory) {
      // Filter by subcategory ONLY (ignore category param if subcategory is present)
      const sub = await SubCategory.findOne({ where: { slug: subcategory } });
      if (sub) {
        whereClause = { ...whereClause, final_sub_cat_id: sub.sub_cat_id };
      }
    } else if (categorySlug) {
      // Filter by category ONLY
      const Category = (await import('../models/category.js')).default;
      const catRec = await Category.findOne({ where: { slug: categorySlug } });
      if (catRec) {
        whereClause = { ...whereClause, cat_id: catRec.cat_id };
      }
    }
    // If none provided, show all active products (no category filter)

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      offset,
      limit: parseInt(limit),
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      message: 'Products fetched successfully',
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
};



// Get products by category
export const getProductsByCategory = async (req, res) => {
  try {
    const { cat_id } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    if (!cat_id) {
      return res.status(400).json({ message: 'Category ID is required' });
    }

    const { count, rows } = await Product.findAndCountAll({
      where: { cat_id: parseInt(cat_id), is_active: true },
      offset,
      limit: parseInt(limit),
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      message: 'Products fetched successfully',
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
};

// Get products by subcategory slug
export const getProductsBySubcategory = async (req, res) => {
  try {
    const { subcategory_slug } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    if (!subcategory_slug) {
      return res.status(400).json({ message: 'Subcategory slug is required' });
    }

    // Find the subcategory by slug
    const sub = await SubCategory.findOne({ where: { slug: subcategory_slug } });
    if (!sub) {
      return res.status(404).json({ message: 'Subcategory not found' });
    }

    // Fetch products by subcategory ID
    const { count, rows } = await Product.findAndCountAll({
      where: { final_sub_cat_id: sub.sub_cat_id, is_active: true },
      offset,
      limit: parseInt(limit),
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      message: 'Products fetched successfully',
      total: count,
      page: parseInt(page),
      pages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
};
