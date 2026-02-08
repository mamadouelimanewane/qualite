import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Qualipro Clone - QMS',
  description: 'Système de Management de la Qualité',
};

import { ChatWidget } from '@/components/ChatWidget';

// ... (other imports)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <div className="flex h-screen overflow-hidden bg-gray-50">
          <aside className="hidden lg:block w-auto flex-shrink-0 z-50">
            <Sidebar />
          </aside>
          {/* Mobile Sidebar (controlled by state elsewhere or using a sheet, for now just hidden on mobile) */}

          <div className="flex flex-col flex-1 overflow-hidden relative w-full">
            <Header />
            <main className="flex-1 overflow-y-auto p-3 sm:p-6 scroll-smooth bg-gray-50/50">
              <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 pb-20 sm:pb-0">
                {children}
              </div>
            </main>
          </div>
        </div>
        <ChatWidget />
      </body>
    </html>
  );
}
