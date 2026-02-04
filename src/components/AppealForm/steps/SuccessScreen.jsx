import React from 'react';

const SuccessScreen = ({ onReset }) => {
    return (
        <div className="form-step-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{
                width: '80px',
                height: '80px',
                background: '#4CAF50',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px auto'
            }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>

            <h2 style={{ color: '#333', marginBottom: '16px' }}>Appeal Submitted Successfully</h2>
            <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px auto' }}>
                Your appeal has been received. A confirmation email has been sent to the submitter's email address.
            </p>

            <div className="alert-box alert-info" style={{ display: 'inline-block', textAlign: 'left', marginBottom: '40px' }}>
                <strong>Reference Number:</strong> {Math.floor(10000000 + Math.random() * 90000000)}<br />
                <strong>Date Submitted:</strong> {new Date().toLocaleDateString()}
            </div>


        </div>
    );
};

export default SuccessScreen;
