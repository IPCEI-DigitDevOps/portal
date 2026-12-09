import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Column, RowData, Table } from '@tanstack/react-table';

import Stack from '@mui/material/Stack';
import { MinusOutlined } from '@ant-design/icons';

import DebouncedInput from './DebouncedInput';

type Range<T> = [T | undefined, T | undefined];

// FILTER - DATE RANGE FIELD
type DateRangeInputProps = {
  columnFilterValue: [string, string];
  setFilterValue: (updater: any) => void;
};

function DateRangeInput({ columnFilterValue, setFilterValue }: DateRangeInputProps) {
  const startDate = columnFilterValue?.[0] ?? '';
  const endDate = columnFilterValue?.[1] ?? '';

  return (
    <Stack direction="column" sx={{ gap: 1, alignItems: 'center' }}>
      <DebouncedInput
        type="date"
        value={startDate}
        onFilterChange={(value) => setFilterValue((old: [string, string]) => [value, old?.[1]])}
        fullWidth
        size="small"
        startAdornment={false}
      />
      <>
        <MinusOutlined />
      </>
      <DebouncedInput
        type="date"
        value={endDate}
        onFilterChange={(value) => setFilterValue((old: [string, string]) => [old?.[0], value])}
        fullWidth
        size="small"
        startAdornment={false}
      />
    </Stack>
  );
}

function NumberRangeInput<T extends RowData>({ column }: { column: Column<T, unknown> }) {
  const { t } = useTranslation();
  const value = (column.getFilterValue() as Range<number>) ?? [undefined, undefined];
  const [facetMin, facetMax] = column.getFacetedMinMaxValues() ?? [];

  const update = (index: 0 | 1, next: string | number) =>
    column.setFilterValue((old: Range<number> | undefined) => {
      const range: Range<number> = [old?.[0], old?.[1]];
      range[index] = next === '' ? undefined : Number(next);
      return range;
    });

  const placeholder = (label: string, bound?: number) => (bound !== undefined ? `${label} (${bound})` : label);

  return (
    <Stack direction="column" sx={{ gap: 1, alignItems: 'center' }}>
      <DebouncedInput
        type="number"
        value={value[0] ?? ''}
        onFilterChange={(next) => update(0, next)}
        placeholder={placeholder(t('shell.table.min'), facetMin)}
        fullWidth
        size="small"
        startAdornment={false}
        slotProps={{ input: { min: facetMin, max: facetMax } }}
      />
      <MinusOutlined />
      <DebouncedInput
        type="number"
        value={value[1] ?? ''}
        onFilterChange={(next) => update(1, next)}
        placeholder={placeholder(t('shell.table.max'), facetMax)}
        fullWidth
        size="small"
        startAdornment={false}
        slotProps={{ input: { min: facetMin, max: facetMax } }}
      />
    </Stack>
  );
}

interface FilterProps<T extends RowData> {
  column: Column<T, unknown>;
  table: Table<T>;
}

/** Per-column filter: number range, date range (`meta.filtervariant: 'dateRange'`) or text. */
export default function Filter<T extends RowData>({ column, table }: FilterProps<T>) {
  const firstValue = table.getPreFilteredRowModel().flatRows[0]?.getValue(column.id);
  const filterVariant = (column.columnDef.meta as any)?.filtervariant;
  const columnFilterValue = column.getFilterValue();
  const header = useMemo(() => {
    const h = column.columnDef.header;
    return typeof h === 'string' ? h : column.id;
  }, [column]);

  if (typeof firstValue === 'number') {
    return <NumberRangeInput column={column} />;
  }

  if (filterVariant === 'dateRange') {
    return <DateRangeInput columnFilterValue={columnFilterValue as [string, string]} setFilterValue={column.setFilterValue} />;
  }

  return (
    <DebouncedInput
      type="text"
      value={(columnFilterValue ?? '') as string}
      onFilterChange={(value) => column.setFilterValue(value)}
      placeholder={`${header}`}
      fullWidth
      size="small"
      startAdornment={false}
    />
  );
}
