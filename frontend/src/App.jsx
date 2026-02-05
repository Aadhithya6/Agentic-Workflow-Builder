import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import WorkflowListPage from './pages/WorkflowListPage';
import WorkflowEditorPage from './pages/WorkflowEditorPage';
import RunPage from './pages/RunPage';

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <nav className="navbar">
                    <Link to="/" className="nav-logo">Agentic Workflow</Link>
                    <div className="nav-links">
                        <Link to="/">Workflows</Link>
                        <Link to="/workflow/new" className="btn btn-primary">Create New</Link>
                    </div>
                </nav>
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<WorkflowListPage />} />
                        <Route path="/workflow/new" element={<WorkflowEditorPage />} />
                        <Route path="/run/:runId" element={<RunPage />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
