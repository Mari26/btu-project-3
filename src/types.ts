// types.ts
export type PlanType = 'arcade' | 'advanced' | 'pro';
export type BillingType = 'monthly' | 'yearly';

export interface AddOn {
  id: string;
  title: string;
  priceMo: number;
  priceYr: number;
}

export interface FormData {
  // Step 1
  name: string;
  email: string;
  phone: string;
  // Step 2
  plan: PlanType;
  billing: BillingType;
  // Step 3
  addOns: string[]; // Array of AddOn IDs
}