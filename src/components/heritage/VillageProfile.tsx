import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { X, Thermometer, Droplets, Wind, AlertTriangle, Camera, MapPin, Clock } from 'lucide-react';
import PreservationTimeline from './PreservationTimeline';
import { Village } from './HeritageMap';
import { useLanguage } from '@/contexts/LanguageContext';
import ModelViewer from './ModelViewer';

interface VillageProfileProps {
  village: Village;
  onClose: () => void;
}

const getTimelineEvents = (t: (key: string) => string) => [
  {
    id: '1',
    date: '2023-12-15',
    title: t('initialSurveyTitle'),
    description: t('initialSurveyDesc'),
    status: 'completed' as const,
    type: 'survey' as const
  },
  {
    id: '2',
    date: '2024-01-20',
    title: t('moistureBarrierTitle'),
    description: t('moistureBarrierDesc'),
    status: 'completed' as const,
    type: 'maintenance' as const
  },
  {
    id: '3',
    date: '2024-03-01',
    title: t('structuralReinforcementTitle'),
    description: t('structuralReinforcementDesc'),
    status: 'in-progress' as const,
    type: 'restoration' as const
  },
  {
    id: '4',
    date: '2024-04-15',
    title: t('humidityAlertTitle'),
    description: t('humidityAlertDesc'),
    status: 'critical' as const,
    type: 'alert' as const
  },
  {
    id: '5',
    date: '2024-06-01',
    title: t('traditionalMaterialsTitle'),
    description: t('traditionalMaterialsDesc'),
    status: 'planned' as const,
    type: 'restoration' as const
  }
];

const mockSensorData = {
  current: {
    humidity: 85,
    temperature: 22,
    airQuality: 'Good',
    vibration: 'Normal'
  },
  trends: [
    { day: 'Mon', humidity: 78, temperature: 21 },
    { day: 'Tue', humidity: 82, temperature: 22 },
    { day: 'Wed', humidity: 85, temperature: 23 },
    { day: 'Thu', humidity: 87, temperature: 24 },
    { day: 'Fri', humidity: 85, temperature: 22 },
    { day: 'Sat', humidity: 83, temperature: 21 },
    { day: 'Sun', humidity: 85, temperature: 22 }
  ]
};

const mockImages = [
  'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?w=800&h=600&fit=crop', // Diriyah castle
  'https://images.unsplash.com/photo-1578321272125-4e4c4c3643c5?w=800&h=600&fit=crop', // Traditional architecture
  'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&h=600&fit=crop', // Stone castle
  'https://images.unsplash.com/photo-1548602088-9d12a4f9c10f?w=800&h=600&fit=crop' // Heritage building
];

const VillageProfile: React.FC<VillageProfileProps> = ({ village, onClose }) => {
  const { t, language } = useLanguage();
  const getStatusColor = (status: Village['status']) => {
    switch (status) {
      case 'high': return 'heritage-danger';
      case 'moderate': return 'heritage-warning';
      case 'low': return 'heritage-success';
      default: return 'muted';
    }
  };

  const getStatusText = (status: Village['status']) => {
    switch (status) {
      case 'high': return t('highRiskDesc');
      case 'moderate': return t('moderateRiskDesc');
      case 'low': return t('lowRiskDesc');
      default: return t('undocumentedDesc');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto pb-12" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <div className="relative h-[300px] rounded-xl overflow-hidden mb-8 bg-muted">
        <img 
          src="/asir-hero-image.jpg"
          alt={village.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className={`flex items-center gap-2 mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Badge 
              className={`bg-${getStatusColor(village.status)} text-${getStatusColor(village.status)}-foreground px-3 py-1.5 text-sm`}
            >
              {getStatusText(village.status)}
            </Badge>
            {village.iotStatus && (
              <Badge variant="secondary" className="px-3 py-1.5 text-sm">
                {t('iotEnabled')}
              </Badge>
            )}
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">{village.name}</h1>
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <MapPin className="h-5 w-5 text-white/90" />
            <span className="text-white/90 text-xl">{village.region}</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Column - 3D Model */}
        <div className="col-span-6 space-y-8">
          {/* 3D Model - More prominent */}
          <Card className="overflow-hidden">
            <CardHeader className="border-b bg-muted/50">
              <CardTitle className="text-lg">{t('threeDModel')}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 aspect-[4/3]">
              <ModelViewer />
            </CardContent>
          </Card>

          {/* Basic Information and Gallery in same row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b bg-muted/50">
                <CardTitle className="text-lg">{t('basicInformation')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 flex-1">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-sm font-medium text-muted-foreground">{t('architecturalStyle')}</span>
                    <p className="text-foreground">{village.architecturalStyle}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-sm font-medium text-muted-foreground">{t('monitoredStructures')}</span>
                    <p className="text-2xl font-bold text-foreground">{village.structureCount}</p>
                  </div>
                </div>
                {village.lastSurvey && (
                  <div className="pt-2 border-t mt-auto">
                    <span className="text-sm font-medium text-muted-foreground">{t('lastSurvey')}</span>
                    <p className="text-foreground mt-1">{village.lastSurvey}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Gallery - Now with better layout */}
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b bg-muted/50">
                <CardTitle className="text-lg">{t('gallery')}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex-1">
                <div className="grid grid-cols-2 gap-3 h-full">
                  {mockImages.slice(0, 4).map((img, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                      <img 
                        src={img} 
                        alt={`${village.name} view ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column - Sensor Data and Planning */}
        <div className="col-span-6 space-y-8">
          <Tabs defaultValue="sensor" className="w-full">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="sensor">{t('sensorData')}</TabsTrigger>
              <TabsTrigger value="planning">{t('planning')}</TabsTrigger>
            </TabsList>

            <TabsContent value="sensor" className="space-y-6 mt-6">
              {/* Environmental Alert - Now more prominent if exists */}
              {village.status === 'high' && (
                <Card className="border-heritage-danger bg-heritage-danger/5 p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-heritage-danger/10 flex items-center justify-center shrink-0">
                      <AlertTriangle className="h-6 w-6 text-heritage-danger" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-heritage-danger">{t('environmentalAlert')}</h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        {t('highHumidityDetected')}
                      </p>
                      <Button variant="destructive" size="sm" className="mt-4">
                        {t('viewDetails')}
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {/* Current Readings - Now with better visual hierarchy */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 rounded-lg bg-heritage-danger/10 flex items-center justify-center">
                        <Droplets className="h-6 w-6 text-heritage-danger" />
                      </div>
                      <span className="font-medium text-lg">{t('humidity')}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-heritage-danger">
                        {mockSensorData.current.humidity}%
                      </span>
                    </div>
                    <span className="text-sm text-heritage-danger mt-3 block font-medium">
                      {t('critical')}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-heritage-danger/5" />
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-heritage-success/10 flex items-center justify-center">
                      <Thermometer className="h-6 w-6 text-heritage-success" />
                    </div>
                    <span className="font-medium text-lg">{t('temperature')}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-heritage-success">
                      {mockSensorData.current.temperature}°
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground mt-3 block font-medium">
                    {t('normal')}
                  </span>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-heritage-success/10 flex items-center justify-center">
                      <Wind className="h-6 w-6 text-heritage-success" />
                    </div>
                    <span className="font-medium text-lg">{t('airQuality')}</span>
                  </div>
                  <span className="text-4xl font-bold text-heritage-success block mb-3">
                    {t('good')}
                  </span>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      <AlertTriangle className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <span className="font-medium text-lg">{t('vibration')}</span>
                  </div>
                  <span className="text-4xl font-bold text-muted-foreground block mb-3">
                    {t('normal')}
                  </span>
                </Card>
              </div>

              {/* 7-Day Trend Chart - Now with better visualization */}
              <Card className="p-6">
                <h4 className="text-lg font-semibold mb-6">{t('humidityTrend7Days')}</h4>
                <div className="flex items-end justify-between h-48 gap-4">
                  {mockSensorData.trends.map((day, index) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-heritage-warning/10 rounded-full relative group cursor-pointer"
                        style={{ height: `${(day.humidity / 100) * 100}%` }}
                      >
                        <div 
                          className="absolute bottom-0 left-0 right-0 bg-heritage-warning rounded-full transition-all duration-200"
                          style={{ height: `${(day.humidity / 100) * 100}%` }}
                        />
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-background border px-2 py-1 rounded text-sm whitespace-nowrap">
                          {day.humidity}%
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{day.day}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="planning" className="space-y-6 mt-6">
              {/* Planning section with improved layout */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6">
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>{t('currentProjects')}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">
                      {t('noActiveProjects')}
                    </p>
                    <Button className="w-full mt-4">
                      {t('createNewProject')}
                    </Button>
                  </CardContent>
                </Card>

                <Card className="p-6">
                  <CardHeader className="px-0 pt-0">
                    <CardTitle>{t('proposedInterventions')}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-0 space-y-4">
                    <p className="text-muted-foreground">
                      {t('proposalMoistureBarrier')}
                    </p>
                    <div className="flex flex-col gap-2">
                      <Button>
                        {t('simulateNewConstruction')}
                      </Button>
                      <Button variant="outline">
                        {t('viewAllProposals')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Preservation Timeline */}
              <PreservationTimeline events={getTimelineEvents(t)} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default VillageProfile;