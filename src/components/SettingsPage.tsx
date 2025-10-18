import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import Sidebar from './Sidebar';
import { useTheme } from '../App';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Palette, 
  CreditCard, 
  Moon, 
  Sun,
  Save,
  Mail,
  Phone,
  Calendar,
  Shield,
  Volume2,
  Monitor,
  Check,
  CheckCircle,
  Loader2,
  RotateCcw
} from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
}

export default function SettingsPage({ onBack, onLogout, onDashboardOpen, onContactOpen, onFreeResourcesOpen }: SettingsPageProps) {
  const { 
    isDark, 
    appearance, 
    tempAppearance, 
    updateTempAppearance, 
    saveAppearanceSettings, 
    resetTempSettings,
    hasUnsavedChanges 
  } = useTheme();
  
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  const [settings, setSettings] = useState({
    // General settings
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    dateOfBirth: '1995-06-15',
    grade: '12',
    notifications: true,
    emailNotifications: true,
    soundEffects: true,
    autoSave: true,
    
    // Payment settings
    subscriptionPlan: 'premium',
    paymentMethod: '**** **** **** 1234',
    billingCycle: 'monthly'
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    updateTempAppearance({ theme });
  };

  const handleAccentColorChange = (color: 'orange' | 'blue' | 'green' | 'purple' | 'red' | 'teal') => {
    updateTempAppearance({ accentColor: color });
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateTempAppearance({ fontSize });
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    
    try {
      const success = await saveAppearanceSettings();
      
      if (success) {
        setSaveSuccess(true);
        // Hide success message after 3 seconds
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetChanges = () => {
    resetTempSettings();
  };

  const accentColors = [
    { name: 'Orange', value: 'orange', hue: '#ea580c', darkHue: '#f97316' },
    { name: 'Blue', value: 'blue', hue: '#3b82f6', darkHue: '#60a5fa' },
    { name: 'Green', value: 'green', hue: '#16a34a', darkHue: '#4ade80' },
    { name: 'Purple', value: 'purple', hue: '#9333ea', darkHue: '#a855f7' },
    { name: 'Red', value: 'red', hue: '#dc2626', darkHue: '#f87171' },
    { name: 'Teal', value: 'teal', hue: '#008080', darkHue: '#20b2aa' }
  ];

  const themeOptions = [
    { name: 'Light', value: 'light', icon: Sun, description: 'Light theme' },
    { name: 'Dark', value: 'dark', icon: Moon, description: 'Dark theme' },
    { name: 'System', value: 'system', icon: Monitor, description: 'Follow system preference' }
  ];

  const fontSizeOptions = [
    { name: 'Small', value: 'small', description: '12px base size' },
    { name: 'Medium', value: 'medium', description: '14px base size' },
    { name: 'Large', value: 'large', description: '16px base size' }
  ];

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={() => {}} 
        currentPage="settings" 
      />
      
      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-colors duration-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Settings</h1>
              <p className="text-muted-foreground">Manage your account and preferences</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Save Success Indicator */}
            {saveSuccess && (
              <div className="flex items-center space-x-2 text-green-600 dark:text-green-400 animate-slide-in">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Settings saved!</span>
              </div>
            )}
            
            {/* Reset Button */}
            {hasUnsavedChanges && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleResetChanges}
                className="hover:scale-105 transition-transform duration-300"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            )}
            
            {/* Save Button */}
            <Button 
              onClick={handleSaveChanges}
              disabled={isSaving || !hasUnsavedChanges}
              className="hover:scale-105 transition-transform duration-300 relative"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </>
              )}
              {hasUnsavedChanges && !isSaving && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
              )}
            </Button>
          </div>
        </div>

        {/* Unsaved Changes Warning */}
        {hasUnsavedChanges && (
          <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center space-x-2 text-yellow-800 dark:text-yellow-200">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <p className="text-sm font-medium">You have unsaved changes. Click "Save Changes" to apply them.</p>
            </div>
          </div>
        )}

        {/* Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/60">
            <TabsTrigger value="general" className="flex items-center space-x-2 transition-all duration-200">
              <User className="h-4 w-4" />
              <span>General</span>
            </TabsTrigger>
            <TabsTrigger value="account" className="flex items-center space-x-2 transition-all duration-200">
              <Shield className="h-4 w-4" />
              <span>Account</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center space-x-2 transition-all duration-200">
              <Palette className="h-4 w-4" />
              <span>Appearance</span>
              {hasUnsavedChanges && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </TabsTrigger>
            <TabsTrigger value="payment" className="flex items-center space-x-2 transition-all duration-200">
              <CreditCard className="h-4 w-4" />
              <span>Payment</span>
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <div className="grid gap-6">
              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <User className="h-5 w-5 text-primary" />
                    <span>Personal Information</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Update your personal details and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
                      <Input
                        id="name"
                        value={settings.name}
                        onChange={(e) => handleSettingChange('name', e.target.value)}
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-card-foreground">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => handleSettingChange('email', e.target.value)}
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-card-foreground">Phone Number</Label>
                      <Input
                        id="phone"
                        value={settings.phone}
                        onChange={(e) => handleSettingChange('phone', e.target.value)}
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <Label htmlFor="dob" className="text-card-foreground">Date of Birth</Label>
                      <Input
                        id="dob"
                        type="date"
                        value={settings.dateOfBirth}
                        onChange={(e) => handleSettingChange('dateOfBirth', e.target.value)}
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <Bell className="h-5 w-5 text-primary" />
                    <span>Notifications</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your notification preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-card-foreground">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications about your progress</p>
                    </div>
                    <Switch
                      checked={settings.notifications}
                      onCheckedChange={(checked) => handleSettingChange('notifications', checked)}
                    />
                  </div>
                  <Separator className="bg-border/60" />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-card-foreground">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Get updates via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    />
                  </div>
                  <Separator className="bg-border/60" />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-card-foreground">Sound Effects</Label>
                      <p className="text-sm text-muted-foreground">Play sounds for interactions</p>
                    </div>
                    <Switch
                      checked={settings.soundEffects}
                      onCheckedChange={(checked) => handleSettingChange('soundEffects', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <div className="grid gap-6">
              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>Account Security</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your password and security settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                    Change Password
                  </Button>
                  <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                    Enable Two-Factor Authentication
                  </Button>
                  <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                    Download Account Data
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Learning Preferences</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Customize your learning experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-card-foreground">Auto-save Progress</Label>
                      <p className="text-sm text-muted-foreground">Automatically save your learning progress</p>
                    </div>
                    <Switch
                      checked={settings.autoSave}
                      onCheckedChange={(checked) => handleSettingChange('autoSave', checked)}
                    />
                  </div>
                  <Separator className="bg-border/60" />
                  <div>
                    <Label className="text-card-foreground">Current Grade</Label>
                    <p className="text-sm text-muted-foreground mb-2">Select your current academic grade</p>
                    <div className="flex space-x-2">
                      {[9, 10, 11, 12].map((grade) => (
                        <Button
                          key={grade}
                          variant={settings.grade === grade.toString() ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleSettingChange('grade', grade.toString())}
                          className="hover:scale-105 transition-transform duration-300"
                        >
                          Grade {grade}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <div className="grid gap-6">
              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <Palette className="h-5 w-5 text-primary" />
                    <span>Theme Settings</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Customize the appearance of your interface
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-card-foreground mb-4 block">Theme Mode</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {themeOptions.map((option) => (
                        <Button
                          key={option.value}
                          variant={tempAppearance.theme === option.value ? "default" : "outline"}
                          className="flex items-center justify-start space-x-3 h-auto p-4 hover:scale-105 transition-all duration-300 relative"
                          onClick={() => handleThemeChange(option.value as 'light' | 'dark' | 'system')}
                        >
                          <option.icon className="h-5 w-5" />
                          <div className="text-left">
                            <div className="font-medium">{option.name}</div>
                            <div className="text-xs opacity-70">{option.description}</div>
                          </div>
                          {tempAppearance.theme === option.value && (
                            <Check className="h-4 w-4 absolute top-2 right-2" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="bg-border/60" />

                  <div>
                    <Label className="text-card-foreground mb-4 block">Accent Color</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {accentColors.map((color) => (
                        <Button
                          key={color.value}
                          variant={tempAppearance.accentColor === color.value ? "default" : "outline"}
                          className="flex items-center justify-start space-x-3 h-auto p-4 hover:scale-105 transition-all duration-300 relative"
                          onClick={() => handleAccentColorChange(color.value as any)}
                        >
                          <div 
                            className="w-5 h-5 rounded-full" 
                            style={{ backgroundColor: isDark ? color.darkHue : color.hue }}
                          ></div>
                          <div className="text-left flex-1">
                            <div className="font-medium text-sm">{color.name}</div>
                          </div>
                          {tempAppearance.accentColor === color.value && (
                            <Check className="h-4 w-4 absolute top-2 right-2" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="bg-border/60" />

                  <div>
                    <Label className="text-card-foreground mb-4 block">Font Size</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {fontSizeOptions.map((option) => (
                        <Button
                          key={option.value}
                          variant={tempAppearance.fontSize === option.value ? "default" : "outline"}
                          className="flex items-center justify-start space-x-3 h-auto p-4 hover:scale-105 transition-all duration-300 relative"
                          onClick={() => handleFontSizeChange(option.value as 'small' | 'medium' | 'large')}
                        >
                          <div className="text-left">
                            <div className="font-medium">{option.name}</div>
                            <div className="text-xs opacity-70">{option.description}</div>
                          </div>
                          {tempAppearance.fontSize === option.value && (
                            <Check className="h-4 w-4 absolute top-2 right-2" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="bg-border/60" />

                  <div className="p-4 bg-muted/30 rounded-lg border border-border/60">
                    <Label className="text-card-foreground mb-2 block">Live Preview</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your changes are applied instantly for preview. Click "Save Changes" to make them permanent.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-full"></div>
                        <div>
                          <div className="font-medium text-card-foreground">Sample User</div>
                          <div className="text-sm text-muted-foreground">This is how text will appear</div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm">Primary Button</Button>
                        <Button size="sm" variant="outline">Secondary Button</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payment" className="space-y-6">
            <div className="grid gap-6">
              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <span>Subscription Plan</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Manage your subscription and billing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-primary/20 rounded-lg bg-primary/5">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-card-foreground">Premium Plan</h4>
                      <Badge className="bg-primary text-primary-foreground">Active</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Access to all subjects, unlimited practice questions, and AI-powered insights.
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">₹999/month</span>
                      <Button variant="outline" size="sm" className="hover:scale-105 transition-transform duration-300">
                        Change Plan
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                      View Billing History
                    </Button>
                    <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                      Download Invoice
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-card-foreground">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <span>Payment Method</span>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Update your payment information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-border/60 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded"></div>
                        <div>
                          <p className="font-medium text-card-foreground">**** **** **** 1234</p>
                          <p className="text-sm text-muted-foreground">Expires 12/26</p>
                        </div>
                      </div>
                      <Badge variant="secondary">Default</Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                      Add Payment Method
                    </Button>
                    <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
                      Update Card
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}