const mongoose = require('mongoose');

const hearingSchema = new mongoose.Schema({
    case: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case',
        required: true
    },
    hearingDate: {
        type: Date,
        required: true
    },
    hearingTime: String,
    courtroom: String,
    attendees: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        role: String,
        attended: {
            type: Boolean,
            default: false
        }
    }],
    outcome: {
        decision: String,
        nextHearingDate: Date,
        judgmentIssued: {
            type: Boolean,
            default: false
        },
        judgmentText: String
    },
    preparationNotes: String,
    hearingNotes: String,
    documents: [{
        name: String,
        path: String,
        submittedDate: Date
    }],
    status: {
        type: String,
        enum: ['planli', 'tamamlandi', 'ertelendi', 'iptal'],
        default: 'planli'
    }
}, { timestamps: true });

const Hearing = mongoose.model('Hearing', hearingSchema);
module.exports = Hearing;