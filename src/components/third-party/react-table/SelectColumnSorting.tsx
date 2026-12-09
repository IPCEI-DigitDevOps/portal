import { SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Column, SortingState, TableState } from '@tanstack/react-table';

import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import { InputBaseProps } from '@mui/material/InputBase';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Typography from '@mui/material/Typography';

interface SelectColumnSortingProps {
  getState: () => TableState;
  setSorting: (value: SetStateAction<SortingState>) => void;
  getAllColumns: () => Column<any, unknown>[];
  size?: InputBaseProps['size'];
}

const headerText = (column: Column<any, unknown>) => {
  const header = column.columnDef.header;
  return typeof header === 'string' ? header : column.id;
};

/** Dropdown to sort the table by one of its sortable columns (ascending); choosing it again clears sorting. */
export default function SelectColumnSorting({ getState, setSorting, getAllColumns, size = 'small' }: SelectColumnSortingProps) {
  const { t } = useTranslation();
  const sortable = getAllColumns().filter((column) => (column.columnDef as { accessorKey?: string }).accessorKey && column.getCanSort());
  const current = getState().sorting[0]?.id ?? '';
  const currentColumn = sortable.find((column) => column.id === current);

  const toggle = (id: string) => setSorting(id === current ? [] : [{ id, desc: false }]);

  return (
    <FormControl sx={{ width: 220 }}>
      <Select
        size={size}
        displayEmpty
        value={current}
        input={<OutlinedInput />}
        inputProps={{ 'aria-label': t('shell.table.sortBy') }}
        renderValue={() =>
          currentColumn ? (
            <Typography variant="body2">{t('shell.table.sortByColumn', { column: headerText(currentColumn) })}</Typography>
          ) : (
            <Typography variant="body2" color="text.secondary">
              {t('shell.table.sortBy')}
            </Typography>
          )
        }
      >
        {sortable.map((column) => (
          <MenuItem key={column.id} value={column.id} onClick={() => toggle(column.id)}>
            <Checkbox checked={column.id === current} />
            <ListItemText primary={headerText(column)} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
