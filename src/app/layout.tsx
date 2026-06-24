import { ReactNode } from 'react';

// Define the interface for the props
interface LayoutProps {
  children: ReactNode;
}

// Pass the props to the component
export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}