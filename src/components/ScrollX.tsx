import { styled } from '@mui/material/styles';

/** Full-width block that scrolls horizontally when its content is wider (e.g. tables). */
const ScrollX = styled('div')({
  width: '100%',
  overflowX: 'auto'
});

export default ScrollX;
