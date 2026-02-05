import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWorkflows, deleteWorkflow, startRun } from '../services/api';
import { Play, Trash2, Plus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WorkflowListPage() {
    const [workflows, setWorkflows] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadWorkflows();
    }, []);

    async function loadWorkflows() {
        try {
            const data = await getWorkflows();
            setWorkflows(data);
        } catch (err) {
            console.error(err);
        }
    }

    async function handleDelete(id) {
        if (!confirm('Are you sure?')) return;
        await deleteWorkflow(id);
        loadWorkflows();
    }

    async function handleRun(id) {
        try {
            const { runId } = await startRun(id);
            navigate(`/run/${runId}`);
        } catch (err) {
            alert('Failed to start run');
        }
    }

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 className="page-title">Workflows</h1>
                    <p className="page-subtitle">Build and run agentic workflows with LLM steps</p>
                </div>
                <Link to="/workflow/new" className="btn btn-primary">
                    <Plus size={18} strokeWidth={2.5} /> Create Workflow
                </Link>
            </div>

            <div className="stagger-children" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {workflows.map(wf => (
                    <div key={wf._id} className="card card-workflow">
                        <h2 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: 600 }}>{wf.name}</h2>
                        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.9rem' }}>{wf.steps.length} step{wf.steps.length !== 1 ? 's' : ''}</p>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                            <button
                                onClick={() => handleRun(wf._id)}
                                className="btn btn-primary"
                                style={{ flex: 1, justifyContent: 'center' }}
                            >
                                <Play size={16} strokeWidth={2.5} /> Run
                            </button>
                            <button
                                onClick={() => handleDelete(wf._id)}
                                className="btn btn-secondary"
                                aria-label="Delete workflow"
                            >
                                <Trash2 size={16} strokeWidth={2} />
                            </button>
                        </div>
                    </div>
                ))}

                {workflows.length === 0 && (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)', padding: '4rem 2rem', background: 'var(--bg-card)', border: '1px dashed var(--border)', borderRadius: 'var(--radius)' }}>
                        <p style={{ margin: 0, fontSize: '1.1rem' }}>No workflows yet</p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>Create your first workflow to get started</p>
                        <Link to="/workflow/new" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                            <Plus size={18} /> Create Workflow
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
