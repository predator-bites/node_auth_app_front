import { Loader } from 'lucide-react';
import React from 'react';
import { useState } from 'react';
import client from '../../client/client';
import { setError, validatePassword } from '../../validation';
import { Input } from '../shared/Input';
import { Banner } from '../shared/Banner';
import { saveErrors, redirectWithDelay } from '../../utils/functions';
import { useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '../../utils/classes';

interface BannerData {
  type: 'error' | 'success';
  title: string;
}

const ChangePassPage: React.FC = () => {
  const navigate = useNavigate();
  const { email, passwordToken } = useParams();

  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [confPass, setConfPass] = useState('');

  const [bannerData, setBannerData] = useState<BannerData | null>(null);

  const [errors, setErrors] = useState<ErrorType>({
    general: null,
    password: null,
    confPassword: null,
  });

  const handleConfPassChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.confPassword) {
      setError(setErrors, 'confPassword', null);
    }

    setConfPass(event.target.value);
  };

  const handlePassChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.password) {
      setError(setErrors, 'password', null);
    }

    setPassword(event.target.value);
  };

  const onSubmit = async () => {
    if (password !== confPass) {
      setError(setErrors, 'confPassword', 'Password must be equal');
      return;
    }

    const error = validatePassword(password);

    if (error) {
      setErrors({
        password: error,
        confPassword: error,
      });

      return;
    }

    try {
      setIsLoading(true);
      await client.changePassword(email || '', passwordToken || '', password);

      setBannerData({
        type: 'success',
        title: 'Password successfully reset',
      });

      redirectWithDelay('/login', navigate);
    } catch (err) {
      if (err instanceof ApiError) {
        saveErrors(setErrors, err.errors);
      }

      // redirectWithDelay('/login', navigate);
      setBannerData({
        type: 'error',
        title: 'Invalid or expired link',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const inputs: InputType[] = [
    {
      id: 'password',
      labelText: 'Enter a new password',
      inputType: 'password',
      onChange: handlePassChange,
      value: password,
      error: errors.password || null,
    },
    {
      id: 'confPass',
      labelText: 'Confirm password',
      inputType: 'password',
      onChange: handleConfPassChange,
      value: confPass,
      error: errors.confPassword || null,
      rule: 'Password must contain at least 6 characters',
    },
  ];

  const banner = bannerData ? (
    <Banner title={bannerData.title} type={bannerData.type} />
  ) : (
    ''
  );
  const loader = isLoading ? (
    <div className="page__loader">
      <Loader className="loader" />
    </div>
  ) : (
    ''
  );

  return (
    <div className="page">
      {banner}
      {loader}

      <div className="form">
        {inputs.map((input) => (
          <Input key={input.id} input={input} />
        ))}

        <div className="form__buttonsContainer">
          <button
            className="button button--wide"
            type="button"
            onClick={onSubmit}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangePassPage;
