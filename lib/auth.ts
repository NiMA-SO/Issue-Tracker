import { prisma } from "@/prisma/client";
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";

export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials) return null;

        const user = await prisma.user.findUnique({
          where: {
            username: credentials.username,
          },
        });
        if (!user) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );
        if (!isValid) return null;
        return {
          id: user.id.toString(),
          username: user.username,
          userType: user.userType,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.userType = user.userType;
      }
      return token;
    },
    async session({ session, token }: any) {
      session.user.id = token.id as string;
      session.user.username = token.username as string;
      session.user.userType = token.userType as string;

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};
