// models/Product.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const Product = sequelize.define('Product', {
    // المفتاح الأساسي: product_id
    product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // اسم المنتج (يجب ألا يكون فارغاً)
    name: {
        type: DataTypes.STRING(500), // يجب تحديد الطول ليتوافق مع VARCHAR(500)
        allowNull: false
    },
    // الرابط اللطيف (يجب أن يكون فريداً ولا فارغاً)
    slug: {
        type: DataTypes.STRING(500), // يجب تحديد الطول ليتوافق مع VARCHAR(500)
        allowNull: false,
        unique: true
    },
    // الوصف المختصر
    short_desc: {
        type: DataTypes.STRING(1000), // يجب تحديد الطول ليتوافق مع VARCHAR(1000)
        allowNull: true // YES في MySQL
    },
    // الوصف الكامل
    full_desc: {
        type: DataTypes.TEXT, // يتطابق مع نوع TEXT
        allowNull: true
    },
    // مُعرّف العلامة التجارية (مفتاح خارجي)
    brand_id: {
        type: DataTypes.INTEGER,
        allowNull: true // YES في MySQL
        // يتم تعريف علاقة المفتاح الخارجي (FOREIGN KEY) لاحقاً في ملفات Relations
    },
    // مُعرّف التصنيف الرئيسي (Category ID)
    cat_id: { 
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'category', // اسم جدول التصنيفات
            key: 'cat_id'
        }
    },
    // مُعرّف التصنيف الفرعي (المستوى الثاني) - الإضافة المطلوبة
    final_sub_cat_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'sub_category', // يشير إلى جدول sub_category
            key: 'sub_cat_id'
        }
    },
    // مُعرّف التصنيف الفرعي التفصيلي (المستوى الثالث)
    final_sub_sub_cat_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'sub_sub_category',
            key: 'sub_sub_cat_id'
        }
    },
    // حالة التفعيل (مُفعل/غير مُفعل)
    is_active: {
        type: DataTypes.BOOLEAN, // يتطابق مع TINYINT(1)
        allowNull: true,
        defaultValue: 1 // القيمة الافتراضية
    },
    // السعر الأساسي (base_price) - الإضافة المطلوبة 💰
    base_price: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false, // لا يمكن أن يكون فارغاً
        defaultValue: 0.00 // القيمة الافتراضية
    },
    // الكمية/المخزون (stock_quantity) - الإضافة الجديدة المطلوبة 📦
    stock_quantity: { 
        type: DataTypes.INTEGER, 
        allowNull: false,
        defaultValue: 0
    }
    // ملاحظة: أعمدة created_at و updated_at سيتم إدارتها بواسطة Sequelize
    // لضبط 'current_timestamp() on update current_timestamp()'
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'product',
    
    // إعدادات الـ Timestamps
    timestamps: true, // تفعيل خاصية الطوابع الزمنية (timestamps)
    createdAt: 'created_at', // تعيين اسم عمود الإنشاء
    updatedAt: 'updated_at', // تعيين اسم عمود التحديث
    
    freezeTableName: true, // يمنع Sequelize من تحويل الاسم إلى الجمع
    
    // يضمن استخدام product_id كمفتاح أساسي للموديل (اختياري إذا كان product_id معرفاً بالفعل في الأعلى)
    underscored: true
});

Product.associate = (models) => {
  Product.hasMany(models.WishlistItem, {
    foreignKey: 'product_id',
    as: 'wishlistItems'
  });
};

export default Product;