const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    originalName: String,
    description: String,
    fileType: {
        type: String,
        required: true
    },
    mimeType: String,
    fileSize: Number,
    filePath: {
        type: String,
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    relatedTo: {
        model: {
            type: String,
            required: true
        },
        documentId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        }
    },
    category: {
        type: String,
        required: true
    },
    subcategory: String,
    tags: [String],
    ocrProcessed: {
        type: Boolean,
        default: false
    },
    extractedText: String,
    aiAnalysis: {
        documentType: String,
        confidence: Number,
        keyInformation: [String]
    },
    version: {
        type: Number,
        default: 1
    },
    parentDocument: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document'
    },
    isLatestVersion: {
        type: Boolean,
        default: true
    },
    accessLevel: {
        type: String,
        enum: ['public', 'restricted', 'confidential'],
        default: 'restricted'
    },
    encryptionKey: String,
    signatures: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        signedDate: Date,
        signatureType: {
            type: String,
            enum: ['digital', 'wet']
        },
        signaturePath: String
    }],
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    lastAccessedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    lastAccessedDate: Date,
    downloadCount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

const Document = mongoose.model('Document', documentSchema);
module.exports = Document;