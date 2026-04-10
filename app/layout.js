import './globals.css';

export const metadata = {
  title: 'Quantix AI',
  description: 'AI-Powered Interview Platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
