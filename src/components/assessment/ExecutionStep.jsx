import React from 'react';
import MetricInput from './MetricInput';
import { Rocket } from 'lucide-react';
import { formatNumber } from '../shared/formatNumber';

export default function ExecutionStep({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center mx-auto mb-4">
          <Rocket className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Execution Assessment</h2>
        <p className="text-slate-400 mt-2">Evaluate your startup's execution and momentum</p>
      </div>

      <div className="space-y-6 max-w-2xl mx-auto">
        <MetricInput
          label="What have you accomplished in the past week?"
          type="textarea"
          value={data?.weekly_accomplishments}
          onChange={(val) => handleChange('weekly_accomplishments', val)}
          placeholder="Describe specific tasks completed, features shipped, meetings held, or milestones reached..."
          tooltip="Be specific about what was actually shipped or accomplished"
        />

        <MetricInput
          label="What have you accomplished in the past month or since founding?"
          type="textarea"
          value={data?.monthly_accomplishments}
          onChange={(val) => handleChange('monthly_accomplishments', val)}
          placeholder="Describe your major accomplishments and milestones..."
        />

        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">CLV:CAC Ratio</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <MetricInput
              label="Customer Lifetime Value (CLV)"
              type="number"
              value={data?.clv}
              onChange={(val) => handleChange('clv', val)}
              placeholder="500"
              prefix="$"
            />
            <MetricInput
              label="Customer Acquisition Cost (CAC)"
              type="number"
              value={data?.cac}
              onChange={(val) => handleChange('cac', val)}
              placeholder="100"
              prefix="$"
            />
          </div>
          {data?.clv && data?.cac && data?.cac > 0 && (
            <div className="mt-4 p-3 bg-slate-900 rounded-lg">
              <span className="text-slate-400">CLV:CAC Ratio: </span>
              <span className="text-emerald-400 font-bold">
                {formatNumber(data.clv / data.cac, { decimals: 1 })}:1
              </span>
              <span className="text-slate-500 text-sm ml-2">
                (${formatNumber(data.clv, { compact: true })} / ${formatNumber(data.cac, { compact: true })})
              </span>
            </div>
          )}
        </div>

        <MetricInput
          label="Monthly burn rate"
          type="number"
          value={data?.monthly_burn}
          onChange={(val) => handleChange('monthly_burn', val)}
          placeholder="25000"
          prefix="$"
        />

        <MetricInput
          label="Current company valuation"
          type="number"
          value={data?.valuation}
          onChange={(val) => handleChange('valuation', val)}
          placeholder="500000"
          prefix="$"
        />

        <MetricInput
          label="Sales call transcript (optional)"
          type="textarea"
          value={data?.sales_call_transcript}
          onChange={(val) => handleChange('sales_call_transcript', val)}
          placeholder="Paste a recent sales call transcript for AI analysis of pitch clarity and objection handling..."
          tooltip="Optional: AI will analyze for pitch clarity, objection handling, and customer interest"
        />
      </div>
    </div>
  );
}