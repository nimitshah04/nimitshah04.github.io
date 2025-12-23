import React from 'react';
import MetricInput from './MetricInput';
import { Building2 } from 'lucide-react';

export default function CompanyStep({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Company Information</h2>
        <p className="text-slate-400 mt-2">Let's start with some basic information about your startup</p>
      </div>

      <div className="grid gap-6 max-w-xl mx-auto">
        <MetricInput
          label="Company Name"
          type="text"
          value={data?.company_name}
          onChange={(val) => handleChange('company_name', val)}
          placeholder="Enter your startup name"
          required
        />
        
        <MetricInput
          label="Website URL"
          type="text"
          value={data?.website_url}
          onChange={(val) => handleChange('website_url', val)}
          placeholder="https://yourcompany.com"
          tooltip="Not having a website will result in a Red Zone flag"
        />
        
        <MetricInput
          label="Startup Age"
          type="number"
          value={data?.startup_age_months}
          onChange={(val) => handleChange('startup_age_months', val)}
          placeholder="12"
          suffix="months"
          tooltip="Number of months since your company was founded"
          required
        />
      </div>
    </div>
  );
}