import React from 'react';

const linkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
  className: 'text-brand-600 font-semibold underline underline-offset-2 hover:text-brand-700',
};

const PolicyAcceptance = ({ id, checked, onChange, error, includeConsultationTerms = false }) => (
  <div className="space-y-2">
    <div className="flex items-start gap-3">
      <input
        id={id}
        name="acceptedPolicies"
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-ink/30 text-brand-600 focus:ring-brand-600"
        data-testid={`${id}-checkbox`}
      />
      <p className="text-sm text-ink/75 leading-relaxed">
        <label htmlFor={id} className="cursor-pointer">I have read and accept the </label>
        <a href="/terms" {...linkProps}>Terms of Service</a>
        {includeConsultationTerms ? (
          <>
            {', the '}
            <a href="/consultation-terms" {...linkProps}>Consultation Terms and Conditions</a>
            {' and the '}
          </>
        ) : (
          <>{' '}and{' '}</>
        )}
        <a href="/privacy" {...linkProps}>Privacy Policy</a>
        .
      </p>
    </div>
    {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
  </div>
);

export default PolicyAcceptance;
