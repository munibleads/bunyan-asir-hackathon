import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  Filter, 
  X, 
  MapPin, 
  Calendar,
  Wifi,
  AlertTriangle,
  Building,
  Settings
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Village } from './HeritageMap';

interface MapFiltersProps {
  villages: Village[];
  onFilterChange: (filteredVillages: Village[]) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export interface FilterState {
  searchTerm: string;
  riskLevels: string[];
  regions: string[];
  architecturalStyles: string[];
  iotStatus: string;
  lastSurveyPeriod: string;
  structureCountRange: [number, number];
}

const MapFilters: React.FC<MapFiltersProps> = ({ 
  villages, 
  onFilterChange, 
  isOpen, 
  onToggle 
}) => {
  const { t, language } = useLanguage();
  
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    riskLevels: [],
    regions: [],
    architecturalStyles: [],
    iotStatus: 'all',
    lastSurveyPeriod: 'all',
    structureCountRange: [0, 100]
  });

  // Extract unique values for filter options
  const uniqueRegions = [...new Set(villages.map(v => v.region))];
  const uniqueArchStyles = [...new Set(villages.map(v => v.architecturalStyle))];
  
  const riskLevelOptions = [
    { value: 'low', label: t('lowRisk'), color: 'text-heritage-success' },
    { value: 'moderate', label: t('moderateRisk'), color: 'text-heritage-warning' },
    { value: 'high', label: t('highRisk'), color: 'text-heritage-danger' },
    { value: 'undocumented', label: t('undocumented'), color: 'text-muted-foreground' }
  ];

  const applyFilters = (newFilters: FilterState) => {
    let filtered = villages;

    // Search term filter
    if (newFilters.searchTerm) {
      filtered = filtered.filter(village =>
        village.name.toLowerCase().includes(newFilters.searchTerm.toLowerCase()) ||
        village.region.toLowerCase().includes(newFilters.searchTerm.toLowerCase())
      );
    }

    // Risk levels filter
    if (newFilters.riskLevels.length > 0) {
      filtered = filtered.filter(village => 
        newFilters.riskLevels.includes(village.status)
      );
    }

    // Regions filter
    if (newFilters.regions.length > 0) {
      filtered = filtered.filter(village => 
        newFilters.regions.includes(village.region)
      );
    }

    // Architectural styles filter
    if (newFilters.architecturalStyles.length > 0) {
      filtered = filtered.filter(village => 
        newFilters.architecturalStyles.includes(village.architecturalStyle)
      );
    }

    // IoT status filter
    if (newFilters.iotStatus !== 'all') {
      filtered = filtered.filter(village => 
        newFilters.iotStatus === 'active' ? village.iotStatus : !village.iotStatus
      );
    }

    // Last survey period filter
    if (newFilters.lastSurveyPeriod !== 'all') {
      // This would need actual date parsing in a real implementation
      filtered = filtered.filter(village => village.lastSurvey);
    }

    // Structure count range filter
    filtered = filtered.filter(village => 
      village.structureCount >= newFilters.structureCountRange[0] &&
      village.structureCount <= newFilters.structureCountRange[1]
    );

    onFilterChange(filtered);
  };

  const updateFilter = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const toggleRiskLevel = (riskLevel: string) => {
    const newRiskLevels = filters.riskLevels.includes(riskLevel)
      ? filters.riskLevels.filter(level => level !== riskLevel)
      : [...filters.riskLevels, riskLevel];
    updateFilter('riskLevels', newRiskLevels);
  };

  const toggleRegion = (region: string) => {
    const newRegions = filters.regions.includes(region)
      ? filters.regions.filter(r => r !== region)
      : [...filters.regions, region];
    updateFilter('regions', newRegions);
  };

  const clearAllFilters = () => {
    const clearedFilters: FilterState = {
      searchTerm: '',
      riskLevels: [],
      regions: [],
      architecturalStyles: [],
      iotStatus: 'all',
      lastSurveyPeriod: 'all',
      structureCountRange: [0, 100]
    };
    setFilters(clearedFilters);
    applyFilters(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.searchTerm) count++;
    if (filters.riskLevels.length > 0) count++;
    if (filters.regions.length > 0) count++;
    if (filters.architecturalStyles.length > 0) count++;
    if (filters.iotStatus !== 'all') count++;
    if (filters.lastSurveyPeriod !== 'all') count++;
    return count;
  };

  if (!isOpen) {
    return (
      <div className="absolute top-4 left-4 z-20">
        <Button
          variant="outline"
          size="sm"
          onClick={onToggle}
          className="bg-background/95 backdrop-blur shadow-lg border-border"
        >
          <Filter className="h-4 w-4 mr-2" />
          {language === 'ar' ? 'الفلاتر' : 'Filters'}
          {getActiveFilterCount() > 0 && (
            <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
              {getActiveFilterCount()}
            </Badge>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="absolute top-4 left-4 z-20 w-80">
      <Card className="bg-background/95 backdrop-blur shadow-lg border-border">
        <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
          <CardTitle className="text-base font-semibold">
            {language === 'ar' ? 'فلترة الخريطة' : 'Map Filters'}
          </CardTitle>
          <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            {getActiveFilterCount() > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs"
              >
                {language === 'ar' ? 'مسح الكل' : 'Clear All'}
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={onToggle}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              {language === 'ar' ? 'البحث' : 'Search'}
            </label>
            <div className="relative">
              <Search className={`absolute top-2.5 h-4 w-4 text-muted-foreground ${language === 'ar' ? 'right-3' : 'left-3'}`} />
              <Input
                placeholder={language === 'ar' ? 'ابحث عن قرية أو منطقة...' : 'Search villages or regions...'}
                value={filters.searchTerm}
                onChange={(e) => updateFilter('searchTerm', e.target.value)}
                className={language === 'ar' ? 'pr-10' : 'pl-10'}
              />
            </div>
          </div>

          <Separator />

          {/* Risk Levels */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {language === 'ar' ? 'مستوى الخطر' : 'Risk Level'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {riskLevelOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.value}
                    checked={filters.riskLevels.includes(option.value)}
                    onCheckedChange={() => toggleRiskLevel(option.value)}
                  />
                  <label
                    htmlFor={option.value}
                    className={`text-xs cursor-pointer ${option.color}`}
                  >
                    {option.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Regions */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {language === 'ar' ? 'المناطق' : 'Regions'}
            </label>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {uniqueRegions.map((region) => (
                <div key={region} className="flex items-center space-x-2">
                  <Checkbox
                    id={region}
                    checked={filters.regions.includes(region)}
                    onCheckedChange={() => toggleRegion(region)}
                  />
                  <label
                    htmlFor={region}
                    className="text-xs cursor-pointer text-foreground"
                  >
                    {region}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* IoT Status */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              {language === 'ar' ? 'حالة المراقبة' : 'IoT Status'}
            </label>
            <Select value={filters.iotStatus} onValueChange={(value) => updateFilter('iotStatus', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'ar' ? 'الكل' : 'All'}</SelectItem>
                <SelectItem value="active">{language === 'ar' ? 'نشط' : 'Active'}</SelectItem>
                <SelectItem value="inactive">{language === 'ar' ? 'غير نشط' : 'Inactive'}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Structure Count Range */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Building className="h-4 w-4" />
              {language === 'ar' ? 'عدد المباني' : 'Structure Count'}
            </label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={filters.structureCountRange[0]}
                onChange={(e) => updateFilter('structureCountRange', [parseInt(e.target.value) || 0, filters.structureCountRange[1]])}
                className="w-20"
              />
              <span className="text-muted-foreground">-</span>
              <Input
                type="number"
                placeholder="Max"
                value={filters.structureCountRange[1]}
                onChange={(e) => updateFilter('structureCountRange', [filters.structureCountRange[0], parseInt(e.target.value) || 100])}
                className="w-20"
              />
            </div>
          </div>

          {/* Results Count */}
          <div className="text-xs text-muted-foreground text-center pt-2 border-t">
            {language === 'ar' 
              ? `عرض ${villages.length} من ${villages.length} قرية`
              : `Showing ${villages.length} of ${villages.length} villages`
            }
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MapFilters;