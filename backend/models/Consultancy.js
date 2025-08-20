const mongoose = require('mongoose');

const consultancySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    consultancyType: {
        type: String,
        required: true
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },
    project: {
        startDate: {
            type: Date,
            required: true
        },
        endDate: Date,
        estimatedHours: Number,
        actualHours: Number,
        milestones: [{
            title: String,
            description: String,
            dueDate: Date,
            completed: {
                type: Boolean,
                default: false
            },
            completedDate: Date
        }]
    },
    timeEntries: [{
        date: Date,
        startTime: Date,
        endTime: Date,
        duration: Number, // dakika
        description: String,
        billable: {
            type: Boolean,
            default: true
        },
        lawyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    }],
    financial: {
        hourlyRate: Number,
        fixedFee: Number,
        totalBilled: Number,
        totalCollected: Number
    },
    assignedLawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    teamMembers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    status: {
        type: String,
        enum: ['basladi', 'devam_ediyor', 'tamamlandi', 'iptal'],
        default: 'basladi'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    notes: String,
    tags: [String]
}, { timestamps: true });

const Consultancy = mongoose.model('Consultancy', consultancySchema);
module.exports = Consultancy;