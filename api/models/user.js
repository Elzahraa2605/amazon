// models/AmzUser.js
import { DataTypes } from 'sequelize';
import sequelize from '../lib/db.js';

const AmzUser = sequelize.define('AmzUser', {
    // المفتاح الأساسي: user_id
    user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // البريد الإلكتروني (لا يقبل الفراغ، فريد)
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    // الاسم الأول (لا يقبل الفراغ)
    fname: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // الاسم الأخير
    lname: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    // هاش كلمة المرور (لا يقبل الفراغ)
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // رقم الهاتف
    phone: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    // نوع المستخدم
    user_type: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    // حالة التفعيل
    is_active: {
        type: DataTypes.BOOLEAN, // يتطابق مع tinyint(1)
        allowNull: true,
        defaultValue: 1
    },
    // حالة التحقق
    is_verified: {
        type: DataTypes.BOOLEAN, // يتطابق مع tinyint(1)
        allowNull: true,
        defaultValue: 0
    },
    // آخر تسجيل دخول
    last_login: {
        type: DataTypes.DATE,
        allowNull: true
    },
    // محاولات تسجيل الدخول الفاشلة
    failed_attempts: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0
    },
    // تاريخ ووقت قفل الحساب
    lockout_until: {
        type: DataTypes.DATE,
        allowNull: true
    }
    // ملاحظة: created_at و updated_at سيتم إدارتهما عبر خيار timestamps أدناه
}, {
    // اسم الجدول في قاعدة البيانات
    tableName: 'amz_user',
    
    // إعدادات الـ Timestamps
    timestamps: true, 
    createdAt: 'created_at', 
    updatedAt: 'updated_at', 
    
    freezeTableName: true, // يمنع Sequelize من تحويل الاسم إلى الجمع
    underscored: true // يفضل إذا كانت أسماء الأعمدة في قاعدة البيانات تستخدم التسطير السفلي
});

export default AmzUser;