export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phonenumber?: string | null;
  role?: Role;
  created_at: Date;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface UpdateUser {
  name?: string;
  lastname?: string;
  phonenumber?: string;
  zone?: string;
}

export interface Profile {
  id: number;
  name: string;
  lastname?: string | null;
  phonenumber?: string | null;
  zone?: string | null;
  mail?: string | null;
  photo?: string | null;
}

export interface PublicUser {
  id: number;
  name: string;
  lastname?: string | null;
  zone?: string | null;
  photo?: string | null;
}
