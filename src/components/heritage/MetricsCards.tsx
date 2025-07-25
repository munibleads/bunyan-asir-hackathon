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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Villages Documented */}
      <Card className="border-l-4 border-l-primary">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            القرى الموثقة
          </CardTitle>
          <MapPin className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {data.totalVillages.documented} / {data.totalVillages.total}
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">
              القرى التراثية
            </p>
            <Badge variant="secondary" className="text-xs">
              {progressPercentage}%
            </Badge>
          </div>
          <div className="w-full bg-secondary rounded-full h-2 mt-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </CardContent>
      </Card>

      {/* High Risk Villages */}
      <Card className="border-l-4 border-l-heritage-danger">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            القرى عالية الخطر
          </CardTitle>
          <AlertTriangle className="h-4 w-4 text-heritage-danger" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-heritage-danger">
            {data.highRisk}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            تتطلب اهتماماً فورياً
          </p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="h-3 w-3 text-heritage-danger" />
            <span className="text-xs text-heritage-danger">+2 من الشهر الماضي</span>
          </div>
        </CardContent>
      </Card>

      {/* IoT Deployments */}
      <Card className="border-l-4 border-l-heritage-success">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            مراقبة إنترنت الأشياء النشطة
          </CardTitle>
          <Wifi className="h-4 w-4 text-heritage-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-heritage-success">
            {data.iotDeployments}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            القرى مع شبكات الاستشعار
          </p>
          <div className="flex items-center gap-1 mt-2">
            <Activity className="h-3 w-3 text-heritage-success" />
            <span className="text-xs text-heritage-success">98.5% وقت التشغيل</span>
          </div>
        </CardContent>
      </Card>

      {/* Structures Monitored */}
      <Card className="border-l-4 border-l-accent">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            المباني المراقبة
          </CardTitle>
          <Building className="h-4 w-4 text-accent-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {data.structuresMonitored.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            المباني الفردية المتابعة
          </p>
          <div className="flex items-center gap-1 mt-2">
            <Shield className="h-3 w-3 text-accent-foreground" />
            <span className="text-xs text-accent-foreground">مراقبة في الوقت الفعلي</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsCards;