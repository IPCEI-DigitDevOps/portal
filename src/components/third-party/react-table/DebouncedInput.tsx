import { ReactNode, useEffect, useState } from 'react';

import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput, { OutlinedInputProps } from '@mui/material/OutlinedInput';
import { SearchOutlined } from '@ant-design/icons';

interface DebouncedInputProps extends Omit<OutlinedInputProps, 'onChange' | 'value' | 'startAdornment'> {
  value: string | number;
  onFilterChange: (value: string | number) => void;
  /** Delay in ms after the last keystroke before `onFilterChange` fires. */
  debounce?: number;
  /** Custom start adornment; `false` hides the default search icon. */
  startAdornment?: ReactNode | false;
}

/** Text input that reports its value only after the user stops typing. */
export default function DebouncedInput({
  value: externalValue,
  onFilterChange,
  debounce = 400,
  startAdornment,
  size = 'small',
  ...others
}: DebouncedInputProps) {
  const [value, setValue] = useState<string | number>(externalValue);

  useEffect(() => {
    setValue(externalValue);
  }, [externalValue]);

  useEffect(() => {
    if (value === externalValue) return;
    const timer = setTimeout(() => onFilterChange(value), debounce);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const adornment =
    startAdornment === false
      ? undefined
      : (startAdornment ?? (
          <InputAdornment position="start">
            <SearchOutlined />
          </InputAdornment>
        ));

  return (
    <OutlinedInput {...others} size={size} value={value} onChange={(event) => setValue(event.target.value)} startAdornment={adornment} />
  );
}
