import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  BookOpen, 
  FileText, 
  ClipboardList, 
  Download,
  Eye,
  Star,
  Calendar,
  Users,
  TrendingUp
} from 'lucide-react';

interface FreeResourcesPageProps {
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onSettingsOpen?: () => void;
}

interface Resource {
  id: string;
  title: string;
  description: string;
  subject: string;
  grade: number;
  downloadCount: number;
  rating: number;
  size: string;
  lastUpdated: string;
  type: 'notes' | 'pyq' | 'sample';
}

export default function FreeResourcesPage({ onBack, onLogout, onDashboardOpen, onContactOpen, onSettingsOpen }: FreeResourcesPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('notes');
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mock data for resources
  const resources: Resource[] = [
    // Notes
    { id: '1', title: 'Chemical Reactions and Equations', description: 'Comprehensive notes covering all types of chemical reactions', subject: 'Chemistry', grade: 10, downloadCount: 1250, rating: 4.8, size: '2.3 MB', lastUpdated: '2024-01-15', type: 'notes' },
    { id: '2', title: 'Real Numbers', description: 'Complete chapter notes with solved examples', subject: 'Mathematics', grade: 10, downloadCount: 980, rating: 4.7, size: '1.8 MB', lastUpdated: '2024-01-12', type: 'notes' },
    { id: '3', title: 'Light - Reflection and Refraction', description: 'Detailed notes with diagrams and ray diagrams', subject: 'Physics', grade: 10, downloadCount: 1100, rating: 4.9, size: '3.1 MB', lastUpdated: '2024-01-18', type: 'notes' },
    { id: '4', title: 'Life Processes', description: 'Complete biology notes on respiration, nutrition, and more', subject: 'Biology', grade: 10, downloadCount: 890, rating: 4.6, size: '2.7 MB', lastUpdated: '2024-01-10', type: 'notes' },
    { id: '5', title: 'The Rise of Nationalism in Europe', description: 'Historical overview with important dates and events', subject: 'History', grade: 10, downloadCount: 670, rating: 4.5, size: '1.9 MB', lastUpdated: '2024-01-14', type: 'notes' },
    
    // Previous Year Questions
    { id: '6', title: 'CBSE Mathematics PYQ 2023', description: 'Previous year question paper with solutions', subject: 'Mathematics', grade: 10, downloadCount: 2100, rating: 4.9, size: '1.2 MB', lastUpdated: '2023-12-20', type: 'pyq' },
    { id: '7', title: 'CBSE Science PYQ 2023', description: 'Complete question paper with detailed answers', subject: 'Science', grade: 10, downloadCount: 1890, rating: 4.8, size: '1.5 MB', lastUpdated: '2023-12-22', type: 'pyq' },
    { id: '8', title: 'CBSE English PYQ 2023', description: 'Literature and language sections with solutions', subject: 'English', grade: 10, downloadCount: 1560, rating: 4.7, size: '1.1 MB', lastUpdated: '2023-12-18', type: 'pyq' },
    { id: '9', title: 'CBSE Social Science PYQ 2023', description: 'History, Geography, Economics, and Political Science', subject: 'Social Studies', grade: 10, downloadCount: 1340, rating: 4.6, size: '1.8 MB', lastUpdated: '2023-12-25', type: 'pyq' },
    { id: '10', title: 'CBSE Mathematics PYQ 2022', description: 'Previous year question paper with step-by-step solutions', subject: 'Mathematics', grade: 10, downloadCount: 1780, rating: 4.8, size: '1.3 MB', lastUpdated: '2023-11-15', type: 'pyq' },
    
    // Sample Papers
    { id: '11', title: 'Mathematics Sample Paper 2024', description: 'Latest pattern sample paper for board preparation', subject: 'Mathematics', grade: 10, downloadCount: 3200, rating: 4.9, size: '1.0 MB', lastUpdated: '2024-01-20', type: 'sample' },
    { id: '12', title: 'Science Sample Paper 2024', description: 'Comprehensive sample paper covering all chapters', subject: 'Science', grade: 10, downloadCount: 2890, rating: 4.8, size: '1.2 MB', lastUpdated: '2024-01-22', type: 'sample' },
    { id: '13', title: 'English Sample Paper 2024', description: 'Reading, writing, and literature sections included', subject: 'English', grade: 10, downloadCount: 2340, rating: 4.7, size: '0.9 MB', lastUpdated: '2024-01-19', type: 'sample' },
    { id: '14', title: 'Social Science Sample Paper 2024', description: 'All four subjects in one comprehensive paper', subject: 'Social Studies', grade: 10, downloadCount: 2100, rating: 4.6, size: '1.4 MB', lastUpdated: '2024-01-21', type: 'sample' },
    { id: '15', title: 'Hindi Sample Paper 2024', description: 'Complete Hindi course A sample paper', subject: 'Hindi', grade: 10, downloadCount: 1890, rating: 4.5, size: '1.1 MB', lastUpdated: '2024-01-17', type: 'sample' }
  ];

  const getResourcesByType = (type: string) => {
    let filtered = resources.filter(resource => resource.type === type);
    if (selectedGrade) {
      filtered = filtered.filter(resource => resource.grade === selectedGrade);
    }
    return filtered;
  };

  const getTabIcon = (type: string) => {
    switch(type) {
      case 'notes': return BookOpen;
      case 'pyq': return ClipboardList;
      case 'sample': return FileText;
      default: return BookOpen;
    }
  };

  const getTabTitle = (type: string) => {
    switch(type) {
      case 'notes': return 'Study Notes';
      case 'pyq': return 'Previous Year Questions';
      case 'sample': return 'Sample Papers';
      default: return 'Resources';
    }
  };

  const getSubjectColor = (subject: string) => {
    const colors = {
      'Mathematics': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800',
      'Science': 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800',
      'Physics': 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800',
      'Chemistry': 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800',
      'Biology': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800',
      'English': 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-800',
      'History': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800',
      'Geography': 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/30 dark:text-teal-300 dark:border-teal-800',
      'Social Studies': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/30 dark:text-indigo-300 dark:border-indigo-800',
      'Hindi': 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800'
    };
    return colors[subject as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950/30 dark:text-gray-300 dark:border-gray-800';
  };

  const ResourceCard = ({ resource }: { resource: Resource }) => (
    <Card className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-border/60 bg-card/95 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg text-card-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
              {resource.title}
            </CardTitle>
            <CardDescription className="mt-2 text-muted-foreground line-clamp-2">
              {resource.description}
            </CardDescription>
          </div>
          <Badge className={`ml-2 ${getSubjectColor(resource.subject)}`}>
            {resource.subject}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <Users className="h-3 w-3" />
                <span>{resource.downloadCount.toLocaleString()}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span>{resource.rating}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Grade {resource.grade}</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Size: {resource.size}</span>
            <span>Updated: {new Date(resource.lastUpdated).toLocaleDateString()}</span>
          </div>
          
          <div className="flex space-x-2">
            <Button size="sm" variant="outline" className="flex-1 hover:scale-105 transition-transform duration-300">
              <Eye className="h-3 w-3 mr-1" />
              Preview
            </Button>
            <Button size="sm" className="flex-1 hover:scale-105 transition-transform duration-300">
              <Download className="h-3 w-3 mr-1" />
              Download
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={() => {}}
        onSettingsOpen={onSettingsOpen}
        currentPage="free-resources" 
      />
      
      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <div className={`flex items-center justify-between mb-8 transition-all duration-800 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-colors duration-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Free Resources</h1>
              <p className="text-muted-foreground">Access high-quality study materials for free</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}>
          {[
            { title: 'Study Notes', value: resources.filter(r => r.type === 'notes').length, description: 'Comprehensive notes', icon: BookOpen },
            { title: 'Previous Papers', value: resources.filter(r => r.type === 'pyq').length, description: 'Past year questions', icon: ClipboardList },
            { title: 'Sample Papers', value: resources.filter(r => r.type === 'sample').length, description: 'Practice papers', icon: FileText },
            { title: 'Total Downloads', value: '50K+', description: 'Resources downloaded', icon: TrendingUp }
          ].map((stat) => (
            <Card key={stat.title} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/60 bg-card/95">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Grade Filter */}
        <div className={`mb-6 transition-all duration-1200 ${isVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0'}`}>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-foreground">Filter by Grade:</span>
            <div className="flex space-x-2">
              <Button
                variant={selectedGrade === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGrade(null)}
                className="hover:scale-105 transition-transform duration-300"
              >
                All Grades
              </Button>
              {[9, 10, 11, 12].map((grade) => (
                <Button
                  key={grade}
                  variant={selectedGrade === grade ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedGrade(grade)}
                  className="hover:scale-105 transition-transform duration-300"
                >
                  Grade {grade}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Resources Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/60">
            {['notes', 'pyq', 'sample'].map((type) => {
              const Icon = getTabIcon(type);
              return (
                <TabsTrigger 
                  key={type} 
                  value={type} 
                  className="flex items-center space-x-2 transition-all duration-200"
                >
                  <Icon className="h-4 w-4" />
                  <span>{getTabTitle(type)}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {['notes', 'pyq', 'sample'].map((type) => (
            <TabsContent key={type} value={type} className="space-y-6">
              <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1400 ${isVisible ? 'animate-fade-in-up animate-delay-600' : 'opacity-0'}`}>
                {getResourcesByType(type).map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
              
              {getResourcesByType(type).length === 0 && (
                <div className="text-center py-12">
                  <div className="text-muted-foreground">
                    <div className="text-4xl mb-4">📚</div>
                    <p className="text-lg">No resources found</p>
                    <p className="text-sm">
                      {selectedGrade 
                        ? `No ${getTabTitle(type).toLowerCase()} available for Grade ${selectedGrade}`
                        : `No ${getTabTitle(type).toLowerCase()} available`
                      }
                    </p>
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}