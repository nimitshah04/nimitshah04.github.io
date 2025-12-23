import React from 'react';
import MetricInput from './MetricInput';
import QualitativeInput from './QualitativeInput';
import { Lightbulb } from 'lucide-react';

export default function IdeaStep({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
          <Lightbulb className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Idea Assessment</h2>
        <p className="text-slate-400 mt-2">Evaluate the strength of your startup idea</p>
      </div>

      <div className="space-y-6 max-w-2xl mx-auto">
        <QualitativeInput
          label="How severe is the problem you're solving?"
          description="Rate how painful this problem is for your target customers"
          value={data?.problem_severity}
          onChange={(val) => handleChange('problem_severity', val)}
          ratingLabel="Severity (1-5)"
        />

        <QualitativeInput
          label="How big is the market?"
          description="Rate the size and potential of your target market"
          value={data?.market_size_rating}
          onChange={(val) => handleChange('market_size_rating', val)}
          ratingLabel="Market Size (1-5)"
        />

        <MetricInput
          label="How original is your idea?"
          type="select"
          value={data?.idea_originality}
          onChange={(val) => handleChange('idea_originality', val)}
          options={[
            { value: 'new_category', label: 'Completely new category' },
            { value: 'significant_differentiation', label: 'Significantly differentiated from competitors' },
            { value: 'incremental', label: 'Incremental improvement' },
            { value: 'very_similar', label: 'Very similar to existing products' }
          ]}
        />

        <MetricInput
          label="How many target customers have you interviewed?"
          type="number"
          value={data?.customers_interviewed}
          onChange={(val) => handleChange('customers_interviewed', val)}
          placeholder="25"
          tooltip="Number of potential customers you've talked to about the problem"
        />

        <MetricInput
          label="What % of interviewed customers confirmed the problem exists?"
          type="number"
          value={data?.problem_confirmation_pct}
          onChange={(val) => handleChange('problem_confirmation_pct', val)}
          placeholder="65"
          suffix="%"
        />

        <MetricInput
          label="How often does the problem occur per user?"
          type="number"
          value={data?.problem_frequency}
          onChange={(val) => handleChange('problem_frequency', val)}
          placeholder="2.5"
          suffix="times/week"
          tooltip="Average occurrences per week"
        />

        <MetricInput
          label="What % of interviewed users said they would pay?"
          type="number"
          value={data?.willingness_to_pay_pct}
          onChange={(val) => handleChange('willingness_to_pay_pct', val)}
          placeholder="35"
          suffix="%"
        />

        <MetricInput
          label="Total Addressable Market (TAM)"
          type="number"
          value={data?.tam}
          onChange={(val) => handleChange('tam', val)}
          placeholder="500000000"
          prefix="$"
          tooltip="Total market size in dollars"
        />

        <MetricInput
          label="Annual market growth rate"
          type="number"
          value={data?.market_growth_rate}
          onChange={(val) => handleChange('market_growth_rate', val)}
          placeholder="12"
          suffix="%"
          tooltip="Year-over-year growth of your target market"
        />
      </div>
    </div>
  );
}