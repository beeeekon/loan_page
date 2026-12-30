import { useState, type ReactNode } from 'react';
import './Tabs.scss';

export interface TabItem {
  key: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
}

export const Tabs = ({ items }: TabsProps) => {
  const [active, setActive] = useState(items[0]?.key);

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active === item.key}
            className={`tabs__tab ${active === item.key ? 'tabs__tab--active' : ''}`}
            onClick={() => setActive(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="tabs__panel" role="tabpanel">
        {items.find((i) => i.key === active)?.content}
      </div>
    </div>
  );
};