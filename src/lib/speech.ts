import { stripRuby } from '../content/rubyParser';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/**
 * Speaks a Japanese sentence using the browser's built-in Web Speech API (ja-JP).
 * Zero backend, zero audio asset bloat.
 */
export function speakJapanese(rawText: string, rate = 0.92): void {
  if (!isSpeechSupported()) return;
  const text = stripRuby(rawText)
    .replace(/[[\]／]/g, '')
    .trim();
  if (!text) return;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ja-JP';
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const jpVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('ja') && v.localService) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jpVoice) utter.voice = jpVoice;

  window.speechSynthesis.speak(utter);
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}
