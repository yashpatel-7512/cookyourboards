import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  BookOpen, 
  Target, 
  PenTool, 
  FileText, 
  TestTube,
  Star,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface ExamSpecialPageProps {
  grade: number;
  subject: string;
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
  onQuizStart?: (type: string, chapters: string[]) => void;
}

export default function ExamSpecialPage({ 
  grade, 
  subject, 
  onBack, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen,
  onQuizStart
}: ExamSpecialPageProps) {
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);

  // Mock chapter data based on subject and grade
  const getChapters = (subject: string, grade: number) => {
    const chapterData: Record<string, Record<number, string[]>> = {
      Mathematics: {
        9: ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations', 'Introduction to Euclid\'s Geometry', 'Lines and Angles', 'Triangles', 'Quadrilaterals', 'Areas of Parallelograms', 'Circles', 'Constructions', 'Heron\'s Formula', 'Surface Areas and Volumes', 'Statistics', 'Probability'],
        10: ['Real Numbers', 'Polynomials', 'Linear Equations in Two Variables', 'Quadratic Equations', 'Arithmetic Progressions', 'Triangles', 'Coordinate Geometry', 'Introduction to Trigonometry', 'Applications of Trigonometry', 'Circles', 'Areas Related to Circles', 'Surface Areas and Volumes', 'Statistics', 'Probability'],
        11: ['Sets', 'Relations and Functions', 'Trigonometric Functions', 'Principle of Mathematical Induction', 'Complex Numbers', 'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series', 'Straight Lines', 'Conic Sections', 'Introduction to 3D Geometry', 'Limits and Derivatives', 'Mathematical Reasoning', 'Statistics', 'Probability'],
        12: ['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability', 'Applications of Derivatives', 'Integrals', 'Applications of Integrals', 'Differential Equations', 'Vector Algebra', '3D Geometry', 'Linear Programming', 'Probability']
      },
      Science: {
        9: ['Matter in Our Surroundings', 'Is Matter Around Us Pure', 'Atoms and Molecules', 'Structure of the Atom', 'The Fundamental Unit of Life', 'Tissues', 'Diversity in Living Organisms', 'Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound', 'Why Do We Fall Ill', 'Natural Resources', 'Improvement in Food Resources'],
        10: ['Light', 'Human Eye and Colourful World', 'Electricity', 'Magnetic Effects of Electric Current', 'Sources of Energy', 'Management of Natural Resources', 'Chemical Reactions and Equations', 'Acids, Bases and Salts', 'Metals and Non-metals', 'Carbon and its Compounds', 'Life Processes', 'Control and Coordination', 'How Do Organisms Reproduce', 'Heredity and Evolution', 'Our Environment']
      },
      Physics: {
        11: ['Physical World', 'Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves'],
        12: ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics', 'Wave Optics', 'Dual Nature of Radiation', 'Atoms', 'Nuclei', 'Semiconductor Electronics']
      },
      Chemistry: {
        11: ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 's-Block Elements', 'p-Block Elements', 'Organic Chemistry', 'Hydrocarbons', 'Environmental Chemistry'],
        12: ['Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles of Metallurgy', 'p-Block Elements', 'd and f Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones', 'Carboxylic Acids', 'Amines', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life']
      },
      Biology: {
        11: ['The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom', 'Morphology of Flowering Plants', 'Anatomy of Flowering Plants', 'Structural Organisation in Animals', 'Cell: The Unit of Life', 'Biomolecules', 'Cell Cycle and Division', 'Transport in Plants', 'Mineral Nutrition', 'Photosynthesis', 'Respiration in Plants', 'Plant Growth and Development', 'Digestion and Absorption', 'Breathing and Exchange of Gases', 'Body Fluids and Circulation', 'Excretory Products', 'Locomotion and Movement', 'Neural Control', 'Chemical Coordination'],
        12: ['Reproduction in Organisms', 'Sexual Reproduction in Plants', 'Human Reproduction', 'Reproductive Health', 'Principles of Inheritance', 'Molecular Basis of Inheritance', 'Evolution', 'Human Health and Disease', 'Strategies for Enhancement', 'Microbes in Human Welfare', 'Biotechnology Principles', 'Biotechnology Applications', 'Organisms and Populations', 'Ecosystem', 'Biodiversity and Conservation', 'Environmental Issues']
      },
      English: {
        9: ['The Fun They Had', 'The Sound of Music', 'The Little Girl', 'A Truly Beautiful Mind', 'The Snake and the Mirror', 'My Childhood', 'Packing', 'Reach for the Top', 'The Bond of Love', 'Kathmandu', 'If I Were You'],
        10: ['A Letter to God', 'Nelson Mandela', 'Two Stories about Flying', 'From the Diary of Anne Frank', 'Glimpses of India', 'Mijbil the Otter', 'Madam Rides the Bus', 'The Sermon at Benares', 'The Proposal'],
        11: ['The Portrait of a Lady', 'We\'re Not Afraid to Die', 'Discovering Tut', 'The Laburnum Top', 'The Voice of the Rain', 'Childhood', 'The Adventure', 'Silk Road', 'Father to Son'],
        12: ['The Last Lesson', 'Lost Spring', 'Deep Water', 'The Rattrap', 'Indigo', 'Poets and Pancakes', 'The Interview', 'Going Places', 'My Mother at Sixty-six', 'Keeping Quiet', 'A Thing of Beauty', 'A Roadside Stand', 'Aunt Jennifer\'s Tigers']
      },
      History: {
        9: ['The French Revolution', 'Socialism in Europe', 'Nazism and the Rise of Hitler', 'Forest Society', 'Pastoralists in the Modern World'],
        10: ['The Rise of Nationalism in Europe', 'Nationalism in India', 'The Making of a Global World', 'The Age of Industrialisation', 'Print Culture']
      },
      Geography: {
        9: ['India - Size and Location', 'Physical Features of India', 'Drainage', 'Climate', 'Natural Vegetation', 'Population'],
        10: ['Resources and Development', 'Forest and Wildlife', 'Water Resources', 'Agriculture', 'Minerals and Energy Resources', 'Manufacturing Industries', 'Lifelines of National Economy']
      },
      Economics: {
        9: ['The Story of Village Palampur', 'People as Resource', 'Poverty as a Challenge', 'Food Security in India'],
        10: ['Development', 'Sectors of the Indian Economy', 'Money and Credit', 'Globalisation and the Indian Economy']
      },
      'Political Science': {
        9: ['What is Democracy?', 'Constitutional Design', 'Electoral Politics', 'Working of Institutions', 'Democratic Rights'],
        10: ['Power Sharing', 'Federalism', 'Democracy and Diversity', 'Gender, Religion and Caste', 'Popular Struggles', 'Political Parties', 'Outcomes of Democracy', 'Challenges to Democracy']
      }
    };

    return chapterData[subject]?.[grade] || ['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5'];
  };

  const chapters = getChapters(subject, grade);

  const handleChapterToggle = (chapter: string) => {
    setSelectedChapters(prev => 
      prev.includes(chapter) 
        ? prev.filter(c => c !== chapter)
        : [...prev, chapter]
    );
  };

  const handleSelectAll = () => {
    if (selectedChapters.length === chapters.length) {
      setSelectedChapters([]);
    } else {
      setSelectedChapters(chapters);
    }
  };

  const handleQuizStart = (type: string) => {
    if (selectedChapters.length === 0) return;
    if (onQuizStart) {
      onQuizStart(type, selectedChapters);
    }
  };

  const learningOptions = [
    {
      type: 'MCQ',
      icon: Target,
      color: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800',
      hoverColor: 'hover:bg-blue-100 dark:hover:bg-blue-900/40',
      description: 'Mixed MCQ questions',
      questionCount: `${selectedChapters.length * 3}-${selectedChapters.length * 5} questions`
    },
    {
      type: 'Subjective',
      icon: PenTool,
      color: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800',
      hoverColor: 'hover:bg-green-100 dark:hover:bg-green-900/40',
      description: 'Mixed subjective questions',
      questionCount: `${selectedChapters.length * 2}-${selectedChapters.length * 3} questions`
    },
    {
      type: 'Case Based',
      icon: FileText,
      color: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800',
      hoverColor: 'hover:bg-purple-100 dark:hover:bg-purple-900/40',
      description: 'Mixed case studies',
      questionCount: `${Math.ceil(selectedChapters.length / 2)}-${selectedChapters.length} cases`
    },
    {
      type: 'Comprehensive Test',
      icon: TestTube,
      color: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-800',
      hoverColor: 'hover:bg-orange-100 dark:hover:bg-orange-900/40',
      description: 'All formats combined',
      questionCount: 'Complete assessment'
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
        currentPage="exam-special"
      />
      
      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-colors duration-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Grade {grade}
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-2">
                <Star className="h-8 w-8 text-primary" />
                Exam Special
              </h1>
              <p className="text-muted-foreground">{subject} • Grade {grade} • Custom practice sessions</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {selectedChapters.length} / {chapters.length} Selected
          </Badge>
        </div>

        {/* Instructions */}
        <Card className="border-border/60 bg-card/95 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-primary" />
              How it works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Select the chapters you want to practice and choose your preferred question format. 
              The Exam Special creates custom practice sessions with questions from your selected chapters, 
              perfect for targeted revision and exam preparation.
            </p>
          </CardContent>
        </Card>

        {/* Chapter Selection */}
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Select Chapters</h2>
            <Button 
              variant="outline" 
              onClick={handleSelectAll}
              className="flex items-center gap-2"
            >
              <CheckCircle className="h-4 w-4" />
              {selectedChapters.length === chapters.length ? 'Deselect All' : 'Select All'}
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((chapter, index) => (
              <Card 
                key={index} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  selectedChapters.includes(chapter) 
                    ? 'border-primary bg-primary/5 fire-outline' 
                    : 'border-border/60 bg-card/95 hover:border-primary/50'
                }`}
                onClick={() => handleChapterToggle(chapter)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      checked={selectedChapters.includes(chapter)}
                      onChange={() => handleChapterToggle(chapter)}
                      className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-card-foreground">{chapter}</h3>
                          <p className="text-sm text-muted-foreground">Chapter {index + 1}</p>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {selectedChapters.includes(chapter) && (
                            <CheckCircle className="h-4 w-4 text-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Practice Options */}
        {selectedChapters.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Start Practice</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {learningOptions.map((option) => (
                <Card 
                  key={option.type}
                  className="hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border-border/60 bg-card/95"
                >
                  <CardHeader className="text-center">
                    <option.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle className="text-lg">{option.type}</CardTitle>
                    <CardDescription>{option.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="text-center">
                    <div className="mb-4">
                      <Badge variant="outline" className="text-xs">
                        {option.questionCount}
                      </Badge>
                    </div>
                    <Button
                      onClick={() => handleQuizStart(option.type)}
                      className={`w-full ${option.color} ${option.hoverColor} transition-all duration-300 hover:scale-105`}
                      variant="outline"
                    >
                      Start {option.type}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-border/60 bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Star className="h-5 w-5 text-primary" />
                  <h3 className="font-medium text-card-foreground">Selected Chapters</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedChapters.map((chapter, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {chapter}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedChapters.length === 0 && (
          <Card className="border-border/60 bg-muted/20 text-center p-12">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium text-muted-foreground mb-2">Select chapters to start practicing</h3>
            <p className="text-muted-foreground">Choose one or more chapters from the list above to create your custom practice session.</p>
          </Card>
        )}
      </main>
    </div>
  );
}