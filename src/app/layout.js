import './globals.css';

export const metadata = {
  title: 'Testing Automation Agent',
  description: 'AI-powered testing automation platform'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
