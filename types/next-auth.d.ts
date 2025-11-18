/* eslint-disable no-unused-vars */
import 'next-auth';
import { IUser } from './IUser';

declare module 'next-auth' {
  interface Session {
    user: IUser;
    accessToken: string;

    token: {
      accessToken: string;
    };
  }
  interface User {
    accessToken: string;
    profile: IUser;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken: string;
    user: IUser;
  }
}
