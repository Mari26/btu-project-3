import { useState } from 'react';
import PersonalInfo from './PersonalInfo'; 
import { SelectPlan } from './SelectPlan'; 
import { PickAddOns } from './PickAddOns'; 
import { Summary } from  './Summary';      
import type { FormData } from './types';
import './App.css';

const INITIAL_DATA: FormData = {
  name: '',
  email:'',
  phone:'',
  plan: 'arcade',
  billing: 'monthly',
  addOns: [],
};

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL_DATA);

  const updateData = (newData: Partial<FormData>) => {
    setData(prev => ({ ...prev, ...newData }));
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => setCurrentStep(prev => prev - 1);
  const goToStep = (stepIndex: number) => setCurrentStep(stepIndex);

  const finishForm = () => {
    console.log('Final Data Submitted:', data);
    setCurrentStep(5);
  };

  return (
    <div className="app-background">
      <div className="card-container">
        <div className="sidebar">
          <SidebarItem step={1} title="YOUR INFO" activeStep={currentStep} />
          <SidebarItem step={2} title="SELECT PLAN" activeStep={currentStep} />
          <SidebarItem step={3} title="ADD-ONS" activeStep={currentStep} />
          <SidebarItem step={4} title="SUMMARY" activeStep={currentStep} />
        </div>

        <div className="step-content-wrapper">
          {currentStep === 1 && (
            <PersonalInfo defaultValues={data} onNext={updateData} />
          )}
          {currentStep === 2 && (
            <SelectPlan defaultValues={data} onNext={updateData} onBack={prevStep} />
          )}
          {currentStep === 3 && (
            <PickAddOns defaultValues={data} billing={data.billing} onNext={updateData} onBack={prevStep} />
          )}
          {currentStep === 4 && (
            <Summary data={data} onChangePlan={() => goToStep(2)} onBack={prevStep} onConfirm={finishForm} />
          )}
          {currentStep === 5 && <ThankYouMessage />}
        </div>
      </div>
    </div>
  );
};

export default App;

const SidebarItem = ({ step, title, activeStep }: { step: number, title: string, activeStep: number }) => {
  const isActive = activeStep === step || (activeStep === 5 && step === 4);
  return (
    <div className={`step ${isActive ? 'active' : ''}`}>
      <div className="step-number">{step}</div>
      <div className="step-text">
        <span>STEP {step}</span>
        <strong>{title}</strong>
      </div>
    </div>
  );
};

const ThankYouMessage = () => (
  <div className="form-content centered-content">
    <h1>Thank you!</h1>
    <p>Thanks for confirming your subscription!</p>
  </div>
);