import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Calendar, Clock, Settings, Bell, Shield, Languages, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface HeaderProps {
  currentTime: Date;
}

const Header: React.FC<HeaderProps> = ({ currentTime }) => {
  const { language, setLanguage, t } = useLanguage();

  const formatDate = (date: Date) => {
    const locale = language === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const formatTime = (date: Date) => {
    const locale = language === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(date);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center justify-between flex-1">
          {/* Left side - App Title */}
          <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                <h1 className="text-lg font-bold text-foreground leading-tight">
                  {t('appTitle')}
                </h1>
                <p className="text-xs text-muted-foreground leading-tight">
                  {t('appSubtitle')}
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Controls */}
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            {/* Date and Time - Improved styling */}
            <div className={`hidden lg:flex flex-col text-sm bg-muted/50 rounded-lg px-3 py-2 ${language === 'ar' ? 'items-start' : 'items-end'}`}>
              <div className={`flex items-center gap-2 text-foreground font-medium ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs">{formatDate(currentTime)}</span>
              </div>
              <div className={`flex items-center gap-2 text-muted-foreground ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Clock className="h-3.5 w-3.5" />
                <span className="text-xs font-mono">{formatTime(currentTime)}</span>
              </div>
            </div>

            <Separator orientation="vertical" className="h-6 mx-1" />

            {/* Digital Twin Button */}
            <Button 
              variant="outline" 
              size="sm"
              className="hidden md:flex items-center gap-2 hover:bg-primary/10 transition-colors"
              onClick={() => window.location.href = '/digital-twin'}
            >
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">
                {language === 'ar' ? 'التوأم الرقمي' : 'Digital Twin'}
              </span>
            </Button>

            <Separator orientation="vertical" className="h-6 mx-1" />

            {/* Action Buttons with improved hover states */}
            <div className="flex items-center gap-1">
              {/* Notifications with badge indicator */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative hover:bg-accent/50 transition-colors"
                title={t('notifications') || 'Notifications'}
              >
                <Bell className="h-4 w-4" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs flex items-center justify-center"
                >
                  3
                </Badge>
              </Button>

              {/* Language Toggle with improved UX */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="hover:bg-accent/50 transition-colors"
                    title={t('changeLanguage') || 'Change Language'}
                  >
                    <Languages className="h-4 w-4" />
                    <span className="sr-only">Change language</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                  <DropdownMenuItem 
                    onClick={() => setLanguage('ar')}
                    className={`cursor-pointer ${language === 'ar' ? 'bg-accent font-medium' : ''}`}
                  >
                    <span className="mr-2">🇸🇦</span>
                    {t('arabic')}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setLanguage('en')}
                    className={`cursor-pointer ${language === 'en' ? 'bg-accent font-medium' : ''}`}
                  >
                    <span className="mr-2">🇺🇸</span>
                    {t('english')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Settings */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="hover:bg-accent/50 transition-colors"
                title={t('settings') || 'Settings'}
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 