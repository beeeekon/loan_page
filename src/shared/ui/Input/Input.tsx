import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import checkIcon from '../../../assets/icons/Check_fill.svg';
import closeIcon from '../../../assets/icons/Close_round_fill.svg';
import './Input.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  success?: boolean;
  placeholder?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error,
      success,
      className = '',
      placeholder,
      type,
      value,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const [focused, setFocused] = useState(false);
    const isDate = type === 'date';
    const isEmpty = !value;
    const showPlaceholder = isDate && isEmpty && !focused && placeholder;
    const iconPositionClass = isDate ? 'input__icon--date' : '';

    return (
      <div className="input-wrapper">
        <div className="input__control">
          <input
            ref={ref}
            type={type}
            value={value}
            className={`input ${error ? 'input--error' : ''} ${
              success ? 'input--success' : ''
            } ${isDate && showPlaceholder ? 'input--date-empty' : ''} ${className}`}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            {...rest}
          />
          {showPlaceholder && (
            <span className="input__placeholder">{placeholder}</span>
          )}
          {error && (
            <img
              className={`input__error-icon ${iconPositionClass}`}
              src={closeIcon}
              alt=""
            />
          )}
          {success && !error && (
            <img
              className={`input__success-icon ${iconPositionClass}`}
              src={checkIcon}
              alt=""
            />
          )}
        </div>
        {error && <span className="input__error-text">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';