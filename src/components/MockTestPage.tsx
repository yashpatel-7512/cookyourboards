import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  PlayCircle, 
  Clock, 
  Target,
  Award,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Timer,
  FileText,
  Brain,
  TrendingUp
} from 'lucide-react';

interface MockTestPageProps {
  grade: number;
  subject: string;
  onBack: () => void;
  onQuizStart: (type: string, chapters: string[]) => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
}

export default function MockTestPage({ 
  grade, 
  subject,
  onBack, 
  onQuizStart,
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen
}: MockTestPageProps) {
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedTestType, setSelectedTestType] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('full-syllabus');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mock chapter data based on subject and grade
  const getChapters = (subject: string, grade: number) => {
    const chapterMap: { [key: string]: { [key: number]: string[] } } = {
      'Mathematics': {
        9: ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations', 'Quadrilaterals', 'Areas of Parallelograms', 'Triangles', 'Circles', 'Constructions', 'Heron\'s Formula', 'Surface Areas and Volumes', 'Statistics', 'Probability'],
        10: ['Real Numbers', 'Polynomials', 'Pair of Linear Equations', 'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry', 'Trigonometry', 'Heights and Distances', 'Circles', 'Areas Related to Circles', 'Surface Areas and Volumes', 'Statistics', 'Probability'],
        11: ['Sets', 'Relations and Functions', 'Trigonometric Functions', 'Complex Numbers', 'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series', 'Straight Lines', 'Conic Sections', 'Statistics', 'Probability'],
        12: ['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability', 'Applications of Derivatives', 'Integrals', 'Applications of Integrals', 'Differential Equations', 'Vector Algebra', 'Three Dimensional Geometry', 'Probability']
      },
      'Science': {
        9: ['Matter in Our Surroundings', 'Atoms and Molecules', 'Structure of Atom', 'Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound', 'Life Processes', 'Control and Coordination', 'Heredity and Evolution', 'Natural Resources'],
        10: ['Light', 'Human Eye', 'Electricity', 'Magnetic Effects', 'Sources of Energy', 'Life Processes', 'Control and Coordination', 'Reproduction', 'Heredity and Evolution', 'Management of Natural Resources']
      },
      'Physics': {
        11: ['Physical World', 'Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'Systems of Particles', 'Gravitation', 'Mechanical Properties', 'Thermal Properties', 'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves'],
        12: ['Electric Charges and Fields', 'Electrostatic Potential', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics', 'Wave Optics', 'Dual Nature of Radiation', 'Atoms', 'Nuclei', 'Semiconductor Electronics']
      },
      'Chemistry': {
        11: ['Some Basic Concepts', 'Structure of Atom', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 'The s-Block Elements', 'The p-Block Elements', 'Organic Chemistry', 'Hydrocarbons', 'Environmental Chemistry'],
        12: ['The Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles', 'The p-Block Elements', 'The d and f Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones', 'Carboxylic Acids', 'Amines', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life']
      }
    };

    return chapterMap[subject]?.[grade] || ['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5'];
  };

  const chapters = getChapters(subject, grade);

  const handleChapterSelect = (chapter: string) => {
    setSelectedChapters(prev => 
      prev.includes(chapter) 
        ? prev.filter(c => c !== chapter)
        : [...prev, chapter]
    );
  };

  const handleSelectAll = () => {
    setSelectedChapters(selectedChapters.length === chapters.length ? [] : chapters);
  };

  const handleStartTest = (testType: string) => {
    if (testType === 'full-syllabus') {
      onQuizStart('Mock Test - Full Syllabus', chapters);
    } else if (testType === 'chapter-wise' && selectedChapters.length > 0) {
      onQuizStart('Mock Test - Chapter Wise', selectedChapters);
    } else if (testType === 'quick-assessment') {
      // Select random 3-5 chapters for quick assessment
      const randomChapters = chapters.slice(0, Math.min(5, chapters.length));
      onQuizStart('Mock Test - Quick Assessment', randomChapters);
    }
  };

  const mockTestTypes = [
    {
      id: 'full-syllabus',
      title: 'Full Syllabus Mock Test',
      description: '3 hours • Complete board exam simulation',
      duration: '180 mins',
      questions: '100 questions',
      difficulty: 'Board Level',
      icon: Award,
      color: 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20'
    },
    {
      id: 'chapter-wise',
      title: 'Chapter-wise Mock Test',
      description: '1-2 hours • Focus on selected chapters',
      duration: '60-120 mins',
      questions: '50-80 questions',
      difficulty: 'Moderate',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20'
    },
    {
      id: 'quick-assessment',
      title: 'Quick Assessment',
      description: '30 minutes • Mixed topics rapid test',
      duration: '30 mins',
      questions: '25 questions',
      difficulty: 'Mixed',
      icon: Timer,
      color: 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={onSettingsOpen}
        currentPage="mock-test"
      />
      
      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <div className={`flex items-center justify-between mb-8 transition-all duration-800 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-colors duration-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Grade {grade}
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Mock Tests - {subject}
              </h1>
              <p className="text-muted-foreground">Simulate real exam conditions with comprehensive tests</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              Grade {grade}
            </Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">
              {subject}
            </Badge>
          </div>
        </div>

        {/* Mock Test Stats */}
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}>
          {[
            { title: 'Tests Taken', value: '12', description: 'This month', icon: Target },
            { title: 'Best Score', value: '87%', description: 'Personal best', icon: TrendingUp },
            { title: 'Avg Time', value: '2.5h', description: 'Per test', icon: Clock },
            { title: 'Improvement', value: '+15%', description: 'Last 30 days', icon: CheckCircle }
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

        {/* Mock Test Options */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/60">
            <TabsTrigger value="full-syllabus" className="transition-all duration-200">Full Syllabus</TabsTrigger>
            <TabsTrigger value="chapter-wise" className="transition-all duration-200">Chapter-wise</TabsTrigger>
            <TabsTrigger value="quick-assessment" className="transition-all duration-200">Quick Test</TabsTrigger>
            <TabsTrigger value="previous-tests" className="transition-all duration-200">Previous Tests</TabsTrigger>
          </TabsList>

          <TabsContent value="full-syllabus" className="space-y-6">
            <Card className={`${mockTestTypes[0].color} hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  {React.createElement(mockTestTypes[0].icon, { className: "h-6 w-6 text-primary" })}
                  <span className="text-card-foreground">{mockTestTypes[0].title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {mockTestTypes[0].description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[0].duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <FileText className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[0].questions}</div>
                    <div className="text-xs text-muted-foreground">Questions</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Brain className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[0].difficulty}</div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  This test covers all chapters from the complete {subject} syllabus for Grade {grade}. 
                  It simulates the actual board exam pattern with mixed question types including MCQs, 
                  subjective questions, and case-based problems.
                </div>
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-primary to-accent hover:scale-105 transition-transform duration-300"
                  onClick={() => handleStartTest('full-syllabus')}
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Start Full Syllabus Test
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chapter-wise" className="space-y-6">
            <Card className={`${mockTestTypes[1].color} hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  {React.createElement(mockTestTypes[1].icon, { className: "h-6 w-6 text-blue-600" })}
                  <span className="text-card-foreground">{mockTestTypes[1].title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {mockTestTypes[1].description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[1].duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[1].questions}</div>
                    <div className="text-xs text-muted-foreground">Questions</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Brain className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[1].difficulty}</div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                  </div>
                </div>

                {/* Chapter Selection */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-card-foreground">Select Chapters</h3>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleSelectAll}
                      className="text-xs"
                    >
                      {selectedChapters.length === chapters.length ? 'Deselect All' : 'Select All'}
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                    {chapters.map((chapter) => (
                      <div 
                        key={chapter}
                        className="flex items-center space-x-3 p-3 rounded-lg border border-border/60 hover:bg-accent/50 transition-colors duration-200"
                      >
                        <Checkbox
                          id={chapter}
                          checked={selectedChapters.includes(chapter)}
                          onCheckedChange={() => handleChapterSelect(chapter)}
                        />
                        <label 
                          htmlFor={chapter}
                          className="text-sm font-medium cursor-pointer flex-1"
                        >
                          {chapter}
                        </label>
                      </div>
                    ))}
                  </div>
                  {selectedChapters.length > 0 && (
                    <div className="text-sm text-muted-foreground">
                      Selected {selectedChapters.length} of {chapters.length} chapters
                    </div>
                  )}
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:scale-105 transition-transform duration-300"
                  onClick={() => handleStartTest('chapter-wise')}
                  disabled={selectedChapters.length === 0}
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Start Chapter-wise Test ({selectedChapters.length} chapters)
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quick-assessment" className="space-y-6">
            <Card className={`${mockTestTypes[2].color} hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  {React.createElement(mockTestTypes[2].icon, { className: "h-6 w-6 text-green-600" })}
                  <span className="text-card-foreground">{mockTestTypes[2].title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {mockTestTypes[2].description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Clock className="h-5 w-5 text-green-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[2].duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <FileText className="h-5 w-5 text-green-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[2].questions}</div>
                    <div className="text-xs text-muted-foreground">Questions</div>
                  </div>
                  <div className="text-center p-3 bg-background/50 rounded-lg">
                    <Brain className="h-5 w-5 text-green-600 mx-auto mb-1" />
                    <div className="font-medium">{mockTestTypes[2].difficulty}</div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Perfect for daily practice! This quick assessment covers mixed topics from multiple chapters. 
                  Great for reviewing concepts and maintaining exam readiness without time commitment.
                </div>
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:scale-105 transition-transform duration-300"
                  onClick={() => handleStartTest('quick-assessment')}
                >
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Start Quick Assessment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="previous-tests" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Previous Mock Tests</h2>
              <p className="text-muted-foreground">Review your performance and retake tests</p>
            </div>
            
            <div className="space-y-4">
              {[
                { date: '2024-01-15', type: 'Full Syllabus', score: '87%', duration: '2h 45m', status: 'completed' },
                { date: '2024-01-12', type: 'Chapter-wise (5 chapters)', score: '92%', duration: '1h 30m', status: 'completed' },
                { date: '2024-01-10', type: 'Quick Assessment', score: '78%', duration: '28m', status: 'completed' },
                { date: '2024-01-08', type: 'Full Syllabus', score: '82%', duration: '2h 55m', status: 'completed' },
                { date: '2024-01-05', type: 'Chapter-wise (3 chapters)', score: '88%', duration: '1h 15m', status: 'completed' }
              ].map((test, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 border-border/60 bg-card/95">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          {test.type.includes('Full') ? (
                            <Award className="h-5 w-5 text-primary" />
                          ) : test.type.includes('Chapter') ? (
                            <BookOpen className="h-5 w-5 text-blue-600" />
                          ) : (
                            <Timer className="h-5 w-5 text-green-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-card-foreground">{test.type}</div>
                          <div className="text-sm text-muted-foreground">{test.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="font-bold text-primary">{test.score}</div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{test.duration}</div>
                          <div className="text-xs text-muted-foreground">Duration</div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            View Report
                          </Button>
                          <Button variant="ghost" size="sm">
                            Retake
                          </Button>
                        </div>
                      </div>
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