// models/SubSubCategory.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const SubSubCategory = sequelize.define('SubSubCategory', {
    // المفتاح الأساسي: sub_sub_cat_id
    sub_sub_cat_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // المفتاح الخارجي للربط بجدول sub_category (المستوى الثاني)
    parent_sub_cat_id: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
            model: 'sub_category', // اسم جدول المستوى الثاني
            key: 'sub_cat_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    // اسم النوع (مثل: Android Phones, Jeans)
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // الرابط اللطيف (يجب أن يكون فريداً)
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false, 
        unique: true
    }
    // ملاحظة: أعمدة created_at و updated_at سيتم إدارتها عبر خيار timestamps أدناه
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'sub_sub_category',
    
    // إعدادات الـ Timestamps
    timestamps: true, // تفعيل الطوابع الزمنية
    createdAt: 'created_at', 
    updatedAt: 'updated_at', 
    
    freezeTableName: true, 
    underscored: true
});

export default SubSubCategory;