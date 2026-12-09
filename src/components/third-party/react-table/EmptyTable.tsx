import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { InboxOutlined } from '@ant-design/icons';

/** Placeholder shown in a table body that has no rows. */
export default function EmptyTable({ msg }: { msg: string }) {
  return (
    <Stack sx={{ height: '100px', alignItems: 'center', justifyContent: 'center', gap: 1, color: 'text.secondary' }}>
      <InboxOutlined style={{ fontSize: '2rem', opacity: 0.6 }} />
      <Typography variant="body2" color="text.secondary" align="center">
        {msg}
      </Typography>
    </Stack>
  );
}
