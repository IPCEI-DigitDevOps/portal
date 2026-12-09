import { Column } from '@tanstack/react-table';

import Stack from '@mui/material/Stack';
import { CaretDownFilled, CaretUpFilled } from '@ant-design/icons';

interface HeaderSortProps {
  column: Column<any, unknown>;
  /** Make the indicator itself toggle sorting (when the header cell does not). */
  sort?: boolean;
}

/** Up/down caret pair showing a column's current sort direction. */
export default function HeaderSort({ column, sort }: HeaderSortProps) {
  const direction = column.getIsSorted();
  const caretStyle = (active: boolean) => ({ fontSize: '0.625rem', opacity: active ? 1 : 0.35 });

  return (
    <Stack
      component="span"
      aria-hidden
      sx={{ color: direction ? 'primary.main' : 'text.secondary', lineHeight: 0, gap: '1px' }}
      {...(sort && { onClick: column.getToggleSortingHandler(), className: 'cursor-pointer prevent-select' })}
    >
      <CaretUpFilled style={caretStyle(direction === 'asc')} />
      <CaretDownFilled style={caretStyle(direction === 'desc')} />
    </Stack>
  );
}
