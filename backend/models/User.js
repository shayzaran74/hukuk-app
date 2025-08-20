const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    phone: {
        type: String
    },
    role: {
        type: String,
        enum: ['avukat', 'asistan', 'muhasebe', 'yonetici', 'müvekkil', 'stajyer'],
        default: 'müvekkil'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLogin: {
        type: Date
    },
    profileImage: {
        type: String
    },
    permissions: [String],
    twoFactorEnabled: {
        type: Boolean,
        default: false
    },
    biometricEnabled: {
        type: Boolean,
        default: false
    },
    registeredDevices: [{
        deviceId: String,
        deviceName: String,
        platform: String,
        lastUsed: Date,
        isActive: Boolean
    }],
    preferences: {
        language: {
            type: String,
            default: 'tr'
        },
        theme: {
            type: String,
            default: 'light'
        },
        notifications: {
            email: {
                type: Boolean,
                default: true
            },
            push: {
                type: Boolean,
                default: true
            },
            sms: {
                type: Boolean,
                default: false
            }
        }
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;