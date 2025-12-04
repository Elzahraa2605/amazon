// models/Coupon.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const Coupon = sequelize.define('Coupon', {
    // المفتاح الأساسي: coupon_id
    coupon_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // كود الخصم (لا يقبل الفراغ، فريد)
    code: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    // نسبة الخصم
    discount_percent: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true // YES في MySQL
    },
    // تاريخ انتهاء الصلاحية
    expires_at: {
        type: DataTypes.DATE,
        allowNull: true
    },
    // حالة التفعيل
    is_active: {
        type: DataTypes.BOOLEAN, // يتطابق مع tinyint(1)
        allowNull: true,
        defaultValue: 1
    }
    // ملاحظة: هذا الجدول لا يحتوي على created_at/updated_at في الهيكل الظاهر
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'coupons',
    
    // إعدادات الـ Timestamps
    timestamps: false, // تعطيل لأنه لا توجد أعمدة created_at/updated_at
    
    freezeTableName: true, 
    underscored: true
});

export default Coupon;