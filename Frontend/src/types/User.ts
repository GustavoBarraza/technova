export interface User {
  _id?: string;
  id?: number;
  username: string;
  password?: string;
  name: string;
  email?: string;
  role?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthUser {
  _id: string;
  username: string;
  name: string;
  role: string;
}

interface person {
  fullname: string;
  age: number
}

