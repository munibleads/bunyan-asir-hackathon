import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '@/components/heritage/Layout';
import VillageProfile from '@/components/heritage/VillageProfile';
import SensorSimulation from '@/components/heritage/SensorSimulation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Share2, Download, Bell } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Village } from '@/components/heritage/HeritageMap';
import { getMockVillages } from './HeritageMapPage';

const VillageDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [village, setVillage] = useState<Village | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'simulation'>('profile');

  useEffect(() => {
    const villages = getMockVillages(t);
    const foundVillage = villages.find(v => v.id === id);
    setVillage(foundVillage || null);
  }, [id, t]);

  if (!village) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <h2 className="text-xl font-semibold text-foreground">
            {t('villageNotFound')}
          </h2>
          <Button onClick={() => navigate('/sites')} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('backToSites')}
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="bg-background border-b mb-6">
          <div className="flex items-center justify-between py-4 max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => navigate('/sites')} 
                variant="ghost" 
                size="sm"
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                {t('backToSites')}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                {t('subscribe')}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                {t('share')}
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                {t('export')}
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg mb-6">
          <Button
            variant={activeTab === 'profile' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('profile')}
            className="flex-1"
          >
            {t('villageProfile') || 'Village Profile'}
          </Button>
          <Button
            variant={activeTab === 'simulation' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('simulation')}
            className="flex-1"
          >
            {t('sensorSimulation') || 'Sensor Simulation'}
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' ? (
          <VillageProfile 
            village={village} 
            onClose={() => navigate('/sites')} 
          />
        ) : (
          <SensorSimulation />
        )}
      </div>
    </Layout>
  );
};

export default VillageDetailsPage;