'use client';

import { ThemeProvider } from './ThemeProviderClient';

// This component wraps the theme provider
export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      {children}
    </ThemeProvider>
  );
}
