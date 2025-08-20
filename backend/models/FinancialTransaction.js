const mongoose = require('mongoose');

const financialTransactionSchema = new mongoose.Schema({
    transactionNo: {
        type: String,
        unique: true
    },
    type: {
        type: String,
        enum: ['ucret', 'masraf', 'avans', 'odeme', 'tahsilat'],
        required: true
    },
    direction: {
        type: String,
        enum: ['gelir', 'gider'],
        required: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    case: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case'
    },
    execution: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Execution'
    },
    consultancy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Consultancy'
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        default: 'TRY'
    },
    exchangeRate: {
        type: Number,
        default: 1
    },
    amountInTRY: Number,
    tax: {
        withholding: {
            rate: Number,
            amount: Number
        },
        vat: {
            rate: Number,
            amount: Number
        }
    },
    paymentMethod: {
        type: String,
        enum: ['nakit', 'banka', 'kredi_karti', 'cek', 'senet']
    },
    bankAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BankAccount'
    },
    invoice: {
        hasInvoice: {
            type: Boolean,
            default: false
        },
        invoiceNo: String,
        invoiceDate: Date,
        invoicePath: String
    },
    approved: {
        type: Boolean,
        default: false
    },
    approvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    approvedDate: Date,
    transactionDate: {
        type: Date,
        required: true
    },
    dueDate: Date,
    description: String,
    category: String,
    notes: String
}, { timestamps: true });

const FinancialTransaction = mongoose.model('FinancialTransaction', financialTransactionSchema);
module.exports = FinancialTransaction;