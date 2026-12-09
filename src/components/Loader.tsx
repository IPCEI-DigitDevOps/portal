import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

/** Thin progress bar pinned to the top of the viewport, used while routes or data load. */
export default function Loader() {
  return (
    <Box
      role="progressbar"
      aria-label="Loading"
      sx={{ position: 'fixed', inset: '0 0 auto 0', zIndex: (theme) => theme.zIndex.tooltip + 1 }}
    >
      <LinearProgress color="primary" sx={{ height: 3, borderRadius: 0 }} />
    </Box>
  );
}
