const express = require('express');
const router = express.Router();
const Workflow = require('../models/Workflow');

// GET all workflows
router.get('/', async (req, res) => {
    try {
        const workflows = await Workflow.find().sort({ createdAt: -1 });
        res.json(workflows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create workflow
router.post('/', async (req, res) => {
    const workflow = new Workflow(req.body);
    try {
        const newWorkflow = await workflow.save();
        res.status(201).json(newWorkflow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET workflow by ID
router.get('/:id', async (req, res) => {
    try {
        const workflow = await Workflow.findById(req.params.id);
        if (!workflow) return res.status(404).json({ message: 'Workflow not found' });
        res.json(workflow);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE workflow
router.delete('/:id', async (req, res) => {
    try {
        const workflow = await Workflow.findByIdAndDelete(req.params.id);
        if (!workflow) return res.status(404).json({ message: 'Workflow not found' });
        res.json({ message: 'Workflow deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
