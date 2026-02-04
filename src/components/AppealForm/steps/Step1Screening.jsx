import React, { useState, useEffect } from 'react';

const Step1Screening = ({ data, updateData, onNext }) => {
    const [errors, setErrors] = useState({});

    const handleNext = () => {
        const newErrors = {};
        if (data.isMemberRequest === null) newErrors.isMemberRequest = true;
        if (data.isMemberRequest === 'yes') {
            if (!data.hasAriForm) newErrors.hasAriForm = true;
            if (data.hasAriForm === 'yes' && !data.ariSignedDate) newErrors.ariSignedDate = true;
        }
        if (data.claimSubmitted === null) newErrors.claimSubmitted = true;

        setErrors(newErrors);

        // Blocking conditions checks
        if (data.isMemberRequest === 'yes' && (data.hasAriForm === 'no' || data.hasAriForm === 'unsure')) {
            return; // Blocked
        }
        if (data.claimSubmitted === 'no') {
            return; // Blocked
        }

        if (Object.keys(newErrors).length === 0) {
            onNext();
        }
    };

    return (
        <div className="form-step-body">
            <div className="form-header">
                <h2>Provider Appeal Form (Online Version)</h2>
                <div className="alert-box alert-info">
                    The appeal form should not be used to submit a claim correction or as a venue for submitting medical records or EOBs.
                </div>
            </div>

            {/* Q1: Member Request */}
            <div className="form-group">
                <label>Are you submitting this appeal at the request of a member? <span className="required-star">*</span></label>
                <div className="radio-group">
                    <label className="radio-option">
                        <input
                            type="radio"
                            name="isMemberRequest"
                            checked={data.isMemberRequest === 'yes'}
                            onChange={() => updateData('isMemberRequest', 'yes')}
                        /> <>   Yes</>
                    </label>
                    <label className="radio-option">
                        <input
                            type="radio"
                            name="isMemberRequest"
                            checked={data.isMemberRequest === 'no'}
                            onChange={() => updateData('isMemberRequest', 'no')}
                        /> <>   No</>
                    </label>
                </div>
                {errors.isMemberRequest && <div className="error-message">This field is required</div>}
            </div>

            {/* Conditional Q1 Sub-logic */}
            {data.isMemberRequest === 'yes' && (
                <div className="form-group" style={{ marginLeft: '20px', paddingLeft: '20px', borderLeft: '3px solid #eee' }}>
                    <label>Do you have an Authorization to Release Information (ARI) form completed for this member? <span className="required-star">*</span></label>
                    <div className="radio-group">
                        <label className="radio-option">
                            <input
                                type="radio"
                                name="hasAriForm"
                                checked={data.hasAriForm === 'yes'}
                                onChange={() => updateData('hasAriForm', 'yes')}
                            />
                            < >  Yes</>
                        </label>
                        <label className="radio-option">
                            <input
                                type="radio"
                                name="hasAriForm"
                                checked={data.hasAriForm === 'no'}
                                onChange={() => updateData('hasAriForm', 'no')}
                            /> <>   No</>
                        </label>
                        <label className="radio-option">
                            <input
                                type="radio"
                                name="hasAriForm"
                                checked={data.hasAriForm === 'unsure'}
                                onChange={() => updateData('hasAriForm', 'unsure')}
                            />
                            <>  I'm not sure</>
                        </label>
                    </div>

                    {/* {(data.hasAriForm === 'no' || data.hasAriForm === 'unsure') && (
                        <div className="alert-box alert-error" style={{ marginTop: '15px' }}>
                            We cannot process this appeal without a signed ARI form. You must obtain one before proceeding.
                        </div>
                    )}

                    {data.hasAriForm === 'yes' && (
                        <div style={{ marginTop: '20px' }}>
                            <div className="form-group">
                                <label>Date Member Signed ARI <span className="required-star">*</span></label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={data.ariSignedDate}
                                    onChange={(e) => updateData('ariSignedDate', e.target.value)}
                                    style={{ maxWidth: '200px' }}
                                />
                                {errors.ariSignedDate && <div className="error-message">Date is required</div>}
                            </div>
                            <div className="form-group">
                                <label>Attach a copy of the ARI form</label>
                                <input type="file" className="form-control" accept=".pdf,.jpg,.png" />
                            </div>
                        </div>
                    )} */}
                </div>
            )}

            {/* Q2: Claim Submitted */}
            {/* Q2: Claim Submitted - Only show if Q1 is answered (yes or no) */}
            {data.isMemberRequest && (
                <div className="form-group">
                    <label>Has a claim already been submitted for the service you are appealing? <span className="required-star">*</span></label>
                    <div className="radio-group">
                        <label className="radio-option">
                            <input
                                type="radio"
                                name="claimSubmitted"
                                checked={data.claimSubmitted === 'yes'}
                                onChange={() => updateData('claimSubmitted', 'yes')}
                            />
                            <>  Yes</>
                        </label>
                        <label className="radio-option">
                            <input
                                type="radio"
                                name="claimSubmitted"
                                checked={data.claimSubmitted === 'no'}
                                onChange={() => updateData('claimSubmitted', 'no')}
                            />
                            <>  No</>
                        </label>
                    </div>
                    {errors.claimSubmitted && <div className="error-message">This field is required</div>}

                    {data.claimSubmitted === 'no' && (
                        <div className="alert-box alert-error" style={{ marginTop: '15px' }}>
                            Please submit the claim prior to submitting an appeal.
                        </div>
                    )}

                    {data.claimSubmitted === 'yes' && (
                        <div className="alert-box alert-info" style={{ marginTop: '15px' }}>
                            <strong>Information you will need:</strong>
                            <ul style={{ margin: '10px 0 0 20px' }}>
                                <li>Member ID Number</li>
                                <li>Claim Number</li>
                                <li>Total Charge Amount</li>
                                <li>Supporting Documentation</li>
                            </ul>
                        </div>
                    )}
                </div>
            )}

            <div className="form-actions">
                <div></div> {/* Spacer */}
                <button
                    className={`btn btn-primary ${(data.claimSubmitted === 'no' || (data.isMemberRequest === 'yes' && (data.hasAriForm === 'no' || data.hasAriForm === 'unsure'))) ? 'btn-disabled' : ''}`}
                    onClick={handleNext}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Step1Screening;
