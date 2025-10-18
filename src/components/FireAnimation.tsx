import React, { useEffect, useRef, useState } from "react";

interface FireAnimationProps {
  correctAnswers: number;
  totalQuestions: number;
  onCorrectAnswer?: () => void;
  onWrongAnswer?: () => void;
  onQuizComplete?: (percentage: number) => void;
  className?: string;
}

export default function FireAnimation({
  correctAnswers,
  totalQuestions,
  onCorrectAnswer,
  onWrongAnswer,
  onQuizComplete,
  className = "",
}: FireAnimationProps) {
  const [fireSize, setFireSize] = useState(1);
  const [lastCorrectCount, setLastCorrectCount] = useState(0);
  const [lastTotalAnswered, setLastTotalAnswered] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Audio refs
  const crackleAudioRef = useRef<HTMLAudioElement | null>(null);
  const sizzleAudioRef = useRef<HTMLAudioElement | null>(null);
  const completionAudioRef = useRef<HTMLAudioElement | null>(
    null,
  );

  // Calculate current answered questions
  const currentAnswered =
    correctAnswers + (totalQuestions - correctAnswers);

  // Determine if we should trigger sound based on answer changes
  useEffect(() => {
    // Only trigger sounds if answers have increased
    if (currentAnswered > lastTotalAnswered) {
      const wasCorrect = correctAnswers > lastCorrectCount;

      if (wasCorrect) {
        // Correct answer - grow fire and play crackle
        setFireSize((prev) => Math.min(prev + 0.3, 3));
        setIsAnimating(true);
        playCrackleSound();
        onCorrectAnswer?.();
      } else {
        // Wrong answer - shrink fire and play sizzle
        setFireSize((prev) => Math.max(prev - 0.2, 0.5));
        setIsAnimating(true);
        playSizzleSound();
        onWrongAnswer?.();
      }

      // Reset animation after a short delay
      setTimeout(() => setIsAnimating(false), 1000);
    }

    setLastCorrectCount(correctAnswers);
    setLastTotalAnswered(currentAnswered);
  }, [
    correctAnswers,
    currentAnswered,
    lastCorrectCount,
    lastTotalAnswered,
    onCorrectAnswer,
    onWrongAnswer,
  ]);

  // Create audio elements on mount
  useEffect(() => {
    // Create crackle sound (using Audio API to generate fire crackling)
    crackleAudioRef.current = new Audio();

    // Create sizzle sound
    sizzleAudioRef.current = new Audio();

    // Create completion sound
    completionAudioRef.current = new Audio();

    // Generate procedural fire crackling sound
    generateCrackleSound();
    generateSizzleSound();
    generateCompletionSounds();

    return () => {
      crackleAudioRef.current?.pause();
      sizzleAudioRef.current?.pause();
      completionAudioRef.current?.pause();
    };
  }, []);

  const generateCrackleSound = () => {
    if (!crackleAudioRef.current) return;

    try {
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const duration = 0.8;
      const sampleRate = audioContext.sampleRate;
      const frameCount = sampleRate * duration;
      const buffer = audioContext.createBuffer(
        1,
        frameCount,
        sampleRate,
      );
      const channelData = buffer.getChannelData(0);

      // Generate crackling fire sound
      for (let i = 0; i < frameCount; i++) {
        const t = i / sampleRate;
        let sample = 0;

        // Add multiple layers for crackling effect
        sample += Math.random() * 0.3 * Math.exp(-t * 3); // Random crackle
        sample +=
          Math.sin(2 * Math.PI * 200 * t) *
          0.1 *
          Math.exp(-t * 2); // Low rumble
        sample +=
          Math.sin(2 * Math.PI * 800 * t) *
          0.05 *
          Math.exp(-t * 4); // High crackle

        // Add pops and crackles
        if (Math.random() < 0.02) {
          sample +=
            (Math.random() - 0.5) * 0.8 * Math.exp(-t * 5);
        }

        channelData[i] = sample * 0.3; // Overall volume
      }

      // Convert to blob URL
      const source = audioContext.createBufferSource();
      source.buffer = buffer;

      // We'll use a data URL approach for better compatibility
      const wavBlob = bufferToWave(buffer, sampleRate);
      crackleAudioRef.current.src =
        URL.createObjectURL(wavBlob);
    } catch (error) {
      console.warn("Could not generate crackle sound:", error);
    }
  };

  const generateSizzleSound = () => {
    if (!sizzleAudioRef.current) return;

    try {
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const duration = 0.6;
      const sampleRate = audioContext.sampleRate;
      const frameCount = sampleRate * duration;
      const buffer = audioContext.createBuffer(
        1,
        frameCount,
        sampleRate,
      );
      const channelData = buffer.getChannelData(0);

      // Generate sizzling sound
      for (let i = 0; i < frameCount; i++) {
        const t = i / sampleRate;
        let sample = 0;

        // High frequency sizzle
        sample +=
          (Math.random() - 0.5) * 0.4 * Math.exp(-t * 2);
        sample +=
          Math.sin(2 * Math.PI * 4000 * t) *
          0.1 *
          Math.exp(-t * 3);
        sample +=
          Math.sin(2 * Math.PI * 6000 * t) *
          0.05 *
          Math.exp(-t * 4);

        channelData[i] = sample * 0.25;
      }

      const wavBlob = bufferToWave(buffer, sampleRate);
      sizzleAudioRef.current.src = URL.createObjectURL(wavBlob);
    } catch (error) {
      console.warn("Could not generate sizzle sound:", error);
    }
  };

  const generateCompletionSounds = () => {
    // We'll generate different completion sounds based on performance
    // This is a simplified version - in a real app you might use actual audio files
  };

  // Simple WAV file generation
  const bufferToWave = (
    buffer: AudioBuffer,
    sampleRate: number,
  ) => {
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

    writeString(0, "RIFF");
    view.setUint32(4, 36 + length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, length * 2, true);

    // Convert samples
    let offset = 44;
    for (let i = 0; i < length; i++) {
      const sample = Math.max(-1, Math.min(1, channelData[i]));
      view.setInt16(offset, sample * 0x7fff, true);
      offset += 2;
    }

    return new Blob([arrayBuffer], { type: "audio/wav" });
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
      // Excellent - big fire roar
      console.log("🔥 EXCELLENT! Big fire roar!");
    } else if (percentage >= 70) {
      // Good - steady fire
      console.log("🔥 Good! Steady fire crackle");
    } else if (percentage >= 50) {
      // Average - small fire
      console.log("🔥 Average! Small fire");
    } else {
      // Poor - dying fire
      console.log("💨 Poor! Fire dying out");
    }

    onQuizComplete?.(percentage);
  };

  // Trigger completion sound when quiz is finished
  useEffect(() => {
    if (
      totalQuestions > 0 &&
      currentAnswered === totalQuestions
    ) {
      const percentage = Math.round(
        (correctAnswers / totalQuestions) * 100,
      );
      setTimeout(() => playCompletionSound(percentage), 500);
    }
  }, [correctAnswers, totalQuestions, currentAnswered]);

  return (
    <div className={`fire-container ${className}`}>
      <div
        className={`fire-animation ${isAnimating ? "fire-pulse" : ""}`}
        style={{
          transform: `scale(${fireSize})`,
          transition: "transform 0.5s ease-out",
        }}
      >
        {/* Fire SVG */}
        <svg
          width="80"
          height="120"
          viewBox="0 0 80 120"
          className="fire-svg"
        >
          <defs>
            <radialGradient
              id="fireGradient"
              cx="50%"
              cy="80%"
              r="60%"
            >
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="30%" stopColor="#FF6B35" />
              <stop offset="60%" stopColor="#F7931E" />
              <stop offset="100%" stopColor="#DC2626" />
            </radialGradient>
            <filter id="fireGlow">
              <feGaussianBlur
                stdDeviation="3"
                result="coloredBlur"
              />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main fire shape */}
          <path
            d="M40 110 C20 110, 10 90, 15 70 C10 50, 20 40, 30 45 C25 30, 35 20, 45 25 C40 10, 50 5, 55 15 C60 10, 70 15, 65 25 C75 20, 85 30, 80 45 C90 40, 100 50, 95 70 C100 90, 90 110, 70 110 C60 105, 50 105, 40 110 Z"
            fill="url(#fireGradient)"
            filter="url(#fireGlow)"
            className="fire-flame"
          />

          {/* Inner flame details */}
          <path
            d="M40 100 C30 100, 25 85, 28 70 C35 60, 45 65, 50 55 C55 65, 65 60, 72 70 C75 85, 70 100, 60 100 C50 95, 45 95, 40 100 Z"
            fill="#FFD700"
            opacity="0.8"
            className="fire-inner"
          />

          {/* Fire sparkles */}
          <circle
            cx="25"
            cy="60"
            r="2"
            fill="#FFD700"
            opacity="0.9"
            className="fire-spark spark-1"
          />
          <circle
            cx="65"
            cy="45"
            r="1.5"
            fill="#FF6B35"
            opacity="0.8"
            className="fire-spark spark-2"
          />
          <circle
            cx="45"
            cy="30"
            r="1"
            fill="#FFD700"
            opacity="0.7"
            className="fire-spark spark-3"
          />
        </svg>

        {/* Smoke effect */}
        <div className="fire-smoke">
          <div className="smoke-particle smoke-1"></div>
          <div className="smoke-particle smoke-2"></div>
          <div className="smoke-particle smoke-3"></div>
        </div>
      </div>

      {/* Performance indicator */}
      <div className="fire-stats">
        <div className="text-xs text-center text-muted-foreground mt-2">
          🔥 {correctAnswers}/{totalQuestions}
        </div>
        {totalQuestions > 0 && (
          <div className="text-xs text-center text-primary font-medium">
            {Math.round(
              (correctAnswers / totalQuestions) * 100,
            )}
            %
          </div>
        )}
      </div>
    </div>
  );
}