const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    digitNo: {
        type: String,
        unique: true
    },
    clientType: {
        type: String,
        enum: ['gerçek', 'tüzel']
    },
    firstName: String,
    lastName: String,
    tcNo: {
        type: String,
        unique: true
    },
    birthDate: Date,
    birthPlace: String,
    maritalStatus: String,
    companyName: String,
    taxNo: String,
    tradeRegNo: String,
    mersisNo: String,
    email: String,
    phone: {
        type: String,
        required: true
    },
    alternativePhone: String,
    address: {
        street: String,
        district: String,
        city: String,
        zipCode: String,
        country: {
            type: String,
            default: 'Türkiye'
        }
    },
    powerOfAttorney: {
        hasActive: {
            type: Boolean,
            default: false
        },
        authorities: [String],
        limitations: [String],
        startDate: Date,
        endDate: Date,
        documentPath: String
    },
    segment: String,
    acquisitionSource: String,
    clientValue: Number,
    riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high']
    },
    referredBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    assignedLawyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    blacklisted: {
        type: Boolean,
        default: false
    },
    notes: String,
    tags: [String]
}, { timestamps: true });

const Client = mongoose.model('Client', clientSchema);
module.exports = Client;