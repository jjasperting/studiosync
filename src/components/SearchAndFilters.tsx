import { useState } from 'react';
import { Search } from 'lucide-react';

export interface FilterConfig {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface DateRangeFilterConfig {
  keyFrom: string;
  keyTo: string;
  label: string;
}

interface SearchAndFiltersProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters: FilterConfig[];
  filterValues: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  dateRangeFilters?: DateRangeFilterConfig[];
  noWrap?: boolean;
}

function parseMmDdYy(input: string): string {
  const parts = input.trim().split('/');
  if (parts.length !== 3) return '';
  const [mm, dd, yy] = parts;
  if (!mm || !dd || !yy) return '';
  const year = yy.length === 2 ? `20${yy}` : yy;
  if (isNaN(Number(mm)) || isNaN(Number(dd)) || isNaN(Number(year))) return '';
  return `${year}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
}

export default function SearchAndFilters({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search…',
  filters,
  filterValues,
  onFilterChange,
  dateRangeFilters,
  noWrap,
}: SearchAndFiltersProps) {
  const [dateDisplayValues, setDateDisplayValues] = useState<Record<string, string>>({});

  const handleDateChange = (key: string, raw: string) => {
    setDateDisplayValues(prev => ({ ...prev, [key]: raw }));
    onFilterChange(key, parseMmDdYy(raw));
  };

  return (
    <div className="search-filters" style={noWrap ? { flexWrap: 'nowrap', overflowX: 'auto' } : undefined}>
      <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
        <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--warm-400)' }} />
        <input
          className="search-input"
          style={{ paddingLeft: 36 }}
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>
      {filters.map(f => (
        <select
          key={f.key}
          className="filter-select"
          value={filterValues[f.key] || ''}
          onChange={e => onFilterChange(f.key, e.target.value)}
        >
          <option value="">{f.label}</option>
          {f.options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ))}
      {dateRangeFilters?.map(dr => (
        <div key={dr.keyFrom} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', flexShrink: 0 }}>
          <span style={{ fontSize: 13, color: 'var(--warm-500)', whiteSpace: 'nowrap' }}>{dr.label}:</span>
          <input
            type="text"
            className="filter-select"
            placeholder="mm/dd/yy"
            style={{ width: 90 }}
            value={dateDisplayValues[dr.keyFrom] || ''}
            onChange={e => handleDateChange(dr.keyFrom, e.target.value)}
          />
          <span style={{ fontSize: 13, color: 'var(--warm-400)' }}>–</span>
          <input
            type="text"
            className="filter-select"
            placeholder="mm/dd/yy"
            style={{ width: 90 }}
            value={dateDisplayValues[dr.keyTo] || ''}
            onChange={e => handleDateChange(dr.keyTo, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
