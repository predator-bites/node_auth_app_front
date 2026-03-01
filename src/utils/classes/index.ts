export interface ErrorResponseType {
  for?: string;
  message: string;
}

interface ErrorObject {
  errors: ErrorResponseType[];
}

export class ApiError extends Error {
  status: number;
  errors: ErrorObject;

  constructor(message: string, status: number, errors: ErrorObject) {
    super(message);

    this.status = status;
    this.errors = errors;
  }

  getData() {
    return {
      status: this.status,
      errors: this.errors,
    };
  }
}
