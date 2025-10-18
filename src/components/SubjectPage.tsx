import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  BookOpen, 
  Target, 
  PenTool, 
  FileText, 
  TestTube,
  Clock,
  Users,
  Award,
  CheckCircle
} from 'lucide-react';

interface SubjectPageProps {
  grade: number;
  subject: string;
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
  onQuizStart?: (type: string, chapter: string) => void;
}

export default function SubjectPage({ grade, subject, onBack, onLogout, onDashboardOpen, onContactOpen, onFreeResourcesOpen, onSettingsOpen, onQuizStart }: SubjectPageProps) {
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

  const learningOptions = [
    {
      type: 'MCQ',
      icon: Target,
      color: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800',
      hoverColor: 'hover:bg-blue-100 dark:hover:bg-blue-900/40',
      description: 'Multiple choice questions',
      questionCount: '15-20 questions'
    },
    {
      type: 'Subjective',
      icon: PenTool,
      color: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800',
      hoverColor: 'hover:bg-green-100 dark:hover:bg-green-900/40',
      description: 'Long answer questions',
      questionCount: '5-8 questions'
    },
    {
      type: 'Case Based',
      icon: FileText,
      color: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800',
      hoverColor: 'hover:bg-purple-100 dark:hover:bg-purple-900/40',
      description: 'Analytical case studies',
      questionCount: '3-5 cases'
    },
    {
      type: 'Chapter Test',
      icon: TestTube,
      color: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-800',
      hoverColor: 'hover:bg-orange-100 dark:hover:bg-orange-900/40',
      description: 'Complete chapter assessment',
      questionCount: 'Mixed format'
    }
  ];

  const handleQuizStart = (type: string, chapter: string) => {
    if (onQuizStart) {
      onQuizStart(type, chapter);
    }
  };

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={onSettingsOpen}
        currentPage="subject"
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
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{subject}</h1>
              <p className="text-muted-foreground">Grade {grade} • Choose a chapter to start learning</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {chapters.length} Chapters
          </Badge>
        </div>

        {/* Subject Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Chapters', value: chapters.length, description: 'Total chapters', icon: BookOpen },
            { title: 'Completed', value: Math.floor(chapters.length * 0.3), description: 'Chapters completed', icon: CheckCircle },
            { title: 'Average Score', value: `${Math.floor(Math.random() * 15) + 80}%`, description: 'Across all tests', icon: Award },
            { title: 'Time Spent', value: `${Math.floor(Math.random() * 20) + 15}h`, description: 'Total study time', icon: Clock }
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

        {/* Chapters Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Chapters</h2>
          
          <div className="grid gap-6">
            {chapters.map((chapter, index) => {
              const progress = Math.floor(Math.random() * 100);
              const isCompleted = progress === 100;
              
              return (
                <Card key={index} className="hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border-border/60 bg-card/95">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-card-foreground">{chapter}</CardTitle>
                          <CardDescription className="flex items-center space-x-2">
                            <span>Chapter {index + 1}</span>
                            {isCompleted && (
                              <Badge variant="secondary" className="text-xs">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Completed
                              </Badge>
                            )}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-card-foreground">{progress}% Complete</div>
                        <Progress value={progress} className="w-24 h-2 mt-1" />
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {learningOptions.map((option) => (
                        <Button
                          key={option.type}
                          variant="outline"
                          className={`h-auto p-4 flex flex-col items-center space-y-2 ${option.color} ${option.hoverColor} transition-all duration-300 hover:scale-105`}
                          onClick={() => handleQuizStart(option.type, chapter)}
                        >
                          <option.icon className="h-6 w-6" />
                          <div className="text-center">
                            <div className="font-medium text-sm">{option.type}</div>
                            <div className="text-xs opacity-70">{option.questionCount}</div>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}