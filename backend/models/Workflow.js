const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
    name: { type: String, required: true },
    model: { type: String, required: true },
    prompt: { type: String, required: true },
    completionType: {
        type: String,
        enum: ['contains', 'regex', 'json'],
        default: 'contains'
    },
    completionValue: { type: String } // Valid JSON check doesn't need a value, but might be useful for schema/keys later (not required for MVP)
});

const WorkflowSchema = new mongoose.Schema({
    name: { type: String, required: true },
    steps: [StepSchema],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Workflow', WorkflowSchema);
