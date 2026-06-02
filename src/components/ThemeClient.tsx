'use client';

import { ThemeProvider } from 'next-themes';

export default function ThemeClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider 
      attribute="class" 
      defaultTheme="system" 
      enableSystem={true}
      storageKey="shadhana-theme"
    >
      {children}
    </ThemeProvider>
  );
}
