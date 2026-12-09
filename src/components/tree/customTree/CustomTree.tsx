import { RichTreeView } from '@mui/x-tree-view';

import { CloseSquareOutlined, MinusSquareOutlined, PlusSquareOutlined } from '@ant-design/icons';
import { ComponentProps } from 'react';

const CustomTree = ({ ...props }: ComponentProps<typeof RichTreeView>) => {
  return (
    <>
      <RichTreeView
        {...props}
        aria-label="customized-mui-tree"
        defaultExpandedItems={props.defaultExpandedItems ?? ['1']}
        slots={{ collapseIcon: MinusSquareOutlined, expandIcon: PlusSquareOutlined, endIcon: CloseSquareOutlined, ...props.slots }}
        sx={{ height: 'fit-content' }}
      />
    </>
  );
};

export default CustomTree;
