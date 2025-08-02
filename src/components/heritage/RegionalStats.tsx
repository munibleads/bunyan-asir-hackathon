import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { BarChart3, PieChart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface RegionalData {
  region: string;
  villages: {
    low: number;
    moderate: number;
    high: number;
  };
  documented: number;
  total: number;
}

const getMockRegionalData = (t: (key: string) => string): RegionalData[] => [
  {
    region: t('abhaRegion'),
    villages: { low: 8, moderate: 3, high: 2 },
    documented: 13,
    total: 18
  },
  {
    region: t('khamisMushaitRegion'),
    villages: { low: 6, moderate: 2, high: 3 },
    documented: 11,
    total: 16
  },
  {
    region: t('tanomahRegion'),
    villages: { low: 4, moderate: 4, high: 1 },
    documented: 9,
    total: 12
  },
  {
    region: t('bishaRegion'),
    villages: { low: 5, moderate: 2, high: 1 },
    documented: 8,
    total: 14
  }
];

const RegionalStats: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const { t } = useLanguage();
  const mockRegionalData = getMockRegionalData(t);

  const getSelectedData = () => {
    if (selectedRegion === 'all') {
      return {
        region: t('allAsirRegion'),
        villages: mockRegionalData.reduce(
          (acc, region) => ({
            low: acc.low + region.villages.low,
            moderate: acc.moderate + region.villages.moderate,
            high: acc.high + region.villages.high
          }),
          { low: 0, moderate: 0, high: 0 }
        ),
        documented: mockRegionalData.reduce((acc, region) => acc + region.documented, 0),
        total: mockRegionalData.reduce((acc, region) => acc + region.total, 0)
      };
    }
    return mockRegionalData.find(r => r.region === selectedRegion) || mockRegionalData[0];
  };

  const data = getSelectedData();
  const totalVillages = data.villages.low + data.villages.moderate + data.villages.high;
  const documentationProgress = Math.round((data.documented / data.total) * 100);

  return (
    <div className="space-y-6">
      {/* Region Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">{t('regionalStats')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t('selectRegion')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('allAsirRegion')}</SelectItem>
              {mockRegionalData.map((region) => (
                <SelectItem key={region.region} value={region.region}>
                  {region.region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Risk Level Distribution */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <CardTitle className="text-base font-semibold">
            {t('villagesByRisk')} - {data.region}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-heritage-success">{t('lowRisk')}</span>
              <span className="text-sm font-bold">{data.villages.low}</span>
            </div>
            <Progress 
              value={(data.villages.low / totalVillages) * 100} 
              className="h-2"
              style={{ 
                background: 'hsl(var(--secondary))',
              }}
            />

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-heritage-warning">{t('moderateRisk')}</span>
              <span className="text-sm font-bold">{data.villages.moderate}</span>
            </div>
            <Progress 
              value={(data.villages.moderate / totalVillages) * 100} 
              className="h-2"
            />

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-heritage-danger">{t('highRisk')}</span>
              <span className="text-sm font-bold">{data.villages.high}</span>
            </div>
            <Progress 
              value={(data.villages.high / totalVillages) * 100} 
              className="h-2"
            />
          </div>

          <div className="pt-2 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{t('totalVillages')}</span>
              <span className="text-sm font-bold">{totalVillages}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documentation Progress */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <PieChart className="h-5 w-5 text-primary" />
          <CardTitle className="text-base font-semibold">
            {t('documentationProgress')} - {data.region}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{documentationProgress}%</div>
            <p className="text-sm text-muted-foreground">
              {data.documented} {t('of')} {data.total} {t('villagesDocumented')}
            </p>
          </div>

          <div className="w-full bg-secondary rounded-full h-4">
            <div 
              className="bg-primary h-4 rounded-full transition-all duration-500"
              style={{ width: `${documentationProgress}%` }}
            ></div>
          </div>

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>

          <div className="pt-2 border-t space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('documented')}</span>
              <span className="text-sm font-medium text-heritage-success">{data.documented}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">{t('remaining')}</span>
              <span className="text-sm font-medium text-heritage-warning">{data.total - data.documented}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegionalStats;