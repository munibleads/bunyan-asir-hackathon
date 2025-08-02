import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  AlertTriangle, 
  Wifi, 
  Building,
  TrendingUp,
  Shield,
  Activity
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface MetricsData {
  totalVillages: { documented: number; total: number };
  highRisk: number;
  iotDeployments: number;
  structuresMonitored: number;
}

interface MetricsCardsProps {
  data: MetricsData;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ data }) => {
  const progressPercentage = Math.round((data.totalVillages.documented / data.totalVillages.total) * 100);
  const { t, language } = useLanguage();

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-1 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Total Villages Documented */}
      <Card className="group hover:shadow-md transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-0 pt-3 px-4">
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="p-1.5 rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <MapPin className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-xs font-medium">
              {t('documentedVillages')}
            </CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            {progressPercentage}%
          </Badge>
        </CardHeader>
        <CardContent className="pt-2 pb-3 px-4">
          <div className={`flex items-baseline gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="text-2xl font-bold tracking-tight">
              {data.totalVillages.documented}
            </div>
            <div className="text-xs text-muted-foreground">/ {data.totalVillages.total}</div>
          </div>
          <div className="mt-2">
            <div className="w-full bg-muted/50 rounded-full h-1">
              <div 
                className="bg-primary h-1 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* High Risk Villages */}
      <Card className="group hover:shadow-md transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-0 pt-3 px-4">
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="p-1.5 rounded-md bg-heritage-danger/10 group-hover:bg-heritage-danger/20 transition-colors">
              <AlertTriangle className="h-4 w-4 text-heritage-danger" />
            </div>
            <CardTitle className="text-xs font-medium">
              {t('highRiskVillages')}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-2 pb-3 px-4">
          <div className={`flex items-baseline gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="text-2xl font-bold tracking-tight text-heritage-danger">
              {data.highRisk}
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-heritage-danger">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{t('increaseFromLastMonth')}</span>
          </div>
        </CardContent>
      </Card>

      {/* IoT Deployments */}
      <Card className="group hover:shadow-md transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-0 pt-3 px-4">
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="p-1.5 rounded-md bg-heritage-success/10 group-hover:bg-heritage-success/20 transition-colors">
              <Wifi className="h-4 w-4 text-heritage-success" />
            </div>
            <CardTitle className="text-xs font-medium">
              {t('activeIotMonitoring')}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-2 pb-3 px-4">
          <div className={`flex items-baseline gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="text-2xl font-bold tracking-tight text-heritage-success">
              {data.iotDeployments}
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-heritage-success">
            <Activity className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{t('uptime')}</span>
          </div>
        </CardContent>
      </Card>

      {/* Structures Monitored */}
      <Card className="group hover:shadow-md transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-0 pt-3 px-4">
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="p-1.5 rounded-md bg-accent/10 group-hover:bg-accent/20 transition-colors">
              <Building className="h-4 w-4 text-accent" />
            </div>
            <CardTitle className="text-xs font-medium">
              {t('monitoredBuildings')}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-2 pb-3 px-4">
          <div className={`flex items-baseline gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <div className="text-2xl font-bold tracking-tight">
              {data.structuresMonitored.toLocaleString()}
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-accent">
            <Shield className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{t('realtimeMonitoring')}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsCards;