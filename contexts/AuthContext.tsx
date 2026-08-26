"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type User = 
{
  username: string;
  email: string;
  tag: string;
  avatar: string;
  role: string;
  usernameChangedAt?: string;
  tagChangedAt?: string;
  token: string;
  displayRole?: string;
  googleLinked?: boolean;
  discordLinked?: boolean;
  createdAt: string;
  rawPassword?: string;
  verified?: boolean;
  banner?: string;
  twoFactorEnabled?: boolean;
  language: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
};

type AuthContextType = 
{
  user: User | null;

  token: string | null;

  setUser: (user: User | null) => void;

  setToken: (token: string | null) => void;

  logout: () => void;

  refreshUser?: () => Promise<void>;
};

const refreshUser = async () => {
  // futura chamada API
};

const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [user, setUser] =
    useState<User | null>(null);

  const [token, setToken] =
    useState<string | null>(null);

  useEffect(() => 
  {
    const savedUser = localStorage.getItem("duckzr_user");

    const savedToken = localStorage.getItem("duckzr_token");

    if (!savedToken) 
    {
      return;
    }

    try
    {
      const payload = JSON.parse(atob(savedToken.split(".")[1].replace(/-/g, "+").replace(/-/g, "/")));

      const expired = payload.exp && payload.exp * 1000 < Date.now();

      if (expired)
      {
        localStorage.removeItem("duckzr_user");

        localStorage.removeItem("duckzr_token");

        setUser(null);
        setToken(null);

        return; 
      }

      setToken(savedToken);

      if (savedUser)
      {
        setUser(JSON.parse(savedUser));
      }
    }
    catch
    {
      localStorage.removeItem("duckzr_user");
      localStorage.removeItem("duckzr_token");

      setUser(null);
      setToken(null);
    }
  }, []);

  function logout() 
  {

    localStorage.removeItem("duckzr_user");

    localStorage.removeItem("duckzr_token");

    setUser(null);

    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        setUser,
        setToken,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}