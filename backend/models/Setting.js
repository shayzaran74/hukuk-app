const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true
    },
    key: {
        type: String,
        required: true
    },
    value: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    description: String,
    scope: {
        type: String,
        enum: ['global', 'user', 'role'],
        default: 'global'
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    role: String,
    dataType: {
        type: String,
        enum: ['string', 'number', 'boolean', 'array', 'object']
    },
    required: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const Setting = mongoose.model('Setting', settingSchema);
module.exports = Setting;