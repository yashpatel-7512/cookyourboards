import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  PlayCircle, 
  BookOpen, 
  PenTool, 
  Clock, 
  Target,
  TrendingUp,
  Award
} from 'lucide-react';

interface GradePageProps {
  grade: number;
  onBack: () => void;
  onSubjectSelect: (subject: string) => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
  onExamSpecialOpen?: (subject: string) => void;
  onMockTestOpen?: (subject: string) => void;
}

export default function GradePage({ 
  grade, 
  onBack, 
  onSubjectSelect, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen,
  onExamSpecialOpen,
  onMockTestOpen
}: GradePageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const subjects = {
    9: ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Economics', 'Political Science'],
    10: ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Economics', 'Political Science'],
    11: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
    12: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English']
  }[grade] || [];

  const mockProgress = {
    completed: Math.floor(Math.random() * 50) + 20,
    total: 100,
    streak: Math.floor(Math.random() * 15) + 1,
    accuracy: Math.floor(Math.random() * 20) + 75
  };

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={onSettingsOpen}
        currentPage="grade"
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
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Grade {grade}</h1>
              <p className="text-muted-foreground">Master your board exam preparation</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            Grade {grade}
          </Badge>
        </div>

        {/* Progress Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}>
          {[
            { title: 'Progress', value: `${mockProgress.completed}%`, description: `${mockProgress.completed} of ${mockProgress.total} topics completed`, icon: TrendingUp },
            { title: 'Streak', value: `${mockProgress.streak} days`, description: 'Keep it up!', icon: Award },
            { title: 'Accuracy', value: `${mockProgress.accuracy}%`, description: 'Average score', icon: Target },
            { title: 'Time Spent', value: '2.5h', description: 'This week', icon: Clock }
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

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/60">
            <TabsTrigger value="overview" className="transition-all duration-200">Overview</TabsTrigger>
            <TabsTrigger value="exam-special" className="transition-all duration-200">Exam Special</TabsTrigger>
            <TabsTrigger value="mcq" className="transition-all duration-200">MCQ Practice</TabsTrigger>
            <TabsTrigger value="subjective" className="transition-all duration-200">Subjective</TabsTrigger>
            <TabsTrigger value="mock-tests" className="transition-all duration-200">Mock Tests</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1200 ${isVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0'}`}>
              {subjects.map((subject, index) => (
                <Card key={subject} className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-border/60 bg-card/95 group">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <span className="text-card-foreground group-hover:text-primary transition-colors duration-300">{subject}</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Comprehensive coverage with AI-powered practice
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">Progress</span>
                        <span className="text-primary font-medium">{Math.floor(Math.random() * 40) + 30}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.floor(Math.random() * 40) + 30}%` }}
                        ></div>
                      </div>
                      <Button 
                        className="w-full group-hover:scale-105 transition-transform duration-300" 
                        size="sm"
                        onClick={() => onSubjectSelect(subject)}
                      >
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Continue Learning
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="exam-special" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
                <Award className="h-6 w-6 text-primary" />
                Exam Special Practice
              </h2>
              <p className="text-muted-foreground">Create custom practice sessions by selecting multiple chapters</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject, index) => (
                <Card key={subject} className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-border/60 bg-gradient-to-br from-primary/5 to-accent/5 group">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-card-foreground group-hover:text-primary transition-colors duration-300">{subject}</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Select chapters for targeted exam preparation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">Custom Quizzes</span>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">Special</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Choose from MCQ, Subjective, Case-based, or Comprehensive tests
                      </div>
                      <Button 
                        className="w-full group-hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-primary to-accent" 
                        size="sm"
                        onClick={() => onExamSpecialOpen && onExamSpecialOpen(subject)}
                      >
                        <Award className="h-4 w-4 mr-2" />
                        Create Custom Quiz
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mcq" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subjects.map((subject) => (
                <Card key={subject} className="hover:shadow-lg transition-all duration-300 border-border/60 bg-card/95">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-primary" />
                      <span className="text-card-foreground">{subject} MCQs</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {Math.floor(Math.random() * 200) + 100} questions available
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">Difficulty: Mixed</span>
                        <Badge variant="outline">New</Badge>
                      </div>
                      <Button 
                        className="w-full hover:scale-105 transition-transform duration-300"
                        onClick={() => onSubjectSelect(subject)}
                      >
                        Start MCQ Practice
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="subjective" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subjects.map((subject) => (
                <Card key={subject} className="hover:shadow-lg transition-all duration-300 border-border/60 bg-card/95">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PenTool className="h-5 w-5 text-primary" />
                      <span className="text-card-foreground">{subject} Subjective</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Long answer questions with AI evaluation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">Questions: {Math.floor(Math.random() * 50) + 25}</span>
                        <Badge variant="secondary">AI Checked</Badge>
                      </div>
                      <Button 
                        className="w-full hover:scale-105 transition-transform duration-300"
                        onClick={() => onSubjectSelect(subject)}
                      >
                        Practice Writing
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mock-tests" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Mock Tests
              </h2>
              <p className="text-muted-foreground">Simulate real exam conditions with comprehensive mock tests</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject, index) => (
                <Card key={subject} className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-border/60 bg-gradient-to-br from-accent/5 to-primary/5 group">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-primary" />
                      <span className="text-card-foreground group-hover:text-primary transition-colors duration-300">{subject} Mock Tests</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Complete board exam simulation with timer
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground">Test Types</span>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">3 Available</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Full Syllabus, Chapter-wise, and Quick Assessment tests
                      </div>
                      <Button 
                        className="w-full group-hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-primary to-accent" 
                        size="sm"
                        onClick={() => onMockTestOpen && onMockTestOpen(subject)}
                      >
                        <Target className="h-4 w-4 mr-2" />
                        Start Mock Tests
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}