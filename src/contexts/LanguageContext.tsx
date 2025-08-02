import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ar: {
    // Header
    appTitle: 'بُنيان',
    appSubtitle: 'لوحة تحكم الحفاظ على التراث في عسير',
    userRole: 'مخطط بلدية عسير',
    userDepartment: 'إدارة التخطيط البلدي',
    
    // Navigation and Actions
    backToSites: 'العودة إلى المواقع',
    addSite: 'إضافة موقع',
    subscribe: 'اشتراك',
    share: 'مشاركة',
    export: 'تصدير',
    cancel: 'إلغاء',
    add: 'إضافة',
    edit: 'تعديل',
    delete: 'حذف',
    save: 'حفظ',
    viewDetails: 'عرض التفاصيل',
    viewAllProposals: 'عرض جميع المقترحات',
    createNewProject: 'إنشاء مشروع جديد',
    villageNotFound: 'الموقع غير موجود',
    
    // Form Labels
    siteName: 'اسم الموقع',
    enterSiteName: 'أدخل اسم الموقع',
    latitude: 'خط العرض',
    longitude: 'خط الطول',
    region: 'المنطقة',
    status: 'الحالة',
    structureCount: 'عدد المباني',
    description: 'الوصف',
    
    // Page Titles
    heritageSites: 'المواقع التراثية',
    heritageSitesDesc: 'إدارة وعرض المواقع التراثية في منطقة عسير',
    addNewHeritageSite: 'إضافة موقع تراثي جديد',
    
    // View Types
    mapView: 'عرض الخريطة',
    tableView: 'عرض الجدول',
    
    // Table Headers
    sitesListTitle: 'قائمة المواقع التراثية',
    actions: 'الإجراءات',
    structures: 'المباني',
    
    // IoT Status
    iotEnabled: 'مراقبة إنترنت الأشياء مفعلة',
    
    // 3D Model
    threeDModel: 'النموذج ثلاثي الأبعاد',
    basicInformation: 'المعلومات الأساسية',
    gallery: 'معرض الصور',
    
    // Overview
    overviewTitle: 'نظرة عامة على الحفاظ على التراث',
    mapTitle: 'خريطة القرى التراثية',
    
    // Status badges
    lowRisk: 'خطر منخفض',
    moderateRisk: 'خطر متوسط',
    highRisk: 'خطر مرتفع',
    undocumented: 'غير موثق',
    
    // Status descriptions
    highRiskDesc: 'حرج - خطر مرتفع',
    moderateRiskDesc: 'متوسط - يحتاج انتباه',
    lowRiskDesc: 'منخفض - محفوظ جيداً',
    undocumentedDesc: 'غير موثق',
    
    // 3D Models
    modelsTitle: 'النماذج التراثية ثلاثية الأبعاد',
    
    // Footer
    location: 'منطقة عسير، المملكة العربية السعودية',
    copyright: '© 2025 منصة بُنيان',
    
    // Language
    language: 'Language',
    arabic: 'العربية',
    english: 'English',
    
    // Metrics Cards
    documentedVillages: 'القرى الموثقة',
    heritageVillages: 'القرى التراثية',
    highRiskVillages: 'القرى عالية الخطر',
    needsImmediateAttention: 'تتطلب اهتماماً فورياً',
    increaseFromLastMonth: '+2 من الشهر الماضي',
    activeIotMonitoring: 'مراقبة إنترنت الأشياء النشطة',
    villagesWithSensors: 'القرى مع شبكات الاستشعار',
    uptime: '98.5% وقت التشغيل',
    monitoredBuildings: 'المباني المراقبة',
    individualBuildings: 'المباني الفردية المتابعة',
    realtimeMonitoring: 'مراقبة في الوقت الفعلي',
    
    // Regional Stats
    regionalStats: 'الإحصائيات الإقليمية',
    selectRegion: 'اختر المنطقة',
    allAsirRegion: 'كل منطقة عسير',
    villagesByRisk: 'القرى حسب مستوى الخطر',
    totalVillages: 'إجمالي القرى',
    documentationProgress: 'تقدم التوثيق',
    villagesDocumented: 'قرية موثقة',
    of: 'من',
    documented: 'موثق',
    remaining: 'متبقي',
    
    // Region names
    abhaRegion: 'منطقة أبها',
    khamisMushaitRegion: 'منطقة خميس مشيط',
    tanomahRegion: 'منطقة تنومة',
    bishaRegion: 'منطقة بيشة',
    
    // Village names
    alSoudahVillage: 'قرية السودة',
    rijalAlmaaVillage: 'رجال ألمع',
    alYanfaaVillage: 'قرية الينفع',
    tanomahHeritageSite: 'موقع تنومة التراثي',
    hablahVillage: 'قرية حبلة',
    wadiBinHashbalVillage: 'وادي بن هشبل',
    alAblaVillage: 'قرية العبلاء',
    baniMalikVillage: 'قرية بني مالك',
    alMakhwahVillage: 'المخواة',
    ahadRufaidahVillage: 'أحد رفيدة',
    
    // Architectural styles
    stoneClayTraditional: 'الحجر والطين التقليدي',
    multiStoryStone: 'البناء الحجري متعدد الطوابق',
    mountainVillageStyle: 'نمط القرى الجبلية',
    cliffCarvedArchitecture: 'العمارة المحفورة في المنحدرات',
    valleySettlement: 'مستوطنة الوادي',
    unspecified: 'غير محدد',
    traditionalTerraces: 'المدرجات التقليدية',
    coastalMountains: 'الجبال الساحلية',
    
    // Smart Suggestions
    aiInsights: 'رؤى وتوصيات مدعومة بالذكاء الاصطناعي',
    intelligentSuggestions: 'اقتراحات ذكية لأولويات الحفظ والتوثيق',
    urgentActionsRequired: 'إجراءات عاجلة مطلوبة',
    additionalRecommendations: 'توصيات إضافية',
    view: 'عرض',
    
    // Suggestion types
    documentation: 'توثيق',
    preservation: 'حفظ',
    development: 'تطوير',
    monitoring: 'مراقبة',
    
    // Priority levels
    high: 'عالي',
    medium: 'متوسط',
    low: 'منخفض',
    
    // Village Profile
    currentStatus: 'الحالة الحالية:',
    architecturalStyle: 'النمط المعماري:',
    iotMonitoring: 'مراقبة إنترنت الأشياء:',
    monitoredStructures: 'المباني المراقبة:',
    lastSurvey: 'آخر مسح:',
    active: 'نشط',
    inactive: 'غير نشط',
    sensorData: 'بيانات الاستشعار',
    planning: 'التخطيط',
    humidity: 'الرطوبة',
    temperature: 'درجة الحرارة',
    airQuality: 'جودة الهواء',
    vibration: 'الاهتزاز',
    critical: 'حرج',
    normal: 'طبيعي',
    good: 'جيدة',
    environmentalAlert: 'تنبيه بيئي',
    highHumidityDetected: 'تم الكشف عن رطوبة عالية لأكثر من 72 ساعة. خطر تدهور الهيكل يتزايد. يُنصح بالتدخل الفوري.',
    humidityTrend7Days: 'اتجاه الرطوبة لـ 7 أيام',
    currentProjects: 'المشاريع الحالية',
    noActiveProjects: 'لا توجد مشاريع ترميم نشطة.',
    proposedInterventions: 'التدخلات المقترحة',
    proposalMoistureBarrier: 'اقتراح: تركيب حاجز الرطوبة',
    simulateNewConstruction: 'محاكاة تأثير البناء الجديد',
    
    // Date/time formatting
    march: 'مارس',
    february: 'فبراير',
    january: 'يناير',
    april: 'أبريل',
    may: 'مايو',
    
    // Survey dates
    lastSurveyMarch2024: 'مارس 2024',
    lastSurveyFeb2024: 'فبراير 2024',
    lastSurveyJan2024: 'يناير 2024',
    lastSurveyApr2024: 'أبريل 2024',
    lastSurveyMay2024: 'مايو 2024',
    
    // Timeline Events
    initialSurveyTitle: 'المسح التوثيقي الأولي',
    initialSurveyDesc: 'توثيق شامل للميزات المعمارية والحالة الراهنة',
    moistureBarrierTitle: 'تركيب حاجز الرطوبة الطارئ',
    moistureBarrierDesc: 'تركيب حواجز مؤقتة لمنع تسرب المياه',
    structuralReinforcementTitle: 'مشروع التقوية الهيكلية',
    structuralReinforcementDesc: 'تقوية مستمرة للجدران الحاملة والأساسات',
    humidityAlertTitle: 'تنبيه رطوبة عالية',
    humidityAlertDesc: 'تم رصد مستويات حرجة من الرطوبة في الهيكل الرئيسي',
    traditionalMaterialsTitle: 'ترميم بالمواد التقليدية',
    traditionalMaterialsDesc: 'ترميم مخطط باستخدام تقنيات البناء التقليدية',
    
    // Timeline Status
    completed: 'مكتمل',
    planned: 'مخطط',
    critical: 'حرج',
    'in-progress': 'قيد التنفيذ',
    
    // Timeline Types
    survey: 'مسح',
    restoration: 'ترميم',
    maintenance: 'صيانة',
    alert: 'تنبيه',
    preservationTimeline: 'الجدول الزمني للحفظ',

    // Alert messages
    highMoistureDetected: 'تم الكشف عن رطوبة عالية',
    structuralDamageRisk: 'خطر تلف هيكلي'
  },
  en: {
    // Header
    appTitle: 'Bunyan',
    appSubtitle: 'Asir Heritage Preservation Dashboard',
    userRole: 'Asir Municipality Planner',
    userDepartment: 'Urban Planning Department',
    
    // Navigation and Actions
    backToSites: 'Back to Sites',
    addSite: 'Add Site',
    subscribe: 'Subscribe',
    share: 'Share',
    export: 'Export',
    cancel: 'Cancel',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    viewDetails: 'View Details',
    viewAllProposals: 'View All Proposals',
    createNewProject: 'Create New Project',
    villageNotFound: 'Village Not Found',
    
    // Form Labels
    siteName: 'Site Name',
    enterSiteName: 'Enter site name',
    latitude: 'Latitude',
    longitude: 'Longitude',
    region: 'Region',
    status: 'Status',
    structureCount: 'Structure Count',
    description: 'Description',
    
    // Page Titles
    heritageSites: 'Heritage Sites',
    heritageSitesDesc: 'Manage and view heritage sites in the Asir region',
    addNewHeritageSite: 'Add New Heritage Site',
    
    // View Types
    mapView: 'Map View',
    tableView: 'Table View',
    
    // Table Headers
    sitesListTitle: 'Heritage Sites List',
    actions: 'Actions',
    structures: 'Structures',
    
    // IoT Status
    iotEnabled: 'IoT Monitoring Enabled',
    
    // 3D Model
    threeDModel: '3D Model',
    basicInformation: 'Basic Information',
    gallery: 'Gallery',
    
    // Overview
    overviewTitle: 'Heritage Preservation Overview',
    mapTitle: 'Heritage Villages Map',
    
    // Status badges
    lowRisk: 'Low Risk',
    moderateRisk: 'Moderate Risk',
    highRisk: 'High Risk',
    undocumented: 'Undocumented',
    
    // Status descriptions
    highRiskDesc: 'Critical - High Risk',
    moderateRiskDesc: 'Moderate - Needs Attention',
    lowRiskDesc: 'Low - Well Preserved',
    undocumentedDesc: 'Undocumented',
    
    // 3D Models
    modelsTitle: '3D Heritage Models',
    
    // Footer
    location: 'Asir Region, Kingdom of Saudi Arabia',
    copyright: '© 2025 Bunyan Platform',
    
    // Language
    language: 'اللغة',
    arabic: 'العربية',
    english: 'English',
    
    // Metrics Cards
    documentedVillages: 'Documented Villages',
    heritageVillages: 'Heritage Villages',
    highRiskVillages: 'High Risk Villages',
    needsImmediateAttention: 'Need immediate attention',
    increaseFromLastMonth: '+2 from last month',
    activeIotMonitoring: 'Active IoT Monitoring',
    villagesWithSensors: 'Villages with sensor networks',
    uptime: '98.5% uptime',
    monitoredBuildings: 'Monitored Buildings',
    individualBuildings: 'Individual buildings tracked',
    realtimeMonitoring: 'Real-time monitoring',
    
    // Regional Stats
    regionalStats: 'Regional Statistics',
    selectRegion: 'Select Region',
    allAsirRegion: 'All Asir Region',
    villagesByRisk: 'Villages by Risk Level',
    totalVillages: 'Total Villages',
    documentationProgress: 'Documentation Progress',
    villagesDocumented: 'villages documented',
    of: 'of',
    documented: 'Documented',
    remaining: 'Remaining',
    
    // Region names
    abhaRegion: 'Abha Region',
    khamisMushaitRegion: 'Khamis Mushait Region',
    tanomahRegion: 'Tanomah Region',
    bishaRegion: 'Bisha Region',
    
    // Village names
    alSoudahVillage: 'Al-Soudah Village',
    rijalAlmaaVillage: 'Rijal Almaa',
    alYanfaaVillage: 'Al-Yanfaa Village',
    tanomahHeritageSite: 'Tanomah Heritage Site',
    hablahVillage: 'Hablah Village',
    wadiBinHashbalVillage: 'Wadi Bin Hashbal',
    alAblaVillage: 'Al-Abla Village',
    baniMalikVillage: 'Bani Malik Village',
    alMakhwahVillage: 'Al-Makhwah',
    ahadRufaidahVillage: 'Ahad Rufaidah',
    
    // Architectural styles
    stoneClayTraditional: 'Traditional Stone and Clay',
    multiStoryStone: 'Multi-story Stone Construction',
    mountainVillageStyle: 'Mountain Village Style',
    cliffCarvedArchitecture: 'Cliff-carved Architecture',
    valleySettlement: 'Valley Settlement',
    unspecified: 'Unspecified',
    traditionalTerraces: 'Traditional Terraces',
    coastalMountains: 'Coastal Mountains',
    
    // Smart Suggestions
    aiInsights: 'AI-Powered Insights and Recommendations',
    intelligentSuggestions: 'Smart suggestions for preservation and documentation priorities',
    urgentActionsRequired: 'Urgent Actions Required',
    additionalRecommendations: 'Additional Recommendations',
    view: 'View',
    
    // Suggestion types
    documentation: 'Documentation',
    preservation: 'Preservation',
    development: 'Development',
    monitoring: 'Monitoring',
    
    // Priority levels
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    
    // Village Profile
    currentStatus: 'Current Status:',
    architecturalStyle: 'Architectural Style:',
    iotMonitoring: 'IoT Monitoring:',
    monitoredStructures: 'Monitored Structures:',
    lastSurvey: 'Last Survey:',
    active: 'Active',
    inactive: 'Inactive',
    sensorData: 'Sensor Data',
    planning: 'Planning',
    humidity: 'Humidity',
    temperature: 'Temperature',
    airQuality: 'Air Quality',
    vibration: 'Vibration',
    critical: 'Critical',
    normal: 'Normal',
    good: 'Good',
    environmentalAlert: 'Environmental Alert',
    highHumidityDetected: 'High humidity detected for more than 72 hours. Structural deterioration risk is increasing. Immediate intervention recommended.',
    humidityTrend7Days: '7-Day Humidity Trend',
    currentProjects: 'Current Projects',
    noActiveProjects: 'No active restoration projects.',
    proposedInterventions: 'Proposed Interventions',
    proposalMoistureBarrier: 'Proposal: Install moisture barrier',
    simulateNewConstruction: 'Simulate New Construction Impact',
    
    // Date/time formatting
    march: 'March',
    february: 'February',
    january: 'January',
    april: 'April',
    may: 'May',
    
    // Survey dates
    lastSurveyMarch2024: 'March 2024',
    lastSurveyFeb2024: 'February 2024',
    lastSurveyJan2024: 'January 2024',
    lastSurveyApr2024: 'April 2024',
    lastSurveyMay2024: 'May 2024',
    
    // Timeline Events
    initialSurveyTitle: 'Initial Documentation Survey',
    initialSurveyDesc: 'Comprehensive documentation of architectural features and current state',
    moistureBarrierTitle: 'Emergency Moisture Barrier Installation',
    moistureBarrierDesc: 'Installation of temporary barriers to prevent water damage',
    structuralReinforcementTitle: 'Structural Reinforcement Project',
    structuralReinforcementDesc: 'Ongoing reinforcement of load-bearing walls and foundations',
    humidityAlertTitle: 'High Humidity Alert',
    humidityAlertDesc: 'Critical levels of moisture detected in main structure',
    traditionalMaterialsTitle: 'Traditional Materials Restoration',
    traditionalMaterialsDesc: 'Planned restoration using traditional building techniques',
    
    // Timeline Status
    completed: 'Completed',
    planned: 'Planned',
    critical: 'Critical',
    'in-progress': 'In Progress',
    
    // Timeline Types
    survey: 'Survey',
    restoration: 'Restoration',
    maintenance: 'Maintenance',
    alert: 'Alert',
    preservationTimeline: 'Preservation Timeline',

    // Alert messages
    highMoistureDetected: 'High moisture detected',
    structuralDamageRisk: 'Structural damage risk'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}; 