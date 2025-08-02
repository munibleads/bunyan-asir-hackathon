import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle2, AlertCircle, Calendar, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  status: 'completed' | 'planned' | 'critical' | 'in-progress';
  type: 'survey' | 'restoration' | 'maintenance' | 'alert';
}

interface PreservationTimelineProps {
  events: TimelineEvent[];
}

const PreservationTimeline: React.FC<PreservationTimelineProps> = ({ events }) => {
  const { t, language } = useLanguage();
  
  const getStatusColor = (status: TimelineEvent['status']) => {
    switch (status) {
      case 'completed': return 'bg-heritage-success text-heritage-success-foreground';
      case 'planned': return 'bg-heritage-warning text-heritage-warning-foreground';
      case 'critical': return 'bg-heritage-danger text-heritage-danger-foreground';
      case 'in-progress': return 'bg-blue-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: TimelineEvent['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-5 w-5" />;
      case 'planned': return <Calendar className="h-5 w-5" />;
      case 'critical': return <AlertCircle className="h-5 w-5" />;
      case 'in-progress': return <Clock className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <Card>
      <CardHeader className="border-b bg-muted/50">
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          {t('preservationTimeline')}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          {/* Timeline events */}
          <div className="space-y-8">
            {events.map((event, index) => (
              <div 
                key={event.id}
                className={`relative flex gap-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}
              >
                {/* Event dot */}
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  getStatusColor(event.status).split(' ')[0]
                } ring-4 ring-background z-10`} />

                {/* Event content */}
                <div className="flex-1">
                  <div className={`flex items-center gap-2 mb-1 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <Badge variant="outline" className={getStatusColor(event.status)}>
                      {getStatusIcon(event.status)}
                      <span className={`${language === 'ar' ? 'mr-1' : 'ml-1'}`}>{t(event.status)}</span>
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {event.date}
                    </span>
                  </div>
                  <h4 className="text-base font-medium mb-1">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PreservationTimeline;