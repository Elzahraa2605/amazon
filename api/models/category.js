// models/Category.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const Category = sequelize.define('Category', {
    // المفتاح الأساسي: cat_id
    cat_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // اسم التصنيف (لا يقبل الفراغ)
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // الرابط اللطيف (لا يقبل الفراغ، فريد)
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    // مُعرّف التصنيف الأب (لعلاقة الشجرة)
    parent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        // تعريف علاقة المفتاح الخارجي ذاتي المرجعية (Self-Referencing FK)
        references: {
            model: 'category', // يشير إلى نفس الجدول
            key: 'cat_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
    },
    // الوصف
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    // رابط الصورة
    image_url: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    // حالة التفعيل
    is_active: {
        type: DataTypes.BOOLEAN, // يتطابق مع tinyint(1)
        allowNull: true,
        defaultValue: 1
    },
    // ترتيب الفرز
    sort_order: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0
    }
    // ملاحظة: هذا الجدول لا يحتوي على created_at/updated_at في الهيكل الظاهر
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'category',
    
    // إعدادات الـ Timestamps
    timestamps: false, // تعطيل لأنه لا توجد أعمدة created_at/updated_at
    
    freezeTableName: true, 
    underscored: true
});

export default Category;