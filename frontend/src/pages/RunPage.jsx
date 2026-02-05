import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRun } from '../services/api';
import { ArrowLeft, Loader2, CheckCircle, XCircle } from 'lucide-react';

export default function RunPage() {
    const { runId } = useParams();
    const [run, setRun] = useState(null);
    const [loading, setLoading] = useState(true);
    const bottomRef = useRef(null);
    const pollingRef = useRef(null);

    useEffect(() => {
        fetchRun();
        pollingRef.current = setInterval(fetchRun, 2000);

        return () => {
            if (pollingRef.current) clearInterval(pollingRef.current);
        };
    }, [runId]);

    useEffect(() => {
        if (run && (run.status === 'success' || run.status === 'failed')) {
            clearInterval(pollingRef.current);
        }
        // Auto-scroll to bottom of logs
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [run]);

    async function fetchRun() {
        try {
            const data = await getRun(runId);
            setRun(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    }

    if (loading && !run) return (
        <div className="animate-fade-in" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Loader2 size={32} className="spin" style={{ margin: '0 auto 1rem', display: 'block' }} />
            Loading run details...
        </div>
    );

    const badgeClass = run.status === 'running' ? 'badge-running' : run.status === 'success' ? 'badge-success' : 'badge-failed';

    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/" className="back-link">
                    <ArrowLeft size={18} strokeWidth={2} /> Back to Workflows
                </Link>
                <span className={`badge ${badgeClass}`}>
                    {run.status === 'running' && <Loader2 size={14} className="spin" />}
                    {run.status === 'success' && <CheckCircle size={14} />}
                    {run.status === 'failed' && <XCircle size={14} />}
                    {run.status}
                </span>
            </div>

            <h1 className="page-title">Run Execution</h1>
            <p className="page-subtitle">Live execution logs</p>

            <div className="terminal-panel" style={{ padding: 0 }}>
                {(run.steps || []).map((step, sIdx) => (
                    <div key={sIdx}>
                        {step.logs.map((log, lIdx) => (
                            <div key={`${sIdx}-${lIdx}`} className={`log-entry log-${log.type}`}>
                                <span style={{ color: 'var(--text-muted)', marginRight: '1rem', opacity: 0.8 }}>[{log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : '--'}]</span>
                                {log.message}
                            </div>
                        ))}
                    </div>
                ))}
                {(!run.steps || run.steps.length === 0) && (
                    <div className="log-entry log-info">Initializing run...</div>
                )}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
