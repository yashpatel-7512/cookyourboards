import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Sidebar from './Sidebar';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';

interface DashboardProps {
  onGradeSelect: (grade: number) => void;
  onSettingsOpen: () => void;
  onLogout: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
}

export default function Dashboard({ onGradeSelect, onSettingsOpen, onLogout, onContactOpen, onFreeResourcesOpen }: DashboardProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const grades = [
    { 
      grade: 9, 
      title: 'Grade 9', 
      description: 'Foundation concepts and basic problem solving',
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      totalQuestions: 1200
    },
    { 
      grade: 10, 
      title: 'Grade 10', 
      description: 'Board exam preparation with comprehensive coverage',
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
      totalQuestions: 1500
    },
    { 
      grade: 11, 
      title: 'Grade 11', 
      description: 'Advanced concepts and stream specialization',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
      totalQuestions: 1800
    },
    { 
      grade: 12, 
      title: 'Grade 12', 
      description: 'Board exam mastery and competitive prep',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
      totalQuestions: 2000
    }
  ];

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onSettingsOpen={onSettingsOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onDashboardOpen={() => {}} // Already on dashboard
        currentPage="dashboard" 
      />
      
      <main className="flex-1 p-8 ml-64">
        <div className={`mb-8 transition-all duration-800 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Welcome to CookYourBoards</h1>
          <p className="text-muted-foreground">Choose your grade to start your learning journey</p>
        </div>

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}>
          {[
            { title: 'Total Questions', value: '6,500+', description: 'Across all grades', icon: BookOpen },
            { title: 'Active Students', value: '10,000+', description: 'Learning with us', icon: Users },
            { title: 'Success Rate', value: '94%', description: 'Board exam success', icon: Award },
            { title: 'Improvement', value: '+25%', description: 'Average score boost', icon: TrendingUp }
          ].map((stat, index) => (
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

        {/* Grade Selection */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-1200 ${isVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0'}`}>
          {grades.map((gradeData, index) => (
            <Card 
              key={gradeData.grade} 
              className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer border-border/60 bg-card/95 group"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-card-foreground group-hover:text-primary transition-colors duration-300">{gradeData.title}</CardTitle>
                    <CardDescription className="mt-2 text-muted-foreground">
                      {gradeData.description}
                    </CardDescription>
                  </div>
                  <div className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors duration-300">
                    {gradeData.grade}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2 text-card-foreground">Subjects:</p>
                    <div className="flex flex-wrap gap-2">
                      {gradeData.subjects.map((subject) => (
                        <span 
                          key={subject}
                          className="px-2 py-1 bg-muted rounded-md text-sm text-muted-foreground border border-border/40"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {gradeData.totalQuestions} Questions Available
                    </span>
                    <Button 
                      onClick={() => onGradeSelect(gradeData.grade)}
                      className="group-hover:scale-105 transition-transform duration-300"
                    >
                      Start Learning
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}