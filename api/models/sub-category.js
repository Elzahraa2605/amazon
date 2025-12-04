// models/SubCategory.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const SubCategory = sequelize.define('SubCategory', {
    // المفتاح الأساسي للفرع
    sub_cat_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // المفتاح الخارجي للتصنيف الأب (الرئيسي)
    parent_cat_id: {
        type: DataTypes.INTEGER,
        // تم تغييرها إلى allowNull: true في قاعدة البيانات لدعم المستويات المتعددة
        allowNull: true, // IMPORTANT: Changed to true based on successful ALTER TABLE in DB
        references: {
            model: 'category', // يشير إلى جدول category
            key: 'cat_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    // المفتاح الخارجي لربط التصنيف الفرعي بتصنيف فرعي آخر (الإضافة الجديدة)
   
    // اسم التصنيف الفرعي
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // الرابط اللطيف الفريد
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'sub_category',
    timestamps: false,
    freezeTableName: true,
    underscored: true
});

export default SubCategory;