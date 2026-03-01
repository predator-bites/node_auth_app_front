import { Loader } from 'lucide-react';
import React from 'react';
import { useState } from 'react';
import client from '../../client/client';
import { setError, validate } from '../../validation';
import { Input } from '../shared/Input';
import { saveErrors } from '../../utils/functions';
import { useNavigate } from 'react-router-dom';
import { ApiError } from '../../utils/classes';

const RequestChangePage: React.FC = () => {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');

  const [errors, setErrors] = useState<ErrorType>({
    email: null,
  });

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (email) {
      setError(setErrors, 'email', null);
    }

    setEmail(event.target.value);
  };

  const onSubmit = async () => {
    try {
      setIsLoading(true);

      const validation = validate(setErrors, { email });

      if (Object.keys(validation).length) {
        return;
      }

      await client.sendPasswordResetLink(email);
      navigate('/email');
    } catch (err) {
      if (err instanceof ApiError) {
        saveErrors(setErrors, err.errors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const inputs: InputType[] = [
    {
      id: 'email',
      labelText: 'Enter your mail',
      inputType: 'text',
      value: email,
      onChange: handleEmailChange,
      error: errors.email || null,
    },
  ];

  return (
    <div className="page">
      {isLoading && (
        <div className="page__loader">
          <Loader className="loader" />
        </div>
      )}

      <div className="form">
        {inputs.map((input) => (
          <Input key={input.id} input={input} />
        ))}

        <button
          className="button button--wide"
          type="button"
          onClick={onSubmit}
        >
          Reset
        </button>
      </div>
    </div>
  );
};
export default RequestChangePage;
