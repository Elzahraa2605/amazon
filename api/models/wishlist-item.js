// models/WishlistItem.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const WishlistItem = sequelize.define('WishlistItem', {
    // المفتاح الأساسي: item_id
    item_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // مُعرّف قائمة الأمنيات (مفتاح خارجي لجدول wishlist)
    wishlist_id: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
            model: 'wishlist', // اسم جدول قائمة الأمنيات
            key: 'wishlist_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    // مُعرّف متغير المنتج (مفتاح خارجي لجدول product_variant)
    // models/WishlistItem.js (تعديل)

    // ... (أعمدة سابقة) ...
    // المفتاح الخارجي لربط المنتج مباشرة
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
            model: 'product', // يشير إلى جدول product
            key: 'product_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    }
    // ... (بقية الأعمدة) ...
    // ملاحظة: added_at سيتم إدارتها عبر خيار timestamps أدناه
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'wishlist_item',
    
    // إعدادات الـ Timestamps
    timestamps: true, // تفعيل خاصية الطوابع الزمنية
    createdAt: 'added_at', // تعيين added_at كعمود الإنشاء
    updatedAt: false, // تعطيل updated_at لأنه غير موجود في المخطط
    
    freezeTableName: true, // يمنع Sequelize من تحويل الاسم إلى الجمع
    underscored: true
});

WishlistItem.associate = (models) => {
  WishlistItem.belongsTo(models.Wishlist, {
    foreignKey: 'wishlist_id',
    as: 'Wishlist'
  });
  WishlistItem.belongsTo(models.Product, {
    foreignKey: 'product_id',
    as: 'Product'
  });
};

export default WishlistItem;