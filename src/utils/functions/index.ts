import type { Dispatch, SetStateAction } from 'react';
import { setError } from '../../validation';
import client from '../../client/client';
import type { NavigateFunction } from 'react-router-dom';
import { ApiError } from '../classes';

export const saveErrors = (
  setErrors: Dispatch<SetStateAction<ErrorType>>,
  { errors }: ErrorResponse,
) => {
  errors.forEach(({ message, for: forAttribute = null }) => {
    if (forAttribute) {
      setError(setErrors, forAttribute as keyof ErrorType, message);
      return;
    }

    if (message.includes('User') || message.includes('user')) {
      setError(setErrors, 'email', message);
      return;
    }

    if (message.includes('Password') || message.includes('password')) {
      setError(setErrors, 'password', message);
    }
  });
};

export const callFuncWithAccessUpdate = async (req: () => Promise<any>) => {
  try {
    const res = await req();

    return res;
  } catch (err) {
    if (!(err instanceof ApiError)) {
      throw err;
    }

    const accessData = await client.updateAccessToken();
    const { accessToken } = accessData;
    localStorage.setItem('accessToken', accessToken);

    return req();
  }
};

export const securedChange = async (
  loginData: LoginData,
  toChange: UserPropsToUpdate,
) => {
  return callFuncWithAccessUpdate(() => client.change(loginData, toChange));
};

export const change = async (name: string) => {
  return callFuncWithAccessUpdate(() => client.changeName(name));
};

export const normalize = (user: NormalizedUser | null) => {
  if (!user) {
    return null;
  }

  const newUser: Partial<RawUser> = {};

  Object.entries(user).forEach(([key, value]) => {
    if (key === 'id') {
      return;
    }

    newUser[key as keyof RawUser] = value;
  });

  return newUser as RawUser;
};

export const redirectWithDelay = (
  path: string,
  navigate: NavigateFunction,
  delay: number = 3000,
) => {
  setTimeout(() => navigate(path), delay);
};

export const toTitle = (title: string) => {
  const arr = title.split('');

  arr[0] = arr[0].toUpperCase();

  return arr.join('');
};

export const createToChange = (obj: Partial<RawUser>) => {
  const newObj: Partial<RawUser> = {};

  Object.entries(obj).forEach(([key, value]) => {
    if (value) {
      newObj[key as keyof RawUser] = value;
    }
  });

  return newObj;
};
