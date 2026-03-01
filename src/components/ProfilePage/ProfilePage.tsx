/* eslint-disable react-hooks/set-state-in-effect */
import type React from 'react';
import { useEffect, useState } from 'react';
import { LoaderContainer } from '../SignUpPage';
import { setError, validate } from '../../validation';
import { ApiError } from '../../utils/classes';
import {
  callFuncWithAccessUpdate,
  change,
  createToChange,
  securedChange,
} from '../../utils/functions';
import { UserContainer } from '../shared/UserContainer/UserContainer';
import { Banner } from '../shared/Banner/Banner';
import { useAppDispatch, useFormField } from '../../app/hooks';
// import { loginSlice } from '../../features/LoginStatus';
import { UserDataList } from './UserDataList';
import { loginSlice } from '../../features/LoginStatus';
import client from '../../client/client';
import { useNavigate } from 'react-router-dom';

const initialErrorObject: Partial<ErrorType> = {
  name: null,
  currentPassword: null,
  password: null,
};

const initialIsShownObject: IsShownType = {
  email: false,
  password: false,
};

const ProfilePage: React.FC = () => {
  // #region states
  const [errors, setErrors] = useState<ErrorType>(initialErrorObject);

  const [isShown, setIsShown] = useState(initialIsShownObject);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<RawUser | null>(null);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    value: name,
    handleChange: handleNameChange,
    setValue: setName,
  } = useFormField('name', setErrors);
  const {
    value: email,
    handleChange: handleEmailChange,
    setValue: setEmail,
  } = useFormField('email', setErrors);
  const {
    value: password,
    handleChange: handlePassChange,
    setValue: setPassword,
  } = useFormField('password', setErrors);
  const {
    value: currentPassword,
    handleChange: handleCurrentPasswordChange,
    setValue: setCurrentPassword,
  } = useFormField('currentPassword', setErrors);

  useEffect(() => {
    setIsLoading(true);
    callFuncWithAccessUpdate(client.getData)
      .then((data) => {
        setUserData(data);
        dispatch(loginSlice.actions.set(true));
      })
      .catch(() => {
        dispatch(loginSlice.actions.set(false));
        navigate('/login');
      })
      .finally(() => setIsLoading(false));
  }, [navigate, dispatch]);

  useEffect(() => {
    setErrors(initialErrorObject);
  }, [userData]);

  useEffect(() => {
    if (success) {
      setTimeout(() => setSuccess(false), 3000);
    }
  });

  useEffect(() => {
    if (name || email || password || currentPassword) {
      setSuccess(false);
    }
  }, [currentPassword, email, name, password, setSuccess]);

  const toggleIsShown = (prop: keyof IsShownType) => {
    setIsShown((cur) => ({
      ...cur,
      [prop]: !cur[prop],
    }));
  };
  const toggleIsShownEmail = () => toggleIsShown('email');
  const toggleIsShownPass = () => toggleIsShown('password');
  // #endregion

  // #region funcs that save changes
  const saveChanges = () => {
    if (!name && !email && !password && !currentPassword) {
      return;
    }

    if (!currentPassword) {
      setError(
        setErrors,
        'currentPassword',
        'Current password is required to save changes',
      );
      return;
    }

    const toChange = createToChange({
      name,
      email,
      password,
    });

    const validation = validate(setErrors, toChange);

    if (Object.keys(validation).length) {
      return;
    }

    const loginData: LoginData = {
      email: userData?.email || '',
      password: currentPassword,
    };

    setIsLoading(true);

    securedChange(loginData, toChange)
      .then((data) => {
        localStorage.setItem('accessToken', data.accessToken);
        setUserData(data.user);
        // setToChange({});
        setName('');
        setPassword('');
        setEmail('');
        setCurrentPassword('');
        setSuccess(true);
      })
      .catch((err) => {
        if (err instanceof ApiError) {
          [...err.errors.errors].map((error) => {
            if (error.for) {
              setError(setErrors, error.for as keyof ErrorType, error.message);
            }
          });
        }

        throw Error(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const saveNewName = async () => {
    const errors = validate(setErrors, { name: name });

    if (Object.keys(errors).length) {
      return;
    }

    setIsLoading(true);

    try {
      const data: ClientData = await change(name);
      setUserData(data.user);
      setSuccess(true);
      setName('');
      localStorage.setItem('accessToken', data.accessToken);
    } catch (_) {
      navigate('/login');
    } finally {
      setIsLoading(false);
    }
  };
  // #endregion

  // #region mock data
  const inputs: InputType[] = [
    {
      id: 'name',
      labelText: 'To change your username just modify this line',
      inputType: 'text',
      value: name || '',
      onChange: handleNameChange,
      error: errors?.name || '',
    },
  ];

  const securedInputs: InputType[] = [
    {
      id: 'email',
      labelText: 'Enter a new email',
      inputType: 'text',
      value: email || '',
      onChange: handleEmailChange,
      error: errors?.email || '',
      withBorder: true,
      isShownTitle: 'Click to change your email',
      isShown: isShown['email'],
      onShownChange: toggleIsShownEmail,
    },
    {
      id: 'password',
      labelText: 'Enter a new password',
      inputType: 'password',
      value: password || '',
      onChange: handlePassChange,
      error: errors?.password || '',
      withBorder: true,
      isShownTitle: 'Click to change your password',
      isShown: isShown['password'],
      onShownChange: toggleIsShownPass,
    },
    {
      id: 'currentPassword',
      labelText: 'Enter your current password to save changes',
      inputType: 'password',
      value: currentPassword || '',
      onChange: handleCurrentPasswordChange,
      error: errors?.currentPassword || '',
    },
  ];
  // #endregion

  return (
    <div className="page">
      {isLoading && <LoaderContainer />}

      {success && <Banner title="Data updated successfully" type="success" />}

      <div className="form userData">
        <UserDataList userData={userData} />
        <UserContainer inputs={inputs} onSave={saveNewName} />
        <UserContainer inputs={securedInputs} onSave={saveChanges} />
      </div>
    </div>
  );
};

export default ProfilePage;
