const mongoose = require('mongoose');

const calendarEventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    allDay: {
        type: Boolean,
        default: false
    },
    timezone: {
        type: String,
        default: 'Europe/Istanbul'
    },
    recurring: {
        isRecurring: {
            type: Boolean,
            default: false
        },
        pattern: String,
        interval: Number,
        endDate: Date,
        occurrences: Number
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    attendees: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        status: {
            type: String,
            enum: ['pending', 'accepted', 'declined'],
            default: 'pending'
        },
        role: String
    }],
    relatedTo: {
        model: String,
        documentId: mongoose.Schema.Types.ObjectId
    },
    location: String,
    meetingLink: String,
    eventType: {
        type: String,
        enum: ['durusma', 'randevu', 'toplanti', 'deadline', 'other']
    },
    reminders: [{
        type: {
            type: String,
            enum: ['email', 'sms', 'push']
        },
        minutesBefore: Number
    }],
    status: {
        type: String,
        enum: ['confirmed', 'tentative', 'cancelled'],
        default: 'confirmed'
    }
}, { timestamps: true });

const CalendarEvent = mongoose.model('CalendarEvent', calendarEventSchema);
module.exports = CalendarEvent;