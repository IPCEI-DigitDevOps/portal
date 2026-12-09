import { alpha, Components, Theme } from '@mui/material/styles';

/**
 * Table styling. Supports helper class names on cells:
 * `cell-start`, `cell-center`, `cell-right` (alignment) and `striped` on TableBody.
 */
export default function tables(theme: Theme): Components<Theme> {
  const headerBackground = theme.palette.grey[50];

  const align = (value: 'flex-start' | 'center' | 'flex-end', text: 'left' | 'center' | 'right') => ({
    textAlign: text,
    '& > .MuiStack-root, & > .MuiBox-root': { justifyContent: value }
  });

  return {
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '10px 16px',
          borderColor: theme.palette.divider,
          '&.cell-start': align('flex-start', 'left'),
          '&.cell-center': align('center', 'center'),
          '&.cell-right': align('flex-end', 'right')
        },
        sizeSmall: { padding: '6px 12px' },
        head: {
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
          color: theme.palette.text.secondary
        },
        footer: { fontSize: '0.75rem', textTransform: 'uppercase' }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: { backgroundColor: headerBackground }
      }
    },
    MuiTableFooter: {
      styleOverrides: {
        root: { backgroundColor: headerBackground, borderTop: `1px solid ${theme.palette.divider}` }
      }
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiTableRow-root:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.04) },
          '&.striped .MuiTableRow-root:nth-of-type(even)': { backgroundColor: alpha(theme.palette.grey[500], 0.05) }
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:last-of-type .MuiTableCell-body': { borderBottom: 'none' },
          '& .MuiTableCell-root:first-of-type': { paddingLeft: 12 },
          '& .MuiTableCell-root:last-of-type': { paddingRight: 12 }
        }
      }
    },
    MuiTablePagination: {
      styleOverrides: {
        selectLabel: { fontSize: '0.8125rem' },
        displayedRows: { fontSize: '0.8125rem' }
      }
    }
  };
}
