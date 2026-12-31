import type { Metadata } from 'next';
import { AuthProvider } from '@/src/context/AuthContext';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-surface text-foreground font-sans">{children}</div>
    </AuthProvider>
  );
}
