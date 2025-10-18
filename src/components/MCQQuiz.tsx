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
  Target,
  RotateCcw,
  Trophy
} from 'lucide-react';

interface MCQQuizProps {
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

interface MCQQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function MCQQuiz({ 
  grade, 
  subject, 
  chapter, 
  onBack, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen 
}: MCQQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState<boolean[]>([]);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Mock MCQ questions
  const questions: MCQQuestion[] = [
    {
      id: 1,
      question: `What is the primary concept discussed in ${chapter}?`,
      options: [
        'Basic fundamentals and core principles',
        'Advanced applications only',
        'Historical context exclusively',
        'Mathematical calculations primarily'
      ],
      correctAnswer: 0,
      explanation: 'This chapter focuses on establishing the fundamental concepts that form the foundation for more advanced topics.'
    },
    {
      id: 2,
      question: `Which of the following is a key characteristic of ${chapter}?`,
      options: [
        'It has no practical applications',
        'It builds upon previous knowledge systematically',
        'It is only theoretical in nature',
        'It contradicts earlier concepts'
      ],
      correctAnswer: 1,
      explanation: 'This chapter systematically builds upon the knowledge gained from previous chapters to introduce new concepts.'
    },
    {
      id: 3,
      question: `In the context of ${subject} for Grade ${grade}, how does ${chapter} relate to other chapters?`,
      options: [
        'It is completely independent',
        'It serves as a prerequisite for advanced topics',
        'It is optional to understand',
        'It only reviews past material'
      ],
      correctAnswer: 1,
      explanation: 'This chapter serves as an important prerequisite that prepares students for more complex topics in subsequent chapters.'
    },
    {
      id: 4,
      question: `What is the most important learning outcome from ${chapter}?`,
      options: [
        'Memorizing specific facts',
        'Understanding underlying principles and their applications',
        'Learning historical dates',
        'Practicing computational skills only'
      ],
      correctAnswer: 1,
      explanation: 'The primary goal is to understand the underlying principles and how they can be applied in various contexts.'
    },
    {
      id: 5,
      question: `How can the concepts from ${chapter} be best applied?`,
      options: [
        'Only in academic settings',
        'In real-world problem-solving scenarios',
        'Exclusively in theoretical discussions',
        'Only for examination purposes'
      ],
      correctAnswer: 1,
      explanation: 'The concepts learned in this chapter have practical applications in real-world problem-solving scenarios.'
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

  const handleAnswerSelect = (optionIndex: number) => {
    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newSelectedAnswers);

    const newShowResult = [...showResult];
    newShowResult[currentQuestion] = true;
    setShowResult(newShowResult);

    // Update score if correct
    if (optionIndex === questions[currentQuestion].correctAnswer) {
      if (!showResult[currentQuestion]) {
        setScore(prev => prev + 1);
      }
    }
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

  const currentQ = questions[currentQuestion];
  const hasAnswered = selectedAnswers[currentQuestion] !== undefined;
  const isCorrect = hasAnswered && selectedAnswers[currentQuestion] === currentQ.correctAnswer;

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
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
                <CardTitle className="text-3xl mb-2">Quiz Completed!</CardTitle>
                <CardDescription className="text-xl">{chapter} - MCQ Practice</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-100 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{score}/{questions.length}</div>
                    <div className="text-sm text-muted-foreground">Questions Correct</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-200 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{percentage}%</div>
                    <div className="text-sm text-muted-foreground">Score</div>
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

                <div className="flex gap-4 justify-center animate-slide-in animate-delay-400">
                  <Button onClick={resetQuiz} variant="outline" className="flex items-center gap-2 transition-smooth hover:scale-105">
                    <RotateCcw className="h-4 w-4" />
                    Try Again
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
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">MCQ Practice</h1>
                <p className="text-muted-foreground">{chapter} • Grade {grade} {subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in animate-delay-100">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{formatTime(timeElapsed)}</span>
              </div>
              <Badge variant="secondary" className="flex items-center gap-2 transition-smooth">
                <Target className="h-4 w-4" />
                {score}/{questions.length}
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
              <CardTitle className="text-xl text-card-foreground">
                {currentQ.question}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {currentQ.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestion] === index;
                const showAnswer = showResult[currentQuestion];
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
          {showResult[currentQuestion] && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  {isCorrect ? 'Correct!' : 'Incorrect'}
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
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
              className="transition-smooth hover:scale-105"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNextQuestion}
              disabled={!hasAnswered}
              className="flex items-center gap-2 transition-smooth hover:scale-105"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}