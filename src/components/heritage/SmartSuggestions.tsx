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

const mockSuggestions: Suggestion[] = [
  {
    id: '1',
    type: 'documentation',
    priority: 'high',
    title: 'إعطاء الأولوية لإعادة المسح بالطائرات المسيرة لقرية العبلاء',
    description: 'آخر مسح شامل تم إنجازه قبل 18 شهراً. الأنماط الجوية الأخيرة تشير إلى تغييرات هيكلية محتملة.',
    location: 'قرية العبلاء',
    timeframe: 'أسبوعان',
    impact: 'حاسم لتخطيط الحفظ'
  },
  {
    id: '2',
    type: 'preservation',
    priority: 'high',
    title: 'تقييم هيكلي فوري لقرية الينفع',
    description: 'قراءات رطوبة عالية مستمرة (85%+) لأكثر من 72 ساعة تشير إلى الحاجة لتدخل عاجل.',
    location: 'قرية الينفع',
    timeframe: 'أسبوع واحد',
    impact: 'منع الضرر غير القابل للإصلاح'
  },
  {
    id: '3',
    type: 'development',
    priority: 'medium',
    title: 'مراجعة خطط التوسع العمراني بالقرب من قرية بني مالك',
    description: 'البناء المقترح ضمن منطقة عازلة 500 متر. مطلوب تقييم الأثر.',
    location: 'قرية بني مالك',
    timeframe: 'شهر واحد',
    impact: 'منع التعدي على التراث'
  },
  {
    id: '4',
    type: 'monitoring',
    priority: 'medium',
    title: 'نشر أجهزة استشعار إنترنت الأشياء لوادي بن هشبل',
    description: 'إنشاء بيانات بيئية أساسية للهياكل التراثية غير المراقبة.',
    location: 'وادي بن هشبل',
    timeframe: '3 أسابيع',
    impact: 'تمكين الحفظ الاستباقي'
  },
  {
    id: '5',
    type: 'preservation',
    priority: 'low',
    title: 'جدولة صيانة الحواجز الواقية لرجال ألمع',
    description: 'الصيانة السنوية مستحقة لأنظمة الحماية من الرطوبة.',
    location: 'قرية رجال ألمع',
    timeframe: 'شهران',
    impact: 'الحفاظ على أنظمة الحماية'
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

const getTypeText = (type: Suggestion['type']) => {
  switch (type) {
    case 'documentation': return 'توثيق';
    case 'preservation': return 'حفظ';
    case 'development': return 'تطوير';
    case 'monitoring': return 'مراقبة';
  }
};

const getPriorityColor = (priority: Suggestion['priority']) => {
  switch (priority) {
    case 'high': return 'bg-heritage-danger text-heritage-danger-foreground';
    case 'medium': return 'bg-heritage-warning text-heritage-warning-foreground';
    case 'low': return 'bg-heritage-success text-heritage-success-foreground';
  }
};

const getPriorityText = (priority: Suggestion['priority']) => {
  switch (priority) {
    case 'high': return 'عالي';
    case 'medium': return 'متوسط';
    case 'low': return 'منخفض';
  }
};

const SmartSuggestions: React.FC = () => {
  const highPrioritySuggestions = mockSuggestions.filter(s => s.priority === 'high');
  const otherSuggestions = mockSuggestions.filter(s => s.priority !== 'high');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-semibold">
            رؤى وتوصيات مدعومة بالذكاء الاصطناعي
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          اقتراحات ذكية لأولويات الحفظ والتوثيق
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* High Priority Items */}
        {highPrioritySuggestions.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-heritage-danger" />
              <h3 className="font-semibold text-sm text-heritage-danger">إجراءات عاجلة مطلوبة</h3>
            </div>
            
            {highPrioritySuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="border-l-4 border-l-heritage-danger bg-heritage-danger/5">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getTypeColor(suggestion.type)}>
                          {getTypeIcon(suggestion.type)}
                          <span className="mr-1">{getTypeText(suggestion.type)}</span>
                        </Badge>
                        <Badge className={getPriorityColor(suggestion.priority)}>
                          {getPriorityText(suggestion.priority)}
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
                      <ExternalLink className="h-3 w-3 ml-1" />
                      عرض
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
            <h3 className="font-semibold text-sm text-foreground">توصيات إضافية</h3>
            
            {otherSuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="border-l-2 border-l-muted">
                <CardContent className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className={getTypeColor(suggestion.type)}>
                          {getTypeIcon(suggestion.type)}
                          <span className="mr-1">{getTypeText(suggestion.type)}</span>
                        </Badge>
                        <Badge variant="outline" className={getPriorityColor(suggestion.priority)}>
                          {getPriorityText(suggestion.priority)}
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
                      عرض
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
