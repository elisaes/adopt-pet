import type { User } from "./user";

export type RegisterUser = {
  email: string;
  username: string;
  password: string;
};

export type LoginUser = {
  email: string;
  password: string;
};

export type ApiUser = {
  message: "string";
  user: User;
};
