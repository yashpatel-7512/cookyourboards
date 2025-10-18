import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import Sidebar from './Sidebar';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageCircle,
  Globe,
  Heart
} from 'lucide-react';

interface ContactPageProps {
  onBack: () => void;
  onLogout: () => void;
  onDashboardOpen?: () => void;
  onFreeResourcesOpen?: () => void;
  onSettingsOpen?: () => void;
}

export default function ContactPage({ onBack, onLogout, onDashboardOpen, onFreeResourcesOpen, onSettingsOpen }: ContactPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Contact form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'support@cookyourboards.com',
      secondary: 'info@cookyourboards.com',
      description: 'Send us an email anytime'
    },
    {
      icon: Phone,
      title: 'Call Us',
      primary: '+91 98765 43210',
      secondary: '+91 87654 32109',
      description: 'Mon-Fri, 9AM-6PM IST'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      primary: 'Bangalore, Karnataka',
      secondary: 'India - 560001',
      description: 'Our main office location'
    },
    {
      icon: Globe,
      title: 'Online Support',
      primary: '24/7 Available',
      secondary: 'Live Chat Support',
      description: 'Get instant help anytime'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      <Sidebar 
        onLogout={onLogout} 
        onDashboardOpen={onDashboardOpen}
        onContactOpen={() => {}}
        onFreeResourcesOpen={onFreeResourcesOpen}
        onSettingsOpen={onSettingsOpen}
        currentPage="contact" 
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
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Contact Us</h1>
              <p className="text-muted-foreground">Get in touch with our team</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className={`lg:col-span-1 space-y-6 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up animate-delay-200' : 'opacity-0'}`}>
            <Card className="border-border/60 bg-card/95">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-card-foreground">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span>Get In Touch</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  We're here to help you succeed in your learning journey
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={info.title} className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-card-foreground">{info.title}</h4>
                      <p className="text-sm text-primary font-medium">{info.primary}</p>
                      <p className="text-sm text-muted-foreground">{info.secondary}</p>
                      <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card className="border-border/60 bg-card/95">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-card-foreground">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Office Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-card-foreground">Monday - Friday</span>
                  <span className="text-muted-foreground">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-card-foreground">Saturday</span>
                  <span className="text-muted-foreground">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-card-foreground">Sunday</span>
                  <span className="text-muted-foreground">Closed</span>
                </div>
                <div className="pt-2 border-t border-border/60">
                  <p className="text-xs text-muted-foreground">
                    All times are in Indian Standard Time (IST)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-2 transition-all duration-1200 ${isVisible ? 'animate-fade-in-up animate-delay-400' : 'opacity-0'}`}>
            <Card className="border-border/60 bg-card/95">
              <CardHeader>
                <CardTitle className="text-card-foreground">Send us a Message</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-card-foreground">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                        className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject" className="text-card-foreground">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="What is this regarding?"
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-card-foreground">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary/50 resize-none"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full md:w-auto hover:scale-105 transition-transform duration-300"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Copyright Section */}
        <div className={`mt-12 transition-all duration-1400 ${isVisible ? 'animate-fade-in-up animate-delay-600' : 'opacity-0'}`}>
          <Card className="border-border/60 bg-card/95">
            <CardContent className="p-8">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-2 text-primary">
                  <Heart className="h-5 w-5 fill-current" />
                  <span className="font-medium">Made with love for students</span>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-card-foreground">CookYourBoards</h3>
                  <p className="text-muted-foreground">
                    Empowering students with AI-powered learning solutions for board exam success
                  </p>
                </div>
                
                <div className="border-t border-border/60 pt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    © 2025 CookYourBoards. All rights reserved.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Designed and developed with passion for education. 
                    Helping students achieve their academic goals since 2025.
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
                  <span>Privacy Policy</span>
                  <span>•</span>
                  <span>Terms of Service</span>
                  <span>•</span>
                  <span>Cookie Policy</span>
                  <span>•</span>
                  <span>Accessibility</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}