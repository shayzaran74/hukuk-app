const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
    caseNo: {
        type: String,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    caseType: {
        type: String,
        required: true
    },
    plaintiff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },
    defendant: {
        name: String,
        address: String,
        phone: String,
        lawyer: {
            name: String,
            barNo: String,
            phone: String,
            email: String
        }
    },
    court: {
        name: {
            type: String,
            required: true
        },
        type: {
            type: String,
            required: true
        },
        fileNo: String,
        caseYear: Number
    },
    status: {
        type: String,
        enum: ['acik', 'beklemede', 'kapali', 'temyiz'],
        default: 'acik'
    },
    stage: String,
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    financial: {
        claimAmount: Number,
        agreedFee: Number,
        collectedFee: Number,
        expenses: Number,
        advancePayments: [{
            amount: Number,
            date: Date,
            description: String
        }]
    },
    nextHearing: Date,
    deadlines: [{
        description: String,
        date: Date,
        completed: {
            type: Boolean,
            default: false
        }
    }],
    assignedLawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedAssistant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    documents: [{
        name: String,
        type: String,
        path: String,
        uploadDate: Date,
        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    }],
    physicalFile: {
        location: String,
        shelfNo: String,
        archived: {
            type: Boolean,
            default: false
        }
    },
    notes: String,
    tags: [String]
}, { timestamps: true });

const Case = mongoose.model('Case', caseSchema);
module.exports = Case;