const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    taskType: {
        type: String,
        required: true
    },
    relatedCase: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case'
    },
    relatedExecution: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Execution'
    },
    relatedConsultancy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Consultancy'
    },
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    dueDate: Date,
    estimatedHours: Number,
    actualHours: Number,
    startDate: Date,
    completedDate: Date,
    status: {
        type: String,
        enum: ['bekliyor', 'devam_ediyor', 'tamamlandi', 'iptal'],
        default: 'bekliyor'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    approval: {
        required: {
            type: Boolean,
            default: false
        },
        approvedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        approvedDate: Date,
        rejectionReason: String
    },
    subtasks: [{
        title: String,
        completed: {
            type: Boolean,
            default: false
        },
        completedDate: Date
    }],
    attachments: [{
        name: String,
        path: String,
        uploadDate: Date
    }],
    comments: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        comment: String,
        date: {
            type: Date,
            default: Date.now
        }
    }],
    tags: [String]
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);
module.exports = Task;