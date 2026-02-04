import React, { useState } from 'react';

const Step4SubmitterInfo = ({ data, updateData, onNext, onBack }) => {
    const [errors, setErrors] = useState({});

    const formatPhoneNumber = (value) => {
        const phoneNumber = value.replace(/\D/g, '');
        const phoneNumberLength = phoneNumber.length;
        if (phoneNumberLength < 4) return phoneNumber;
        if (phoneNumberLength < 7) {
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
        }
        return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
    };

    const handlePhoneChange = (e, field) => {
        const formatted = formatPhoneNumber(e.target.value);
        updateData(field, formatted);
    };

    const validate = () => {
        const newErrors = {};
        if (!data.submitterFirstName) newErrors.submitterFirstName = true;
        if (!data.submitterLastName) newErrors.submitterLastName = true;
        if (!data.submitterAddress1) newErrors.submitterAddress1 = true;
        if (!data.submitterCity) newErrors.submitterCity = true;
        if (!data.submitterState) newErrors.submitterState = true;
        if (!data.submitterZip) newErrors.submitterZip = true;
        if (!data.submitterPhone) newErrors.submitterPhone = true;
        if (!data.submitterFax) newErrors.submitterFax = true;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    const states = [
        { code: 'North Dakota', name: 'North Dakota' },
        { code: 'South Dakota', name: 'South Dakota' },
        { code: 'Minnesota', name: 'Minnesota' },
        { code: 'Montana', name: 'Montana' },
        { code: 'Wyoming', name: 'Wyoming' },
        { code: 'Idaho', name: 'Idaho' },
        { code: 'Washington', name: 'Washington' },
        { code: 'Oregon', name: 'Oregon' },
        { code: 'California', name: 'California' },
        { code: 'Alaska', name: 'Alaska' },
        { code: 'NC', name: 'NC' },
        // Add more if needed, just a few for demo
        { code: 'Other', name: 'Other' },
    ];

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Submitter Information</h2>
                <div className="form-description">
                    Who should we contact regarding this appeal?
                </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '20px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Submitter First Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterFirstName}
                        onChange={(e) => updateData('submitterFirstName', e.target.value)}
                    />
                    {errors.submitterFirstName && <div className="error-message">Required</div>}
                </div>

                <div className="form-group" style={{ width: '80px' }}>
                    <label>MI</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterMI}
                        onChange={(e) => updateData('submitterMI', e.target.value)}
                        maxLength={1}
                    />
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label>Submitter Last Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterLastName}
                        onChange={(e) => updateData('submitterLastName', e.target.value)}
                    />
                    {errors.submitterLastName && <div className="error-message">Required</div>}
                </div>
            </div>

            <div className="form-group">
                <label>Address Line 1 <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.submitterAddress1}
                    onChange={(e) => updateData('submitterAddress1', e.target.value)}
                    placeholder="123 Main St"
                />
                {errors.submitterAddress1 && <div className="error-message">Required</div>}
            </div>

            <div className="form-group">
                <label>Address Line 2</label>
                <input
                    type="text"
                    className="form-control"
                    value={data.submitterAddress2}
                    onChange={(e) => updateData('submitterAddress2', e.target.value)}
                    placeholder="Apt, Suite, Unit"
                />
            </div>

            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                    <label>City <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterCity}
                        onChange={(e) => updateData('submitterCity', e.target.value)}
                    />
                    {errors.submitterCity && <div className="error-message">Required</div>}
                </div>

                <div className="form-group">
                    <label>State <span className="required-star">*</span></label>
                    <select
                        className="form-control"
                        value={data.submitterState}
                        onChange={(e) => updateData('submitterState', e.target.value)}
                    >
                        <option value="">Select...</option>
                        {states.map(s => <option key={s.code} value={s.code}>{s.code}</option>)}
                    </select>
                    {errors.submitterState && <div className="error-message">Required</div>}
                </div>

                <div className="form-group">
                    <label>ZIP Code <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterZip}
                        onChange={(e) => updateData('submitterZip', e.target.value)}
                    />
                    {errors.submitterZip && <div className="error-message">Required</div>}
                </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '20px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Phone Number <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterPhone}
                        onChange={(e) => handlePhoneChange(e, 'submitterPhone')}
                        placeholder="(555) 555-5555"
                        maxLength={14}
                    />
                    {errors.submitterPhone && <div className="error-message">Required</div>}
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label>Fax Number <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.submitterFax}
                        onChange={(e) => handlePhoneChange(e, 'submitterFax')}
                        placeholder="(555) 555-5555"
                        maxLength={14}
                    />
                    {errors.submitterFax && <div className="error-message">Required</div>}
                </div>
            </div>

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default Step4SubmitterInfo;
