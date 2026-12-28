import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  title: 'MedDash — Clinical Intelligence & Connected Care',
  description: 'Calm, high-clarity AI medical co-pilot for doctors, patients, and pharmacies.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
