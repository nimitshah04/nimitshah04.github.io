import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function QualitativeInput({ 
  label, 
  description,
  value, 
  onChange,
  ratingLabel = "Rating (1-5)"
}) {
  const handleChange = (field, val) => {
    onChange({ ...value, [field]: val });
  };

  return (
    <div className="space-y-4 p-6 bg-slate-900/50 rounded-xl border border-slate-700/50">
      <div>
        <Label className="text-base font-semibold text-white">{label}</Label>
        {description && (
          <p className="text-sm text-slate-400 mt-1">{description}</p>
        )}
      </div>
      
      <div className="space-y-4">
        <div>
          <Label className="text-sm text-slate-300 mb-3 block">{ratingLabel}</Label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <Button
                key={rating}
                type="button"
                onClick={() => handleChange('rating', rating)}
                variant={value?.rating === rating ? 'default' : 'outline'}
                className={`flex-1 ${
                  value?.rating === rating 
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                    : 'bg-slate-900/50 border-slate-600 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {rating}
              </Button>
            ))}
          </div>
        </div>
        
        <div>
          <Label className="text-sm text-slate-300">Evidence (1-5 sentences)</Label>
          <Textarea
            value={value?.evidence || ''}
            onChange={(e) => handleChange('evidence', e.target.value)}
            placeholder="Provide specific evidence to support your rating..."
            className="mt-2 bg-slate-950/50 border-slate-600 text-white placeholder:text-slate-500 min-h-[100px]"
          />
        </div>
        
        <div>
          <Label className="text-sm text-slate-300 mb-3 block">Confidence Level</Label>
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() => handleChange('confidence', 'low')}
              variant={value?.confidence === 'low' ? 'default' : 'outline'}
              className={`flex-1 ${
                value?.confidence === 'low'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-slate-900/50 border-slate-600 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Low
            </Button>
            <Button
              type="button"
              onClick={() => handleChange('confidence', 'medium')}
              variant={value?.confidence === 'medium' ? 'default' : 'outline'}
              className={`flex-1 ${
                value?.confidence === 'medium'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-slate-900/50 border-slate-600 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Medium
            </Button>
            <Button
              type="button"
              onClick={() => handleChange('confidence', 'high')}
              variant={value?.confidence === 'high' ? 'default' : 'outline'}
              className={`flex-1 ${
                value?.confidence === 'high'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-slate-900/50 border-slate-600 text-slate-300 hover:bg-slate-800'
              }`}
            >
              High
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}