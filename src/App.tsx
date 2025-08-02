import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { useEffect } from "react";
import Index from "./pages/Index";
import DigitalTwinConverter from "./pages/DigitalTwinConverter";
import HeritageMapPage from "./pages/HeritageMapPage";
import VillageDetailsPage from "./pages/VillageDetailsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const DirectionHandler = ({ children }: { children: React.ReactNode }) => {
  const { language } = useLanguage();
  
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language === 'ar' ? 'ar' : 'en';
  }, [language]);
  
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <DirectionHandler>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Index />} />
              <Route path="/sites" element={<HeritageMapPage />} />
              <Route path="/sites/:id" element={<VillageDetailsPage />} />
              <Route path="/digital-twin" element={<DigitalTwinConverter />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </DirectionHandler>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
