import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      profile?: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    profile?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    profile?: string | null;
  }
}