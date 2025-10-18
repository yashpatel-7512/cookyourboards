import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText,
  RotateCcw,
  Trophy,
  Scroll
} from 'lucide-react';

interface CaseBasedQuizProps {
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

interface CaseQuestion {
  id: number;
  caseStudy: string;
  questions: {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

export default function CaseBasedQuiz({ 
  grade, 
  subject, 
  chapter, 
  onBack, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen 
}: CaseBasedQuizProps) {
  const [currentCase, setCurrentCase] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState<boolean[]>([]);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Mock case-based questions
  const cases: CaseQuestion[] = [
    {
      id: 1,
      caseStudy: `Consider a scenario in ${subject} where students are studying ${chapter}. A group of Grade ${grade} students conducted a research project that involved applying the principles and concepts from this chapter to solve a real-world problem. They collected data, analyzed patterns, and drew conclusions based on their understanding of the fundamental concepts.

The students observed that when they applied the theoretical knowledge in practical situations, they encountered various challenges that required them to think critically and adapt their approach. They documented their findings and presented their results to the class, demonstrating how ${chapter} concepts can be effectively utilized in different contexts.`,
      questions: [
        {
          id: 1,
          question: "Based on the case study, what is the primary learning outcome demonstrated by the students?",
          options: [
            "Memorizing theoretical concepts only",
            "Applying theoretical knowledge to practical situations",
            "Avoiding real-world applications",
            "Focusing solely on data collection"
          ],
          correctAnswer: 1,
          explanation: "The case study clearly shows that students applied theoretical knowledge to practical situations, which is the primary learning outcome of combining theory with practice."
        },
        {
          id: 2,
          question: "What challenge did the students face when applying the concepts?",
          options: [
            "Lack of theoretical knowledge",
            "Insufficient data collection methods",
            "Need for critical thinking and adaptation",
            "Absence of real-world problems"
          ],
          correctAnswer: 2,
          explanation: "The case mentions that students encountered challenges requiring critical thinking and adaptation when applying theoretical knowledge practically."
        },
        {
          id: 3,
          question: "How does this case study relate to the learning objectives of the chapter?",
          options: [
            "It contradicts the chapter's main concepts",
            "It demonstrates practical application of chapter concepts",
            "It focuses only on theoretical aspects",
            "It ignores the chapter's relevance"
          ],
          correctAnswer: 1,
          explanation: "The case study perfectly demonstrates how chapter concepts can be practically applied, which aligns with the learning objectives of connecting theory to practice."
        }
      ]
    },
    {
      id: 2,
      caseStudy: `A teacher decided to implement an innovative teaching methodology for ${chapter} in a Grade ${grade} ${subject} class. The approach involved dividing students into groups, where each group was assigned different aspects of the chapter to explore in depth. Students were encouraged to use various resources, conduct experiments (where applicable), and create presentations to share their findings.

During this process, students discovered connections between ${chapter} and other topics they had studied previously. They also identified real-world applications and current developments related to the chapter content. The collaborative learning environment helped students develop better understanding and retention of the concepts.`,
      questions: [
        {
          id: 1,
          question: "What was the main benefit of the innovative teaching methodology described?",
          options: [
            "Reduced teacher workload",
            "Enhanced student understanding and retention",
            "Simplified assessment process",
            "Eliminated need for textbooks"
          ],
          correctAnswer: 1,
          explanation: "The case study mentions that the collaborative learning environment helped students develop better understanding and retention of concepts."
        },
        {
          id: 2,
          question: "How did students benefit from exploring connections with other topics?",
          options: [
            "It confused their understanding",
            "It helped them see the broader context and integration",
            "It reduced their focus on the current chapter",
            "It made the learning process longer"
          ],
          correctAnswer: 1,
          explanation: "Discovering connections with other topics helps students understand the broader context and how different concepts integrate with each other."
        },
        {
          id: 3,
          question: "What role did collaborative learning play in this case?",
          options: [
            "It created competition among students",
            "It reduced individual learning",
            "It enhanced understanding through peer interaction",
            "It made assessment more difficult"
          ],
          correctAnswer: 2,
          explanation: "Collaborative learning enhanced understanding through peer interaction and sharing of different perspectives and findings."
        }
      ]
    }
  ];

  // Flatten all questions for tracking
  const allQuestions = cases.flatMap(caseItem => caseItem.questions);
  const totalQuestions = allQuestions.length;

  // Timer effect
  useEffect(() => {
    if (!quizCompleted) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizCompleted]);

  const getCurrentQuestionIndex = () => {
    let index = 0;
    for (let i = 0; i < currentCase; i++) {
      index += cases[i].questions.length;
    }
    return index + currentQuestion;
  };

  const handleAnswerSelect = (optionIndex: number) => {
    const globalQuestionIndex = getCurrentQuestionIndex();
    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[globalQuestionIndex] = optionIndex;
    setSelectedAnswers(newSelectedAnswers);

    const newShowResult = [...showResult];
    newShowResult[globalQuestionIndex] = true;
    setShowResult(newShowResult);

    // Update score if correct
    const currentQ = cases[currentCase].questions[currentQuestion];
    if (optionIndex === currentQ.correctAnswer) {
      if (!showResult[globalQuestionIndex]) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentQuestion < cases[currentCase].questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else if (currentCase < cases.length - 1) {
      setCurrentCase(prev => prev + 1);
      setCurrentQuestion(0);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else if (currentCase > 0) {
      setCurrentCase(prev => prev - 1);
      setCurrentQuestion(cases[currentCase - 1].questions.length - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentCase(0);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResult([]);
    setScore(0);
    setQuizCompleted(false);
    setTimeElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentCaseData = cases[currentCase];
  const currentQ = currentCaseData.questions[currentQuestion];
  const globalQuestionIndex = getCurrentQuestionIndex();
  const hasAnswered = selectedAnswers[globalQuestionIndex] !== undefined;
  const isCorrect = hasAnswered && selectedAnswers[globalQuestionIndex] === currentQ.correctAnswer;

  if (quizCompleted) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const performance = percentage >= 80 ? 'Excellent' : percentage >= 60 ? 'Good' : percentage >= 40 ? 'Fair' : 'Needs Improvement';
    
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
                  <Trophy className="h-16 w-16 text-primary animate-pulse" />
                </div>
                <CardTitle className="text-3xl mb-2">Case Study Analysis Completed!</CardTitle>
                <CardDescription className="text-xl">{chapter} - Case Based Practice</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-75 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{score}/{totalQuestions}</div>
                    <div className="text-sm text-muted-foreground">Questions Correct</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-150 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{percentage}%</div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-200 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{cases.length}</div>
                    <div className="text-sm text-muted-foreground">Cases Analyzed</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-300 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{formatTime(timeElapsed)}</div>
                    <div className="text-sm text-muted-foreground">Time Taken</div>
                  </div>
                </div>

                <div className="text-center animate-fade-in animate-delay-400">
                  <Badge 
                    variant={percentage >= 80 ? "default" : percentage >= 60 ? "secondary" : "destructive"}
                    className="text-lg px-4 py-2 transition-smooth"
                  >
                    {performance}
                  </Badge>
                </div>

                <div className="bg-muted/30 rounded-lg p-4 animate-fade-in animate-delay-300">
                  <p className="text-muted-foreground">
                    Case-based analysis helps develop critical thinking and application skills. 
                    Review the explanations to understand how theoretical concepts apply to real-world scenarios.
                  </p>
                </div>

                <div className="flex gap-4 justify-center animate-slide-in animate-delay-400">
                  <Button onClick={resetQuiz} variant="outline" className="flex items-center gap-2 transition-smooth hover:scale-105">
                    <RotateCcw className="h-4 w-4" />
                    Analyze Again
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
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Case Based Analysis</h1>
                <p className="text-muted-foreground">{chapter} • Grade {grade} {subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in animate-delay-100">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{formatTime(timeElapsed)}</span>
              </div>
              <Badge variant="secondary" className="flex items-center gap-2 transition-smooth">
                <FileText className="h-4 w-4" />
                {score}/{totalQuestions}
              </Badge>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-8 animate-fade-in animate-delay-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Case {currentCase + 1} of {cases.length} • Question {currentQuestion + 1} of {currentCaseData.questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                Overall: {globalQuestionIndex + 1}/{totalQuestions} ({Math.round(((globalQuestionIndex + 1) / totalQuestions) * 100)}%)
              </span>
            </div>
            <Progress value={((globalQuestionIndex + 1) / totalQuestions) * 100} className="h-2 transition-smooth" />
          </div>

          {/* Case Study */}
          <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up animate-delay-150">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl text-card-foreground">
                <Scroll className="h-5 w-5 text-primary" />
                Case Study {currentCase + 1}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/30 rounded-lg p-4 transition-smooth">
                <p className="text-card-foreground leading-relaxed">{currentCaseData.caseStudy}</p>
              </div>
            </CardContent>
          </Card>

          {/* Question Card */}
          <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up animate-delay-200">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">
                Question {currentQuestion + 1}: {currentQ.question}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {currentQ.options.map((option, index) => {
                const isSelected = selectedAnswers[globalQuestionIndex] === index;
                const showAnswer = showResult[globalQuestionIndex];
                const isCorrectOption = index === currentQ.correctAnswer;
                
                let buttonClass = "w-full text-left justify-start p-4 h-auto transition-smooth ";
                
                if (showAnswer) {
                  if (isCorrectOption) {
                    buttonClass += "bg-green-50 border-green-500 text-green-700 hover:bg-green-100 dark:bg-green-950/30 dark:border-green-400 dark:text-green-300 fire-outline";
                  } else if (isSelected) {
                    buttonClass += "bg-red-50 border-red-500 text-red-700 hover:bg-red-100 dark:bg-red-950/30 dark:border-red-400 dark:text-red-300 dim-answer";
                  } else {
                    buttonClass += "bg-muted hover:bg-muted/80 text-muted-foreground dim-answer";
                  }
                } else {
                  buttonClass += isSelected 
                    ? "bg-primary/10 border-primary text-primary hover:bg-primary/20 scale-102"
                    : "hover:bg-accent hover:scale-102";
                }

                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={buttonClass}
                    onClick={() => !showAnswer && handleAnswerSelect(index)}
                    disabled={showAnswer}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>{option}</span>
                      {showAnswer && isCorrectOption && (
                        <CheckCircle className="h-5 w-5 text-green-600 animate-bounce" />
                      )}
                      {showAnswer && isSelected && !isCorrectOption && (
                        <XCircle className="h-5 w-5 text-red-600 animate-pulse" />
                      )}
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          {/* Explanation */}
          {showResult[globalQuestionIndex] && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  {isCorrect ? 'Correct Analysis!' : 'Incorrect Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{currentQ.explanation}</p>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between animate-slide-in animate-delay-200">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentCase === 0 && currentQuestion === 0}
              className="transition-smooth hover:scale-105"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!hasAnswered}
              className="flex items-center gap-2 transition-smooth hover:scale-105"
            >
              {currentCase === cases.length - 1 && currentQuestion === currentCaseData.questions.length - 1 
                ? 'Finish Analysis' 
                : 'Next Question'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}