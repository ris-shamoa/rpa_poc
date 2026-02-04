import React from 'react';

const Step6Documentation = ({ data, updateData, onNext, onBack }) => {

    // Minimal validation for file upload since it's "supporting"
    // But usually at least one doc is required or encouraged. 
    // Per spec, it says "Please attach...", but doesn't explicitly mark required in my notes.
    // I'll make it optional but present.

    const handleFileChange = (e) => {
        // In a real app, we'd handle file objects. 
        // For this simple state, we store the file name or object.
        const file = e.target.files[0];
        if (file) {
            updateData('appealDocuments', [file.name]); // Simplified for demo
        }
    };

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Appeals Documentation</h2>
                <div className="form-description">
                    Please attach supporting documentation such as physician's notes, operation reports, x-rays, lab results.
                </div>
            </div>

            <div className="form-group">
                <div style={{
                    border: '2px dashed #ccc',
                    borderRadius: '8px',
                    padding: '40px',
                    textAlign: 'center',
                    background: '#fafafa',
                    cursor: 'pointer'
                }}>
                    <div style={{ fontSize: '3rem', color: '#ccc', marginBottom: '10px' }}>📄</div>
                    <p style={{ margin: '0 0 10px 0', fontWeight: '500' }}>Drag and drop files here, or click to browse</p>
                    <p style={{ margin: '0', fontSize: '0.85rem', color: '#666' }}>Max size: 10MB. Allowed: .pdf, .jpg, .png</p>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        style={{
                            opacity: 0,
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            cursor: 'pointer'
                        }}
                    />
                </div>
            </div>

            {data.appealDocuments && data.appealDocuments.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                    <h4>Attached Files:</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {data.appealDocuments.map((doc, idx) => (
                            <li key={idx} style={{
                                background: '#eef',
                                padding: '10px',
                                borderRadius: '4px',
                                marginBottom: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}>
                                <span style={{ color: '#005eb8' }}>📎</span> {doc}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={onNext}>Next</button>
            </div>
        </div>
    );
};

export default Step6Documentation;
