import type { LabelHTMLAttributes } from 'react';
import './Label.scss';

export const Label = (props: LabelHTMLAttributes<HTMLLabelElement>) => (
  <label className="label" {...props} />
);