import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createWorkflow } from '../services/api';
import { Plus, Trash, Save, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WorkflowEditorPage() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [steps, setSteps] = useState([
        { name: 'Step 1', model: 'kimi-k2p5', prompt: '', completionType: 'contains', completionValue: '' }
    ]);

    function addStep() {
        setSteps([...steps, {
            name: `Step ${steps.length + 1}`,
            model: 'kimi-k2p5',
            prompt: '',
            completionType: 'contains',
            completionValue: ''
        }]);
    }

    function removeStep(index) {
        const newSteps = steps.filter((_, i) => i !== index);
        setSteps(newSteps);
    }

    function updateStep(index, field, value) {
        const newSteps = [...steps];
        newSteps[index][field] = value;
        setSteps(newSteps);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!name.trim()) return alert('Workflow name is required');
        if (steps.some(s => !s.prompt.trim())) return alert('All steps must have a prompt');

        try {
            await createWorkflow({ name, steps });
            navigate('/');
        } catch (err) {
            alert('Failed to save workflow');
        }
    }

    return (
        <div className="animate-fade-in">
            <Link to="/" className="back-link">
                <ArrowLeft size={18} strokeWidth={2} /> Back to Workflows
            </Link>

            <h1 className="page-title">Create Workflow</h1>
            <p className="page-subtitle">Define steps with prompts and completion criteria</p>

            <form onSubmit={handleSubmit}>
                <div className="card">
                    <div className="input-group">
                        <label>Workflow Name</label>
                        <input
                            type="text"
                            className="input-control"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="e.g. Writer Agent"
                            autoFocus
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '2rem 0 1rem' }}>
                    <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600 }}>Steps</h2>
                    <button type="button" onClick={addStep} className="btn btn-secondary">
                        <Plus size={16} strokeWidth={2.5} /> Add Step
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {steps.map((step, index) => (
                        <div key={index} className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Step {index + 1}</h3>
                                {steps.length > 1 && (
                                    <button type="button" onClick={() => removeStep(index)} className="btn btn-secondary" style={{ color: 'var(--error)', padding: '0.5rem' }} aria-label="Remove step">
                                        <Trash size={16} strokeWidth={2} />
                                    </button>
                                )}
                            </div>

                            <div className="input-group">
                                <label>Step Name</label>
                                <input
                                    type="text"
                                    className="input-control"
                                    value={step.name}
                                    onChange={e => updateStep(index, 'name', e.target.value)}
                                />
                            </div>

                            <div className="input-group">
                                <label>Model</label>
                                <select
                                    className="input-control"
                                    value={step.model}
                                    onChange={e => updateStep(index, 'model', e.target.value)}
                                >
                                    <option value="kimi-k2p5">kimi-k2p5</option>
                                    <option value="kimi-k2-instruct-0905">kimi-k2-instruct-0905</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label>Prompt</label>
                                <textarea
                                    className="input-control"
                                    rows={4}
                                    value={step.prompt}
                                    onChange={e => updateStep(index, 'prompt', e.target.value)}
                                    placeholder="Enter prompt..."
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="input-group">
                                    <label>Completion Check</label>
                                    <select
                                        className="input-control"
                                        value={step.completionType}
                                        onChange={e => updateStep(index, 'completionType', e.target.value)}
                                    >
                                        <option value="contains">Contains String</option>
                                        <option value="regex">Regex Match</option>
                                        <option value="json">Valid JSON</option>
                                    </select>
                                </div>

                                {step.completionType !== 'json' && (
                                    <div className="input-group">
                                        <label>Value</label>
                                        <input
                                            type="text"
                                            className="input-control"
                                            value={step.completionValue}
                                            onChange={e => updateStep(index, 'completionValue', e.target.value)}
                                            placeholder={step.completionType === 'regex' ? 'Regex Pattern' : 'String to match'}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
                        <Save size={18} strokeWidth={2.5} /> Save Workflow
                    </button>
                </div>
            </form>
        </div>
    );
}
