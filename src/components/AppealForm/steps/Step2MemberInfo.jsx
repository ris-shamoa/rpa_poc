import React, { useState } from 'react';

const Step2MemberInfo = ({ data, updateData, onNext, onBack }) => {
    const [errors, setErrors] = useState({});

    const formatPhoneNumber = (value) => {
        // Remove all non-digits
        const phoneNumber = value.replace(/\D/g, '');
        const phoneNumberLength = phoneNumber.length;
        if (phoneNumberLength < 4) return phoneNumber;
        if (phoneNumberLength < 7) {
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
        }
        return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
    };

    const handlePhoneChange = (e) => {
        const formatted = formatPhoneNumber(e.target.value);
        updateData('memberPhone', formatted);
    };

    const handleMemberIdChange = (e) => {
        let val = e.target.value.toUpperCase();
        // Ensure YQD prefix if they start typing or if it's empty/short
        // For this demo, let's just let them type but maybe hint or auto-prefix if complex
        // Simple approach: just alphanumeric, maybe uppercase
        updateData('memberId', val);
    };

    const validate = () => {
        const newErrors = {};
        if (!data.memberFirstName) newErrors.memberFirstName = true;
        if (!data.memberLastName) newErrors.memberLastName = true;
        if (!data.memberDob) newErrors.memberDob = true;
        if (!data.memberPhone || data.memberPhone.length < 14) newErrors.memberPhone = true; // (555) 555-5555 is 14 chars
        if (!data.memberId) newErrors.memberId = true;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Member Information</h2>
                <div className="form-description">
                    Please enter the member's details exactly as they appear on their ID card.
                </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '20px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Member First Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.memberFirstName}
                        onChange={(e) => updateData('memberFirstName', e.target.value)}
                    />
                    {errors.memberFirstName && <div className="error-message">Required</div>}
                </div>

                <div className="form-group" style={{ width: '80px' }}>
                    <label>MI</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.memberMI}
                        onChange={(e) => updateData('memberMI', e.target.value)}
                        maxLength={1}
                    />
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label>Member Last Name <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.memberLastName}
                        onChange={(e) => updateData('memberLastName', e.target.value)}
                    />
                    {errors.memberLastName && <div className="error-message">Required</div>}
                </div>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '20px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                    <label>Date of Birth <span className="required-star">*</span></label>
                    <input
                        type="date"
                        className="form-control"
                        value={data.memberDob}
                        onChange={(e) => updateData('memberDob', e.target.value)}
                    />
                    {errors.memberDob && <div className="error-message">Required</div>}
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                    <label>Phone Number <span className="required-star">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.memberPhone}
                        onChange={handlePhoneChange}
                        placeholder="(555) 555-5555"
                        maxLength={14}
                    />
                    {errors.memberPhone && <div className="error-message">Valid phone required</div>}
                </div>
            </div>

            <div className="form-group">
                <label>Member ID Number <span className="required-star">*</span></label>
                <input
                    type="text"
                    className="form-control"
                    value={data.memberId}
                    onChange={handleMemberIdChange}
                    placeholder="YQD _ _ _ _ _ _ _ _ _ _ _ _"
                />
                <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
                    Enter the ID exactly as seen on the card (e.g. starting with YQD)
                </div>
                {errors.memberId && <div className="error-message">Required</div>}
            </div>

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={onBack}>Previous</button>
                <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
        </div>
    );
};

export default Step2MemberInfo;
