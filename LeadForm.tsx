import React from 'react';
import { Button } from './Benefits';

type LeadFormValues = {
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string;
  district: string;
  selectedProduct: string;
  quantity: number;
  skinConcern: string;
  additionalNotes: string;
};

type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

type LeadFormSuccess = {
  leadId: string;
  status: string;
  emailStatus: string;
};

type LeadApiError = {
  field?: string;
  message?: string;
};

type LeadApiResponse = {
  success: boolean;
  message?: string;
  errors?: LeadApiError[];
  data?: {
    lead?: {
      leadId: string;
      leadStatus: string;
    };
    emailStatus?: string;
  };
};

const districts = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara',
  'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa',
  'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla',
  'Moneragala', 'Ratnapura', 'Kegalle',
];

const products = [
  'Mineral Purifying Cleanser',
  'Hydrating Ocean Mist',
  'Evening Repair Serum',
  'Sun Defense Fluid',
];

const contactFields = [
  ['fullName', 'text', 'Full Name'],
  ['phoneNumber', 'tel', 'Phone Number'],
  ['email', 'email', 'Email'],
  ['address', 'text', 'Address'],
] as const satisfies ReadonlyArray<readonly [keyof LeadFormValues, string, string]>;

const initialState: LeadFormValues = {
  fullName: '',
  phoneNumber: '',
  email: '',
  address: '',
  district: '',
  selectedProduct: '',
  quantity: 1,
  skinConcern: '',
  additionalNotes: '',
};

function validate(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};
  if (!values.fullName.trim()) errors.fullName = 'Full Name is required.';
  if (!/^\+?[0-9()\-\s]{7,20}$/.test(values.phoneNumber.trim())) errors.phoneNumber = 'Enter a valid phone number.';
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.value = values.email.trim();
  if (!emailInput.checkValidity()) errors.email = 'Enter a valid email address.';
  if (!values.address.trim()) errors.address = 'Address is required.';
  if (!values.district) errors.district = 'District is required.';
  if (!values.selectedProduct) errors.selectedProduct = 'Selected Product is required.';
  if (!Number.isInteger(Number(values.quantity)) || Number(values.quantity) < 1) errors.quantity = 'Quantity must be at least 1.';
  if (!values.skinConcern.trim()) errors.skinConcern = 'Skin Concern is required.';
  return errors;
}

function buildSuccessMessage(leadId: string, status: string, emailStatus: string) {
  return [
    'Lead submitted successfully.',
 
  ].join('\n');
}

export function LeadForm() {
  const [values, setValues] = React.useState<LeadFormValues>(initialState);
  const [errors, setErrors] = React.useState<LeadFormErrors>({});
  const [submitError, setSubmitError] = React.useState('');
  const [success, setSuccess] = React.useState<LeadFormSuccess | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '');

  function updateField(name: keyof LeadFormValues, value: string | number) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError('');
    setSuccess(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      const response = await fetch(`${apiBase}/createLead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: values.fullName,
          phoneNumber: values.phoneNumber,
          email: values.email,
          address: values.address,
          district: values.district,
          selectedProduct: values.selectedProduct,
          quantity: Number(values.quantity),
          skinConcern: values.skinConcern,
          additionalNotes: values.additionalNotes,
          leadSource: 'Website Lead Form',
        }),
      });

      const result = (await response.json()) as LeadApiResponse;
      if (!response.ok || !result.success) {
        const apiErrors = (result.errors ?? []).reduce<LeadFormErrors>((accumulator, error) => {
          if (error.field && error.message) {
            return { ...accumulator, [error.field]: error.message };
          }

          return accumulator;
        }, {});
        setErrors(apiErrors);
        throw new Error(result.message || 'Unable to submit the lead form.');
      }

      const lead = result.data?.lead;
      const emailStatus = result.data?.emailStatus || 'queued';

      if (!lead) {
        throw new Error('Invalid response: missing lead data');
      }

      setSuccess({
        leadId: lead.leadId,
        status: lead.leadStatus,
        emailStatus: emailStatus,
      });
      setValues(initialState);
      setErrors({});
    } catch (error: unknown) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong while submitting the form.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="lead-form" className="py-24 bg-brand-warm-grey/60 border-t border-b border-neutral-200/50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div className="sticky top-8 space-y-6">
          <span className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.24em]">Lead Workflow</span>
          <h2 className="text-5xl md:text-6xl font-serif text-brand-ebony leading-[0.95]">
            Capture <span className="italic font-light text-brand-accent">Skincare</span> leads with a clean workflow.
          </h2>
          <p className="text-neutral-600 leading-relaxed max-w-xl">
            Customer details, order information, lead tracking, and notification email delivery are handled in one submission.
          </p>
          <div className="rounded-[1.75rem] bg-white border border-white shadow-luxury p-6 space-y-3">
            <p className="text-sm text-neutral-500 uppercase tracking-[0.18em]">Stored automatically</p>
            <ul className="space-y-2 text-sm text-brand-dark">
              <li>Customer information</li>
              <li>Order details and submission date</li>
              <li>Lead source and default New Lead status</li>
              <li>Automatic lead ID generation like CLS-0001</li>
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-white shadow-luxury p-6 md:p-8 space-y-6">
          <div>
            <h3 className="text-3xl font-serif text-brand-ebony">New Lead Form</h3>
            <p className="text-sm text-neutral-500 mt-2">All required fields are validated before submission.</p>
          </div>

          {submitError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </div>
          ) : null}

          {success ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800 space-y-1">
              <p className="font-semibold">Lead submitted successfully.</p>
              
            </div>
          ) : null}

          <div className="grid md:grid-cols-2 gap-4">
            {contactFields.map(([name, type, placeholder]) => (
              <label key={name} className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">{placeholder}</span>
                {name === 'address' ? (
                  <textarea
                    value={values[name]}
                    onChange={(event) => updateField(name, event.target.value)}
                    rows={3}
                    className={`form-input min-h-[92px] ${errors[name] ? 'border-red-300 focus:border-red-400' : ''}`}
                    placeholder={`Enter ${placeholder.toLowerCase()}`}
                  />
                ) : (
                  <input
                    type={type}
                    value={values[name]}
                    onChange={(event) => updateField(name, event.target.value)}
                    className={`form-input ${errors[name] ? 'border-red-300 focus:border-red-400' : ''}`}
                    placeholder={`Enter ${placeholder.toLowerCase()}`}
                  />
                )}
                {errors[name] ? <span className="text-xs text-red-600">{errors[name]}</span> : null}
              </label>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">District</span>
              <select
                value={values.district}
                onChange={(event) => updateField('district', event.target.value)}
                className={`form-input ${errors.district ? 'border-red-300 focus:border-red-400' : ''}`}
              >
                <option value="">Select district</option>
                {districts.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
              {errors.district ? <span className="text-xs text-red-600">{errors.district}</span> : null}
            </label>

            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">Selected Product</span>
              <select
                value={values.selectedProduct}
                onChange={(event) => updateField('selectedProduct', event.target.value)}
                className={`form-input ${errors.selectedProduct ? 'border-red-300 focus:border-red-400' : ''}`}
              >
                <option value="">Select product</option>
                {products.map((product) => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
              {errors.selectedProduct ? <span className="text-xs text-red-600">{errors.selectedProduct}</span> : null}
            </label>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">Quantity</span>
              <input
                type="number"
                min="1"
                step="1"
                value={values.quantity}
                onChange={(event) => updateField('quantity', event.target.value)}
                className={`form-input ${errors.quantity ? 'border-red-300 focus:border-red-400' : ''}`}
                placeholder="Enter quantity"
              />
              {errors.quantity ? <span className="text-xs text-red-600">{errors.quantity}</span> : null}
            </label>

            <label className="space-y-2">
              <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">Skin Concern</span>
              <input
                type="text"
                value={values.skinConcern}
                onChange={(event) => updateField('skinConcern', event.target.value)}
                className={`form-input ${errors.skinConcern ? 'border-red-300 focus:border-red-400' : ''}`}
                placeholder="e.g. acne, dryness, pigmentation"
              />
              {errors.skinConcern ? <span className="text-xs text-red-600">{errors.skinConcern}</span> : null}
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">Additional Notes</span>
            <textarea
              value={values.additionalNotes}
              onChange={(event) => updateField('additionalNotes', event.target.value)}
              rows={4}
              className="form-input min-h-[120px]"
              placeholder="Any extra details, timing preferences, or delivery instructions"
            />
          </label>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-2">
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-400">
              Lead source: Website Lead Form
            </p>
            <Button type="submit" size="lg" disabled={submitting} className="min-w-[180px] disabled:opacity-60">
              {submitting ? 'Submitting...' : 'Submit Lead'}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}