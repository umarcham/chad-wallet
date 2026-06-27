"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PrivyProvider, usePrivy as useRealPrivy } from "@privy-io/react-auth";

// Define a unified Privy interface that matches what our app uses
interface PrivyContextType {
  login: () => void;
  logout: () => void;
  authenticated: boolean;
  user: {
    wallet?: {
      address: string;
    };
  } | null;
}

// Create a Mock Context for when Privy is not configured
const MockPrivyContext = createContext<PrivyContextType | null>(null);

function MockPrivyProvider({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<PrivyContextType["user"]>(null);

  // Load mock login state if already authenticated previously
  useEffect(() => {
    const saved = localStorage.getItem("chad_wallet_mock_auth");
    if (saved === "true") {
      setAuthenticated(true);
      setUser({
        wallet: {
          address: "GigaChadSOL1111111111111111111111111111111",
        },
      });
    }
  }, []);

  const login = () => {
    // Directly log in to simulate instant connection without blocking confirm popups
    setAuthenticated(true);
    setUser({
      wallet: {
        address: "GigaChadSOL1111111111111111111111111111111",
      },
    });
    localStorage.setItem("chad_wallet_mock_auth", "true");
  };

  const logout = () => {
    setAuthenticated(false);
    setUser(null);
    localStorage.removeItem("chad_wallet_mock_auth");
  };

  return (
    <MockPrivyContext.Provider value={{ login, logout, authenticated, user }}>
      {children}
    </MockPrivyContext.Provider>
  );
}

// Export a custom wrapper provider
export default function PrivyProviderWrapper({ children }: { children: React.ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  // If no App ID is provided, fall back to our mock provider
  if (!appId || appId === "invalid" || appId.startsWith("placeholder")) {
    return <MockPrivyProvider>{children}</MockPrivyProvider>;
  }

  return (
    <PrivyProvider
      appId={appId}
      config={{
        loginMethods: ["google", "apple", "email"],
        appearance: {
          theme: "dark",
          accentColor: "#9945FF",
          logo: "/brand-assets/logo/light.png",
          showWalletLoginFirst: false,
        },
        embeddedWallets: {
          ethereum: {
            createOnLogin: "users-without-wallets",
          },
          solana: {
            createOnLogin: "users-without-wallets",
          },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}

// Unified custom hook that checks if we are running in mock mode or real mode
export function usePrivy(): PrivyContextType {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  const isMock = !appId || appId === "invalid" || appId.startsWith("placeholder");

  // Hook must be called unconditionally inside functional components
  const mockContext = useContext(MockPrivyContext);
  
  // Call real hook. Since hooks must not be conditional, we can call it.
  // To avoid crash if appId is empty/invalid at compile/run time, we pass a dummy appId to PrivyProvider,
  // but if we are in Mock mode, we don't render PrivyProvider, so useRealPrivy() will throw.
  // Thus we wrap the call or return the mock if we're in mock mode.
  try {
    const realPrivy = useRealPrivy();
    if (!isMock) {
      return {
        login: realPrivy.login,
        logout: realPrivy.logout,
        authenticated: realPrivy.authenticated,
        user: realPrivy.user,
      };
    }
  } catch (e) {
    // If useRealPrivy throws because no provider is present, we are in mock mode
  }

  if (mockContext) {
    return mockContext;
  }

  // Fallback
  return {
    login: () => {},
    logout: () => {},
    authenticated: false,
    user: null,
  };
}
