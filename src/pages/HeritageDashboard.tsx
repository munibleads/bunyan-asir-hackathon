import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Map } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import HeritageMap, { Village } from '@/components/heritage/HeritageMap';
import VillageProfile from '@/components/heritage/VillageProfile';
import MetricsCards from '@/components/heritage/MetricsCards';
import RegionalStats from '@/components/heritage/RegionalStats';


import MapFilters from '@/components/heritage/MapFilters';

// Mock village data function
const getMockVillages = (t: (key: string) => string): Village[] => [{
  id: '1',
  name: t('alSoudahVillage'),
  position: [18.2742, 42.3647],
  status: 'low',
  region: t('abhaRegion'),
  architecturalStyle: t('stoneClayTraditional'),
  lastSurvey: t('lastSurveyMarch2024'),
  iotStatus: true,
  structureCount: 45
}, {
  id: '2',
  name: t('rijalAlmaaVillage'),
  position: [18.2028, 42.2428],
  status: 'low',
  region: t('abhaRegion'),
  architecturalStyle: t('multiStoryStone'),
  lastSurvey: t('lastSurveyFeb2024'),
  iotStatus: true,
  structureCount: 67
}, {
  id: '3',
  name: t('alYanfaaVillage'),
  position: [18.1883, 42.5234],
  status: 'high',
  region: t('khamisMushaitRegion'),
  architecturalStyle: t('stoneClayTraditional'),
  lastSurvey: t('lastSurveyJan2024'),
  iotStatus: true,
  structureCount: 23,
  alerts: [t('highMoistureDetected'), t('structuralDamageRisk')]
}, {
  id: '4',
  name: t('tanomahHeritageSite'),
  position: [18.9167, 42.1500],
  status: 'moderate',
  region: t('tanomahRegion'),
  architecturalStyle: t('mountainVillageStyle'),
  lastSurvey: t('lastSurveyApr2024'),
  iotStatus: true,
  structureCount: 34
}, {
  id: '5',
  name: t('hablahVillage'),
  position: [18.1347, 42.4128],
  status: 'moderate',
  region: t('abhaRegion'),
  architecturalStyle: t('cliffCarvedArchitecture'),
  lastSurvey: t('lastSurveyMarch2024'),
  iotStatus: false,
  structureCount: 12
}, {
  id: '6',
  name: t('wadiBinHashbalVillage'),
  position: [18.3421, 42.6234],
  status: 'high',
  region: t('khamisMushaitRegion'),
  architecturalStyle: t('valleySettlement'),
  lastSurvey: t('lastSurveyFeb2024'),
  iotStatus: false,
  structureCount: 19
}, {
  id: '7',
  name: t('alAblaVillage'),
  position: [18.1567, 42.3847],
  status: 'undocumented',
  region: t('abhaRegion'),
  architecturalStyle: t('unspecified'),
  iotStatus: false,
  structureCount: 0
}, {
  id: '8',
  name: t('baniMalikVillage'),
  position: [18.2889, 42.4567],
  status: 'moderate',
  region: t('abhaRegion'),
  architecturalStyle: t('traditionalTerraces'),
  lastSurvey: t('lastSurveyMay2024'),
  iotStatus: true,
  structureCount: 56
}, {
  id: '9',
  name: t('alMakhwahVillage'),
  position: [19.0447, 41.9428],
  status: 'low',
  region: t('tanomahRegion'),
  architecturalStyle: t('coastalMountains'),
  lastSurvey: t('lastSurveyApr2024'),
  iotStatus: true,
  structureCount: 38
}, {
  id: '10',
  name: t('ahadRufaidahVillage'),
  position: [18.0742, 42.7234],
  status: 'high',
  region: t('khamisMushaitRegion'),
  architecturalStyle: t('valleySettlement'),
  lastSurvey: t('lastSurveyJan2024'),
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
  const [filteredVillages, setFilteredVillages] = useState<Village[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { language, t } = useLanguage();
  const mockVillages = getMockVillages(t);

  // Initialize filtered villages
  React.useEffect(() => {
    setFilteredVillages(mockVillages);
  }, [mockVillages]);

  const handleVillageSelect = (village: Village) => {
    setSelectedVillage(village);
  };

  const handleFilterChange = (filtered: Village[]) => {
    setFilteredVillages(filtered);
  };

  return (
    <div className={`h-full p-6 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      <div className="space-y-10 flex-1 overflow-y-auto">
        {/* Overview Metrics */}
        <section>
          <MetricsCards data={metricsData} />
        </section>

        {/* Main Content Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-4 gap-8 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
          {/* Map and Village Profile - Takes up 3 columns on large screens */}
          <div className="lg:col-span-3 space-y-8">
            {/* Interactive Map */}
            <section className="relative bg-card rounded-lg p-6">
              <div className={`flex items-center justify-between mb-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <h3 className="text-xl font-semibold text-foreground">
                  {t('mapTitle')}
                </h3>
                <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Badge variant="outline" className="text-heritage-success border-heritage-success">
                    <div className={`w-2 h-2 rounded-full bg-heritage-success ${language === 'ar' ? 'mr-1' : 'ml-1'}`}></div>
                    {t('lowRisk')}
                  </Badge>
                  <Badge variant="outline" className="text-heritage-warning border-heritage-warning">
                    <div className={`w-2 h-2 rounded-full bg-heritage-warning ${language === 'ar' ? 'mr-1' : 'ml-1'}`}></div>
                    {t('moderateRisk')}
                  </Badge>
                  <Badge variant="outline" className="text-heritage-danger border-heritage-danger">
                    <div className={`w-2 h-2 rounded-full bg-heritage-danger ${language === 'ar' ? 'mr-1' : 'ml-1'}`}></div>
                    {t('highRisk')}
                  </Badge>
                  <Badge variant="outline" className="text-muted-foreground border-muted">
                    <div className={`w-2 h-2 rounded-full bg-muted-foreground ${language === 'ar' ? 'mr-1' : 'ml-1'}`}></div>
                    {t('undocumented')}
                  </Badge>
                </div>
              </div>
              <div className="relative">
                <HeritageMap villages={filteredVillages} onVillageSelect={handleVillageSelect} selectedVillage={selectedVillage} />
                <MapFilters 
                  villages={mockVillages} 
                  onFilterChange={handleFilterChange} 
                  isOpen={isFilterOpen} 
                  onToggle={() => setIsFilterOpen(!isFilterOpen)} 
                />
              </div>
            </section>

            {/* Village Profile Modal/Panel */}
            {selectedVillage && <section>
                <VillageProfile village={selectedVillage} onClose={() => setSelectedVillage(null)} />
              </section>}


          </div>

          {/* Sidebar - Regional Stats */}
          <div className="lg:col-span-1">
            <RegionalStats />
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeritageDashboard;