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
  TestTube,
  Target,
  PenTool,
  FileText,
  Eye,
  EyeOff,
  RotateCcw,
  Trophy,
  Lightbulb,
  Scroll
} from 'lucide-react';

interface ChapterTestProps {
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

interface TestQuestion {
  id: number;
  type: 'mcq' | 'subjective' | 'case-based';
  question: string;
  options?: string[];
  correctAnswer?: number;
  explanation?: string;
  modelAnswer?: string;
  keyPoints?: string[];
  marks: number;
  caseStudy?: string;
}

export default function ChapterTest({ 
  grade, 
  subject, 
  chapter, 
  onBack, 
  onLogout, 
  onDashboardOpen, 
  onContactOpen, 
  onFreeResourcesOpen, 
  onSettingsOpen 
}: ChapterTestProps) {
  // Determine if this is a mock test
  const isMockTest = chapter === 'Mock Test';
  const isExamSpecial = chapter === 'Exam Special';
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState<boolean[]>([]);
  const [revealedAnswers, setRevealedAnswers] = useState<boolean[]>([]); // For subjective questions only
  const [score, setScore] = useState(0);
  const [testCompleted, setTestCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Generate questions based on test type
  const generateQuestions = () => {
    if (isMockTest) {
      // Mock test has more questions and covers broader topics
      return [
        // More MCQ Questions for mock test
        {
          id: 1,
          type: 'mcq' as const,
          question: `In ${subject} Grade ${grade}, which concept forms the foundation for most advanced topics?`,
          options: [
            'Memorization techniques',
            'Fundamental principles and systematic understanding',
            'Historical facts only',
            'Advanced mathematical formulas'
          ],
          correctAnswer: 1,
          explanation: 'Fundamental principles and systematic understanding provide the foundation for all advanced learning.',
          marks: 1
        },
        {
          id: 2,
          type: 'mcq' as const,
          question: `What is the most effective study strategy for ${subject} examinations?`,
          options: [
            'Cramming all topics before exams',
            'Regular practice with concept clarity',
            'Memorizing textbook content verbatim',
            'Focusing only on previous year questions'
          ],
          correctAnswer: 1,
          explanation: 'Regular practice combined with clear understanding of concepts leads to better retention and performance.',
          marks: 1
        },
        {
          id: 3,
          type: 'case-based' as const,
          caseStudy: `A student studying ${subject} for Grade ${grade} board exams noticed that understanding core concepts helped in solving various types of problems. The student created a study plan that included regular revision, practice questions, and connecting different topics. This approach resulted in improved confidence and better exam performance across all subjects.`,
          question: 'What was the key factor in the student\'s improved performance?',
          options: [
            'Memorizing more content',
            'Understanding core concepts and systematic study',
            'Studying only the night before exams',
            'Focusing on easy topics only'
          ],
          correctAnswer: 1,
          explanation: 'The systematic approach with emphasis on understanding core concepts was the key to success.',
          marks: 2
        },
        {
          id: 4,
          type: 'subjective' as const,
          question: `Analyze the importance of ${subject} in Grade ${grade} curriculum. Discuss how it prepares students for future academic and career opportunities. Provide specific examples of real-world applications.`,
          modelAnswer: `${subject} in Grade ${grade} plays a crucial role in developing analytical thinking, problem-solving skills, and conceptual understanding. It prepares students for higher education by building strong foundational knowledge. Real-world applications include critical thinking in daily decisions, scientific reasoning, and developing logical approaches to complex problems. The subject enhances cognitive abilities and provides tools for lifelong learning.`,
          keyPoints: [
            'Importance in curriculum development',
            'Preparation for future opportunities',
            'Real-world applications',
            'Skill development aspects',
            'Long-term benefits'
          ],
          marks: 5
        },
        {
          id: 5,
          type: 'mcq' as const,
          question: `Which approach best describes effective learning in ${subject}?`,
          options: [
            'Passive reading and memorization',
            'Active engagement with concepts and practice',
            'Avoiding difficult topics',
            'Studying only exam-oriented material'
          ],
          correctAnswer: 1,
          explanation: 'Active engagement with concepts through practice and application leads to deeper understanding.',
          marks: 1
        },
        {
          id: 6,
          type: 'subjective' as const,
          question: `Compare different learning strategies for ${subject} and evaluate their effectiveness. Suggest an optimal study plan for Grade ${grade} students.`,
          modelAnswer: `Different learning strategies include visual learning, practice-based learning, conceptual understanding, and rote memorization. Visual learning helps in understanding complex concepts through diagrams and charts. Practice-based learning reinforces concepts through application. Conceptual understanding builds long-term retention. An optimal study plan should combine regular study sessions, concept clarification, practice problems, and periodic revision with a focus on understanding rather than memorization.`,
          keyPoints: [
            'Comparison of learning strategies',
            'Evaluation of effectiveness',
            'Optimal study plan components',
            'Balance between different approaches',
            'Long-term vs short-term benefits'
          ],
          marks: 6
        }
      ];
    } else {
      // Regular chapter test with fewer questions
      return [
        {
          id: 1,
          type: 'mcq' as const,
          question: `What is the fundamental principle underlying ${chapter} in ${subject} for Grade ${grade}?`,
          options: [
            'Memorization of isolated facts',
            'Systematic understanding and practical application',
            'Pure theoretical concepts without application',
            'Historical significance only'
          ],
          correctAnswer: 1,
          explanation: 'The chapter emphasizes systematic understanding combined with practical application, which forms the foundation for effective learning.',
          marks: 2
        },
        {
          id: 2,
          type: 'mcq' as const,
          question: `How does ${chapter} connect with other topics in the ${subject} curriculum?`,
          options: [
            'It operates independently without connections',
            'It serves as a building block for advanced concepts',
            'It only reviews previous material',
            'It contradicts other chapter concepts'
          ],
          correctAnswer: 1,
          explanation: 'This chapter serves as an important building block that connects previous knowledge with more advanced concepts.',
          marks: 2
        },
        {
          id: 3,
          type: 'case-based' as const,
          caseStudy: `A group of Grade ${grade} students studying ${subject} decided to conduct a project based on ${chapter}. They applied the theoretical concepts to analyze a real-world scenario and found that the principles helped them understand complex relationships and make informed decisions. Their project involved collecting data, applying analytical methods, and presenting solutions based on chapter concepts.`,
          question: 'Based on the case study, what was the primary benefit of applying chapter concepts to real-world scenarios?',
          options: [
            'It simplified the theoretical understanding',
            'It helped bridge theory and practical application',
            'It eliminated the need for further study',
            'It proved the concepts were outdated'
          ],
          correctAnswer: 1,
          explanation: 'The case demonstrates how applying theoretical concepts to real-world scenarios helps bridge the gap between theory and practical application.',
          marks: 3
        },
        {
          id: 4,
          type: 'subjective' as const,
          question: `Explain the key concepts of ${chapter} and discuss their significance in the context of ${subject} for Grade ${grade}. Provide examples to illustrate your understanding.`,
          modelAnswer: `${chapter} encompasses several key concepts that are fundamental to understanding ${subject}. These concepts include systematic analysis, practical application, and critical thinking. The significance lies in developing students' ability to connect theoretical knowledge with real-world situations. For example, these concepts help students analyze complex problems, make informed decisions, and develop solutions that are both theoretically sound and practically viable.`,
          keyPoints: [
            'Identification of key concepts',
            'Explanation of significance',
            'Connection to real-world applications',
            'Provision of relevant examples',
            'Demonstration of understanding'
          ],
          marks: 8
        },
        {
          id: 5,
          type: 'subjective' as const,
          question: `Analyze the different aspects of ${chapter} and compare them with concepts from previous chapters. What are the similarities and differences?`,
          modelAnswer: `The analysis of ${chapter} reveals multiple interconnected aspects including theoretical foundations, practical methodologies, and analytical approaches. When compared with previous chapters, similarities include the systematic approach to problem-solving and emphasis on critical thinking. Key differences lie in the increased complexity of concepts, more sophisticated analytical tools, and broader real-world applications. This progression shows how each chapter builds upon previous knowledge while introducing new dimensions of understanding.`,
          keyPoints: [
            'Analysis of different aspects',
            'Comparison with previous chapters',
            'Identification of similarities',
            'Recognition of differences',
            'Understanding of progression'
          ],
          marks: 10
        },
        {
          id: 6,
          type: 'mcq' as const,
          question: `What is the most effective approach to studying ${chapter}?`,
          options: [
            'Memorizing all facts without understanding',
            'Combining theoretical study with practical application',
            'Focusing only on examination requirements',
            'Studying in isolation from other topics'
          ],
          correctAnswer: 1,
          explanation: 'The most effective approach combines theoretical understanding with practical application, ensuring comprehensive learning.',
          marks: 2
        }
      ];
    }
  };

  const questions: TestQuestion[] = generateQuestions();

  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  // Get test duration based on type
  const getTestDuration = () => {
    if (isMockTest) {
      return 180 * 60; // 3 hours for mock test
    } else if (isExamSpecial) {
      return 120 * 60; // 2 hours for exam special
    } else {
      return 60 * 60; // 1 hour for regular chapter test
    }
  };

  const testDuration = getTestDuration();

  // Timer effect
  useEffect(() => {
    if (!testCompleted) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => {
          const newTime = prev + 1;
          // Auto-submit when time is up
          if (newTime >= testDuration) {
            setTestCompleted(true);
            return newTime;
          }
          return newTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [testCompleted, testDuration]);

  const handleMCQAnswer = (optionIndex: number) => {
    const newSelectedAnswers = [...selectedAnswers];
    newSelectedAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newSelectedAnswers);

    const newShowResults = [...showResults];
    newShowResults[currentQuestion] = true;
    setShowResults(newShowResults);

    // Update score if correct
    const currentQ = questions[currentQuestion];
    if (currentQ.type === 'mcq' || currentQ.type === 'case-based') {
      if (optionIndex === currentQ.correctAnswer) {
        if (!showResults[currentQuestion]) {
          setScore(prev => prev + currentQ.marks);
        }
      }
    }
  };

  // Function to toggle reveal answer for subjective questions
  const toggleRevealAnswer = () => {
    const newRevealedAnswers = [...revealedAnswers];
    newRevealedAnswers[currentQuestion] = !newRevealedAnswers[currentQuestion];
    setRevealedAnswers(newRevealedAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calculate subjective scores based on whether answers were revealed (for completion tracking)
      let subjectiveScore = 0;
      questions.forEach((q, index) => {
        if (q.type === 'subjective') {
          // Award partial marks if the answer was revealed (viewed)
          if (revealedAnswers[index]) {
            subjectiveScore += Math.floor(q.marks * 0.5); // Give 50% marks for viewing the answer
          }
        }
      });
      setScore(prev => prev + subjectiveScore);
      setTestCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults([]);
    setRevealedAnswers([]);
    setScore(0);
    setTestCompleted(false);
    setTimeElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentQuestion];
  // Check if question has been interacted with
  const hasAnswered = currentQ.type === 'subjective' 
    ? revealedAnswers[currentQuestion] // For subjective, check if answer was revealed
    : selectedAnswers[currentQuestion] !== undefined; // For MCQ/case-based, check if option selected

  if (testCompleted) {
    const percentage = Math.round((score / totalMarks) * 100);
    const grade_result = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B+' : percentage >= 60 ? 'B' : percentage >= 50 ? 'C' : 'D';
    const performance = percentage >= 80 ? 'Outstanding' : percentage >= 70 ? 'Excellent' : percentage >= 60 ? 'Good' : percentage >= 50 ? 'Fair' : 'Needs Improvement';
    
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
                <CardTitle className="text-3xl mb-2">Chapter Test Completed!</CardTitle>
                <CardDescription className="text-xl">{chapter} - Comprehensive Assessment</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-75 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{score}/{totalMarks}</div>
                    <div className="text-sm text-muted-foreground">Total Score</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-150 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{percentage}%</div>
                    <div className="text-sm text-muted-foreground">Percentage</div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-4 animate-fade-in animate-delay-200 transition-smooth hover:scale-105">
                    <div className="text-2xl font-bold text-primary">{grade_result}</div>
                    <div className="text-sm text-muted-foreground">Grade</div>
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
                  <p className="text-muted-foreground mb-2">
                    <strong>Test Summary:</strong>
                  </p>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>MCQ Questions: {questions.filter(q => q.type === 'mcq').length}</div>
                    <div>Subjective Questions: {questions.filter(q => q.type === 'subjective').length}</div>
                    <div>Case-based Questions: {questions.filter(q => q.type === 'case-based').length}</div>
                  </div>
                </div>

                <div className="flex gap-4 justify-center animate-slide-in animate-delay-400">
                  <Button onClick={resetTest} variant="outline" className="flex items-center gap-2 transition-smooth hover:scale-105">
                    <RotateCcw className="h-4 w-4" />
                    Retake Test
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

  const renderQuestionIcon = () => {
    switch (currentQ.type) {
      case 'mcq': return <Target className="h-5 w-5 text-blue-600" />;
      case 'subjective': return <PenTool className="h-5 w-5 text-green-600" />;
      case 'case-based': return <FileText className="h-5 w-5 text-purple-600" />;
      default: return <TestTube className="h-5 w-5" />;
    }
  };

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
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Chapter Test</h1>
                <p className="text-muted-foreground">{chapter} • Grade {grade} {subject}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in animate-delay-100">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{formatTime(timeElapsed)}</span>
              </div>
              <Badge variant="secondary" className="flex items-center gap-2 transition-smooth">
                <TestTube className="h-4 w-4" />
                {score}/{totalMarks}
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

          {/* Case Study (if applicable) */}
          {currentQ.type === 'case-based' && currentQ.caseStudy && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up animate-delay-150">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-card-foreground">
                  <Scroll className="h-5 w-5 text-primary" />
                  Case Study
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/30 rounded-lg p-4 transition-smooth">
                  <p className="text-card-foreground leading-relaxed">{currentQ.caseStudy}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Question Card */}
          <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up animate-delay-200">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl text-card-foreground flex items-center gap-2 flex-1">
                  {renderQuestionIcon()}
                  {currentQ.question}
                </CardTitle>
                <div className="flex items-center gap-2 ml-4">
                  <Badge 
                    variant="outline" 
                    className={
                      currentQ.type === 'mcq' ? 'border-blue-500 text-blue-700' :
                      currentQ.type === 'subjective' ? 'border-green-500 text-green-700' :
                      'border-purple-500 text-purple-700'
                    }
                  >
                    {currentQ.type.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="transition-smooth">{currentQ.marks} marks</Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* MCQ or Case-based Options */}
              {(currentQ.type === 'mcq' || currentQ.type === 'case-based') && currentQ.options && (
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => {
                    const isSelected = selectedAnswers[currentQuestion] === index;
                    const showAnswer = showResults[currentQuestion];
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
                        onClick={() => !showAnswer && handleMCQAnswer(index)}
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
                </div>
              )}

              {/* Subjective Question - Only show reveal answer button, no text input */}
              {currentQ.type === 'subjective' && (
                <div className="space-y-4">
                  <div className="text-center">
                    <Button
                      variant="outline"
                      onClick={toggleRevealAnswer}
                      className="flex items-center gap-2 transition-smooth hover:scale-105"
                    >
                      {revealedAnswers[currentQuestion] ? (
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
                </div>
              )}
            </CardContent>
          </Card>

          {/* Model Answer for Subjective Questions */}
          {currentQ.type === 'subjective' && revealedAnswers[currentQuestion] && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-primary">
                  <Lightbulb className="h-5 w-5" />
                  Model Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-primary/5 rounded-lg p-4 transition-smooth">
                  <p className="text-card-foreground leading-relaxed">{currentQ.modelAnswer}</p>
                </div>
                
                {currentQ.keyPoints && (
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
                )}
              </CardContent>
            </Card>
          )}

          {/* Explanation for MCQ/Case-based */}
          {(currentQ.type === 'mcq' || currentQ.type === 'case-based') && showResults[currentQuestion] && currentQ.explanation && (
            <Card className="border-border/60 bg-card/95 mb-8 animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-primary">
                  <Lightbulb className="h-5 w-5" />
                  Explanation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/5 rounded-lg p-4 transition-smooth">
                  <p className="text-card-foreground leading-relaxed">{currentQ.explanation}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between animate-slide-in animate-delay-300">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="transition-smooth hover:scale-105"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              className="flex items-center gap-2 transition-smooth hover:scale-105"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Test' : 'Next Question'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}