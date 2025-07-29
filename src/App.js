import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import APIConfigPage from './APIConfigPage';
import JSONToTable from './JSONToTable';

const App = () => {
  const [apiConfig, setApiConfig] = useState(null);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ 
        backgroundColor: '#333',
        padding: '10px 20px',
        display: 'flex',
        gap: '20px'
      }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          API Configuration
        </Link>
        <Link to="/json-to-table" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          JSON to Table
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<APIConfigPage />} />
        <Route path="/json-to-table" element={<JSONToTable apiConfig={apiConfig} />} />
      </Routes>
    </div>
  );
};

export default App;