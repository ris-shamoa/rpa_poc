import React, { useState } from 'react';
import './AppealForm.css';
import Step1Screening from './steps/Step1Screening';
import Step2MemberInfo from './steps/Step2MemberInfo';
import Step3ProviderInfo from './steps/Step3ProviderInfo';
import Step4SubmitterInfo from './steps/Step4SubmitterInfo';
import Step5AppealDetails from './steps/Step5AppealDetails';

import Step7Review from './steps/Step7Review';
import SuccessScreen from './steps/SuccessScreen';

const AppealFormContainer = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        // Step 1
        isMemberRequest: null,
        hasAriForm: null,
        ariSignedDate: '',
        ariFile: null,
        claimSubmitted: null,

        // Step 2
        memberFirstName: '',
        memberMI: '',
        memberLastName: '',
        memberDob: '',
        memberPhone: '',
        memberId: '',

        // Step 3
        facilityName: '',
        providerFirstName: '',
        providerMI: '',
        providerLastName: '',
        providerNPI: '',

        // Step 4
        submitterFirstName: '',
        submitterMI: '',
        submitterLastName: '',
        submitterAddress1: '',
        submitterAddress2: '',
        submitterCity: '',
        submitterState: '',
        submitterZip: '',
        submitterPhone: '',
        submitterFax: '',

        // Step 5
        appealRefNumber: '',
        claimNumber: '',
        dateOfService: '',
        appealReason: '',
        totalCharge: '',


    });

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const nextStep = () => {
        window.scrollTo(0, 0);
        setCurrentStep(prev => prev + 1);
    };

    const prevStep = () => {
        window.scrollTo(0, 0);
        setCurrentStep(prev => prev - 1);
    };

    const goToStep = (step) => {
        setCurrentStep(step);
    };

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/appeal', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log('Appeal submitted successfully to API');
            } else {
                console.error('Failed to submit appeal to API');
            }
        } catch (error) {
            console.error('Error submitting appeal:', error);
        }

        // Here you would typically make an API call
        setIsSubmitted(true);
        window.scrollTo(0, 0);
    };



    const steps = [
        { id: 1, title: 'Start' },
        { id: 2, title: 'Member' },
        { id: 3, title: 'Provider' },
        { id: 4, title: 'Submitter' },
        { id: 5, title: 'Appeal' },
        { id: 6, title: 'Review' },
    ];

    return (
        <div className="appeal-form-container">
            {/* Sidebar */}
            <div className="form-sidebar">
                <div className="sidebar-title">Provider Appeal</div>
                <div className="step-indicator">
                    {steps.map(step => (
                        <div
                            key={step.id}
                            className={`step-item ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
                        >
                            <div className="step-number">{currentStep > step.id ? '✓' : step.id}</div>
                            <div className="step-label">{step.title}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="form-content">
                {currentStep === 1 && (
                    <Step1Screening
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                    />
                )}
                {currentStep === 2 && (
                    <Step2MemberInfo
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                )}
                {currentStep === 3 && (
                    <Step3ProviderInfo
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                )}
                {currentStep === 4 && (
                    <Step4SubmitterInfo
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                )}
                {currentStep === 5 && (
                    <Step5AppealDetails
                        data={formData}
                        updateData={updateFormData}
                        onNext={nextStep}
                        onBack={prevStep}
                    />
                )}
                {!isSubmitted && currentStep === 6 && (
                    <Step7Review
                        data={formData}
                        onBack={prevStep}
                        onSubmit={handleSubmit}
                        onEdit={goToStep}
                    />
                )}
                {isSubmitted && (
                    <SuccessScreen />
                )}
            </div>
        </div>
    );
};

export default AppealFormContainer;
