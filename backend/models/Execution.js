const mongoose = require('mongoose');

const executionSchema = new mongoose.Schema({
    executionNo: {
        type: String,
        unique: true
    },
    executionType: {
        type: String,
        enum: ['genel', 'cek', 'senet'],
        required: true
    },
    creditor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },
    debtor: {
        name: {
            type: String,
            required: true
        },
        address: String,
        tcNo: String,
        taxNo: String
    },
    executionOffice: {
        name: {
            type: String,
            required: true
        },
        fileNo: {
            type: String,
            required: true
        },
        officialNo: String
    },
    debt: {
        principalAmount: {
            type: Number,
            required: true
        },
        interest: {
            rate: Number,
            startDate: Date,
            amount: Number
        },
        expenses: Number,
        totalAmount: Number
    },
    currentStage: {
        type: String,
        required: true
    },
    stages: [{
        name: String,
        date: Date,
        completed: Boolean,
        documents: [String],
        notes: String
    }],
    seizure: {
        assets: [{
            type: String,
            description: String,
            estimatedValue: Number,
            seizureDate: Date
        }],
        totalValue: Number
    },
    paymentPlan: {
        hasActive: {
            type: Boolean,
            default: false
        },
        installments: [{
            amount: Number,
            dueDate: Date,
            paid: {
                type: Boolean,
                default: false
            },
            paidDate: Date
        }]
    },
    financial: {
        fees: Number,
        expenses: Number,
        collectedAmount: Number,
        deposit: Number
    },
    assignedLawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['aktif', 'beklemede', 'sonuclandi'],
        default: 'aktif'
    },
    notes: String
}, { timestamps: true });

const Execution = mongoose.model('Execution', executionSchema);
module.exports = Execution;