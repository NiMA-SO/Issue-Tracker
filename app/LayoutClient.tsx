"use client";
import { Container, Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import AuthProvider from "./auth/Provider";
import "./globals.css";
import NavBar from "./NavBar";
import QueryClientProvider from "./QueryClientProvider";

const LayoutClient = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider>
      <AuthProvider>
        <Theme>
          <NavBar />
          <main className="p-5">
            <Container>{children}</Container>
          </main>
          {/* <ThemePanel /> */}
        </Theme>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default LayoutClient;
