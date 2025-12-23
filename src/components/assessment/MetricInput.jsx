import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { HelpCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { formatNumber, parseFormattedNumber } from '../shared/formatNumber';

export default function MetricInput({ 
  label, 
  type = 'number',
  value, 
  onChange,
  placeholder,
  options,
  prefix,
  suffix,
  tooltip,
  required = false
}) {
  const [displayValue, setDisplayValue] = React.useState('');
  const [isFocused, setIsFocused] = React.useState(false);

  React.useEffect(() => {
    if (!isFocused && type === 'number' && value) {
      const formatted = formatNumber(value, { 
        decimals: value % 1 !== 0 ? 2 : 0 
      });
      setDisplayValue(formatted);
    } else if (!isFocused) {
      setDisplayValue(value || '');
    }
  }, [value, isFocused, type]);

  const handleFocus = () => {
    setIsFocused(true);
    setDisplayValue(value || '');
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (type === 'number' && value) {
      const formatted = formatNumber(value, { 
        decimals: value % 1 !== 0 ? 2 : 0 
      });
      setDisplayValue(formatted);
    }
  };

  const handleNumberChange = (e) => {
    const raw = parseFormattedNumber(e.target.value);
    setDisplayValue(e.target.value);
    onChange(raw ? parseFloat(raw) : '');
  };

  const handleTextChange = (e) => {
    const newValue = e.target.value;
    setDisplayValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium text-slate-300">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </Label>
        {tooltip && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <HelpCircle className="w-4 h-4 text-slate-500 hover:text-slate-300 transition-colors" />
              </TooltipTrigger>
              <TooltipContent className="bg-slate-800 border-slate-700 text-white max-w-xs">
                <p>{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      
      {type === 'select' && options ? (
        <Select value={value || ''} onValueChange={onChange}>
          <SelectTrigger className="bg-slate-900 border-slate-600 text-white">
            <SelectValue placeholder={placeholder || "Select an option"} />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-white">
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : type === 'textarea' ? (
        <Textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="bg-slate-950/50 border-slate-600 text-white placeholder:text-slate-500 min-h-[100px]"
        />
      ) : (
        <div className="relative">
          {prefix && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              {prefix}
            </span>
          )}
          <Input
            type={type === 'number' ? 'text' : type}
            value={isFocused ? displayValue : (displayValue || '')}
            onChange={type === 'number' ? handleNumberChange : handleTextChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            className={`
              bg-slate-950/50 border-slate-600 text-white placeholder:text-slate-500
              ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-12' : ''}
            `}
          />
          {suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              {suffix}
            </span>
          )}
        </div>
      )}
    </div>
  );
}