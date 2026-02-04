import React from 'react';

const Step7Review = ({ data, onBack, onSubmit, onEdit }) => {

    const Section = ({ title, stepId, children }) => (
        <div style={{ marginBottom: '30px', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}>
            <div style={{
                background: '#f8f9fa',
                padding: '12px 20px',
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#333' }}>{title}</h3>
                <button
                    onClick={() => onEdit(stepId)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#005eb8',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                    }}
                >
                    Edit
                </button>
            </div>
            <div style={{ padding: '15px 20px' }}>
                {children}
            </div>
        </div>
    );

    const Row = ({ label, value }) => (
        <div style={{ display: 'flex', marginBottom: '8px' }}>
            <span style={{ minWidth: '160px', color: '#666', fontWeight: '500' }}>{label}:</span>
            <span style={{ flex: 1, color: '#333' }}>{value || '-'}</span>
        </div>
    );

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Review & Submit</h2>
                <div className="form-description">
                    Please review all information before submitting.
                </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <div className="alert-box alert-info">
                    <strong>Note:</strong> Print this page for your records before submitting the appeal.
                </div>
            </div>

            <Section title="Member Information" stepId={2}>
                <Row label="Name" value={`${data.memberFirstName} ${data.memberMI} ${data.memberLastName}`} />
                <Row label="Date of Birth" value={data.memberDob} />
                <Row label="Member ID" value={data.memberId} />
                <Row label="Phone" value={data.memberPhone} />
            </Section>

            <Section title="Provider Information" stepId={3}>
                <Row label="Facility Name" value={data.facilityName} />
                <Row label="Provider Name" value={`${data.providerFirstName} ${data.providerMI} ${data.providerLastName}`} />
                <Row label="NPI" value={data.providerNPI} />
            </Section>

            <Section title="Submitter Information" stepId={4}>
                <Row label="Submitter Name" value={`${data.submitterFirstName} ${data.submitterMI} ${data.submitterLastName}`} />
                <Row label="Address" value={`${data.submitterAddress1} ${data.submitterAddress2 || ''}`} />
                <Row label="City/State/Zip" value={`${data.submitterCity}, ${data.submitterState} ${data.submitterZip}`} />
                <Row label="Phone" value={data.submitterPhone} />
                <Row label="Fax" value={data.submitterFax} />
            </Section>

            <Section title="Appeal Details" stepId={5}>
                <Row label="Reference #" value={data.appealRefNumber} />
                <Row label="Date of Service" value={data.dateOfService} />
                <Row label="Total Charge" value={`$${data.totalCharge}`} />
                <div style={{ marginTop: '10px' }}>
                    <div style={{ color: '#666', fontWeight: '500', marginBottom: '5px' }}>Reason:</div>
                    <div style={{ background: '#f9f9f9', padding: '10px', borderRadius: '4px', fontStyle: 'italic' }}>
                        {data.appealReason}
                    </div>
                </div>
            </Section>



            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={onSubmit} style={{ minWidth: '150px' }}>Submit Appeal</button>
            </div>
        </div>
    );
};

export default Step7Review;
