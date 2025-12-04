// models/Cart.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const Cart = sequelize.define('Cart', {
    // المفتاح الأساسي: cart_id
    cart_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // مُعرّف المستخدم (مفتاح خارجي لجدول amz_user)
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: true, // YES في MySQL
        references: {
            model: 'amz_user', // اسم جدول المستخدمين
            key: 'user_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
    },
    // مُعرّف الجلسة (للسلات غير المسجلة)
    session_id: {
        type: DataTypes.STRING(255),
        allowNull: true // YES في MySQL
    }
    // ملاحظة: created_at و updated_at سيتم إدارتهما عبر خيار timestamps أدناه
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'cart',
    
    // إعدادات الـ Timestamps
    timestamps: true, 
    createdAt: 'created_at', 
    updatedAt: 'updated_at', 
    
    freezeTableName: true, // يمنع Sequelize من تحويل الاسم إلى الجمع
    underscored: true
});

export default Cart;