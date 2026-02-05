const mongoose = require('mongoose');

const RunStepSchema = new mongoose.Schema({
    stepIndex: { type: Number, required: true },
    attempts: { type: Number, default: 0 },
    output: { type: String },
    passed: { type: Boolean, default: false },
    logs: [{
        timestamp: { type: Date, default: Date.now },
        message: String,
        type: { type: String, enum: ['info', 'error', 'output'], default: 'info' }
    }]
});

const RunSchema = new mongoose.Schema({
    workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
    status: {
        type: String,
        enum: ['running', 'success', 'failed'],
        default: 'running'
    },
    steps: [RunStepSchema], // Stores results for each step
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Run', RunSchema);
