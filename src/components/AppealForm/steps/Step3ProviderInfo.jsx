import React, { useState } from 'react';

const Step3ProviderInfo = ({ data, updateData, onNext, onBack }) => {
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!data.facilityName) newErrors.facilityName = true;
        if (!data.providerFirstName) newErrors.providerFirstName = true;
        if (!data.providerLastName) newErrors.providerLastName = true;
        if (!data.providerNPI) newErrors.providerNPI = true;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    const handleNPIChange = (e) => {
        // Only allow numbers, max 10
        const val = e.target.value.replace(/\D/g, '');
        updateData('providerNPI', val);
    };

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Provider Information</h2>
                <div className="form-description">
                    Enter the information of the provider or facility associated with this appeal.
                </div>
            </div>

            <div className="form-group">
                <label>Facility Name <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.facilityName}
                    onChange={(e) => updateData('facilityName', e.target.value)}
                />
                {errors.facilityName && <div className="error-message">Required</div>}
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '20px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Provider First Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.providerFirstName}
                        onChange={(e) => updateData('providerFirstName', e.target.value)}
                    />
                    {errors.providerFirstName && <div className="error-message">Required</div>}
                </div>

                <div className="form-group" style={{ width: '80px' }}>
                    <label>MI</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.providerMI}
                        onChange={(e) => updateData('providerMI', e.target.value)}
                        maxLength={1}
                    />
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label>Provider Last Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.providerLastName}
                        onChange={(e) => updateData('providerLastName', e.target.value)}
                    />
                    {errors.providerLastName && <div className="error-message">Required</div>}
                </div>
            </div>

            <div className="form-group">
                <label>Provider NPI <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.providerNPI}
                    onChange={handleNPIChange}
                    placeholder="1234567890"
                />
                {errors.providerNPI && <div className="error-message">NPI is required</div>}
            </div>

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default Step3ProviderInfo;
