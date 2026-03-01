import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from 'react-redux';
import type { AppDispatch, RootState } from './store';
import { useState } from 'react';
import { setError } from '../validation';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useFormField = (
  key: keyof ErrorType,
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
) => {
  const [value, setValue] = useState('');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError(setErrors, key, null);
    setValue(event.target.value);
  };
  return {
    value,
    handleChange,
    setValue
  };
};
