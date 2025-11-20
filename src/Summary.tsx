
import React from 'react';
import type { FormData } from './types';
import './Summary.css';

const PLANS = {
  arcade: { priceMo: 9, priceYr: 90 },
  advanced: { priceMo: 12, priceYr: 120 },
  pro: { priceMo: 15, priceYr: 150 },
};

type Step4Props = {
  data: FormData;
  onBack: () => void;
  onChangePlan: () => void;
  onConfirm: () => void;
};

export const Summary: React.FC<Step4Props> = ({ data, onBack, onChangePlan, onConfirm }) => {
  const { plan, billing } = data;
  const isMo = billing === 'monthly';
  const planPrice = isMo ? PLANS[plan].priceMo : PLANS[plan].priceYr;

  return (
    <div className="form-content">
      <header><h1>Finishing up</h1><p>Double-check everything looks OK.</p></header>
      <div className="summary-box">
        <div className="summary-header">
           <h3 className="capitalize">{plan} ({billing})</h3>
           <button className="link-btn" onClick={onChangePlan}>Change</button>
           <span className="bold-price">${planPrice}/{isMo ? 'mo' : 'yr'}</span>
        </div>
      </div>
      <div className="button-wrapper space-between">
        <button type="button" className="btn-back" onClick={onBack}>Go Back</button>
        <button className="btn-confirm" onClick={onConfirm}>Confirm</button>
      </div>
    </div>
  );
};