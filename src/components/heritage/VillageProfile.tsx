import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { X, Thermometer, Droplets, Wind, AlertTriangle, Camera, MapPin } from 'lucide-react';
import { Village } from './HeritageMap';

interface VillageProfileProps {
  village: Village;
  onClose: () => void;
}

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
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1564415315949-7a0c4c73afc0?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1565036262350-a1d4a96949d6?w=400&h=300&fit=crop'
];

const VillageProfile: React.FC<VillageProfileProps> = ({ village, onClose }) => {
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
      case 'high': return 'CRITICAL - High Risk';
      case 'moderate': return 'MODERATE - Attention Needed';
      case 'low': return 'LOW - Well Preserved';
      default: return 'Not Documented';
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-xl font-bold text-foreground">
            {village.name}
          </CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{village.region}</span>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Village Images */}
        <div className="grid grid-cols-3 gap-2">
          {mockImages.map((img, index) => (
            <div key={index} className="relative aspect-video rounded-md overflow-hidden">
              <img 
                src={img} 
                alt={`${village.name} view ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </div>
          ))}
        </div>

        {/* Basic Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Current Status:</span>
            <Badge 
              className={`bg-${getStatusColor(village.status)} text-${getStatusColor(village.status)}-foreground`}
            >
              {getStatusText(village.status)}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Architectural Style:</span>
            <span className="text-sm text-muted-foreground">{village.architecturalStyle}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">IoT Monitoring:</span>
            <Badge variant={village.iotStatus ? "default" : "secondary"}>
              {village.iotStatus ? "Active" : "Inactive"}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Structures Monitored:</span>
            <span className="text-sm text-muted-foreground">{village.structureCount}</span>
          </div>

          {village.lastSurvey && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Last Survey:</span>
              <span className="text-sm text-muted-foreground">{village.lastSurvey}</span>
            </div>
          )}
        </div>

        <Separator />

        {/* Detailed Data Tabs */}
        <Tabs defaultValue="sensor" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sensor">Sensor Data</TabsTrigger>
            <TabsTrigger value="planning">Planning</TabsTrigger>
          </TabsList>

          <TabsContent value="sensor" className="space-y-4">
            {/* Current Readings */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-heritage-danger" />
                  <span className="text-sm font-medium">Humidity</span>
                </div>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-heritage-danger">
                    {mockSensorData.current.humidity}%
                  </span>
                  <span className="text-xs text-heritage-danger-foreground ml-1">
                    Critical
                  </span>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-heritage-success" />
                  <span className="text-sm font-medium">Temperature</span>
                </div>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-heritage-success">
                    {mockSensorData.current.temperature}°C
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">
                    Normal
                  </span>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-heritage-success" />
                  <span className="text-sm font-medium">Air Quality</span>
                </div>
                <div className="mt-1">
                  <span className="text-lg font-bold text-heritage-success">
                    {mockSensorData.current.airQuality}
                  </span>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Vibration</span>
                </div>
                <div className="mt-1">
                  <span className="text-lg font-bold text-muted-foreground">
                    {mockSensorData.current.vibration}
                  </span>
                </div>
              </Card>
            </div>

            {/* Environmental Alert */}
            {village.status === 'high' && (
              <Card className="border-heritage-danger bg-heritage-danger/5 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-heritage-danger mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-heritage-danger">Environmental Alert</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      High humidity detected for 72+ hours. Risk of structural decay increasing.
                      Immediate intervention recommended.
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* 7-Day Trend Mock Chart */}
            <Card className="p-4">
              <h4 className="font-semibold text-sm mb-3">7-Day Humidity Trend</h4>
              <div className="flex items-end justify-between h-24 gap-2">
                {mockSensorData.trends.map((day, index) => (
                  <div key={day.day} className="flex flex-col items-center gap-1">
                    <div 
                      className="w-6 bg-heritage-warning rounded-sm"
                      style={{ height: `${(day.humidity / 100) * 80}px` }}
                    ></div>
                    <span className="text-xs text-muted-foreground">{day.day}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="planning" className="space-y-4">
            <Card className="p-4">
              <h4 className="font-semibold text-sm mb-2">Current Projects</h4>
              <p className="text-sm text-muted-foreground">
                No active restoration projects.
              </p>
            </Card>

            <Card className="p-4">
              <h4 className="font-semibold text-sm mb-2">Proposed Interventions</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Suggest: Moisture Barrier Installation
              </p>
              <Button size="sm" variant="outline" className="w-full">
                Simulate Impact of New Construction
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default VillageProfile;