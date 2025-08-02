import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Camera, 
  Shield, 
  Map, 
  Wifi,
  Clock,
  AlertTriangle,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Suggestion {
  id: string;
  type: 'documentation' | 'preservation' | 'development' | 'monitoring';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  location?: string;
  timeframe?: string;
  impact: string;
}

const getMockSuggestions = (t: (key: string) => string): Suggestion[] => [
  {
    id: '1',
    type: 'documentation',
    priority: 'high',
    title: t('language') === 'English' 
      ? 'Prioritize drone re-survey for Al-Abla Village'
      : 'إعطاء الأولوية لإعادة المسح بالطائرات المسيرة لقرية العبلاء',
    description: t('language') === 'English'
      ? 'Last comprehensive survey completed 18 months ago. Recent weather patterns suggest potential structural changes.'
      : 'آخر مسح شامل تم إنجازه قبل 18 شهراً. الأنماط الجوية الأخيرة تشير إلى تغييرات هيكلية محتملة.',
    location: t('alAblaVillage'),
    timeframe: t('language') === 'English' ? '2 weeks' : 'أسبوعان',
    impact: t('language') === 'English' ? 'Critical for preservation planning' : 'حاسم لتخطيط الحفظ'
  },
  {
    id: '2',
    type: 'preservation',
    priority: 'high',
    title: t('language') === 'English'
      ? 'Immediate structural assessment for Al-Yanfaa Village'
      : 'تقييم هيكلي فوري لقرية الينفع',
    description: t('language') === 'English'
      ? 'Persistent high humidity readings (85%+) for over 72 hours indicate need for urgent intervention.'
      : 'قراءات رطوبة عالية مستمرة (85%+) لأكثر من 72 ساعة تشير إلى الحاجة لتدخل عاجل.',
    location: t('alYanfaaVillage'),
    timeframe: t('language') === 'English' ? '1 week' : 'أسبوع واحد',
    impact: t('language') === 'English' ? 'Prevent irreversible damage' : 'منع الضرر غير القابل للإصلاح'
  },
  {
    id: '3',
    type: 'development',
    priority: 'medium',
    title: t('language') === 'English'
      ? 'Review urban expansion plans near Bani Malik Village'
      : 'مراجعة خطط التوسع العمراني بالقرب من قرية بني مالك',
    description: t('language') === 'English'
      ? 'Proposed construction within 500m buffer zone. Impact assessment required.'
      : 'البناء المقترح ضمن منطقة عازلة 500 متر. مطلوب تقييم الأثر.',
    location: t('baniMalikVillage'),
    timeframe: t('language') === 'English' ? '1 month' : 'شهر واحد',
    impact: t('language') === 'English' ? 'Prevent heritage encroachment' : 'منع التعدي على التراث'
  },
  {
    id: '4',
    type: 'monitoring',
    priority: 'medium',
    title: t('language') === 'English'
      ? 'Deploy IoT sensors for Wadi Bin Hashbal'
      : 'نشر أجهزة استشعار إنترنت الأشياء لوادي بن هشبل',
    description: t('language') === 'English'
      ? 'Establish baseline environmental data for unmonitored heritage structures.'
      : 'إنشاء بيانات بيئية أساسية للهياكل التراثية غير المراقبة.',
    location: t('wadiBinHashbalVillage'),
    timeframe: t('language') === 'English' ? '3 weeks' : '3 أسابيع',
    impact: t('language') === 'English' ? 'Enable proactive preservation' : 'تمكين الحفظ الاستباقي'
  },
  {
    id: '5',
    type: 'preservation',
    priority: 'low',
    title: t('language') === 'English'
      ? 'Schedule protective barrier maintenance for Rijal Almaa'
      : 'جدولة صيانة الحواجز الواقية لرجال ألمع',
    description: t('language') === 'English'
      ? 'Annual maintenance due for moisture protection systems.'
      : 'الصيانة السنوية مستحقة لأنظمة الحماية من الرطوبة.',
    location: t('rijalAlmaaVillage'),
    timeframe: t('language') === 'English' ? '2 months' : 'شهران',
    impact: t('language') === 'English' ? 'Maintain protection systems' : 'الحفاظ على أنظمة الحماية'
  }
];

const getTypeIcon = (type: Suggestion['type']) => {
  switch (type) {
    case 'documentation': return <Camera className="h-4 w-4" />;
    case 'preservation': return <Shield className="h-4 w-4" />;
    case 'development': return <Map className="h-4 w-4" />;
    case 'monitoring': return <Wifi className="h-4 w-4" />;
  }
};

const getTypeColor = (type: Suggestion['type']) => {
  switch (type) {
    case 'documentation': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    case 'preservation': return 'bg-heritage-danger/10 text-heritage-danger';
    case 'development': return 'bg-heritage-warning/10 text-heritage-warning';
    case 'monitoring': return 'bg-heritage-success/10 text-heritage-success';
  }
};

const getTypeText = (type: Suggestion['type'], t: (key: string) => string) => {
  switch (type) {
    case 'documentation': return t('documentation');
    case 'preservation': return t('preservation');
    case 'development': return t('development');
    case 'monitoring': return t('monitoring');
  }
};

const getPriorityColor = (priority: Suggestion['priority']) => {
  switch (priority) {
    case 'high': return 'bg-heritage-danger text-heritage-danger-foreground';
    case 'medium': return 'bg-heritage-warning text-heritage-warning-foreground';
    case 'low': return 'bg-heritage-success text-heritage-success-foreground';
  }
};

const getPriorityText = (priority: Suggestion['priority'], t: (key: string) => string) => {
  switch (priority) {
    case 'high': return t('high');
    case 'medium': return t('medium');
    case 'low': return t('low');
  }
};

const SmartSuggestions: React.FC = () => {
  const { t, language } = useLanguage();
  const mockSuggestions = getMockSuggestions(t);
  const highPrioritySuggestions = mockSuggestions.filter(s => s.priority === 'high');
  const otherSuggestions = mockSuggestions.filter(s => s.priority !== 'high');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-semibold">
            {t('aiInsights')}
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          {t('intelligentSuggestions')}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* High Priority Items */}
        {highPrioritySuggestions.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-heritage-danger" />
              <h3 className="font-semibold text-sm text-heritage-danger">{t('urgentActionsRequired')}</h3>
            </div>
            
            {highPrioritySuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="border-l-4 border-l-heritage-danger bg-heritage-danger/5">
                <CardContent className="p-4">
                  <div className={`flex items-start justify-between gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="flex-1 space-y-2">
                      <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Badge className={getTypeColor(suggestion.type)}>
                          {getTypeIcon(suggestion.type)}
                          <span className={language === 'ar' ? 'ml-1' : 'mr-1'}>{getTypeText(suggestion.type, t)}</span>
                        </Badge>
                        <Badge className={getPriorityColor(suggestion.priority)}>
                          {getPriorityText(suggestion.priority, t)}
                        </Badge>
                      </div>
                      
                      <h4 className="font-semibold text-sm text-foreground">
                        {suggestion.title}
                      </h4>
                      
                      <p className="text-xs text-muted-foreground">
                        {suggestion.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {suggestion.location && (
                          <div className="flex items-center gap-1">
                            <Map className="h-3 w-3" />
                            <span>{suggestion.location}</span>
                          </div>
                        )}
                        {suggestion.timeframe && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{suggestion.timeframe}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-primary" />
                        <span className="text-xs text-primary font-medium">
                          {suggestion.impact}
                        </span>
                      </div>
                    </div>
                    
                    <Button size="sm" variant="outline">
                      <ExternalLink className={`h-3 w-3 ${language === 'ar' ? 'mr-1' : 'ml-1'}`} />
                      {t('view')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Other Suggestions */}
        {otherSuggestions.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-foreground">{t('additionalRecommendations')}</h3>
            
            {otherSuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="border-l-2 border-l-muted">
                <CardContent className="p-3">
                  <div className={`flex items-start justify-between gap-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                    <div className="flex-1 space-y-1">
                      <div className={`flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                        <Badge variant="secondary" className={getTypeColor(suggestion.type)}>
                          {getTypeIcon(suggestion.type)}
                          <span className={language === 'ar' ? 'ml-1' : 'mr-1'}>{getTypeText(suggestion.type, t)}</span>
                        </Badge>
                        <Badge variant="outline" className={getPriorityColor(suggestion.priority)}>
                          {getPriorityText(suggestion.priority, t)}
                        </Badge>
                      </div>
                      
                      <h4 className="font-medium text-sm text-foreground">
                        {suggestion.title}
                      </h4>
                      
                      <p className="text-xs text-muted-foreground">
                        {suggestion.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {suggestion.location && (
                          <div className="flex items-center gap-1">
                            <Map className="h-3 w-3" />
                            <span>{suggestion.location}</span>
                          </div>
                        )}
                        {suggestion.timeframe && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{suggestion.timeframe}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Button size="sm" variant="ghost">
                      {t('view')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartSuggestions;
