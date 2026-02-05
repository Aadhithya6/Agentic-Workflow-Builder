const express = require('express');
const router = express.Router();
const Run = require('../models/Run');
const Workflow = require('../models/Workflow');
const { callLLM } = require('../services/unboundService');

// Execution Logic
async function executeRun(runId, workflowId) {
    const run = await Run.findById(runId);
    if (!run) return;

    const workflow = await Workflow.findById(workflowId);
    if (!workflow) {
        run.status = 'failed';
        run.steps.push({ stepIndex: 0, logs: [{ message: 'Workflow not found', type: 'error' }] });
        await run.save();
        return;
    }

    let context = ""; // Pass output to next step

    for (let i = 0; i < workflow.steps.length; i++) {
        const step = workflow.steps[i];
        let attempts = 0;
        let passed = false;
        let stepOutput = "";

        // Initialize step log in run
        const runStep = {
            stepIndex: i,
            logs: [{ message: `Starting step: ${step.name}`, type: 'info' }]
        };
        run.steps.push(runStep);
        await run.save();

        // Get the current step index in the run.steps array
        const runStepIndex = run.steps.length - 1;

        while (attempts < 3) {
            attempts++;
            run.steps[runStepIndex].attempts = attempts;

            const logMessage = `Attempt ${attempts}...`;
            run.steps[runStepIndex].logs.push({ message: logMessage, type: 'info' });
            await run.save();

            try {
                // Append context to prompt if available
                let finalPrompt = step.prompt;
                if (context) {
                    finalPrompt += `\n\nPrevious Output: ${context}`;
                }

                const output = await callLLM(step.model, finalPrompt);
                run.steps[runStepIndex].logs.push({ message: `LLM Output: ${output}`, type: 'output' });

                // Check completion criteria
                let check = false;
                if (step.completionType === 'contains') {
                    check = output.includes(step.completionValue || "");
                } else if (step.completionType === 'regex') {
                    try {
                        const regex = new RegExp(step.completionValue);
                        check = regex.test(output);
                    } catch (e) {
                        check = false;
                        run.steps[runStepIndex].logs.push({ message: `Regex error: ${e.message}`, type: 'error' });
                    }
                } else if (step.completionType === 'json') {
                    try {
                        JSON.parse(output);
                        check = true;
                    } catch (e) {
                        check = false;
                    }
                }

                if (check) {
                    passed = true;
                    stepOutput = output;
                    run.steps[runStepIndex].passed = true;
                    run.steps[runStepIndex].output = output;
                    run.steps[runStepIndex].logs.push({ message: 'Step completed successfully', type: 'info' });
                    await run.save();
                    context = output; // Update context for next step
                    break; // Exit retry loop
                } else {
                    run.steps[runStepIndex].logs.push({ message: 'Completion Criteria Failed', type: 'error' });
                    await run.save();
                }

            } catch (err) {
                run.steps[runStepIndex].logs.push({ message: `Error: ${err.message}`, type: 'error' });
                await run.save();
            }
        }

        if (!passed) {
            run.status = 'failed';
            run.steps[runStepIndex].logs.push({ message: 'Run Failed: Max attempts reached', type: 'error' });
            await run.save();
            return; // Stop execution
        }
    }

    run.status = 'success';
    await run.save();
}

// POST start run
router.post('/start/:workflowId', async (req, res) => {
    try {
        const workflowId = req.params.workflowId;
        const run = new Run({ workflowId: workflowId, status: 'running', steps: [] });
        await run.save();

        // Start async execution
        executeRun(run._id, workflowId);

        res.json({ runId: run._id, message: 'Run started' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET run status
router.get('/:runId', async (req, res) => {
    try {
        const run = await Run.findById(req.params.runId);
        if (!run) return res.status(404).json({ message: 'Run not found' });
        res.json(run);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
