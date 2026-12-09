import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TableState, Updater } from '@tanstack/react-table';

import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

const PAGE_SIZES = [10, 25, 50, 100];
const DEFAULT_PAGE_SIZE = 10;

interface TablePaginationProps {
  setPageSize: (updater: Updater<number>) => void;
  setPageIndex: (updater: Updater<number>) => void;
  getState: () => TableState;
  getPageCount: () => number;
  initialPageSize?: number;
}

/** Page-size selector, "go to page" field and page buttons for a tanstack table. */
export default function TablePagination({ setPageSize, setPageIndex, getState, getPageCount, initialPageSize }: TablePaginationProps) {
  const { t } = useTranslation();
  const { pageIndex, pageSize } = getState().pagination;

  const sizes = useMemo(
    () => Array.from(new Set([...PAGE_SIZES, ...(initialPageSize ? [initialPageSize] : [])])).sort((a, b) => a - b),
    [initialPageSize]
  );

  useEffect(() => {
    setPageSize(initialPageSize || DEFAULT_PAGE_SIZE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 2, width: '100%', px: 2, py: 1.5 }}
    >
      <Stack direction="row" sx={{ alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary" id="rows-per-page-label">
            {t('shell.table.rowsPerPage')}
          </Typography>
          <Select
            size="small"
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
            inputProps={{ 'aria-labelledby': 'rows-per-page-label' }}
          >
            {sizes.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>
        </Stack>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary" component="label" htmlFor="table-go-to-page">
            {t('shell.table.goToPage')}
          </Typography>
          <TextField
            id="table-go-to-page"
            size="small"
            type="number"
            value={pageIndex + 1}
            onChange={(event) => {
              const page = event.target.value ? Number(event.target.value) - 1 : 0;
              setPageIndex(Math.max(0, page));
            }}
            sx={{ width: 80 }}
            slotProps={{ htmlInput: { min: 1, max: Math.max(1, getPageCount()) } }}
          />
        </Stack>
      </Stack>
      <Pagination
        count={getPageCount()}
        page={pageIndex + 1}
        onChange={(_, page) => setPageIndex(page - 1)}
        color="primary"
        showFirstButton
        showLastButton
      />
    </Stack>
  );
}
