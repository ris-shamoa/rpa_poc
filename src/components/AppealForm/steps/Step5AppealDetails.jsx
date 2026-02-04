import React, { useState } from 'react';

const Step5AppealDetails = ({ data, updateData, onNext, onBack }) => {
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!data.dateOfService) newErrors.dateOfService = true;
        if (!data.appealReason) newErrors.appealReason = true;
        if (!data.claimNumber) newErrors.claimNumber = true;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    const formatCurrency = (val) => {
        // Basic currency formatting logic
        const number = val.replace(/[^0-9.]/g, '');
        return number;
    };

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Appeal Information</h2>
                <div className="form-description">
                    Provide the specific details of the claim you are appealing.
                </div>
            </div>

            <div className="form-group">
                <label>Claims Number <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.claimNumber}
                    onChange={(e) => updateData('claimNumber', e.target.value)}
                    placeholder="1234567890"
                />
                {errors.claimNumber && <div className="error-message">Required</div>}
                <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                    Recommended
                </div>
            </div>

            <div className="form-group">
                <label>Reference Number</label>
                <input
                    type="text"
                    className="form-control"
                    value={data.appealRefNumber}
                    onChange={(e) => updateData('appealRefNumber', e.target.value)}
                    placeholder="1234567890"
                />
                <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                    Recommended
                </div>
            </div>

            <div className="form-group">
                <label>Date of Service <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.dateOfService}
                    onChange={(e) => updateData('dateOfService', e.target.value)}
                    style={{ maxWidth: '200px' }}
                    placeholder="DD/MM/YYYY"
                    maxLength={10}
                />
                {errors.dateOfService && <div className="error-message">Required</div>}
            </div>

            <div className="form-group">
                <label>Explanation / Reason for Appeal <span className="required-star">*</span></label>
                <textarea
                    className="form-control"
                    value={data.appealReason}
                    onChange={(e) => updateData('appealReason', e.target.value)}
                    rows={6}
                    placeholder="In fine detail, explain your disagreement and why you are requesting the determination to be reviewed."
                />
                {errors.appealReason && <div className="error-message">Required</div>}
            </div>

            <div className="form-group">
                <label>Total Charge Amount</label>
                <div style={{ position: 'relative', maxWidth: '200px' }}>
                    <span style={{ position: 'absolute', left: '10px', top: '12px', color: '#666' }}>$</span>
                    <input
                        type="text"
                        className="form-control"
                        value={data.totalCharge}
                        onChange={(e) => updateData('totalCharge', formatCurrency(e.target.value))}
                        style={{ paddingLeft: '25px' }}
                        placeholder="0.00"
                    />
                </div>
            </div>

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default Step5AppealDetails;
