/* eslint-disable react-hooks/incompatible-library */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { useForm } from 'react-hook-form';
import type { FormData } from './types';
import './PickAddOns.css';

const ADD_ONS = [
  { id: 'online', title: 'Online service', desc: 'Access to multiplayer games', priceMo: 1, priceYr: 10 },
  { id: 'storage', title: 'Larger storage', desc: 'Extra 1TB of cloud save', priceMo: 2, priceYr: 20 },
  { id: 'profile', title: 'Customizable Profile', desc: 'Custom theme on your profile', priceMo: 2, priceYr: 20 },
];

type Step3Props = {
  defaultValues: Partial<FormData>;
  billing: 'monthly' | 'yearly';
  onNext: (data: Partial<FormData>) => void;
  onBack: () => void;
};

export const PickAddOns: React.FC<Step3Props> = ({ defaultValues, billing, onNext, onBack }) => {
  const { watch, setValue, handleSubmit } = useForm<Partial<FormData>>({
    defaultValues: { addOns: defaultValues.addOns || [] },
  });

  const selectedAddOns = watch('addOns') || [];

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setValue('addOns', selectedAddOns.filter(item => item !== id));
    } else {
      setValue('addOns', [...selectedAddOns, id]);
    }
  };

  const onSubmit = (data:any) => onNext(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-content">
      <header>
        <h1>Pick add-ons</h1>
        <p>Add-ons help enhance your gaming experience.</p>
      </header>
      <div className="addons-list">
        {ADD_ONS.map((addon) => (
          <div key={addon.id} className={`addon-card ${selectedAddOns.includes(addon.id) ? 'selected' : ''}`} onClick={() => toggleAddOn(addon.id)}>
             <div className="addon-left">
                <div className={`checkbox ${selectedAddOns.includes(addon.id) ? 'checked' : ''}`}>✓</div>
                <div><h3>{addon.title}</h3><p>{addon.desc}</p></div>
             </div>
             <span className="addon-price">+${billing === 'monthly' ? addon.priceMo : addon.priceYr}/{billing === 'monthly' ? 'mo' : 'yr'}</span>
          </div>
        ))}
      </div>
      <div className="button-wrapper space-between">
        <button type="button" className="btn-back" onClick={onBack}>Go Back</button>
        <button type="submit" className="btn-next">Next Step</button>
      </div>
    </form>
  );
};