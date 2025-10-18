import React, { useState, useEffect, createContext, useContext } from 'react';
import Homepage from './components/Homepage';
import Dashboard from './components/Dashboard';
import GradePage from './components/GradePage';
import SubjectPage from './components/SubjectPage';
import ExamSpecialPage from './components/ExamSpecialPage';
import MockTestPage from './components/MockTestPage';
import SettingsPage from './components/SettingsPage';
import ContactPage from './components/ContactPage';
import FreeResourcesPage from './components/FreeResourcesPage';
import MCQQuiz from './components/MCQQuiz';
import SubjectiveQuiz from './components/SubjectiveQuiz';
import CaseBasedQuiz from './components/CaseBasedQuiz';
import ChapterTest from './components/ChapterTest';

/**
 * Interface defining the appearance settings structure
 * Controls theme, accent color, and font size preferences
 */
interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system';  // Theme preference: light, dark, or follow system
  accentColor: 'orange' | 'blue' | 'green' | 'purple' | 'red' | 'teal';  // UI accent color
  fontSize: 'small' | 'medium' | 'large';  // Text size preference
}

/**
 * Interface for the Theme Context providing theme-related functionality
 * Used throughout the app for consistent theming and settings management
 */
interface ThemeContextType {
  isDark: boolean;  // Current dark mode state
  appearance: AppearanceSettings;  // Current saved appearance settings
  tempAppearance: AppearanceSettings;  // Temporary settings for preview before saving
  updateAppearance: (settings: Partial<AppearanceSettings>) => void;  // Update and save settings immediately
  updateTempAppearance: (settings: Partial<AppearanceSettings>) => void;  // Update temporary settings for preview
  saveAppearanceSettings: () => Promise<boolean>;  // Save temporary settings as permanent
  resetTempSettings: () => void;  // Reset temporary settings to saved values
  hasUnsavedChanges: boolean;  // Whether there are unsaved appearance changes
  toggleTheme: () => void;  // Quick toggle between light/dark mode
}

/**
 * React Context for theme management
 * Provides theme-related functionality to all child components
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Custom hook to access theme context
 * Throws error if used outside of ThemeProvider
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

/**
 * Default appearance settings used as fallback
 * Applied when no saved settings exist or localStorage fails
 */
const defaultAppearance: AppearanceSettings = {
  theme: 'system',
  accentColor: 'orange',
  fontSize: 'medium'
};

export default function App() {
  // ========== NAVIGATION STATE ==========
  // Controls which page/component is currently displayed
  const [currentPage, setCurrentPage] = useState('homepage');
  
  // User selection states for navigation hierarchy
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);  // Selected grade (6-12)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);  // Selected subject
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);  // Selected chapter or special identifier
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);  // Multiple chapters for special quizzes
  const [quizType, setQuizType] = useState<string | null>(null);  // Type of quiz being taken
  const [isLoggedIn, setIsLoggedIn] = useState(false);  // Login state (currently unused - direct dashboard access)

  // ========== THEME AND APPEARANCE STATE ==========
  const [isDark, setIsDark] = useState(false);  // Current dark mode state
  const [appearance, setAppearance] = useState<AppearanceSettings>(defaultAppearance);  // Saved appearance settings
  const [tempAppearance, setTempAppearance] = useState<AppearanceSettings>(defaultAppearance);  // Temporary settings for preview

  // ========== THEME UTILITY FUNCTIONS ==========
  
  /**
   * Determines if dark mode should be active based on theme setting and system preference
   * @param theme - The theme setting ('light', 'dark', or 'system')
   * @param systemPreference - Whether the system prefers dark mode
   * @returns boolean indicating if dark mode should be active
   */
  const shouldBeDark = (theme: string, systemPreference: boolean) => {
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    return systemPreference; // Follow system preference for 'system' setting
  };

  /**
   * Applies theme classes to the document root element
   * This updates the global CSS variables defined in globals.css
   * @param settings - The appearance settings to apply
   * @param darkMode - Whether dark mode should be active
   */
  const applyTheme = (settings: AppearanceSettings, darkMode: boolean) => {
    const root = document.documentElement;
    
    // Remove all existing theme classes to avoid conflicts
    root.classList.remove('dark', 'light');
    root.classList.remove('accent-orange', 'accent-blue', 'accent-green', 'accent-purple', 'accent-red', 'accent-teal');
    root.classList.remove('font-small', 'font-medium', 'font-large');
    
    // Apply new theme classes
    root.classList.add(darkMode ? 'dark' : 'light');  // Dark/light mode
    root.classList.add(`accent-${settings.accentColor}`);  // Accent color
    root.classList.add(`font-${settings.fontSize}`);  // Font size
  };

  // ========== THEME INITIALIZATION ==========
  useEffect(() => {
    // Load saved appearance settings from localStorage on app startup
    const savedAppearance = localStorage.getItem('appearance');
    let parsedAppearance = defaultAppearance;
    
    if (savedAppearance) {
      try {
        // Merge saved settings with defaults to handle missing properties
        parsedAppearance = { ...defaultAppearance, ...JSON.parse(savedAppearance) };
      } catch (e) {
        console.error('Failed to parse appearance settings:', e);
      }
    }
    
    // Set both current and temporary settings to loaded values
    setAppearance(parsedAppearance);
    setTempAppearance(parsedAppearance);
    
    // Determine initial dark mode state based on settings and system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = shouldBeDark(parsedAppearance.theme, prefersDark);
    
    setIsDark(shouldUseDark);
    applyTheme(parsedAppearance, shouldUseDark);
    
    // Listen for system theme changes to update 'system' theme setting
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only update if user has 'system' theme selected
      if (parsedAppearance.theme === 'system') {
        setIsDark(e.matches);
        applyTheme(parsedAppearance, e.matches);
      }
    };
    
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  // ========== APPEARANCE MANAGEMENT FUNCTIONS ==========
  
  /**
   * Updates and immediately saves appearance settings
   * Used for quick changes that should be saved immediately
   * @param newSettings - Partial settings to update
   */
  const updateAppearance = (newSettings: Partial<AppearanceSettings>) => {
    const updatedAppearance = { ...appearance, ...newSettings };
    setAppearance(updatedAppearance);
    setTempAppearance(updatedAppearance);
    
    // Save to localStorage immediately
    localStorage.setItem('appearance', JSON.stringify(updatedAppearance));
    
    // Update dark mode state and apply theme if theme changed
    if (newSettings.theme !== undefined) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldUseDark = shouldBeDark(updatedAppearance.theme, prefersDark);
      setIsDark(shouldUseDark);
      applyTheme(updatedAppearance, shouldUseDark);
    } else {
      // Just apply visual changes for other settings
      applyTheme(updatedAppearance, isDark);
    }
  };

  /**
   * Updates temporary appearance settings for preview
   * Used in settings page to show changes before saving
   * @param newSettings - Partial settings to update temporarily
   */
  const updateTempAppearance = (newSettings: Partial<AppearanceSettings>) => {
    const updatedTempAppearance = { ...tempAppearance, ...newSettings };
    setTempAppearance(updatedTempAppearance);
    
    // Apply changes immediately for preview (but don't save)
    if (newSettings.theme !== undefined) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldUseDark = shouldBeDark(updatedTempAppearance.theme, prefersDark);
      setIsDark(shouldUseDark);
      applyTheme(updatedTempAppearance, shouldUseDark);
    } else {
      applyTheme(updatedTempAppearance, isDark);
    }
  };

  /**
   * Saves temporary appearance settings as permanent
   * Used in settings page when user clicks "Save Changes"
   * @returns Promise<boolean> indicating success/failure
   */
  const saveAppearanceSettings = async (): Promise<boolean> => {
    return new Promise((resolve) => {
      // Simulate saving delay for better UX feedback
      setTimeout(() => {
        try {
          setAppearance(tempAppearance);
          localStorage.setItem('appearance', JSON.stringify(tempAppearance));
          
          // Apply final theme settings
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          const shouldUseDark = shouldBeDark(tempAppearance.theme, prefersDark);
          setIsDark(shouldUseDark);
          applyTheme(tempAppearance, shouldUseDark);
          
          resolve(true);
        } catch (error) {
          console.error('Failed to save appearance settings:', error);
          resolve(false);
        }
      }, 500); // 500ms delay for UX feedback
    });
  };

  /**
   * Resets temporary settings to saved values
   * Used when user cancels changes in settings page
   */
  const resetTempSettings = () => {
    setTempAppearance(appearance);
    
    // Revert visual changes to saved settings
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = shouldBeDark(appearance.theme, prefersDark);
    setIsDark(shouldUseDark);
    applyTheme(appearance, shouldUseDark);
  };

  // Check if there are unsaved changes by comparing saved and temporary settings
  const hasUnsavedChanges = JSON.stringify(appearance) !== JSON.stringify(tempAppearance);

  /**
   * Quick toggle between light and dark themes
   * Used for theme toggle buttons throughout the app
   */
  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    updateAppearance({ theme: newTheme });
  };

  // ========== NAVIGATION HANDLERS ==========
  
  /**
   * Handles user login (currently unused - direct dashboard access)
   * Sets login state and navigates to dashboard
   */
  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  /**
   * Handles grade selection from dashboard
   * @param grade - Selected grade number (6-12)
   */
  const handleGradeSelect = (grade: number) => {
    setSelectedGrade(grade);
    setCurrentPage('grade');
  };

  /**
   * Handles subject selection from grade page
   * @param subject - Selected subject name
   */
  const handleSubjectSelect = (subject: string) => {
    setSelectedSubject(subject);
    setCurrentPage('subject');
  };

  /**
   * Handles quiz start from Exam Special page
   * Sets up quiz parameters and navigates to appropriate quiz component
   * @param type - Type of quiz (MCQ, Subjective, Case Based, Comprehensive Test)
   * @param chapters - Array of selected chapters for the quiz
   */
  const handleExamSpecialQuizStart = (type: string, chapters: string[]) => {
    setQuizType(type);
    setSelectedChapters(chapters);
    setSelectedChapter('Exam Special'); // Special identifier for Exam Special quizzes
    
    // Navigate to appropriate quiz component based on type
    switch (type) {
      case 'MCQ':
        setCurrentPage('mcq-quiz');
        break;
      case 'Subjective':
        setCurrentPage('subjective-quiz');
        break;
      case 'Case Based':
        setCurrentPage('case-based-quiz');
        break;
      case 'Comprehensive Test':
        setCurrentPage('chapter-test');
        break;
      default:
        setCurrentPage('exam-special');
    }
  };

  /**
   * Handles quiz start from Mock Test page
   * All mock tests use the comprehensive test format
   * @param type - Type of mock test
   * @param chapters - Array of selected chapters for the test
   */
  const handleMockTestQuizStart = (type: string, chapters: string[]) => {
    setQuizType(type);
    setSelectedChapters(chapters);
    setSelectedChapter('Mock Test'); // Special identifier for Mock Tests
    
    // Mock tests always use the comprehensive test format
    setCurrentPage('chapter-test');
  };

  /**
   * Opens Exam Special page for a subject
   * @param subject - Subject name to open Exam Special for
   */
  const handleExamSpecialOpen = (subject: string) => {
    setSelectedSubject(subject);
    setCurrentPage('exam-special');
  };

  /**
   * Opens Mock Test page for a subject
   * @param subject - Subject name to open Mock Test for
   */
  const handleMockTestOpen = (subject: string) => {
    setSelectedSubject(subject);
    setCurrentPage('mock-test');
  };

  /**
   * Navigates back to Exam Special page from quiz
   * Clears quiz-related state
   */
  const handleBackToExamSpecial = () => {
    setCurrentPage('exam-special');
    setSelectedChapter(null);
    setSelectedChapters([]);
    setQuizType(null);
  };

  /**
   * Navigates back to Mock Test page from quiz
   * Clears quiz-related state
   */
  const handleBackToMockTest = () => {
    setCurrentPage('mock-test');
    setSelectedChapter(null);
    setSelectedChapters([]);
    setQuizType(null);
  };

  /**
   * Handles regular quiz start from subject page
   * @param type - Type of quiz (MCQ, Subjective, Case Based, Chapter Test)
   * @param chapter - Chapter name for the quiz
   */
  const handleQuizStart = (type: string, chapter: string) => {
    setQuizType(type);
    setSelectedChapter(chapter);
    
    // Navigate to appropriate quiz component
    switch (type) {
      case 'MCQ':
        setCurrentPage('mcq-quiz');
        break;
      case 'Subjective':
        setCurrentPage('subjective-quiz');
        break;
      case 'Case Based':
        setCurrentPage('case-based-quiz');
        break;
      case 'Chapter Test':
        setCurrentPage('chapter-test');
        break;
      default:
        setCurrentPage('subject');
    }
  };

  /**
   * Opens settings page
   */
  const handleSettingsOpen = () => {
    setCurrentPage('settings');
  };

  /**
   * Opens contact page
   */
  const handleContactOpen = () => {
    setCurrentPage('contact');
  };

  /**
   * Opens free resources page
   */
  const handleFreeResourcesOpen = () => {
    setCurrentPage('free-resources');
  };

  /**
   * Navigates back to dashboard and clears all selection state
   */
  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setSelectedGrade(null);
    setSelectedSubject(null);
    setSelectedChapter(null);
    setQuizType(null);
  };

  /**
   * Navigates back to grade page and clears subject/quiz state
   */
  const handleBackToGrade = () => {
    setCurrentPage('grade');
    setSelectedSubject(null);
    setSelectedChapter(null);
    setQuizType(null);
  };

  /**
   * Navigates back to subject page and clears quiz state
   */
  const handleBackToSubject = () => {
    setCurrentPage('subject');
    setSelectedChapter(null);
    setQuizType(null);
  };

  /**
   * Handles user logout (resets entire app state)
   */
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('homepage');
    setSelectedGrade(null);
    setSelectedSubject(null);
    setSelectedChapter(null);
    setQuizType(null);
  };

  // ========== THEME CONTEXT VALUE ==========
  // Object containing all theme-related functionality to be provided via context
  const themeValue: ThemeContextType = {
    isDark,
    appearance,
    tempAppearance,
    updateAppearance,
    updateTempAppearance,
    saveAppearanceSettings,
    resetTempSettings,
    hasUnsavedChanges,
    toggleTheme
  };

  // ========== MAIN RENDER ==========
  return (
    <ThemeContext.Provider value={themeValue}>
      <div className="transition-all duration-500 ease-out">
        {/* ========== HOMEPAGE ========== */}
        {currentPage === 'homepage' && (
          <Homepage 
            onLogin={handleLogin} 
            onContactOpen={handleContactOpen} 
          />
        )}

        {/* ========== UTILITY PAGES ========== */}
        {currentPage === 'contact' && (
          <ContactPage 
            onBack={() => setCurrentPage('homepage')}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {currentPage === 'free-resources' && (
          <FreeResourcesPage 
            onBack={handleBackToDashboard}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {currentPage === 'settings' && (
          <SettingsPage 
            onBack={handleBackToDashboard}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
          />
        )}

        {/* ========== LEARNING NAVIGATION PAGES ========== */}
        {currentPage === 'subject' && selectedGrade && selectedSubject && (
          <SubjectPage 
            grade={selectedGrade}
            subject={selectedSubject}
            onBack={handleBackToGrade}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
            onQuizStart={handleQuizStart}
          />
        )}

        {currentPage === 'grade' && selectedGrade && (
          <GradePage 
            grade={selectedGrade} 
            onBack={handleBackToDashboard}
            onSubjectSelect={handleSubjectSelect}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
            onExamSpecialOpen={handleExamSpecialOpen}
            onMockTestOpen={handleMockTestOpen}
          />
        )}

        {/* ========== SPECIAL QUIZ PAGES ========== */}
        {currentPage === 'exam-special' && selectedGrade && selectedSubject && (
          <ExamSpecialPage 
            grade={selectedGrade}
            subject={selectedSubject}
            onBack={handleBackToGrade}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
            onQuizStart={handleExamSpecialQuizStart}
          />
        )}

        {currentPage === 'mock-test' && selectedGrade && selectedSubject && (
          <MockTestPage 
            grade={selectedGrade}
            subject={selectedSubject}
            onBack={handleBackToGrade}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
            onQuizStart={handleMockTestQuizStart}
          />
        )}

        {/* ========== QUIZ COMPONENTS ========== */}
        {/* MCQ Quiz - Multiple Choice Questions */}
        {currentPage === 'mcq-quiz' && selectedGrade && selectedSubject && selectedChapter && quizType === 'MCQ' && (
          <MCQQuiz 
            grade={selectedGrade}
            subject={selectedSubject}
            chapter={selectedChapter}
            onBack={selectedChapter === 'Exam Special' ? handleBackToExamSpecial : selectedChapter === 'Mock Test' ? handleBackToMockTest : handleBackToSubject}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {/* Subjective Quiz - Written Answer Questions */}
        {currentPage === 'subjective-quiz' && selectedGrade && selectedSubject && selectedChapter && quizType === 'Subjective' && (
          <SubjectiveQuiz 
            grade={selectedGrade}
            subject={selectedSubject}
            chapter={selectedChapter}
            onBack={selectedChapter === 'Exam Special' ? handleBackToExamSpecial : selectedChapter === 'Mock Test' ? handleBackToMockTest : handleBackToSubject}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {/* Case Based Quiz - Scenario-based Questions */}
        {currentPage === 'case-based-quiz' && selectedGrade && selectedSubject && selectedChapter && quizType === 'Case Based' && (
          <CaseBasedQuiz 
            grade={selectedGrade}
            subject={selectedSubject}
            chapter={selectedChapter}
            onBack={selectedChapter === 'Exam Special' ? handleBackToExamSpecial : selectedChapter === 'Mock Test' ? handleBackToMockTest : handleBackToSubject}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {/* Chapter Test - Comprehensive Testing (includes Mock Tests) */}
        {currentPage === 'chapter-test' && selectedGrade && selectedSubject && selectedChapter && (quizType === 'Chapter Test' || quizType === 'Comprehensive Test' || quizType?.includes('Mock Test')) && (
          <ChapterTest 
            grade={selectedGrade}
            subject={selectedSubject}
            chapter={selectedChapter}
            onBack={selectedChapter === 'Exam Special' ? handleBackToExamSpecial : selectedChapter === 'Mock Test' ? handleBackToMockTest : handleBackToSubject}
            onLogout={handleLogout}
            onDashboardOpen={handleBackToDashboard}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
            onSettingsOpen={handleSettingsOpen}
          />
        )}

        {/* ========== DASHBOARD ========== */}
        {currentPage === 'dashboard' && (
          <Dashboard 
            onGradeSelect={handleGradeSelect}
            onSettingsOpen={handleSettingsOpen}
            onLogout={handleLogout}
            onContactOpen={handleContactOpen}
            onFreeResourcesOpen={handleFreeResourcesOpen}
          />
        )}
      </div>
    </ThemeContext.Provider>
  );
}