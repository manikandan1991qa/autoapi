import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const APIConfigPage = () => {
  const [config, setConfig] = useState({
    authType: 'No Auth', // Default value
    username: '',
    password: '',
    token: '',
    url: '',
    endpoint: '',
    method: 'GET',
    headers: '',
    request: '',
    successResponse: '',
    errorResponse: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('apiConfig', JSON.stringify(config));
    navigate('/json-to-table');
  };

  const formStyles = {
    container: {
      padding: '20px',
      maxWidth: '800px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      boxSizing: 'border-box',
      marginBottom: '15px'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      fontWeight: 'bold'
    },
    textarea: {
      width: '100%',
      minHeight: '100px',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      boxSizing: 'border-box',
      resize: 'vertical',
      fontFamily: 'monospace',
      marginBottom: '15px'
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#4CAF50',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold',
      ':hover': {
        backgroundColor: '#45a049'
      }
    },
    authContainer: {
      display: 'flex',
      gap: '15px',
      marginBottom: '15px'
    },
    authField: {
      flex: 1
    }
  };

  return (
    <div style={formStyles.container}>
      <h2 style={{ marginBottom: '20px' }}>API Configuration</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Authorization Type */}
       
        {/* Rest of your existing form fields */}
        {/* Base URL */}
        <div>
          <label style={formStyles.label}>Base URL:</label>
          <input
            type="text"
            name="url"
            value={config.url}
            onChange={handleChange}
            placeholder="https://api.example.com"
            style={formStyles.input}
            required
          />
        </div>

        {/* Endpoint */}
        <div>
          <label style={formStyles.label}>Endpoint:</label>
          <input
            type="text"
            name="endpoint"
            value={config.endpoint}
            onChange={handleChange}
            placeholder="/users"
            style={formStyles.input}
            required
          />
        </div>

        {/* Method */}
        <div>
          <label style={formStyles.label}>Method:</label>
          <select
            name="method"
            value={config.method}
            onChange={handleChange}
            style={formStyles.input}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
 <div>
          <label style={formStyles.label}>Authorization:</label>
          <select
            name="authType"
            value={config.authType}
            onChange={handleChange}
            style={formStyles.input}
          >
            <option value="No Auth">No Auth</option>
            <option value="Basic Auth">Basic Auth</option>
            <option value="Bearer Token">Bearer Token</option>
          </select>
        </div>

        {/* Basic Auth Fields */}
        {config.authType === 'Basic Auth' && (
          <div style={formStyles.authContainer}>
            <div style={formStyles.authField}>
              <label style={formStyles.label}>Username:</label>
              <input
                type="text"
                name="username"
                value={config.username}
                onChange={handleChange}
                style={formStyles.input}
                required
              />
            </div>
            <div style={formStyles.authField}>
              <label style={formStyles.label}>Password:</label>
              <input
                type="password"
                name="password"
                value={config.password}
                onChange={handleChange}
                style={formStyles.input}
                required
              />
            </div>
          </div>
        )}

        {/* Bearer Token Field */}
        {config.authType === 'Bearer Token' && (
          <div>
            <label style={formStyles.label}>Token:</label>
            <inputnp 
              type="text"
              name="token"
              value={config.token}
              onChange={handleChange}
              style={formStyles.input}
              required
            />
          </div>
        )}

        {/* Headers */}
        <div>
          <label style={formStyles.label}>Headers (key:value format, one per line):</label>
          <textarea
            name="headers"
            value={config.headers}
            onChange={handleChange}
            placeholder="Content-Type: application/json\nAuthorization: Bearer token"
            style={formStyles.textarea}
          />
        </div>

        {/* Request Body */}
        <div>
          <label style={formStyles.label}>Request Body (JSON):</label>
          <textarea
            name="request"
            value={config.request}
            onChange={handleChange}
            placeholder='{"key": "value"}'
            style={formStyles.textarea}
          />
        </div>

        {/* Success Response */}
        <div>
          <label style={formStyles.label}>Success Response (JSON):</label>
          <textarea
            name="successResponse"
            value={config.successResponse}
            onChange={handleChange}
            placeholder='{"status": "success", "data": {}}'
            style={formStyles.textarea}
          />
        </div>

        {/* Error Response */}
        <div>
          <label style={formStyles.label}>Error Response (JSON):</label>
          <textarea
            name="errorResponse"
            value={config.errorResponse}
            onChange={handleChange}
            placeholder='{"status": "error", "message": "Error description"}'
            style={formStyles.textarea}
          />
        </div>

        {/* Submit Button */}
        <button type="submit" style={formStyles.button}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default APIConfigPage;