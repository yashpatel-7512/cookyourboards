import { useEffect, useRef } from 'react';

interface SoundEffectsProps {
  correctAnswers: number;
  totalQuestions: number;
  onCorrectAnswer?: () => void;
  onWrongAnswer?: () => void;
  onQuizComplete?: (percentage: number) => void;
}

export default function SoundEffects({ 
  correctAnswers, 
  totalQuestions, 
  onCorrectAnswer, 
  onWrongAnswer, 
  onQuizComplete 
}: SoundEffectsProps) {
  const lastCorrectCount = useRef(0);
  const lastTotalAnswered = useRef(0);
  const crackleAudioRef = useRef<HTMLAudioElement | null>(null);
  const sizzleAudioRef = useRef<HTMLAudioElement | null>(null);
  
  // Calculate current answered questions
  const currentAnswered = correctAnswers + (totalQuestions - correctAnswers);
  
  // Create audio elements on mount
  useEffect(() => {
    generateCrackleSound();
    generateSizzleSound();
    
    return () => {
      crackleAudioRef.current?.pause();
      sizzleAudioRef.current?.pause();
    };
  }, []);

  // Detect answer changes and play appropriate sounds
  useEffect(() => {
    // Only trigger sounds if answers have increased
    if (currentAnswered > lastTotalAnswered.current) {
      const wasCorrect = correctAnswers > lastCorrectCount.current;
      
      if (wasCorrect) {
        playCrackleSound();
        onCorrectAnswer?.();
      } else {
        playSizzleSound();
        onWrongAnswer?.();
      }
    }
    
    lastCorrectCount.current = correctAnswers;
    lastTotalAnswered.current = currentAnswered;
  }, [correctAnswers, currentAnswered, onCorrectAnswer, onWrongAnswer]);

  // Trigger completion sound when quiz is finished
  useEffect(() => {
    if (totalQuestions > 0 && currentAnswered === totalQuestions) {
      const percentage = Math.round((correctAnswers / totalQuestions) * 100);
      setTimeout(() => playCompletionSound(percentage), 500);
    }
  }, [correctAnswers, totalQuestions, currentAnswered]);

  const generateCrackleSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const duration = 0.8;
      const sampleRate = audioContext.sampleRate;
      const frameCount = sampleRate * duration;
      const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
      const channelData = buffer.getChannelData(0);
      
      // Generate crackling fire sound
      for (let i = 0; i < frameCount; i++) {
        const t = i / sampleRate;
        let sample = 0;
        
        // Add multiple layers for crackling effect
        sample += Math.random() * 0.3 * Math.exp(-t * 3); // Random crackle
        sample += Math.sin(2 * Math.PI * 200 * t) * 0.1 * Math.exp(-t * 2); // Low rumble
        sample += Math.sin(2 * Math.PI * 800 * t) * 0.05 * Math.exp(-t * 4); // High crackle
        
        // Add pops and crackles
        if (Math.random() < 0.02) {
          sample += (Math.random() - 0.5) * 0.8 * Math.exp(-t * 5);
        }
        
        channelData[i] = sample * 0.3; // Overall volume
      }
      
      const wavBlob = bufferToWave(buffer, sampleRate);
      crackleAudioRef.current = new Audio(URL.createObjectURL(wavBlob));
    } catch (error) {
      console.warn('Could not generate crackle sound:', error);
    }
  };

  const generateSizzleSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const duration = 0.6;
      const sampleRate = audioContext.sampleRate;
      const frameCount = sampleRate * duration;
      const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
      const channelData = buffer.getChannelData(0);
      
      // Generate sizzling sound
      for (let i = 0; i < frameCount; i++) {
        const t = i / sampleRate;
        let sample = 0;
        
        // High frequency sizzle
        sample += (Math.random() - 0.5) * 0.4 * Math.exp(-t * 2);
        sample += Math.sin(2 * Math.PI * 4000 * t) * 0.1 * Math.exp(-t * 3);
        sample += Math.sin(2 * Math.PI * 6000 * t) * 0.05 * Math.exp(-t * 4);
        
        channelData[i] = sample * 0.25;
      }
      
      const wavBlob = bufferToWave(buffer, sampleRate);
      sizzleAudioRef.current = new Audio(URL.createObjectURL(wavBlob));
    } catch (error) {
      console.warn('Could not generate sizzle sound:', error);
    }
  };

  // Simple WAV file generation
  const bufferToWave = (buffer: AudioBuffer, sampleRate: number) => {
    const length = buffer.length;
    const arrayBuffer = new ArrayBuffer(44 + length * 2);
    const view = new DataView(arrayBuffer);
    const channelData = buffer.getChannelData(0);
    
    // WAV header
    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + length * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, length * 2, true);
    
    // Convert samples
    let offset = 44;
    for (let i = 0; i < length; i++) {
      const sample = Math.max(-1, Math.min(1, channelData[i]));
      view.setInt16(offset, sample * 0x7FFF, true);
      offset += 2;
    }
    
    return new Blob([arrayBuffer], { type: 'audio/wav' });
  };

  const playCrackleSound = () => {
    if (crackleAudioRef.current) {
      crackleAudioRef.current.currentTime = 0;
      crackleAudioRef.current.volume = 0.3;
      crackleAudioRef.current.play().catch(() => {
        // Ignore autoplay restrictions
      });
    }
  };

  const playSizzleSound = () => {
    if (sizzleAudioRef.current) {
      sizzleAudioRef.current.currentTime = 0;
      sizzleAudioRef.current.volume = 0.2;
      sizzleAudioRef.current.play().catch(() => {
        // Ignore autoplay restrictions
      });
    }
  };

  const playCompletionSound = (percentage: number) => {
    // Different sounds based on performance
    if (percentage >= 90) {
      // Excellent - play extended crackling sound
      if (crackleAudioRef.current) {
        crackleAudioRef.current.volume = 0.4;
        crackleAudioRef.current.play().catch(() => {});
        setTimeout(() => {
          if (crackleAudioRef.current) {
            crackleAudioRef.current.play().catch(() => {});
          }
        }, 800);
      }
      console.log('🔥 EXCELLENT! Big fire celebration!');
    } else if (percentage >= 70) {
      // Good - play normal crackling
      if (crackleAudioRef.current) {
        crackleAudioRef.current.volume = 0.3;
        crackleAudioRef.current.play().catch(() => {});
      }
      console.log('🔥 Good! Fire crackling steadily');
    } else if (percentage >= 50) {
      // Average - play softer crackle
      if (crackleAudioRef.current) {
        crackleAudioRef.current.volume = 0.2;
        crackleAudioRef.current.play().catch(() => {});
      }
      console.log('🔥 Average! Small fire');
    } else {
      // Poor - play sizzle (dying fire)
      if (sizzleAudioRef.current) {
        sizzleAudioRef.current.volume = 0.3;
        sizzleAudioRef.current.play().catch(() => {});
      }
      console.log('💨 Poor! Fire sizzling out');
    }
    
    onQuizComplete?.(percentage);
  };

  // This component doesn't render anything visible
  return null;
}