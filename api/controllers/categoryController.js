import Category from '../models/category.js';
import SubCategory from '../models/sub-category.js';
import SubSubCategory from '../models/sub-sub-category.js';

export const getAllCategories = async (req, res) => {
  try {
    // Fetch top-level categories
    const categories = await Category.findAll({ where: { parent_id: null }, raw: true });

    // Fetch all subcategories
    const subcats = await SubCategory.findAll({ raw: true });

    // Fetch sub-subcategories (level 3) and map them by their parent_sub_cat_id
    const subsubs = await SubSubCategory.findAll({ raw: true });
    const typeMap = {};
    subsubs.forEach((t) => {
      if (!typeMap[t.parent_sub_cat_id]) typeMap[t.parent_sub_cat_id] = [];
      typeMap[t.parent_sub_cat_id].push(t);
    });

    // Map direct subcategories (level 2) by parent_cat_id and attach sub-sub types
    const subMap = {};
    subcats.forEach((s) => {
      if (s.parent_cat_id && !s.parent_sub_cat_id) {
        if (!subMap[s.parent_cat_id]) subMap[s.parent_cat_id] = [];
        subMap[s.parent_cat_id].push({
          ...s,
          types: typeMap[s.sub_cat_id] || []
        });
      }
    });

    // Attach children
    const result = categories.map((c) => ({
      ...c,
      children: subMap[c.cat_id] || []
    }));

    return res.json({ success: true, data: result });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
