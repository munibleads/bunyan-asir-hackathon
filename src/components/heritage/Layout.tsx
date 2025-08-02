import React from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from './AppSidebar';
import Header from './Header';
import { useLanguage } from '@/contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { language } = useLanguage();
  const [currentTime] = React.useState(new Date());

  return (
    <div className="h-screen overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <SidebarProvider defaultOpen={true}>
        <div className="grid h-screen w-full lg:grid-cols-[280px_1fr]">
          <AppSidebar />
          <div className="flex flex-col h-screen overflow-hidden">
            <Header currentTime={currentTime} />
            <main className="flex-1 overflow-y-auto p-6 relative">
              <div className="container mx-auto">
                {children}
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default Layout;