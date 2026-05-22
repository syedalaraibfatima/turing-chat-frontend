import './globals.css';

export const metadata = {
  title: 'TuringTech Test',
  description: 'ChatGPT-style assistant — TuringTech full-stack take-home',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
