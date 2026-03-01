import type React from 'react';
import { Show } from '../Show/Show';
import cn from 'classnames';

interface PropertyChangerProps {
  input: InputType;
}

export const PropertyChanger: React.FC<PropertyChangerProps> = ({
  input: {
    id,
    labelText,
    value,
    inputType,
    onChange,
    error,
    withBorder = false,
    isShown,
    onShownChange,
    isShownTitle,
  },
}) => {
  return (
    <div
      className={cn('userData__row', { 'userData__row--bordered': withBorder })}
    >
      {typeof isShown === 'boolean' && onShownChange && isShownTitle && (
        <Show title={isShownTitle} status={isShown} onClick={onShownChange} />
      )}

      <div
        className={cn('userData__inputContainer', {
          'userData--hidden': isShownTitle,
          'userData--shown': isShown,
        })}
      >
        <label htmlFor={id} className="userData__title">
          {labelText}
        </label>
        <input
          name={`input-${id}`}
          value={value}
          onChange={onChange}
          className={cn('input', { 'input--error': error })}
          type={inputType}
        ></input>
        {error && <span className="error">{error}</span>}
      </div>
    </div>
  );
};
