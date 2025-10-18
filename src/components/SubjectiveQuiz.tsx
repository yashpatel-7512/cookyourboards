import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  Eye, 
  EyeOff,
  Clock,
  PenTool,
  RotateCcw,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface SubjectiveQuizProps {
  grade: number;
  subject: string;
  chapter: string;
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onContactOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
}

interface SubjectiveQuestion {
  id: number;
  question: string;
  answer: string;
  keyPoints: string[];
  marks: number;
}

export default function SubjectiveQuiz({ 
  grade, 
  subject, 
  chapter, 
  onBack, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen 
}: SubjectiveQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [revealedAnswers, setRevealedAnswers] = useState<boolean[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Mock subjective questions
  const questions: SubjectiveQuestion[] = [
    {
      id: 1,
      question: `Explain the main concepts and principles covered in ${chapter}. Discuss their significance in the context of ${subject} for Grade ${grade}.`,
      answer: `${chapter} introduces fundamental concepts that form the backbone of ${subject} studies. The main principles include systematic understanding of core topics, practical applications, and their interconnections with other chapters. These concepts are significant because they provide the foundation for advanced learning and help students develop critical thinking skills essential for higher education and real-world problem-solving.`,
      keyPoints: [
        'Definition and core concepts',
        'Practical applications and examples',
        'Connection to other topics',
        'Real-world relevance',
        'Foundation for advanced studies'
      ],
      marks: 5
    },
    {
      id: 2,
      question: `Analyze the different aspects of ${chapter} and provide examples to illustrate your understanding. How do these aspects contribute to the overall learning objectives?`,
      answer: `The different aspects of ${chapter} can be analyzed from multiple perspectives including theoretical foundations, practical applications, and analytical approaches. For example, the theoretical framework provides the conceptual understanding, while practical applications demonstrate real-world usage. These aspects contribute to learning objectives by ensuring comprehensive understanding, developing analytical skills, and preparing students for advanced concepts in subsequent chapters.`,
      keyPoints: [
        'Theoretical framework analysis',
        'Practical examples and illustrations',
        'Analytical approaches',
        'Learning objective alignment',
        'Skill development aspects'
      ],
      marks: 8
    },
    {
      id: 3,
      question: `Compare and contrast the key elements discussed in ${chapter} with concepts from previous chapters. What are the similarities and differences?`,
      answer: `When comparing ${chapter} with previous chapters, several similarities and differences emerge. Similarities include the systematic approach to concept introduction, the emphasis on practical understanding, and the progressive building of knowledge. Differences lie in the complexity level, specific applications, and the depth of analysis required. This comparison helps students understand the progression of learning and how each chapter builds upon previous knowledge while introducing new dimensions.`,
      keyPoints: [
        'Identification of key elements',
        'Comparison with previous concepts',
        'Analysis of similarities',
        'Examination of differences',
        'Learning progression understanding'
      ],
      marks: 6
    },
    {
      id: 4,
      question: `Discuss the practical applications and real-world relevance of the concepts learned in ${chapter}. Provide specific examples where these concepts can be applied.`,
      answer: `The concepts in ${chapter} have numerous practical applications in real-world scenarios. For instance, these principles can be applied in problem-solving situations, decision-making processes, and analytical tasks across various fields. Specific examples include their use in academic research, professional environments, and everyday situations where logical thinking and systematic approaches are required. The real-world relevance lies in developing critical thinking skills and practical problem-solving abilities.`,
      keyPoints: [
        'Real-world application scenarios',
        'Specific practical examples',
        'Professional field applications',
        'Problem-solving contexts',
        'Skill development benefits'
      ],
      marks: 7
    },
    {
      id: 5,
      question: `Evaluate the importance of ${chapter} in the overall curriculum of ${subject} for Grade ${grade}. How does it prepare students for future learning?`,
      answer: `${chapter} holds significant importance in the ${subject} curriculum as it serves as a crucial building block for advanced concepts. It prepares students for future learning by establishing strong foundational knowledge, developing analytical thinking skills, and introducing methodical approaches to problem-solving. The chapter's position in the curriculum ensures students have the necessary prerequisites for subsequent topics while building confidence in their understanding of ${subject} principles.`,
      keyPoints: [
        'Curriculum importance assessment',
        'Foundation building aspects',
        'Preparation for advanced topics',
        'Skill development contributions',
        'Long-term learning benefits'
      ],
      marks: 6
    }
  ];

  // Timer effect
  useEffect(() => {
    if (!quizCompleted) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizCompleted]);

  const toggleRevealAnswer = () => {
    const newRevealedAnswers = [...revealedAnswers];
    newRevealedAnswers[currentQuestion] = !newRevealedAnswers[currentQuestion];
    setRevealedAnswers(newRevealedAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setRevealedAnswers([]);
    setQuizCompleted(false);
    setTimeElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentQuestion];
  const isAnswerRevealed = revealedAnswers[currentQuestion];

  if (quizCompleted) {
    const answeredQuestions = revealedAnswers.filter(revealed => revealed).length;
    const completionRate = Math.round((answeredQuestions / questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-background flex transition-smooth">
        <Sidebar 
          onLogout={onLogout} 
          onDashboardOpen={onDashboardOpen}
          onContactOpen={onContactOpen}
          onFreeResourcesOpen={onFreeResourcesOpen}
          onSettingsOpen={onSettingsOpen}
          currentPage="subject"
        />
        
        <main className="flex-1 p-8 ml-64 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8 animate-slide-in">
              <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-smooth-fast">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Chapter
              </Button>
            </div>

            <Card className="border-border/60 bg-card/95 p-8 text-center animate-scale-in">
              <CardHeader className="animate-fade-in-up">
                <div className="flex justify-center mb-4">
                  <BookOpen className="h-16 w-16 text-primary animate-pulse" />
                </div>
                <CardTitle className="text-3xl mb-2">Study Session Completed!</CardTitle>
                <CardDescription className="text-xl">{chapter} - Subjective Practice</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-100 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{answeredQuestions}/{questions.length}</div>
                    <div className="text-sm text-muted-foreground">Answers Viewed</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-200 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{completionRate}%</div>
                    <div className="text-sm text-muted-foreground">Coverage</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-300 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{formatTime(timeElapsed)}</div>
                    <div className="text-sm text-muted-foreground">Time Spent</div>
                  </div>
                </div>

                <div className="text-center animate-fade-in animate-delay-400">
                  <Badge 
                    variant={completionRate >= 80 ? "default" : completionRate >= 60 ? "secondary" : "destructive"}
                    className="text-lg px-4 py-2 transition-smooth"
                  >
                    {completionRate >= 80 ? 'Excellent Study' : completionRate >= 60 ? 'Good Progress' : 'Keep Studying'}
                  </Badge>
                </div>

                <div className="bg-muted/30 rounded-lg p-4 animate-fade-in animate-delay-300">
                  <p className="text-muted-foreground">
                    Review the model answers and key points to strengthen your understanding. 
                    Practice writing similar answers to improve your examination skills.
                  </p>
                </div>

                <div className="flex gap-4 justify-center animate-slide-in animate-delay-400">
                  <Button onClick={resetQuiz} variant="outline" className="flex items-center gap-2 transition-smooth hover:scale-105">
                    <RotateCcw className="h-4 w-4" />
                    Study Again
                  </Button>
                  <Button onClick={onBack} className="flex items-center gap-2 transition-smooth hover:scale-105">
                    Continue Learning
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex transition-smooth">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={onContactOpen}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={onSettingsOpen}
        currentPage="subject"
      />
      
      <main className="flex-1 p-8 ml-64 animate-fade-in">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 animate-slide-in">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack} size="sm" className="hover:bg-accent transition-smooth-fast">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Chapter
              </Button>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Subjective Practice</h1>
                <p className="text-muted-foreground">{chapter} • Grade {grade} {subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in animate-delay-100">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{formatTime(timeElapsed)}</span>
              </div>
              <Badge variant="secondary" className="flex items-center gap-2 transition-smooth">
                <PenTool className="h-4 w-4" />
                {currentQ.marks} marks
              </Badge>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-8 animate-fade-in animate-delay-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
              </span>
            </div>
            <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2 transition-smooth" />
          </div>

          {/* Question Card */}
          <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up animate-delay-150">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl text-card-foreground flex-1">
                  {currentQ.question}
                </CardTitle>
                <Badge variant="outline" className="ml-4 transition-smooth">
                  {currentQ.marks} marks
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={toggleRevealAnswer}
                  className="flex items-center gap-2 transition-smooth hover:scale-105"
                >
                  {isAnswerRevealed ? (
                    <>
                      <EyeOff className="h-4 w-4" />
                      Hide Model Answer
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" />
                      Reveal Model Answer
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Model Answer */}
          {isAnswerRevealed && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-primary">
                  <Lightbulb className="h-5 w-5" />
                  Model Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-primary/5 rounded-lg p-4 transition-smooth">
                  <p className="text-card-foreground leading-relaxed">{currentQ.answer}</p>
                </div>
                
                <div className="animate-fade-in animate-delay-100">
                  <h4 className="font-medium text-card-foreground mb-2">Key Points to Include:</h4>
                  <ul className="space-y-1">
                    {currentQ.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-2 text-muted-foreground animate-slide-in-left" style={{animationDelay: `${index * 0.1}s`}}>
                        <span className="text-primary">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between animate-slide-in animate-delay-200">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
              className="transition-smooth hover:scale-105"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNextQuestion}
              className="flex items-center gap-2 transition-smooth hover:scale-105"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Study' : 'Next Question'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}