// models/Wishlist.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const Wishlist = sequelize.define('Wishlist', {
    // المفتاح الأساسي: wishlist_id
    wishlist_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // مُعرّف المستخدم (مفتاح خارجي لجدول amz_user)
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false, // NO في MySQL
        references: {
            model: 'amz_user', // اسم جدول المستخدمين
            key: 'user_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE' // يجب الحذف إذا حُذف المستخدم
    },
    // اسم قائمة الأمنيات
    name: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: 'My Wishlist'
    },
    // حالة النشر (عامة/خاصة)
    is_public: {
        type: DataTypes.BOOLEAN, // يتطابق مع tinyint(1)
        allowNull: true,
        defaultValue: 0
    }
    // ملاحظة: created_at سيتم إدارتها عبر خيار timestamps أدناه
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'wishlist',
    
    // إعدادات الـ Timestamps
    timestamps: true, // تفعيل خاصية الطوابع الزمنية
    createdAt: 'created_at', // تعيين اسم عمود الإنشاء
    updatedAt: false, // تعطيل updated_at لأنه غير موجود في المخطط
    
    freezeTableName: true, // يمنع Sequelize من تحويل الاسم إلى الجمع
    underscored: true
});

Wishlist.associate = (models) => {
  Wishlist.hasMany(models.WishlistItem, {
    foreignKey: 'wishlist_id',
    as: 'items'
  });
};

export default Wishlist;