import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar, Clock, Settings, Bell, MapPin, Shield, BarChart3, Menu } from 'lucide-react';
import HeritageMap, { Village } from '@/components/heritage/HeritageMap';
import VillageProfile from '@/components/heritage/VillageProfile';
import MetricsCards from '@/components/heritage/MetricsCards';
import RegionalStats from '@/components/heritage/RegionalStats';
import SmartSuggestions from '@/components/heritage/SmartSuggestions';

// البيانات التجريبية
const mockVillages: Village[] = [{
  id: '1',
  name: 'قرية السودة',
  position: [18.2742, 42.3647],
  status: 'low',
  region: 'منطقة أبها',
  architecturalStyle: 'الحجر والطين التقليدي',
  lastSurvey: 'مارس 2024',
  iotStatus: true,
  structureCount: 45
}, {
  id: '2',
  name: 'رجال ألمع',
  position: [18.2028, 42.2428],
  status: 'low',
  region: 'منطقة أبها',
  architecturalStyle: 'البناء الحجري متعدد الطوابق',
  lastSurvey: 'فبراير 2024',
  iotStatus: true,
  structureCount: 67
}, {
  id: '3',
  name: 'قرية الينفع',
  position: [18.1883, 42.5234],
  status: 'high',
  region: 'منطقة خميس مشيط',
  architecturalStyle: 'الطين والحجر التقليدي',
  lastSurvey: 'يناير 2024',
  iotStatus: true,
  structureCount: 23,
  alerts: ['تم الكشف عن رطوبة عالية', 'خطر تلف هيكلي']
}, {
  id: '4',
  name: 'موقع تنومة التراثي',
  position: [18.9167, 42.1500],
  status: 'moderate',
  region: 'منطقة تنومة',
  architecturalStyle: 'نمط القرى الجبلية',
  lastSurvey: 'أبريل 2024',
  iotStatus: true,
  structureCount: 34
}, {
  id: '5',
  name: 'قرية حبلة',
  position: [18.1347, 42.4128],
  status: 'moderate',
  region: 'منطقة أبها',
  architecturalStyle: 'العمارة المحفورة في المنحدرات',
  lastSurvey: 'مارس 2024',
  iotStatus: false,
  structureCount: 12
}, {
  id: '6',
  name: 'وادي بن هشبل',
  position: [18.3421, 42.6234],
  status: 'high',
  region: 'منطقة خميس مشيط',
  architecturalStyle: 'مستوطنة الوادي',
  lastSurvey: 'فبراير 2024',
  iotStatus: false,
  structureCount: 19
}, {
  id: '7',
  name: 'قرية العبلاء',
  position: [18.1567, 42.3847],
  status: 'undocumented',
  region: 'منطقة أبها',
  architecturalStyle: 'غير محدد',
  iotStatus: false,
  structureCount: 0
}, {
  id: '8',
  name: 'قرية بني مالك',
  position: [18.2889, 42.4567],
  status: 'moderate',
  region: 'منطقة أبها',
  architecturalStyle: 'المدرجات التقليدية',
  lastSurvey: 'مايو 2024',
  iotStatus: true,
  structureCount: 56
}, {
  id: '9',
  name: 'المخواة',
  position: [19.0447, 41.9428],
  status: 'low',
  region: 'منطقة تنومة',
  architecturalStyle: 'الجبال الساحلية',
  lastSurvey: 'أبريل 2024',
  iotStatus: true,
  structureCount: 38
}, {
  id: '10',
  name: 'أحد رفيدة',
  position: [18.0742, 42.7234],
  status: 'high',
  region: 'منطقة خميس مشيط',
  architecturalStyle: 'مستوطنة الوادي',
  lastSurvey: 'يناير 2024',
  iotStatus: true,
  structureCount: 29
}];
const metricsData = {
  totalVillages: {
    documented: 42,
    total: 60
  },
  highRisk: 7,
  iotDeployments: 35,
  structuresMonitored: 2150
};
const HeritageDashboard: React.FC = () => {
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null);
  const [currentTime] = useState(new Date());
  const handleVillageSelect = (village: Village) => {
    setSelectedVillage(village);
  };
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(date);
  };
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side - Title and Logo */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                 <Shield className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-xl font-bold text-foreground">بُنيان</h1>
                  <p className="text-xs text-muted-foreground">
                    لوحة تحكم الحفاظ على التراث في عسير
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - User info and controls */}
            <div className="flex items-center gap-4">
              {/* Date and Time */}
              <div className="hidden md:flex flex-col items-end text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(currentTime)}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{formatTime(currentTime)}</span>
                </div>
              </div>

              <Separator orientation="vertical" className="h-8" />

              {/* Notifications */}
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>

              {/* User Profile */}
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    AP
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-foreground">
                    مخطط بلدية عسير
                  </p>
                  <p className="text-xs text-muted-foreground">
                    إدارة التخطيط البلدي
                  </p>
                </div>
              </div>

              {/* Settings */}
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Overview Metrics */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              نظرة عامة على الحفاظ على التراث
            </h2>
            <MetricsCards data={metricsData} />
          </section>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Map and Village Profile - Takes up 3 columns on large screens */}
            <div className="lg:col-span-3 space-y-6">
              {/* Interactive Map */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground">
                    خريطة القرى التراثية
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-heritage-success border-heritage-success">
                      <div className="w-2 h-2 rounded-full bg-heritage-success ml-1"></div>
                      خطر منخفض
                    </Badge>
                    <Badge variant="outline" className="text-heritage-warning border-heritage-warning">
                      <div className="w-2 h-2 rounded-full bg-heritage-warning ml-1"></div>
                      خطر متوسط
                    </Badge>
                    <Badge variant="outline" className="text-heritage-danger border-heritage-danger">
                      <div className="w-2 h-2 rounded-full bg-heritage-danger ml-1"></div>
                      خطر مرتفع
                    </Badge>
                    <Badge variant="outline" className="text-muted-foreground border-muted">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground ml-1"></div>
                      غير موثق
                    </Badge>
                  </div>
                </div>
                <HeritageMap villages={mockVillages} onVillageSelect={handleVillageSelect} selectedVillage={selectedVillage} />
              </section>

              {/* Village Profile Modal/Panel */}
              {selectedVillage && <section>
                  <VillageProfile village={selectedVillage} onClose={() => setSelectedVillage(null)} />
                </section>}

              {/* Smart Suggestions */}
              <section>
                <SmartSuggestions />
              </section>
            </div>

            {/* Sidebar - Regional Stats */}
            <div className="lg:col-span-1">
              <RegionalStats />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>منطقة عسير، المملكة العربية السعودية</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 منصة بُنيان
            </div>
          </div>
        </div>
      </footer>
    </div>;
};
export default HeritageDashboard;