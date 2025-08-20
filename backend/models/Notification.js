const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['info', 'warning', 'error', 'success'],
        default: 'info'
    },
    category: {
        type: String,
        enum: ['dava', 'icra', 'gorev', 'sistem', 'mali']
    },
    relatedDocument: {
        model: String,
        documentId: mongoose.Schema.Types.ObjectId
    },
    channels: {
        inApp: {
            type: Boolean,
            default: true
        },
        email: {
            type: Boolean,
            default: false
        },
        sms: {
            type: Boolean,
            default: false
        },
        push: {
            type: Boolean,
            default: true
        }
    },
    read: {
        type: Boolean,
        default: false
    },
    readDate: Date,
    sent: {
        type: Boolean,
        default: false
    },
    sentDate: Date,
    scheduledDate: Date,
    expiresAt: Date
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;