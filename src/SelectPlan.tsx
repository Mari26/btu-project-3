/* eslint-disable react-hooks/incompatible-library */
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { FormData, PlanType } from './types'; 
import './SelectPlan.css'; 
import iconArcade from './assets/icon-arcade.svg';
import iconAdvanced from './assets/icon-advanced.svg';
import iconPro from './assets/icon-pro.svg';

const schema = z.object({
  plan: z.enum(['arcade', 'advanced', 'pro']),
  billing: z.enum(['monthly', 'yearly']),
});

type Step2Data = z.infer<typeof schema>;

type Step2Props = {
  defaultValues: Partial<FormData>;
  onNext: (data: Partial<FormData>) => void;
  onBack: () => void;
};

const PLANS = [
  { id: 'arcade', icon: iconArcade, priceMo: 9, priceYr: 90 },     // No quotes around iconArcade
  { id: 'advanced', icon: iconAdvanced, priceMo: 12, priceYr: 120 },
  { id: 'pro', icon: iconPro, priceMo: 15, priceYr: 150 },
];

export const SelectPlan: React.FC<Step2Props> = ({ defaultValues, onNext, onBack }) => {
  const { watch, setValue, handleSubmit } = useForm<Step2Data>({
    defaultValues: { 
      plan: (defaultValues.plan as PlanType) || 'arcade', 
      billing: defaultValues.billing || 'monthly' 
    },
    resolver: zodResolver(schema),
  });

  const currentPlan = watch('plan');
  const currentBilling = watch('billing');

  const onSubmit = (data: Step2Data) => {
    onNext(data);
  };

  const toggleBilling = () => {
    setValue('billing', currentBilling === 'monthly' ? 'yearly' : 'monthly');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-content">
      <header>
        <h1>Select your plan</h1>
        <p>You have the option of monthly or yearly billing.</p>
      </header>

      <div className="plan-grid">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={`plan-card ${currentPlan === p.id ? 'selected' : ''}`}
            onClick={() => setValue('plan', p.id as 'arcade' | 'advanced' | 'pro')}
          >
            <img src={p.icon} alt={p.id} /> 
            <div>
              <h3>{p.id.charAt(0).toUpperCase() + p.id.slice(1)}</h3>
              <p className="price">
                ${currentBilling === 'monthly' ? p.priceMo : p.priceYr}/{currentBilling === 'monthly' ? 'mo' : 'yr'}
              </p>
              {currentBilling === 'yearly' && <p className="bonus">2 months free</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="billing-toggle">
        <span className={currentBilling === 'monthly' ? 'active-text' : ''}>Monthly</span>
        <div className="switch" onClick={toggleBilling}>
          <div className={`slider ${currentBilling}`} />
        </div>
        <span className={currentBilling === 'yearly' ? 'active-text' : ''}>Yearly</span>
      </div>

      <div className="button-wrapper space-between">
        <button type="button" className="btn-back" onClick={onBack}>Go Back</button>
        <button type="submit" className="btn-next">Next Step</button>
      </div>
    </form>
  );
};