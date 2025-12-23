import React from 'react';
import MetricInput from './MetricInput';
import { Box } from 'lucide-react';
import { formatNumber } from '../shared/formatNumber';

export default function ProductStep({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-4">
          <Box className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Product Assessment</h2>
        <p className="text-slate-400 mt-2">Evaluate your product's market fit and performance</p>
      </div>

      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Demand Calculation</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <MetricInput
              label="Users willing to pay"
              type="number"
              value={data?.users_willing_to_pay}
              onChange={(val) => handleChange('users_willing_to_pay', val)}
              placeholder="50"
            />
            <MetricInput
              label="Total people reached out to"
              type="number"
              value={data?.people_reached}
              onChange={(val) => handleChange('people_reached', val)}
              placeholder="200"
            />
          </div>
          {data?.users_willing_to_pay && data?.people_reached && (
            <div className="mt-4 p-3 bg-slate-900 rounded-lg">
              <span className="text-slate-400">Calculated Demand: </span>
              <span className="text-emerald-400 font-bold">
                {formatNumber((data.users_willing_to_pay / data.people_reached) * 100, { decimals: 1 })}%
              </span>
              <span className="text-slate-500 text-sm ml-2">
                ({formatNumber(data.users_willing_to_pay)} / {formatNumber(data.people_reached)})
              </span>
            </div>
          )}
        </div>

        <MetricInput
          label="What % of users would be 'very disappointed' if your product no longer existed?"
          type="number"
          value={data?.pmf_very_disappointed}
          onChange={(val) => handleChange('pmf_very_disappointed', val)}
          placeholder="42"
          suffix="%"
          tooltip="This is known as the Sean Ellis Test - a score of 40%+ indicates strong product-market fit"
        />

        <MetricInput
          label="How complex is your product to explain?"
          type="select"
          value={data?.product_complexity}
          onChange={(val) => handleChange('product_complexity', val)}
          options={[
            { value: 'one_sentence', label: 'Can be explained in one sentence' },
            { value: 'requires_demo', label: 'Simple but requires demo' },
            { value: 'detailed', label: 'Requires detailed explanation' },
            { value: 'very_complex', label: 'Hard to explain / very complex' }
          ]}
        />

        <MetricInput
          label="30-day user retention rate"
          type="number"
          value={data?.retention_30_day}
          onChange={(val) => handleChange('retention_30_day', val)}
          placeholder="45"
          suffix="%"
        />

        <MetricInput
          label="Monthly churn rate"
          type="number"
          value={data?.monthly_churn}
          onChange={(val) => handleChange('monthly_churn', val)}
          placeholder="5"
          suffix="%"
        />

        <MetricInput
          label="Average Revenue Per User (ARPU)"
          type="number"
          value={data?.arpu}
          onChange={(val) => handleChange('arpu', val)}
          placeholder="49"
          prefix="$"
        />

        <MetricInput
          label="Monthly Recurring Revenue (MRR)"
          type="number"
          value={data?.mrr}
          onChange={(val) => handleChange('mrr', val)}
          placeholder="10000"
          prefix="$"
        />
      </div>
    </div>
  );
}