import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Home,
  Settings,
  Sparkles,
  MapPin,
  Shield,
  FileText,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from "@/lib/utils";

const AppSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  // Custom styles for active menu items
  const activeItemStyles = "bg-primary/10 text-primary font-medium before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-8 before:w-1 before:rounded-r-md before:bg-primary";

  const navigationItems = [
    {
      title: language === 'ar' ? 'الرئيسية' : 'Dashboard',
      url: '/',
      icon: Home,
    },
    {
      title: language === 'ar' ? 'المواقع التراثية' : 'Heritage Sites',
      url: '/sites',
      icon: MapPin,
      badge: '10',
    },
    {
      title: language === 'ar' ? 'التوأم الرقمي' : 'Digital Twin',
      url: '/digital-twin',
      icon: Sparkles,
    },
    {
      title: language === 'ar' ? 'التقارير' : 'Reports',
      url: '/reports',
      icon: FileText,
    },
  ];

  const systemItems = [
    {
      title: language === 'ar' ? 'الإعدادات' : 'Settings',
      url: '/settings',
      icon: Settings,
    },
  ];

  const handleNavigation = (url: string) => {
    navigate(url);
  };

  return (
    <Sidebar variant="sidebar" side={language === 'ar' ? 'right' : 'left'}>
      <SidebarHeader>
        <div className={cn(
          "flex items-center gap-3 px-2 py-4",
          language === 'ar' ? 'flex-row-reverse' : ''
        )}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-foreground/90 text-primary-foreground shadow-lg shadow-primary/20">
            <Shield className="h-5 w-5" />
          </div>
          <div className="grid flex-1 text-sm leading-tight">
            <span className="truncate font-semibold tracking-tight text-lg">
              {language === 'ar' ? 'حارس التراث عسير' : 'Asir Heritage'}
            </span>
            <span className="truncate text-xs font-medium text-muted-foreground/80">
              {language === 'ar' ? 'نظام المراقبة' : 'Watch System'}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 overflow-y-auto">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-xs font-medium tracking-wider uppercase text-muted-foreground/70">
            {language === 'ar' ? 'التنقل الرئيسي' : 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    onClick={() => handleNavigation(item.url)}
                    isActive={location.pathname === item.url || (item.url === '/sites' && location.pathname === '/map')}
                    className={cn(
                      'relative w-full transition-colors hover:bg-primary/5',
                      'rounded-lg font-normal',
                      language === 'ar' ? 'flex-row-reverse' : '',
                      location.pathname === item.url || (item.url === '/sites' && location.pathname === '/map')
                        ? activeItemStyles
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <item.icon className={cn(
                      "h-4 w-4 transition-colors",
                      location.pathname === item.url || (item.url === '/sites' && location.pathname === '/map')
                        ? "text-primary"
                        : "text-muted-foreground"
                    )} />
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          `${language === 'ar' ? 'mr-auto' : 'ml-auto'} text-xs`,
                          location.pathname === item.url || (item.url === '/sites' && location.pathname === '/map')
                            ? "bg-primary/20 text-primary hover:bg-primary/30"
                            : "bg-muted"
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-4" />

        {/* System */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-xs font-medium tracking-wider uppercase text-muted-foreground/70">
            {language === 'ar' ? 'النظام' : 'System'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    onClick={() => handleNavigation(item.url)}
                    isActive={location.pathname === item.url}
                    className={cn(
                      'relative w-full transition-colors hover:bg-primary/5',
                      'rounded-lg font-normal',
                      language === 'ar' ? 'flex-row-reverse' : '',
                      location.pathname === item.url
                        ? activeItemStyles
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <item.icon className={cn(
                      "h-4 w-4 transition-colors",
                      location.pathname === item.url
                        ? "text-primary"
                        : "text-muted-foreground"
                    )} />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className={cn(
                'relative w-full transition-colors hover:bg-primary/5 rounded-xl p-3',
                language === 'ar' ? 'flex-row-reverse' : ''
              )}
            >
              <Avatar className="h-8 w-8 ring-2 ring-border">
                <AvatarFallback className="text-xs font-medium bg-primary/10 text-primary">AP</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-sm leading-tight">
                <span className="truncate font-medium">
                  {language === 'ar' ? 'مشرف التراث' : 'Heritage Admin'}
                </span>
                <span className="truncate text-xs text-muted-foreground/80">
                  {language === 'ar' ? 'إدارة عسير' : 'Asir Region'}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;