import { useState, type ReactNode } from 'react';
import './Accordion.scss';

export interface AccordionItem {
  key: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenKey?: string;
}

export const Accordion = ({ items, defaultOpenKey }: AccordionProps) => {
  const [openKey, setOpenKey] = useState<string | null>(
    defaultOpenKey ?? null
  );

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openKey === item.key;

        return (
          <div key={item.key} className="accordion__item">
            <button
              type="button"
              className="accordion__header"
              aria-expanded={isOpen}
              onClick={() => setOpenKey(isOpen ? null : item.key)}
            >
              <span>{item.title}</span>
              <span className={`accordion__arrow ${isOpen ? 'accordion__arrow--open' : ''}`}>
                ⌃
              </span>
            </button>
            {isOpen && (
              <div className="accordion__content">{item.content}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};