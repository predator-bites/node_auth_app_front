import type React from 'react';
import { useEffect, useState } from 'react';
import client from '../../client/client';
import { Link, useNavigate } from 'react-router-dom';
import { setError, validate } from '../../validation';
import { Loader } from 'lucide-react';
import { saveErrors } from '../../utils/functions/index';
import { Input } from '../shared/Input';
import { ApiError } from '../../utils/classes';

const initialErrorObject: Partial<ErrorType> = {
  name: null,
  email: null,
  password: null,
};

export const LoaderContainer: React.FC = () => (
  <div className="page__loader">
    <Loader className="loader" />
  </div>
);

const SignUpPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<ErrorType>(initialErrorObject);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    client.checkAccess().then(() => {
      navigate('/profile');
    });
  }, [navigate]);

  // #region handlers
  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.name) {
      setError(setErrors, 'name', null);
    }

    setName(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.email) {
      setError(setErrors, 'email', null);
    }

    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.password) {
      setError(setErrors, 'password', null);
    }

    setPassword(event.target.value);
  };

  // #endregion

  const onSubmit = async () => {
    try {
      const actualErrors = validate(setErrors, {
        name,
        email,
        password,
      });

      if (Object.keys(actualErrors).length) {
        return;
      }

      setIsLoading(true);

      await client.signUp(name, email, password);

      navigate('/email');
    } catch (err) {
      if (err instanceof ApiError) {
        saveErrors(setErrors, err.errors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onReset = () => {
    setName('');
    setEmail('');
    setPassword('');

    setErrors(initialErrorObject);
  };

  const inputs: InputType[] = [
    {
      id: 'name',
      labelText: 'Enter your name',
      inputType: 'text',
      value: name,
      onChange: handleNameChange,
      error: errors.name || '',
    },
    {
      id: 'email',
      labelText: 'Enter your mail',
      inputType: 'text',
      value: email,
      onChange: handleEmailChange,
      error: errors.email || '',
    },
    {
      id: 'password',
      labelText: 'Enter your password',
      inputType: 'password',
      onChange: handlePasswordChange,
      value: password,
      error: errors.password || '',
      rule: 'Password must contain at least 6 characters',
    },
  ];

  return (
    <div className="page">
      <div className="form entry">
        {isLoading && <LoaderContainer />}

        {inputs.map((input) => (
          <Input key={input.id} input={input} />
        ))}

        <div className="form__buttonsContainer">
          <button
            className="button button--wide"
            type="button"
            onClick={onSubmit}
          >
            Sign up
          </button>
          <button
            className="button button--wide"
            type="reset"
            onClick={onReset}
          >
            Reset
          </button>
        </div>

        <Link to={'/login'} className="form__link">
          Back to login
        </Link>
      </div>
    </div>
  );
};

export default SignUpPage;
