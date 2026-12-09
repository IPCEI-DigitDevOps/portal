import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';

interface CircularLoaderProps {
  size?: string | number;
}

/** Spinner centered in the available space. */
export default function CircularLoader({ size = 24 }: CircularLoaderProps) {
  return (
    <Stack sx={{ height: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <CircularProgress size={size} />
    </Stack>
  );
}
