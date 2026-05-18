import { useRef, useEffect, useCallback, useState } from "react";

export interface SpeechOptions {
  lang?: string;
  onEnd?: () => void;
  onStart?: () => void;
  onBoundary?: (event: SpeechSynthesisEvent) => void;
}

export function useSpeechSynthesis() {
  const synthRef = useRef<SpeechSynthesis | null>(
    typeof window !== "undefined" ? window.speechSynthesis : null
  );
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!synthRef.current) return;
    
    const updateVoices = () => {
      setVoices(synthRef.current?.getVoices() || []);
    };

    updateVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = updateVoices;
    }

    return () => {
      if (synthRef.current) synthRef.current.onvoiceschanged = null;
    };
  }, []);

  const stop = useCallback(() => {
    if (synthRef.current) {
      if (utteranceRef.current) {
        utteranceRef.current.onend = null;
        utteranceRef.current.onstart = null;
        utteranceRef.current.onerror = null;
        utteranceRef.current.onboundary = null;
      }
      synthRef.current.cancel();
    }
  }, []);

  const speak = useCallback((text: string, options: SpeechOptions = {}) => {
    if (!synthRef.current) return;

    if (utteranceRef.current) {
      utteranceRef.current.onend = null;
      utteranceRef.current.onstart = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current.onboundary = null;
    }
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (options.lang) {
      utterance.lang = options.lang;
      
      // Find a matching voice for the language
      // Special case for Hebrew (some browsers use 'iw' instead of 'he')
      const targetLang = options.lang.toLowerCase();
      const isHebrew = targetLang.startsWith('he') || targetLang.startsWith('iw');
      
      let voice = voices.find(v => v.lang.toLowerCase() === targetLang);
      
      if (!voice) {
        voice = voices.find(v => {
          const vLang = v.lang.toLowerCase();
          if (isHebrew) {
            return vLang.startsWith('he') || vLang.startsWith('iw');
          }
          return vLang.startsWith(targetLang.split('-')[0]);
        });
      }
      
      if (voice) {
        utterance.voice = voice;
      }
    }

    utterance.onstart = () => {
      options.onStart?.();
    };

    utterance.onend = () => {
      options.onEnd?.();
    };

    utterance.onboundary = (event) => {
      options.onBoundary?.(event);
    };

    utterance.onerror = (event) => {
      console.error("SpeechSynthesis error", event);
      options.onEnd?.(); // Treat error as end to avoid getting stuck
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  }, [voices]); // Depend on voices so it uses the updated list

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return { speak, stop };
}
