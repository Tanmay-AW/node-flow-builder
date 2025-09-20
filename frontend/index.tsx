
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'reactflow/dist/style.css';

// Ensure root element exists before mounting
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find root element for React app mounting');
}

// Mount the React application
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
