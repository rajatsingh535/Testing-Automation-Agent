import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import Script from 'next/script';
import { AuthProvider } from '@/hooks/useAuth';
import { THEME_BOOT_SCRIPT } from '@/lib/theme';
import { QueryProvider } from './providers';
import './globals.css';

export const metadata = {
  title: { default: 'Testing Automation Agent', template: '%s · Testing Automation Agent' },
  description: 'AI-powered testing automation platform that plans, writes, runs, and fixes tests automatically.',
  keywords: ['testing automation', 'AI testing', 'Playwright', 'Jest', 'test generation'],
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Script id="testagent-theme" strategy="beforeInteractive">
          {THEME_BOOT_SCRIPT}
        </Script>
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
