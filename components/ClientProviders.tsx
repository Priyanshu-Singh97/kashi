"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/lib/auth-context";
import { AuthModal } from "@/components/AuthModal";
import { ChatWidget } from "@/components/ChatWidget";

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      {children}
      <AuthModal />
      <ChatWidget />
    </AuthProvider>
  );
}
