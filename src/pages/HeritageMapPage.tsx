import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/heritage/Layout';
import HeritageMap, { Village } from '@/components/heritage/HeritageMap';
import MapFilters from '@/components/heritage/MapFilters';
import VillageProfile from '@/components/heritage/VillageProfile';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MapPin, Plus, TableIcon, Eye, Edit, Trash2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Mock village data function
export const getMockVillages = (t: (key: string) => string): Village[] => [{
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

const HeritageMapPage: React.FC = () => {
  const navigate = useNavigate();
  const [filteredVillages, setFilteredVillages] = useState<Village[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('map');
  const [isAddSiteOpen, setIsAddSiteOpen] = useState(false);
  const [villages, setVillages] = useState<Village[]>([]);
  const [newSite, setNewSite] = useState({
    name: '',
    latitude: '',
    longitude: '',
    region: '',
    architecturalStyle: '',
    status: 'undocumented' as Village['status'],
    structureCount: '',
    description: ''
  });
  const { language, t } = useLanguage();
  const mockVillages = getMockVillages(t);

  // Initialize villages and filtered villages
  useEffect(() => {
    setVillages(mockVillages);
    setFilteredVillages(mockVillages);
  }, [mockVillages]);

  const handleVillageSelect = (village: Village) => {
    navigate(`/sites/${village.id}`);
  };

  const handleFilterChange = (filtered: Village[]) => {
    setFilteredVillages(filtered);
  };

  const handleAddSite = () => {
    if (!newSite.name || !newSite.latitude || !newSite.longitude || !newSite.region) {
      return; // Basic validation
    }

    const newVillage: Village = {
      id: (villages.length + 1).toString(),
      name: newSite.name,
      position: [parseFloat(newSite.latitude), parseFloat(newSite.longitude)],
      status: newSite.status,
      region: newSite.region,
      architecturalStyle: newSite.architecturalStyle || 'Unspecified',
      iotStatus: false,
      structureCount: parseInt(newSite.structureCount) || 0,
      lastSurvey: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    };

    const updatedVillages = [...villages, newVillage];
    setVillages(updatedVillages);
    setFilteredVillages(updatedVillages);
    setIsAddSiteOpen(false);
    setNewSite({
      name: '',
      latitude: '',
      longitude: '',
      region: '',
      architecturalStyle: '',
      status: 'undocumented',
      structureCount: '',
      description: ''
    });
  };

  const getStatusBadge = (status: Village['status']) => {
    const statusConfig = {
      low: { color: 'text-heritage-success border-heritage-success', text: t('lowRisk') },
      moderate: { color: 'text-heritage-warning border-heritage-warning', text: t('moderateRisk') },
      high: { color: 'text-heritage-danger border-heritage-danger', text: t('highRisk') },
      undocumented: { color: 'text-muted-foreground border-muted', text: t('undocumented') }
    };
    return statusConfig[status];
  };

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {t('heritageSites')}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t('heritageSitesDesc')}
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Dialog open={isAddSiteOpen} onOpenChange={setIsAddSiteOpen}>
              <DialogTrigger asChild>
                <Button className={`gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <Plus className="h-4 w-4" />
                  {t('addSite')}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{t('addNewHeritageSite')}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">{t('siteName')}</Label>
                    <Input
                      id="name"
                      value={newSite.name}
                      onChange={(e) => setNewSite(prev => ({ ...prev, name: e.target.value }))}
                      placeholder={t('enterSiteName')}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="latitude">{t('latitude')}</Label>
                      <Input
                        id="latitude"
                        type="number"
                        step="any"
                        value={newSite.latitude}
                        onChange={(e) => setNewSite(prev => ({ ...prev, latitude: e.target.value }))}
                        placeholder="18.2465"
                      />
                    </div>
                    <div>
                      <Label htmlFor="longitude">{t('longitude')}</Label>
                      <Input
                        id="longitude"
                        type="number"
                        step="any"
                        value={newSite.longitude}
                        onChange={(e) => setNewSite(prev => ({ ...prev, longitude: e.target.value }))}
                        placeholder="42.5058"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="region">{t('region')}</Label>
                    <Input
                      id="region"
                      value={newSite.region}
                      onChange={(e) => setNewSite(prev => ({ ...prev, region: e.target.value }))}
                      placeholder={t('abhaRegion')}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="status">{t('status')}</Label>
                    <Select value={newSite.status} onValueChange={(value: Village['status']) => setNewSite(prev => ({ ...prev, status: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">{t('lowRisk')}</SelectItem>
                        <SelectItem value="moderate">{t('moderateRisk')}</SelectItem>
                        <SelectItem value="high">{t('highRisk')}</SelectItem>
                        <SelectItem value="undocumented">{t('undocumented')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="architecturalStyle">{t('architecturalStyle')}</Label>
                    <Input
                      id="architecturalStyle"
                      value={newSite.architecturalStyle}
                      onChange={(e) => setNewSite(prev => ({ ...prev, architecturalStyle: e.target.value }))}
                      placeholder={t('stoneClayTraditional')}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="structureCount">{t('structureCount')}</Label>
                    <Input
                      id="structureCount"
                      type="number"
                      value={newSite.structureCount}
                      onChange={(e) => setNewSite(prev => ({ ...prev, structureCount: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddSiteOpen(false)}>
                      {t('cancel')}
                    </Button>
                    <Button onClick={handleAddSite}>
                      {t('addSite')}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Tabs for Map and Table View */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-fit grid-cols-2">
              <TabsTrigger value="map" className={`gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <MapPin className="h-4 w-4" />
                {t('mapView')}
              </TabsTrigger>
              <TabsTrigger value="table" className={`gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <TableIcon className="h-4 w-4" />
                {t('tableView')}
              </TabsTrigger>
            </TabsList>
            
            {/* Status Legend */}
            {activeTab === 'map' && (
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
            )}
          </div>

          {/* Map View */}
          <TabsContent value="map" className="flex-1 min-h-0">
            <div className="relative h-full">
              <div className="w-full h-full rounded-lg overflow-hidden border bg-card">
                <HeritageMap 
                  villages={filteredVillages} 
                  onVillageSelect={handleVillageSelect} 
                  selectedVillage={null} 
                />
              </div>
              <MapFilters 
                villages={villages} 
                onFilterChange={handleFilterChange} 
                isOpen={isFilterOpen} 
                onToggle={() => setIsFilterOpen(!isFilterOpen)} 
              />
            </div>
          </TabsContent>

          {/* Table View */}
          <TabsContent value="table" className="flex-1">
            <Card>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                  <TableIcon className="h-5 w-5" />
                  {t('sitesListTitle')}
                  <Badge variant="secondary" className="ml-2">
                    {filteredVillages.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('siteName')}</TableHead>
                      <TableHead>{t('region')}</TableHead>
                      <TableHead>{t('status')}</TableHead>
                      <TableHead>{t('architecturalStyle')}</TableHead>
                      <TableHead>{t('structures')}</TableHead>
                      <TableHead>{t('lastSurvey')}</TableHead>
                      <TableHead>{t('actions')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVillages.map((village) => {
                      const statusConfig = getStatusBadge(village.status);
                      return (
                        <TableRow key={village.id} className="cursor-pointer hover:bg-muted/50">
                          <TableCell className="font-medium">{village.name}</TableCell>
                          <TableCell>{village.region}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={statusConfig.color}>
                              {statusConfig.text}
                            </Badge>
                          </TableCell>
                          <TableCell>{village.architecturalStyle}</TableCell>
                          <TableCell>{village.structureCount}</TableCell>
                          <TableCell>{village.lastSurvey || '-'}</TableCell>
                          <TableCell>
                            <div className={`flex items-center gap-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleVillageSelect(village)}
                                className="h-8 w-8 p-0"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => {
                                  setActiveTab('map');
                                  handleVillageSelect(village);
                                }}
                                className="h-8 w-8 p-0"
                              >
                                <MapPin className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>


      </div>
    </Layout>
  );
};

export default HeritageMapPage;