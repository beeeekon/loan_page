import { Controller, useFormContext } from 'react-hook-form';
import { Input, Label } from '../../../shared/ui';
import type { PrescoringFormValues } from '../model/types';
import './AmountField.scss';

export const AmountField = () => {
  const { control } = useFormContext<PrescoringFormValues>();

  return (
    <Controller
      name="amount"
      control={control}
      render={({ field, fieldState }) => (
        <div className="amount-field">
          <Label htmlFor="amount">Select amount</Label>
          <Input
            id="amount"
            type="number"
            min={150000}
            max={600000}
            step={10000}
            value={field.value}
            onChange={(e) => field.onChange(Number(e.target.value))}
            error={fieldState.error?.message}
            className="amount-field__input"
          />
          <input
            type="range"
            min={150000}
            max={600000}
            step={10000}
            value={field.value}
            onChange={(e) => field.onChange(Number(e.target.value))}
            className="amount-field__slider"
          />
          <div className="amount-field__minmax">
            <span>15 000</span>
            <span>600 000</span>
          </div>
        </div>
      )}
    />
  );
};