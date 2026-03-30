export interface User {
  id: number;
  username: string;
  password: string;
  role: "ADMIN" | "USER";
}

export const users: User[] = [];