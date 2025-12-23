import React from 'react';
import MetricInput from './MetricInput';
import QualitativeInput from './QualitativeInput';
import { Users } from 'lucide-react';

export default function TeamStep({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
          <Users className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Team Assessment</h2>
        <p className="text-slate-400 mt-2">Evaluate your founding team's strength</p>
      </div>

      <div className="space-y-6 max-w-2xl mx-auto">
        <QualitativeInput
          label="How well do you know your co-founders?"
          description="Rate your relationship depth and understanding"
          value={data?.cofounder_knowledge}
          onChange={(val) => handleChange('cofounder_knowledge', val)}
          ratingLabel="Knowledge (1-5)"
        />

        <MetricInput
          label="How do you describe your relationship with co-founders?"
          type="select"
          value={data?.cofounder_relationship}
          onChange={(val) => handleChange('cofounder_relationship', val)}
          options={[
            { value: 'highly_productive', label: 'Highly productive and trusting' },
            { value: 'generally_good', label: 'Generally good with occasional conflict' },
            { value: 'professional', label: 'Professional but distant' },
            { value: 'frequent_conflict', label: 'Frequent conflict or misalignment' }
          ]}
        />

        <MetricInput
          label="Can you reliably get work done together?"
          type="select"
          value={data?.work_reliability}
          onChange={(val) => handleChange('work_reliability', val)}
          options={[
            { value: 'always', label: 'Always' },
            { value: 'usually', label: 'Usually' },
            { value: 'sometimes', label: 'Sometimes' },
            { value: 'rarely', label: 'Rarely' }
          ]}
        />

        <MetricInput
          label="How many projects have you built together?"
          type="number"
          value={data?.projects_together}
          onChange={(val) => handleChange('projects_together', val)}
          placeholder="2"
        />

        <MetricInput
          label="Does at least one co-founder have a technical background?"
          type="select"
          value={data?.technical_cofounder}
          onChange={(val) => handleChange('technical_cofounder', val)}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' }
          ]}
        />

        <MetricInput
          label="Average years of domain experience across founders"
          type="number"
          value={data?.domain_experience_years}
          onChange={(val) => handleChange('domain_experience_years', val)}
          placeholder="3"
          suffix="years"
        />

        <MetricInput
          label="How many founders have prior startup experience?"
          type="number"
          value={data?.founders_with_startup_exp}
          onChange={(val) => handleChange('founders_with_startup_exp', val)}
          placeholder="1"
        />

        <MetricInput
          label="Total team size (including contractors)"
          type="number"
          value={data?.total_team_size}
          onChange={(val) => handleChange('total_team_size', val)}
          placeholder="5"
        />
      </div>
    </div>
  );
}