import PluginInit from '@/helper/PluginInit';
import { PlansProvider } from '@/contexts/PlansContext';
import { ToastProvider } from '@/contexts/ToastContext';
import './font.css';
import './globals.css';

export const metadata = {
  title: 'Growth Sales NEXT JS - Admin Dashboard Multipurpose Bootstrap 5 Template',
  description: 'Growth Sales NEXT JS is a developer-friendly, ready-to-use admin template designed for building attractive, scalable, and high-performing web applications.',
  keywords: 'Growth Sales, admin dashboard, bootstrap 5, nextjs, react, admin template',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <PluginInit />
      <body suppressHydrationWarning={true}>
        <PlansProvider>
          <ToastProvider>{children}</ToastProvider>
        </PlansProvider>
      </body>
    </html>
  );
}
