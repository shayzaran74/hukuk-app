const mongoose = require('mongoose');

const bankAccountSchema = new mongoose.Schema({
    bankName: {
        type: String,
        required: true
    },
    branchName: String,
    accountName: {
        type: String,
        required: true
    },
    accountNo: {
        type: String,
        required: true,
        unique: true
    },
    iban: {
        type: String,
        required: true,
        unique: true
    },
    currency: {
        type: String,
        default: 'TRY'
    },
    accountType: {
        type: String,
        enum: ['vadesiz', 'vadeli', 'kredi'],
        default: 'vadesiz'
    },
    currentBalance: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDefault: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const BankAccount = mongoose.model('BankAccount', bankAccountSchema);
module.exports = BankAccount;