import { ApiError } from '../utils/classes';

const BASE_URL = 'https://node-auth-app-0d8r.onrender.com';

type Data = {
  name?: string;
  email?: string;
  password?: string;
  passwordToken?: string;
  loginData?: {
    email: string;
    password: string;
  };
  toChange?: UserPropsToUpdate;
};

type Optional = {
  data?: Data;
  withCredentials?: boolean;
  accessToken?: string | null;
};

async function request<T>(
  url: string,
  method: 'GET' | 'POST' | 'DELETE' | 'PATCH',
  optional?: Optional,
): Promise<T> {
  const options: RequestInit = { method };
  const accessToken = localStorage.getItem('accessToken');
  options.headers = { 'content-type': 'application/json' };

  if (accessToken) {
    options.headers.authorization = `Bearer ${accessToken}`;
  }

  if (optional?.data) {
    options.body = JSON.stringify(optional?.data);
  }

  const finalOptions = { ...options };

  if (optional?.withCredentials) {
    finalOptions.credentials = 'include';
  }

  const res = await fetch(BASE_URL + url, { ...finalOptions });

  console.log(BASE_URL + url);

  if (!res.ok) {
    const errors = await res.json();
    throw new ApiError(res.statusText, res.status, errors);
  }

  if (res.status === 204) {
    return res.text() as T;
  }

  return res.json() as T;
}

const login = (email: string, password: string) => {
  const options: Optional = {
    data: {
      email,
      password,
    },
    withCredentials: true,
  };
  return request<ClientData>('/login', 'POST', options);
};

const logout = () => {
  const options: Optional = {
    withCredentials: true,
  };

  return request<string>('/logout', 'POST', options);
};

const signUp = (name: string, email: string, password: string) => {
  const options: Optional = {
    data: {
      name,
      email,
      password,
    },
  };

  return request<RawUser>('/sign-up', 'POST', options);
};

const activate = (email: string, activationToken: string) => {
  const options: Optional = {
    withCredentials: true,
  };

  return request<ClientData>(
    `/activate/${email}/${activationToken}`,
    'GET',
    options,
  );
};

const changeName = (name: string) => {
  const options: Optional = { data: { name }, withCredentials: true };

  return request<ClientData>(`/profile/changeName`, 'PATCH', options);
};

const change = (loginData: LoginData, toChange: UserPropsToUpdate) => {
  const options: Optional = {
    data: {
      loginData,
      toChange,
    },
    withCredentials: true,
  };

  return request<ClientData>('/profile/change', 'PATCH', options);
};

const getData = (accessToken: string | null = null) => {
  return request<RawUser>('/profile', 'GET', { accessToken });
};

const updateAccessToken = () => {
  return request<Pick<ClientData, 'accessToken'>>('/generate', 'POST', {
    withCredentials: true,
  });
};

const checkAccess = () => {
  return request<string>('/checkAccess', 'GET', { withCredentials: true });
};

const sendPasswordResetLink = (email: string) => {
  const data: Optional = {
    data: {
      email,
    },
  };
  return request<string>('/changePassword/generate', 'POST', data);
};

const changePassword = (
  email: string,
  passwordToken: string,
  password: string,
) => {
  const data: Optional = {
    data: {
      email,
      password,
      passwordToken,
    },
  };

  return request<string>('/changePassword', 'PATCH', data);
};

export default {
  login,
  logout,
  signUp,
  activate,
  changeName,
  getData,
  updateAccessToken,
  checkAccess,
  change,
  sendPasswordResetLink,
  changePassword,
};
