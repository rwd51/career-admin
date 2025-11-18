import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import agentApi from '../../../components/agentapi/Agentapi';
import { IUser } from '../../../types/IUser';

interface SignInResponse {
  data: {
    profile: IUser;
    token: string;
  };
  msg: string;
}

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/auth/signin',
    error: '/auth/signin',
  },
  providers: [
    CredentialsProvider({
      credentials: {
        username: {
          label: 'Email',
          type: 'text',
          placeholder: 'username@domain.com',
        },
        password: {
          label: 'Password',
          type: 'password',
          placeholder: 'yourpassword',
        },
      },
      async authorize(credentials) {
        const response = await agentApi.post<SignInResponse>('/user/login', {
          password: credentials?.password,
          userId: credentials?.username,
        });

        if (response.status === 200) {
          return {
            id: response.data.data.profile._id,
            accessToken: response.data.data.token,
            profile: response.data.data.profile,
          };
        }
        throw new Error(response.data.msg);
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.user = user.profile;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken;
        session.user = token.user;
      }
      return session;
    },
  },
  secret: 'test',
};
export default NextAuth(authOptions);
