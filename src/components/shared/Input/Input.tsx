import type React from 'react';

interface InputProps {
  input: InputType;
}

export const Input: React.FC<InputProps> = ({ input }) => {
  const { id, labelText, inputType, value, onChange, error, rule } = input;

  return (
    <div key={id} className="form__inputContainer">
      <label className="form__label" htmlFor={id}>
        {labelText}
      </label>

      <input
        className="input"
        type={inputType}
        value={value}
        onChange={onChange}
      />
      {error && <span className="error">{error}</span>}

      {rule && !error && <span className="form__rule">{rule}</span>}
    </div>
  );
};
