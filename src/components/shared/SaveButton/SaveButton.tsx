import type React from 'react';

interface Props {
  onSubmit: () => void;
}

export const SaveButton: React.FC<Props> = ({ onSubmit }) => {
  return (
    <button className="button button--wide" onClick={onSubmit} type="button">
      Save
    </button>
  );
};
