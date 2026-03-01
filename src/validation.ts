export const setError = (
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
  key: keyof ErrorType,
  value: string | null,
) => {
  return setErrors((cur) => ({
    ...cur,
    [key]: value,
  }));
};

export function validateEmail(email: string) {
  const emailPattern = /^[\w.+-]+@([\w-]+\.){1,3}[\w-]{2,}$/;

  if (!email) return 'Email is required';
  if (!emailPattern.test(email)) return 'Email is not valid';
}

export function validatePassword(password: string) {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'At least 6 characters';
}

export const validate = (
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
  data: Partial<RawUser>,
) => {
  const errors: ErrorType = {};

  Object.entries(data).forEach(([key, value]) => {
    switch (key) {
      case 'name': {
        if (!value || !(value.trim().length >= 2)) {
          errors[key] = 'Name must contain at least 2 chars';
        }

        break;
      }
      case 'email': {
        const res = validateEmail(value);

        if (res) {
          errors[key] = res;
        }

        break;
      }
      case 'password': {
        const res = validatePassword(value);

        if (res) {
          errors[key] = res;
        }

        break;
      }
      default:
        return;
    }
  });

  setErrors((cur) => ({
    ...cur,
    ...errors,
  }));

  return errors;
};
