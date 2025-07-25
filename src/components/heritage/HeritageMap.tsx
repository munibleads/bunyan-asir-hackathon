import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card } from '@/components/ui/card';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export interface Village {
  id: string;
  name: string;
  position: [number, number];
  status: 'low' | 'moderate' | 'high' | 'undocumented';
  region: string;
  architecturalStyle: string;
  lastSurvey?: string;
  iotStatus: boolean;
  structureCount: number;
  alerts?: string[];
}

interface HeritageMapProps {
  villages: Village[];
  onVillageSelect: (village: Village) => void;
  selectedVillage?: Village | null;
}

const statusColors = {
  low: '#22c55e',
  moderate: '#eab308', 
  high: '#ef4444',
  undocumented: '#6b7280'
};

const createCustomIcon = (status: Village['status']) => {
  return new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: ${statusColors[status]};
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

const HeritageMap: React.FC<HeritageMapProps> = ({ villages, onVillageSelect, selectedVillage }) => {
  const center: [number, number] = [18.2465, 42.5058]; // Abha, Aseer region

  return (
    <Card className="w-full h-[600px] overflow-hidden">
      <MapContainer
        center={center}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        className="z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {villages.map((village) => (
          <Marker
            key={village.id}
            position={village.position}
            icon={createCustomIcon(village.status)}
            eventHandlers={{
              click: () => onVillageSelect(village),
            }}
          >
            <Popup>
              <div className="text-sm">
                <h3 className="font-semibold text-foreground">{village.name}</h3>
                <p className="text-muted-foreground">
                  الحالة: <span className={`font-medium ${
                    village.status === 'high' ? 'text-heritage-danger' :
                    village.status === 'moderate' ? 'text-heritage-warning' :
                    village.status === 'low' ? 'text-heritage-success' :
                    'text-muted-foreground'
                  }`}>
                    {village.status === 'undocumented' ? 'غير موثق' : 
                     village.status === 'high' ? 'خطر مرتفع' :
                     village.status === 'moderate' ? 'خطر متوسط' : 'خطر منخفض'}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  انقر للعرض التفصيلي
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Card>
  );
};

export default HeritageMap;