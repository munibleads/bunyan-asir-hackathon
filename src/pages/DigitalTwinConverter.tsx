import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Upload, Camera, Sparkles, RotateCcw, Download, Share2, 
  CheckCircle, AlertCircle, Eye, Settings,
  ImageIcon, Cpu
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import Layout from '@/components/heritage/Layout';

// 3D Model component (reusing castle viewer logic)
function CastleModel() {
  const { scene } = useGLTF('/pembroke_castle.glb');
  return <primitive object={scene} scale={0.35} position={[0, -1.5, 0]} rotation={[0, Math.PI / 4, 0]} />;
}

const DigitalTwinConverter: React.FC = () => {
  const { language, t } = useLanguage();
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentProcessingStep, setCurrentProcessingStep] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [modelQuality, setModelQuality] = useState<'standard' | 'high' | 'ultra'>('standard');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  // Enhanced file validation
  const validateFiles = (files: File[]) => {
    const newErrors: string[] = [];
    const validFiles: File[] = [];
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    files.forEach(file => {
      if (!allowedTypes.includes(file.type)) {
        newErrors.push(`${file.name}: ${language === 'ar' ? 'نوع الملف غير مدعوم' : 'Unsupported file type'}`);
      } else if (file.size > maxSize) {
        newErrors.push(`${file.name}: ${language === 'ar' ? 'حجم الملف كبير جداً (أكثر من 10 ميجا)' : 'File too large (>10MB)'}`);
      } else {
        validFiles.push(file);
      }
    });

    setErrors(newErrors);
    return validFiles;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      const validFiles = validateFiles(files);
      const remainingSlots = 5 - uploadedImages.length;
      const filesToAdd = validFiles.slice(0, remainingSlots);
      
      if (validFiles.length > remainingSlots) {
        setErrors(prev => [...prev, language === 'ar' ? 'تم تجاهل بعض الملفات (الحد الأقصى 5 صور)' : 'Some files ignored (max 5 images)']);
      }
      
      setUploadedImages(prev => [...prev, ...filesToAdd]);
      
      // Simulate upload progress
      filesToAdd.forEach((file, index) => {
        let progress = 0;
        const interval = setInterval(() => {
          progress += 20;
          setUploadProgress(prev => ({ ...prev, [file.name]: progress }));
          if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setUploadProgress(prev => {
                const { [file.name]: _, ...rest } = prev;
                return rest;
              });
            }, 500);
          }
        }, 100);
      });
    }
  }, [uploadedImages.length, language]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const validFiles = validateFiles(files);
      const remainingSlots = 5 - uploadedImages.length;
      const filesToAdd = validFiles.slice(0, remainingSlots);
      
      if (validFiles.length > remainingSlots) {
        setErrors(prev => [...prev, language === 'ar' ? 'تم تجاهل بعض الملفات (الحد الأقصى 5 صور)' : 'Some files ignored (max 5 images)']);
      }
      
      setUploadedImages(prev => [...prev, ...filesToAdd]);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const startProcessing = () => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setCurrentProcessingStep('');
    setErrors([]);
    
    // Processing steps with 2.5s total time
    const steps = [
      { 
        progress: 20, 
        delay: 500, 
        message: language === 'ar' ? 'تحليل الصور...' : 'Analyzing images...',
        icon: '🔍'
      },
      { 
        progress: 40, 
        delay: 600, 
        message: language === 'ar' ? 'بناء النموذج...' : 'Building model...',
        icon: '🏗️'
      },
      { 
        progress: 70, 
        delay: 600, 
        message: language === 'ar' ? 'تطبيق التكسيات...' : 'Applying textures...',
        icon: '🎨'
      },
      { 
        progress: 90, 
        delay: 400, 
        message: language === 'ar' ? 'تحسين النموذج...' : 'Optimizing model...',
        icon: '⚡'
      },
      { 
        progress: 100, 
        delay: 400, 
        message: language === 'ar' ? 'اكتمل! 🎉' : 'Complete! 🎉',
        icon: '✅'
      }
    ];

    let currentStep = 0;
    const processStep = () => {
      if (currentStep < steps.length) {
        setTimeout(() => {
          setProcessingProgress(steps[currentStep].progress);
          setCurrentProcessingStep(steps[currentStep].message);
          currentStep++;
          if (currentStep < steps.length) {
            processStep();
          } else {
            setTimeout(() => {
              setIsProcessing(false);
              setShowResult(true);
            }, 200);
          }
        }, steps[currentStep].delay);
      }
    };
    processStep();
  };

  const reset = () => {
    setUploadedImages([]);
    setIsProcessing(false);
    setProcessingProgress(0);
    setCurrentProcessingStep('');
    setShowResult(false);
    setErrors([]);
    setUploadProgress({});
    setModelQuality('standard');
  };

  const downloadModel = () => {
    // Simulate download
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'heritage-site-3d-model.glb';
    link.click();
  };

  const shareModel = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: language === 'ar' ? 'نموذج التراث ثلاثي الأبعاد' : '3D Heritage Model',
          text: language === 'ar' ? 'شاهد هذا النموذج ثلاثي الأبعاد للموقع التراثي' : 'Check out this 3D heritage site model',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Layout>
      <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${language === 'ar' ? 'py-8' : 'py-4'}`}>
        {/* Header with Arabic-specific spacing */}
        <div className={`text-center ${language === 'ar' ? 'mb-10' : 'mb-6'}`}>
          <h1 className={`text-3xl font-bold text-foreground flex items-center justify-center gap-3 ${language === 'ar' ? 'mb-6' : 'mb-3'}`}>
            <Sparkles className={`${language === 'ar' ? 'h-8 w-8' : 'h-7 w-7'} text-primary animate-pulse`} />
            {language === 'ar' ? 'محول التوأم الرقمي' : 'Digital Twin Converter'}
          </h1>
          
          {/* Progress Indicator with Arabic-specific spacing */}
          <div className={`flex items-center justify-center ${language === 'ar' ? 'gap-4' : 'gap-2'} text-sm`}>
            <div className={`flex items-center ${language === 'ar' ? 'gap-2 px-3 py-1.5' : 'gap-1 px-2 py-1'} rounded-md transition-all ${
              uploadedImages.length >= 1 ? 'bg-green-100 text-green-700' : 'bg-muted text-muted-foreground'
            }`}>
              <ImageIcon className={`${language === 'ar' ? 'h-4 w-4' : 'h-3 w-3'}`} />
              <span>{uploadedImages.length}/5</span>
            </div>
            <div className={`w-1 h-0.5 ${language === 'ar' ? 'mx-2' : ''} bg-muted`}></div>
            <div className={`flex items-center ${language === 'ar' ? 'gap-2 px-3 py-1.5' : 'gap-1 px-2 py-1'} rounded-md transition-all ${
              isProcessing ? 'bg-blue-100 text-blue-700' : 'bg-muted text-muted-foreground'
            }`}>
              <Cpu className={`${language === 'ar' ? 'h-4 w-4' : 'h-3 w-3'}`} />
              <span>{language === 'ar' ? 'معالجة' : 'Process'}</span>
            </div>
            <div className={`w-1 h-0.5 ${language === 'ar' ? 'mx-2' : ''} bg-muted`}></div>
            <div className={`flex items-center ${language === 'ar' ? 'gap-2 px-3 py-1.5' : 'gap-1 px-2 py-1'} rounded-md transition-all ${
              showResult ? 'bg-green-100 text-green-700' : 'bg-muted text-muted-foreground'
            }`}>
              <Eye className={`${language === 'ar' ? 'h-4 w-4' : 'h-3 w-3'}`} />
              <span>{language === 'ar' ? 'النتيجة' : 'Result'}</span>
            </div>
          </div>
        </div>

        {/* Error Messages */}
        {errors.length > 0 && (
          <div className="mb-6 space-y-2">
            {errors.map((error, index) => (
              <Alert key={index} variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ))}
          </div>
        )}

        {!showResult ? (
          <div className={`grid lg:grid-cols-4 ${language === 'ar' ? 'gap-6' : 'gap-4'}`}>
            {/* Upload Section */}
            <div className="lg:col-span-3">
              <Card className={language === 'ar' ? 'shadow-lg' : ''}>
                <CardHeader className={language === 'ar' ? 'pb-5' : 'pb-4'}>
                  <CardTitle className={`flex items-center ${language === 'ar' ? 'gap-3 text-xl' : 'gap-2 text-lg'}`}>
                    <Upload className={language === 'ar' ? 'h-5 w-5' : 'h-4 w-4'} />
                    {language === 'ar' ? 'رفع الصور' : 'Upload Images'}
                  </CardTitle>
                </CardHeader>
                <CardContent className={language === 'ar' ? 'space-y-6' : 'space-y-4'}>
                  {!isProcessing ? (
                    <>
                      {/* Compact Drag & Drop Area */}
                      <div
                        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                          dragActive 
                            ? 'border-primary bg-primary/10' 
                            : 'border-muted-foreground/25 hover:border-primary/50'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                      >
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          onChange={handleFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          disabled={uploadedImages.length >= 5}
                        />
                        <Camera className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                        <p className="font-medium text-foreground mb-1">
                          {dragActive 
                            ? (language === 'ar' ? 'أفلت الصور' : 'Drop images') 
                            : (language === 'ar' ? 'اسحب الصور أو انقر' : 'Drag images or click')
                          }
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'JPEG, PNG, WebP • حد أقصى 10 ميجا • 1-5 صور' : 'JPEG, PNG, WebP • Max 10MB • 1-5 images'}
                        </p>
                      </div>

                      {/* Compact Image Gallery */}
                      {uploadedImages.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="font-medium">{uploadedImages.length} {language === 'ar' ? 'صور مرفوعة' : 'images uploaded'}</span>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-2">
                            {uploadedImages.map((file, index) => (
                              <div key={index} className="relative group">
                                <img
                                  src={URL.createObjectURL(file)}
                                  alt={`Upload ${index + 1}`}
                                  className="w-full h-16 object-cover rounded border"
                                />
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="absolute -top-1 -right-1 h-5 w-5 p-0 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => removeImage(index)}
                                >
                                  ×
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Processing Button */}
                      <Button
                        onClick={startProcessing}
                        disabled={uploadedImages.length < 1 || isProcessing}
                        className="w-full"
                        size="lg"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        {language === 'ar' ? 'إنشاء التوأم الرقمي' : 'Create Digital Twin'}
                      </Button>
                    </>
                  ) : (
                    // Processing State
                    <div className="py-8">
                      <div className="flex flex-col items-center justify-center space-y-6">
                        <div className="relative">
                          <div className="w-16 h-16 border-4 border-primary/30 rounded-full"></div>
                          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <div className="space-y-3 text-center">
                          <p className="text-lg font-medium">{currentProcessingStep}</p>
                          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <span>{processingProgress}%</span>
                          </div>
                          <Progress value={processingProgress} className="w-full h-2" />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Compact Settings */}
            <Card className="h-fit">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Settings className="h-4 w-4" />
                  {language === 'ar' ? 'الجودة' : 'Quality'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { id: 'standard', label: language === 'ar' ? 'عادي' : 'Standard' },
                  { id: 'high', label: language === 'ar' ? 'عالي' : 'High' },
                  { id: 'ultra', label: language === 'ar' ? 'فائق' : 'Ultra' }
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center p-2 rounded border cursor-pointer transition-all ${
                      modelQuality === option.id 
                        ? 'border-primary bg-primary/5' 
                        : 'border-muted hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="quality"
                      value={option.id}
                      checked={modelQuality === option.id}
                      onChange={(e) => setModelQuality(e.target.value as any)}
                      className="mr-2"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </CardContent>
            </Card>


          </div>
        ) : (
          /* Compact Results Section */
          <div className="space-y-6">
            {/* Compact Success Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-3">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">
                  {language === 'ar' ? 'تم إنشاء النموذج بنجاح!' : 'Model Generated Successfully!'}
                </span>
              </div>
            </div>

            {/* 3D Viewer and Stats Layout */}
            <div className={`grid lg:grid-cols-4 ${language === 'ar' ? 'gap-6' : 'gap-4'}`}>
              {/* 3D Model Viewer - Takes up 3 columns */}
              <Card className={`lg:col-span-3 ${language === 'ar' ? 'shadow-lg' : ''}`}>
                <CardHeader className={language === 'ar' ? 'pb-5' : 'pb-4'}>
                  <div className="flex items-center justify-between">
                    <CardTitle className={`flex items-center ${language === 'ar' ? 'gap-3 text-xl' : 'gap-2'}`}>
                      <Sparkles className={language === 'ar' ? 'h-6 w-6 text-primary' : 'h-5 w-5 text-primary'} />
                      {language === 'ar' ? 'التوأم الرقمي ثلاثي الأبعاد' : '3D Digital Twin'}
                    </CardTitle>
                    <div className={`flex items-center ${language === 'ar' ? 'gap-3' : 'gap-2'}`}>
                      <Button onClick={shareModel} variant="outline" size={language === 'ar' ? 'default' : 'sm'}>
                        <Share2 className={`${language === 'ar' ? 'h-5 w-5 ml-2' : 'h-4 w-4 mr-1'}`} />
                        {language === 'ar' ? 'مشاركة' : 'Share'}
                      </Button>
                      <Button onClick={downloadModel} variant="outline" size={language === 'ar' ? 'default' : 'sm'}>
                        <Download className={`${language === 'ar' ? 'h-5 w-5 ml-2' : 'h-4 w-4 mr-1'}`} />
                        {language === 'ar' ? 'تحميل' : 'Download'}
                      </Button>
                      <Button onClick={reset} variant="outline" size={language === 'ar' ? 'default' : 'sm'}>
                        <RotateCcw className={`${language === 'ar' ? 'h-5 w-5 ml-2' : 'h-4 w-4 mr-1'}`} />
                        {language === 'ar' ? 'جديد' : 'New'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative h-[450px] w-full rounded-lg overflow-hidden bg-white border">
                    <Canvas
                      camera={{ position: [0, 2, 6], fov: 50 }}
                      style={{ background: 'white' }}
                    >
                      <ambientLight intensity={0.6} />
                      <directionalLight 
                        position={[10, 10, 5]} 
                        intensity={1}
                        castShadow
                        shadow-mapSize-width={2048}
                        shadow-mapSize-height={2048}
                      />
                      <Suspense fallback={null}>
                        <CastleModel />
                        <Environment preset="sunset" />
                        <ContactShadows 
                          position={[0, -1.4, 0]} 
                          opacity={0.4} 
                          scale={10} 
                          blur={1.5} 
                          far={4.5} 
                        />
                      </Suspense>
                                          <OrbitControls 
                      enablePan={true}
                      enableZoom={true}
                      enableRotate={true}
                      minDistance={2}
                      maxDistance={20}
                      target={[0, -1, 0]}
                      minPolarAngle={Math.PI / 4}
                      maxPolarAngle={Math.PI / 1.5}
                    />
                    </Canvas>
                    
                    {/* Simple Controls Info */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                      <div className="text-xs text-muted-foreground">
                        {language === 'ar' ? 'اسحب • كبر • حرك' : 'Drag • Zoom • Pan'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Column - Takes up 1 column */}
              <div className={language === 'ar' ? 'space-y-4' : 'space-y-3'}>
                <Card className={language === 'ar' ? 'shadow-lg' : ''}>
                  <CardContent className={language === 'ar' ? 'pt-5 text-center' : 'pt-4 text-center'}>
                    <p className={language === 'ar' ? 'text-2xl font-bold text-primary mb-2' : 'text-xl font-bold text-primary'}>95%</p>
                    <p className={language === 'ar' ? 'text-sm text-muted-foreground' : 'text-xs text-muted-foreground'}>
                      {language === 'ar' ? 'دقة الإعادة البناء' : 'Accuracy'}
                    </p>
                  </CardContent>
                </Card>
                <Card className={language === 'ar' ? 'shadow-lg' : ''}>
                  <CardContent className={language === 'ar' ? 'pt-5 text-center' : 'pt-4 text-center'}>
                    <p className={language === 'ar' ? 'text-2xl font-bold text-primary mb-2' : 'text-xl font-bold text-primary'}>2.3M</p>
                    <p className={language === 'ar' ? 'text-sm text-muted-foreground' : 'text-xs text-muted-foreground'}>
                      {language === 'ar' ? 'المضلعات' : 'Polygons'}
                    </p>
                  </CardContent>
                </Card>
                <Card className={language === 'ar' ? 'shadow-lg' : ''}>
                  <CardContent className={language === 'ar' ? 'pt-5 text-center' : 'pt-4 text-center'}>
                    <p className={language === 'ar' ? 'text-2xl font-bold text-primary mb-2' : 'text-xl font-bold text-primary'}>4K</p>
                    <p className={language === 'ar' ? 'text-sm text-muted-foreground' : 'text-xs text-muted-foreground'}>
                      {language === 'ar' ? 'دقة التكسية' : 'Texture'}
                    </p>
                  </CardContent>
                </Card>
                <Card className={language === 'ar' ? 'shadow-lg' : ''}>
                  <CardContent className={language === 'ar' ? 'pt-5 text-center' : 'pt-4 text-center'}>
                    <p className={language === 'ar' ? 'text-2xl font-bold text-primary mb-2' : 'text-xl font-bold text-primary'}>2.4MB</p>
                    <p className={language === 'ar' ? 'text-sm text-muted-foreground' : 'text-xs text-muted-foreground'}>
                      {language === 'ar' ? 'حجم الملف' : 'File Size'}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

// Preload the model
useGLTF.preload('/pembroke_castle.glb');

export default DigitalTwinConverter;