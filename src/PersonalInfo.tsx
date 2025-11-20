
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { FormData } from './types';
import './PersonalInfo.css';

const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(1, { message: "This field is required" }),
});

type Step1Data = z.infer<typeof schema>;

type Step1Props = {
  defaultValues: Partial<FormData>;
  onNext: (data: Partial<FormData>) => void;
};

const PersonalInfo: React.FC<Step1Props> = ({ defaultValues, onNext }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValues.name || '',
      email: defaultValues.email || '',
      phone: defaultValues.phone || ''
    }
  });

  const onSubmit = (data: Step1Data) => {
    onNext(data);
  };

  return (
    <div className="form-content">
      <header>
        <h1>Personal info</h1>
        <p>Please provide your name, email address, and phone number.</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="name">Name</label>
            {errors.name && <span className="error-msg">{errors.name.message}</span>}
          </div>
          <input
            id="name"
            type="text"
            placeholder="e.g. Mariam Kubriashvili"
            className={errors.name ? 'input-error' : ''}
            {...register('name')}
          />
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="email">Email Address</label>
            {errors.email && <span className="error-msg">{errors.email.message}</span>}
          </div>
          <input
            id="email"
            type="email"
            placeholder="e.g. mari@lorem.com"
            className={errors.email ? 'input-error' : ''}
            {...register('email')}
          />
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="phone">Phone Number</label>
            {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
          </div>
          <input
            id="phone"
            type="tel"
            placeholder="e.g. +1 234 567 890"
            className={errors.phone ? 'input-error' : ''}
            {...register('phone')}
          />
        </div>

        <div className="button-wrapper">
          <button type="submit" className="btn-next">Next Step</button>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfo;