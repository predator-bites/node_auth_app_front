import type React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import client from '../../client/client';
import { useEffect, useState } from 'react';
import { LoaderContainer } from '../SignUpPage';
import { useAppDispatch } from '../../app/hooks';
import { loginSlice } from '../../features/LoginStatus';
import { Banner } from '../shared/Banner';
import { ApiError } from '../../utils/classes';

type Status = 'success' | 'error';

const ActivationPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { email, activationToken } = useParams();
  const [text, setText] = useState('');
  const [status, setStatus] = useState<Status>('error');

  useEffect(() => {
    if (!email || !activationToken) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setText('Invalid activation link');
      return;
    }

    client
      .activate(email, activationToken)
      .then((data) => {
        localStorage.setItem('accessToken', data.accessToken);
        dispatch(loginSlice.actions.set(true));
        setText('Account activated successfully');
        setStatus('success');
        setTimeout(() => navigate('/profile'), 3000);
      })
      .catch((err) => {
        if (err instanceof ApiError) {
          const errMessage = err.errors.errors.at(0)?.message || '';
          setText(errMessage);
          setTimeout(() => navigate('/'), 3000);
        }
      });
  }, [activationToken, email, navigate, dispatch]);

  const content = !text ? (
    <LoaderContainer />
  ) : (
    <Banner title={text} type={status} />
  );

  return <div className="page">{content}</div>;
};

export default ActivationPage;
