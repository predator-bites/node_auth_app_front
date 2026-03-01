interface RawUser {
  name: string;
  email: string;
  password: string;
}

type UserPropsToUpdate = Partial<RawUser>;

interface NormalizedUser extends RawUser {
  id: string;
}

interface ErrorMessage {
  message: string;
}

interface ClientData {
  user: NormalizedUser;
  accessToken: string;
}

interface LoginData {
  email: string;
  password: string;
}

type AccessTokenObject = Pick<ClientData, 'accessToken'>;

type ErrorResponse = {
  errors: { for?: string; message: string }[];
};

interface UpdatedUserData extends Partial<Omit<RawUser, 'email' | 'id'>> {
  password: string;
}

type ErrorType = {
  general?: string | null;
  name?: string | null;
  email?: string | null;
  password?: string | null;
  currentPassword?: string | null;
  newEmail?: string | null;
  confPassword?: string | null;
};

interface InputType {
  id: string;
  labelText: string;
  inputType: 'text' | 'password' | 'email';
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error: string | null;
  withBorder?: boolean;
  rule?: string;
  isShownTitle?: string;
  isShown?: boolean;
  onShownChange?: () => void;
}

interface IsShownType {
  email: boolean;
  password: boolean;
}
