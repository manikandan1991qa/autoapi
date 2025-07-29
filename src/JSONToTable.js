import React, { useState, useEffect, useCallback } from 'react';

const JsonToTable = () => {
  const [apiConfig, setApiConfig] = useState(null);

  useEffect(() => {
    const config = localStorage.getItem('apiConfig');
    if (config) {
      setApiConfig(JSON.parse(config));
    }
  }, []);
  const [tableData, setTableData] = useState([]);
  const [dynamicValues, setDynamicValues] = useState({});
  const [headersInput, setHeadersInput] = useState('');
  const [headersTableData, setHeadersTableData] = useState([]);
  const [headersDynamicValues, setHeadersDynamicValues] = useState({});

  const flattenJson = useCallback((data, prefix = '', result = []) => {
    if (typeof data === 'object' && data !== null) {
      if (Array.isArray(data)) {
        data.forEach((item, index) => {
          const newPrefix = prefix ? `${prefix}.${index}` : `${index}`;
          flattenJson(item, newPrefix, result);
        });
      } else {
        for (const key in data) {
          const newPrefix = prefix ? `${prefix}.${key}` : key;
          if (typeof data[key] === 'object' && data[key] !== null) {
            flattenJson(data[key], newPrefix, result);
          } else {
            result.push({
              fieldName: newPrefix,
              originalValue: data[key],
              currentValue: data[key],
              dataType: data[key] === null ? 'null' : typeof data[key],
              length: data[key] === null ? null : (typeof data[key] === 'string' ? data[key].length : null),
              required: true
            });
          }
        }
      }
    }
    return result;
  }, []);

  const handleHeadersSubmit = useCallback((headersText = headersInput) => {
    if (!headersText.trim()) return;

    const lines = headersText.split('\n').filter(line => line.trim());
    const headersData = [];

    lines.forEach(line => {
      const [fieldName, ...valueParts] = line.split(':');
      let value = valueParts.join(':').trim();
      
      if (fieldName) {
        let dataType = 'string';
        let parsedValue = value;
        
        if (value === 'null' || value === '') {
          dataType = 'null';
          parsedValue = null;
        } 
        else if (value.toLowerCase() === 'true' || value.toLowerCase() === 'false') {
          dataType = 'boolean';
          parsedValue = value.toLowerCase() === 'true';
        }
        else if (!isNaN(value) && value.trim() !== '') {
          dataType = 'number';
          parsedValue = Number(value);
        }

        headersData.push({
          fieldName: fieldName.trim(),
          originalValue: parsedValue,
          currentValue: parsedValue,
          dataType: dataType,
          length: dataType === 'string' ? value.length : null,
          required: true
        });
      }
    });

    setHeadersTableData(headersData);
    
    const initialDynamicValues = {};
    headersData.forEach((item, index) => {
      initialDynamicValues[index] = '';
    });
    setHeadersDynamicValues(initialDynamicValues);
  }, [headersInput]);

  useEffect(() => {
    if (apiConfig) {
      setHeadersInput(apiConfig.headers);
      handleHeadersSubmit(apiConfig.headers);
      
      if (apiConfig.request) {
        try {
          const jsonData = JSON.parse(apiConfig.request);
          const flattenedData = flattenJson(jsonData);
          setTableData(flattenedData);
          
          const initialDynamicValues = {};
          flattenedData.forEach((item, index) => {
            initialDynamicValues[index] = '';
          });
          setDynamicValues(initialDynamicValues);
        } catch (error) {
          console.error('Error parsing request JSON:', error);
        }
      }
    }
  }, [apiConfig, flattenJson, handleHeadersSubmit]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target.result);
        const flattenedData = flattenJson(jsonData);
        setTableData(flattenedData);
        
        const initialDynamicValues = {};
        flattenedData.forEach((item, index) => {
          initialDynamicValues[index] = '';
        });
        setDynamicValues(initialDynamicValues);
      } catch (error) {
        console.error('Error parsing JSON:', error);
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  

  const handleDataTypeChange = (index, newType, isHeadersTable = false) => {
    const data = isHeadersTable ? [...headersTableData] : [...tableData];
    data[index].dataType = newType;
    isHeadersTable ? setHeadersTableData(data) : setTableData(data);
  };

  const handleDynamicValueChange = (index, value, isHeadersTable = false) => {
    if (isHeadersTable) {
      setHeadersDynamicValues(prev => ({
        ...prev,
        [index]: value
      }));
    } else {
      setDynamicValues(prev => ({
        ...prev,
        [index]: value
      }));
    }
  };

  const handleTextareaChange = (index, value, isHeadersTable = false) => {
    const data = isHeadersTable ? [...headersTableData] : [...tableData];
    data[index].currentValue = value;
    isHeadersTable ? setHeadersTableData(data) : setTableData(data);
  };

  const handleInputChange = (index, value, isHeadersTable = false) => {
    const data = isHeadersTable ? [...headersTableData] : [...tableData];
    data[index].currentValue = value;
    isHeadersTable ? setHeadersTableData(data) : setTableData(data);
  };

  const handleRequiredChange = (index, isHeadersTable = false) => {
    const data = isHeadersTable ? [...headersTableData] : [...tableData];
    data[index].required = !data[index].required;
    isHeadersTable ? setHeadersTableData(data) : setTableData(data);
  };

  const handleLengthChange = (index, value, isHeadersTable = false) => {
    const validatedValue = value.replace(/[^0-9-]/g, '');
    const data = isHeadersTable ? [...headersTableData] : [...tableData];
    data[index].length = validatedValue;
    isHeadersTable ? setHeadersTableData(data) : setTableData(data);
  };

  const handleSave = () => {
    console.log("Save button clicked");
    console.log("Current table data:", tableData);
    console.log("Headers table data:", headersTableData);
    alert("Save functionality will be implemented later");
  };

  const generateTestCases = () => {
    console.log("Generate Test Cases button clicked");
    console.log("Current table data:", tableData);
    console.log("Headers table data:", headersTableData);
    alert("Test case generation will be implemented later");
  };

  const renderTable = (data, dynamicValues, isHeadersTable = false) => {
    return (
      <table style={{ 
        width: '100%',
        minWidth: 'max-content',
        borderCollapse: 'collapse',
        fontSize: '14px',
        marginBottom: '20px'
      }}>
        <thead>
          <tr style={{ 
            backgroundColor: '#f5f5f5',
            borderBottom: '1px solid #ddd'
          }}>
            <th style={{ padding: '12px', textAlign: 'left', width: '60px' }}>S.no</th>
            <th style={{ padding: '12px', textAlign: 'left', minWidth: '200px' }}>FieldName</th>
            <th style={{ padding: '12px', textAlign: 'left', minWidth: '150px' }}>Original Value</th>
            <th style={{ padding: '12px', textAlign: 'left', minWidth: '200px' }}>Dynamic value dropdown</th>
            <th style={{ padding: '12px', textAlign: 'left', minWidth: '200px' }}>Custom Value</th>
            <th style={{ padding: '12px', textAlign: 'center', width: '100px' }}>Required</th>
            <th style={{ padding: '12px', textAlign: 'left', width: '100px' }}>dataType</th>
            <th style={{ padding: '12px', textAlign: 'left', width: '80px' }}>Length</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} style={{ 
              borderBottom: '1px solid #eee',
              ':hover': { backgroundColor: '#f9f9f9' }
            }}>
              <td style={{ padding: '12px' }}>{index + 1}</td>
              <td style={{ padding: '12px', wordBreak: 'break-word' }}>{row.fieldName}</td>
              <td style={{ padding: '12px', wordBreak: 'break-word' }}>
                {row.originalValue === null ? 'null' : JSON.stringify(row.originalValue)}
              </td>
              <td style={{ padding: '12px' }}>
                <select 
                  value={dynamicValues[index] || ''} 
                  onChange={(e) => handleDynamicValueChange(index, e.target.value, isHeadersTable)}
                  style={{ 
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                >
                  <option value="">Default</option>
                  <option value="timeStamp">TimeStamp</option>
                  <option value="randomcharacters">Random Characters</option>
                  <option value="randomNumbers">Random Numbers</option>
                  <option value="jsFunction">JS Function</option>
                </select>
              </td>
              <td style={{ padding: '12px' }}>
                {dynamicValues[index] === 'jsFunction' ? (
                  <textarea
                    value={row.currentValue || ''}
                    onChange={(e) => handleTextareaChange(index, e.target.value, isHeadersTable)}
                    placeholder="Please add your Js function"
                    style={{ 
                      width: '95%',
                      minHeight: '50px',
                      padding: '8px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      resize: 'vertical'
                    }}
                  />
                ) : (
                  <input
                    type="text"
                    value={row.currentValue || ''}
                    onChange={(e) => handleInputChange(index, e.target.value, isHeadersTable)}
                    placeholder={
                      dynamicValues[index] === 'randomcharacters' || dynamicValues[index] === 'randomNumbers' 
                        ? 'Please Enter the length' 
                        : ''
                    }
                    style={{ 
                      width: '95%',
                      padding: '8px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      backgroundColor: (dynamicValues[index] === '' || dynamicValues[index] === 'timeStamp') 
                        ? '#f5f5f5' 
                        : 'white',
                    }}
                    disabled={dynamicValues[index] === '' || dynamicValues[index] === 'timeStamp'}
                  />
                )}
              </td>
              <td style={{ padding: '12px', textAlign: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={row.required} 
                  onChange={() => handleRequiredChange(index, isHeadersTable)} 
                />
              </td>
              <td style={{ padding: '12px' }}>
                <select
                  value={row.dataType}
                  onChange={(e) => handleDataTypeChange(index, e.target.value, isHeadersTable)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                >
                  <option value="string">string</option>
                  <option value="number">number</option>
                  <option value="boolean">boolean</option>
                  <option value="null">null</option>
                </select>
              </td>
              <td style={{ padding: '12px' }}>
                {row.dataType === 'string' || row.dataType === 'number' ? (
                  <input
                    type="text"
                    value=''
                    onChange={(e) => handleLengthChange(index, e.target.value, isHeadersTable)}
                    placeholder="min-max"
                    style={{
                      width: '80%',
                      padding: '8px',
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                    pattern="[0-9-]*"
                  />
                ) : (
                  row.length
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div style={{ 
      padding: '20px', 
      boxSizing: 'border-box',
      fontFamily: 'Arial, sans-serif',
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'hidden'
    }}>
      <h2 style={{ marginBottom: '20px' }}>JSON to Table Converter</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '10px' }}>Upload JSON File:</div>
          <input 
            type="file" 
            accept=".json" 
            onChange={handleFileUpload} 
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '10px' }}>Add Headers (key:value format):</div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <textarea
              value={headersInput}
              onChange={(e) => setHeadersInput(e.target.value)}
              placeholder="Enter headers in key:value format (one per line)"
              style={{ 
                width: '100%',
                minHeight: '80px',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                resize: 'vertical'
              }}
            />
            <button 
              onClick={handleHeadersSubmit}
              style={{
                padding: '8px 16px',
                backgroundColor: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                alignSelf: 'flex-start',
                ':hover': {
                  backgroundColor: '#0b7dda'
                }
              }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      <div style={{ 
        flex: 1,
        overflowY: 'auto',
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        {headersTableData.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <h3 style={{ marginBottom: '10px' }}>Headers Table</h3>
            {renderTable(headersTableData, headersDynamicValues, true)}
          </div>
        )}
        
        {tableData.length > 0 && (
          <div>
            <h3 style={{ marginBottom: '10px' }}>JSON Data Table</h3>
            {renderTable(tableData, dynamicValues)}
          </div>
        )}
      </div>

      {(tableData.length > 0 || headersTableData.length > 0) && (
        <div style={{
          padding: '20px',
          display: 'flex',
          gap: '10px',
          justifyContent: 'flex-end',
          backgroundColor: 'white',
          borderTop: '1px solid #eee',
          position: 'sticky',
          bottom: 0,
          left: 0,
          right: 0
        }}>
          <button 
            onClick={handleSave}
            style={{
              padding: '10px 20px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              ':hover': {
                backgroundColor: '#45a049'
              }
            }}
          >
            Save Configuration
          </button>
          <button 
            onClick={generateTestCases}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              ':hover': {
                backgroundColor: '#0b7dda'
              }
            }}
          >
            Generate Test Cases
          </button>
        </div>
      )}
    </div>
  );
};

export default JsonToTable;