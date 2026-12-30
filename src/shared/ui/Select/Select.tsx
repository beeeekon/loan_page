import { forwardRef, type SelectHTMLAttributes } from 'react';
import './Select.scss';

export interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, error, className = '', ...rest }, ref) => (
    <div className="select-wrapper">
      <select
        ref={ref}
        className={`select ${error ? 'select--error' : ''} ${className}`}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <span className="select__error-text">{error}</span>}
    </div>
  )
);

Select.displayName = 'Select';