import { useState } from 'react';

const ChevronDown = () => (
  <svg className="filter-group__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="4 6 8 10 12 6" />
  </svg>
);

const FILTER_GROUPS = [
  { id: 'idealFor', label: 'IDEAL FOR' },
  { id: 'occasion', label: 'OCCASION' },
  { id: 'work', label: 'WORK' },
  { id: 'fabric', label: 'FABRIC' },
  { id: 'segment', label: 'SEGMENT' },
  { id: 'suitableFor', label: 'SUITABLE FOR' },
  { id: 'rawMaterials', label: 'RAW MATERIALS' },
  { id: 'pattern', label: 'PATTERN' },
];

function FilterGroup({ id, label }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="filter-group">
      <button
        className="filter-group__header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`filter-${id}`}
      >
        <span className="filter-group__title">{label}</span>
        <ChevronDown
          className={`filter-group__chevron${isOpen ? ' filter-group__chevron--open' : ''}`}
          style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
        />
      </button>

      {isOpen && (
        <div id={`filter-${id}`} className="filter-group__value">
          All
        </div>
      )}

      {!isOpen && (
        <div className="filter-group__value">All</div>
      )}
    </div>
  );
}

export default function Sidebar({ isVisible }) {
  const [customizable, setCustomizable] = useState(false);

  return (
    <aside
      className={`sidebar${!isVisible ? ' sidebar--hidden' : ''}`}
      aria-label="Product filters"
      aria-hidden={!isVisible}
    >
      {/* Customizable Checkbox */}
      <div
        className="sidebar__customizable"
        onClick={() => setCustomizable(!customizable)}
        role="checkbox"
        aria-checked={customizable}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setCustomizable(!customizable)}
      >
        <div className={`sidebar__checkbox${customizable ? ' sidebar__checkbox--checked' : ''}`} aria-hidden="true" />
        <span className="sidebar__customizable-label">CUSTOMIZABLE</span>
      </div>

      {/* Filter Groups */}
      {FILTER_GROUPS.map(({ id, label }) => (
        <FilterGroup key={id} id={id} label={label} />
      ))}
    </aside>
  );
}
