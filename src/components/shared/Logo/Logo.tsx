import type React from 'react';
import { useNavigate } from 'react-router-dom';

export const Logo: React.FC = () => {
  const navigate = useNavigate();
  const onClick = () => navigate('/');

  return (
    <img
      src="/public/images/logo.svg"
      alt="logo"
      className="logo"
      onClick={onClick}
    />
  );
};
