import React, { createContext, useContext, useState, useEffect } from 'react';
import { UiMode, ThemeMode, FontScale, TechComfort } from '../types/index.js';
import { speech } from '../services/speechService.js';

interface AccessibilityContextType {
  uiMode: UiMode;
  setUiMode: (mode: UiMode) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  fontSize: FontScale;
  setFontSize: (size: FontScale) => void;
  voiceGuidance: boolean;
  setVoiceGuidance: (enabled: boolean) => void;
  applyTechComfortProfile: (comfort: TechComfort) => void;
  speak: (text: string, interrupt?: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [uiMode, setUiModeState] = useState<UiMode>(() => {
    return (localStorage.getItem('aura_ui_mode') as UiMode) || 'simplified_3tap';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('aura_theme') as ThemeMode) || 'dark';
  });

  const [fontSize, setFontSizeState] = useState<FontScale>(() => {
    return (localStorage.getItem('aura_font_size') as FontScale) || 'large';
  });

  const [voiceGuidance, setVoiceGuidanceState] = useState<boolean>(() => {
    const saved = localStorage.getItem('aura_voice_guidance');
    return saved !== null ? saved === 'true' : true;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aura_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
    localStorage.setItem('aura_font_size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.setAttribute('data-ui-mode', uiMode);
    localStorage.setItem('aura_ui_mode', uiMode);
  }, [uiMode]);

  useEffect(() => {
    speech.setEnabled(voiceGuidance);
    localStorage.setItem('aura_voice_guidance', String(voiceGuidance));
  }, [voiceGuidance]);

  const setUiMode = (mode: UiMode) => {
    setUiModeState(mode);
    if (voiceGuidance) {
      speech.speak(mode === 'simplified_3tap' ? 'Simplified mode activated. Actions are now simple and large.' : 'Standard banking mode activated.');
    }
  };

  const setTheme = (t: ThemeMode) => {
    setThemeState(t);
    if (voiceGuidance) {
      speech.speak(`Theme changed to ${t === 'high-contrast' ? 'High Contrast' : t}`);
    }
  };

  const setFontSize = (s: FontScale) => {
    setFontSizeState(s);
    if (voiceGuidance) {
      speech.speak(`Font size set to ${s}`);
    }
  };

  const setVoiceGuidance = (enabled: boolean) => {
    setVoiceGuidanceState(enabled);
    if (enabled) {
      speech.speak('Voice guidance turned on. I will read important information for you.');
    }
  };

  // Adapts all UI parameters automatically when a user defines their tech comfort
  const applyTechComfortProfile = (comfort: TechComfort) => {
    if (comfort === 'low') {
      setUiModeState('simplified_3tap');
      setFontSizeState('xlarge');
      setVoiceGuidanceState(true);
      speech.speak('Simplified mode is enabled for you with extra large text and voice guidance.');
    } else if (comfort === 'medium') {
      setUiModeState('standard');
      setFontSizeState('large');
    } else {
      setUiModeState('standard');
      setFontSizeState('normal');
    }
  };

  const speak = (text: string, interrupt = true) => {
    if (voiceGuidance) {
      speech.speak(text, interrupt);
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
        uiMode,
        setUiMode,
        theme,
        setTheme,
        fontSize,
        setFontSize,
        voiceGuidance,
        setVoiceGuidance,
        applyTechComfortProfile,
        speak
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};