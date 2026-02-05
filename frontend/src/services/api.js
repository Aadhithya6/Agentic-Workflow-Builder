import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getWorkflows = async () => {
    const response = await axios.get(`${API_URL}/workflows`);
    return response.data;
};

export const createWorkflow = async (workflow) => {
    const response = await axios.post(`${API_URL}/workflows`, workflow);
    return response.data;
};

export const getWorkflow = async (id) => {
    const response = await axios.get(`${API_URL}/workflows/${id}`);
    return response.data;
};

export const deleteWorkflow = async (id) => {
    const response = await axios.delete(`${API_URL}/workflows/${id}`);
    return response.data;
};

export const startRun = async (workflowId) => {
    const response = await axios.post(`${API_URL}/runs/start/${workflowId}`);
    return response.data;
};

export const getRun = async (runId) => {
    const response = await axios.get(`${API_URL}/runs/${runId}`);
    return response.data;
};
