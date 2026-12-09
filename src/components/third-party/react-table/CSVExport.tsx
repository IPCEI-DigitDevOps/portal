import { CSVLink } from 'react-csv';
import { Headers } from 'react-csv/lib/core';
import { useTranslation } from 'react-i18next';

import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { DownloadOutlined } from '@ant-design/icons';

interface CSVExportProps {
  data: any[];
  filename: string;
  headers?: Headers;
}

/** Icon button that downloads the given rows as a CSV file. */
export default function CSVExport({ data, filename, headers }: CSVExportProps) {
  const { t } = useTranslation();
  const label = t('shell.table.exportCsv');

  return (
    <Tooltip title={label}>
      <IconButton component={CSVLink} data={data} filename={filename} headers={headers} aria-label={label} color="secondary">
        <DownloadOutlined />
      </IconButton>
    </Tooltip>
  );
}
