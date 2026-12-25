import React from "react";

export interface AppBodyProps {
  children: React.ReactNode;
}

export default function AppBody({ children }: AppBodyProps) {
  return (
    <main className="relative z-0 mt-0 min-h-screen p-0 md:min-h-[calc(100vh-var(--navbar-height))]">
      {children}
    </main>
  );
}
