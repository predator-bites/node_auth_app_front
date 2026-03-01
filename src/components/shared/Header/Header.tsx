import cn from 'classnames';
import type React from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../../../client/client';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { loginSlice } from '../../../features/LoginStatus';
import { Logo } from '../Logo';

export const Header: React.FC = () => {
  const { loginStatus } = useAppSelector((state) => state.loginStatus);
  const dispatch = useAppDispatch();

  const text = loginStatus ? 'Logout' : 'Login';

  const navigate = useNavigate();

  const onClick = async () => {
    if (loginStatus) {
      await client.logout();
      localStorage.removeItem('accessToken');

      dispatch(loginSlice.actions.set(false));
    }

    navigate('/login');
  };

  return (
    <nav className="header">
      <Logo />
      <button
        className={cn('button', 'header__button', {
          'header__button--login': !loginStatus,
          'header__button--logout': loginStatus,
        })}
        onClick={onClick}
      >
        {text}
      </button>
    </nav>
  );
};
