export type LoginFormData = {
  email: string;
  password: string;
};

export type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

export type User = {
  id: string;
  isAdmin?: boolean;
  name: string;
  email: string;
  password: string;
};
