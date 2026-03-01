import React from 'react';
import { useEffect, useState } from 'react';
import client from '../../client/client';
import { Link, useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';
import { validate } from '../../validation';
import { saveErrors } from '../../utils/functions/index';
import { Input } from '../shared/Input';
import { useAppDispatch, useFormField } from '../../app/hooks';
import { loginSlice } from '../../features/LoginStatus';
import { ApiError } from '../../utils/classes';

const initialErrorObject: ErrorType = {
  name: null,
  email: null,
  password: null,
};

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ErrorType>(initialErrorObject);

  useEffect(() => {
    client.checkAccess().then(() => {
      navigate('/profile');
    });
  }, [navigate]);
  // #region functions

  const {
    value: email,
    handleChange: handleEmailChange,
    setValue: setEmail,
  } = useFormField('email', setErrors);

  const {
    value: password,
    handleChange: handlePasswordChange,
    setValue: setPassword,
  } = useFormField('password', setErrors);

  const onSubmit = async () => {
    try {
      const actualErrors = validate(setErrors, {
        email,
        password,
      });

      if (actualErrors.email || actualErrors.password) {
        return;
      }

      setIsLoading(true);

      const data = await client.login(email, password);
      dispatch(loginSlice.actions.set(true));
      localStorage.setItem('accessToken', data?.accessToken);
      navigate('/profile');
    } catch (err) {
      if (err instanceof ApiError) {
        console.log(err.errors);

        saveErrors(setErrors, err.errors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onReset = () => {
    setErrors(initialErrorObject);
    setEmail('');
    setPassword('');
  };
  // #endregion

  const inputs: InputType[] = [
    {
      id: 'email',
      labelText: 'Enter your mail',
      inputType: 'text',
      value: email,
      onChange: handleEmailChange,
      error: errors?.email || null,
    },
    {
      id: 'password',
      labelText: 'Enter your password',
      inputType: 'password',
      onChange: handlePasswordChange,
      value: password,
      error: errors?.password || null,
    },
  ];

  return (
    <div className="page">
      {isLoading && (
        <div className="page__loader">
          <Loader className="loader" />
        </div>
      )}

      <div className="form entry">
        {inputs.map((input) => (
          <Input key={input.id} input={input} />
        ))}

        <div className="form__buttonsContainer">
          <button
            className="button button--wide"
            type="button"
            onClick={onSubmit}
          >
            Login
          </button>
          <button
            className="button button--wide"
            type="reset"
            onClick={onReset}
          >
            Reset
          </button>
        </div>

        <div className="form__links">
          <Link to="/login/reset" className="form__link">
            Forgot your password ?
          </Link>
          <Link to={'/sign-up'} className="form__link">
            Go to registration
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
