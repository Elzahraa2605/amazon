// models/CartItem.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const CartItem = sequelize.define('CartItem', {
    // المفتاح الأساسي: item_id
    item_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // مُعرّف العربة (مفتاح خارجي لجدول cart)
    cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
            model: 'cart', // اسم جدول عربة التسوق
            key: 'cart_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    // مُعرّف المنتج (مفتاح خارجي لجدول product)
    

    // الكمية المطلوبة
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        defaultValue: 1
    }
    // ملاحظة: added_at سيتم إدارتها عبر خيار timestamps أدناه إذا كان موجوداً
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'cart_item',
    
    // إعدادات الـ Timestamps
    timestamps: true, // نستخدم هذا إذا كان عمود added_at موجوداً
    createdAt: 'added_at', // تعيين اسم عمود الإنشاء
    updatedAt: false, // لا يوجد عمود updated_at في هذا المخطط
    
    freezeTableName: true, 
    underscored: true
});

export default CartItem;