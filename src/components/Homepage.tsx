import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BookOpen, Brain, Target, Users, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface HomepageProps {
  onLogin: () => void;
  onContactOpen?: () => void; // Add contact navigation handler
}

export default function Homepage({ onLogin, onContactOpen }: HomepageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  // Sample reviews data for the slider
  const reviews = [
    {
      name: "Priya Sharma",
      grade: "Grade 12",
      rating: 5,
      review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. CookYourBoards helped me ace my board exams!"
    },
    {
      name: "Rahul Verma",
      grade: "Grade 11",
      rating: 5,
      review: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. The AI-powered learning system is incredibly effective and personalized to my needs."
    },
    {
      name: "Ananya Patel",
      grade: "Grade 10",
      rating: 4,
      review: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum. The subjective question practice really improved my writing skills for the exams."
    },
    {
      name: "Arjun Singh",
      grade: "Grade 12",
      rating: 5,
      review: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia. The mock tests and chapter-wise practice made all the difference in my preparation."
    },
    {
      name: "Kavya Reddy",
      grade: "Grade 9",
      rating: 5,
      review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. The passive learning approach is perfect for building confidence gradually."
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-slide reviews every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const handleGetStarted = () => {
    onLogin(); // Direct navigation to dashboard
  };

  const handleContactClick = () => {
    if (onContactOpen) {
      onContactOpen();
    } else {
      // Fallback to smooth scroll if no handler provided
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-border/60 backdrop-blur-sm bg-background/95 sticky top-0 z-50 transition-colors duration-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary transition-colors duration-300" />
              <h1 className="text-2xl font-bold text-foreground">CookYourBoards</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors duration-200">Features</a>
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-200">About</a>
              <button 
                onClick={handleContactClick}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Contact
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 overflow-hidden">
        <div className={`container mx-auto text-center transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Master Your Boards with
            <span className="block text-primary mt-2">AI-Powered Learning</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience personalized learning with our passive AI platform. Practice MCQs and subjective questions 
            tailored to your pace and learning style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="group transition-all duration-300 hover:scale-105 hover:shadow-lg"
              onClick={handleGetStarted}
            >
              Get Started
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Button>
            <Button variant="outline" size="lg" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30 transition-colors duration-300">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Why Choose CookYourBoards?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI-Powered Learning',
                description: 'Our AI adapts to your learning patterns and provides personalized recommendations.',
                delay: 'animate-delay-100'
              },
              {
                icon: Target,
                title: 'MCQ & Subjective',
                description: 'Practice both multiple choice and descriptive questions for comprehensive preparation.',
                delay: 'animate-delay-200'
              },
              {
                icon: BookOpen,
                title: 'Grade-wise Content',
                description: 'Structured content for grades 9-12 aligned with board exam patterns.',
                delay: 'animate-delay-300'
              },
              {
                icon: Users,
                title: 'Passive Learning',
                description: 'Learn at your own pace with our intuitive and non-intrusive learning approach.',
                delay: 'animate-delay-400'
              }
            ].map((feature, index) => (
              <Card 
                key={index} 
                className={`hover:shadow-lg transition-all duration-500 hover:-translate-y-2 border-border/60 bg-card/80 backdrop-blur-sm ${isVisible ? `animate-fade-in-up ${feature.delay}` : 'opacity-0'}`}
              >
                <CardHeader className="text-center">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4 transition-transform duration-300 hover:scale-110" />
                  <CardTitle className="text-card-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 transition-colors duration-300">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-6 text-foreground">About CookYourBoards</h3>
            <div className="max-w-4xl mx-auto space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <p className="text-lg leading-relaxed">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, 
                eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. 
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
              </p>
              <p className="text-lg leading-relaxed">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti 
                quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia 
                deserunt mollitia animi, id est laborum et dolorum fuga.
              </p>
            </div>
          </div>

          {/* Student Reviews Slider */}
          <div className="max-w-4xl mx-auto">
            <h4 className="text-2xl font-bold text-center mb-8 text-foreground">What Our Students Say</h4>
            <div className="relative">
              <Card className="bg-card/80 backdrop-blur-sm border-border/60 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={prevReview}
                      className="hover:bg-primary/10 transition-colors duration-200"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    
                    <div className="flex-1 mx-6">
                      <div className="text-center space-y-4">
                        <div className="flex justify-center space-x-1">
                          {renderStars(reviews[currentReview].rating)}
                        </div>
                        <blockquote className="text-lg italic text-card-foreground">
                          "{reviews[currentReview].review}"
                        </blockquote>
                        <div className="text-muted-foreground">
                          <p className="font-medium">{reviews[currentReview].name}</p>
                          <p className="text-sm">{reviews[currentReview].grade}</p>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={nextReview}
                      className="hover:bg-primary/10 transition-colors duration-200"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Review dots indicator */}
                  <div className="flex justify-center space-x-2">
                    {reviews.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentReview(index)}
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          index === currentReview
                            ? 'bg-primary w-6'
                            : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                        }`}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-12 px-4 bg-muted/20 transition-colors duration-300">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Company Info */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
                <h3 className="text-lg font-bold text-foreground">CookYourBoards</h3>
              </div>
              <p className="text-muted-foreground">
                Master your boards with AI-powered learning. Practice, learn, and excel at your own pace.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="font-medium mb-4 text-foreground">Quick Links</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-muted-foreground hover:text-primary transition-colors duration-200">
                  Features
                </a>
                <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors duration-200">
                  About
                </a>
                <button 
                  onClick={handleContactClick}
                  className="block mx-auto text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-center md:text-right">
              <h4 className="font-medium mb-4 text-foreground">Get in Touch</h4>
              <button 
                onClick={handleContactClick}
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium"
              >
                Contact Us →
              </button>
              <p className="text-muted-foreground mt-2">
                We'd love to hear from you!
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border/40 pt-6 text-center">
            <p className="text-muted-foreground">
              &copy; 2025 CookYourBoards. All rights reserved. | Empowering students with intelligent learning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}