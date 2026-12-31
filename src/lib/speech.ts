import { stripRuby } from '../content/rubyParser';

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeAudio: HTMLAudioElement | null = null;
let fallbackQueueAbort = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    refreshVoices();
  });
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && ('speechSynthesis' in window || typeof Audio !== 'undefined');
}

function getJapaneseVoice(): SpeechSynthesisVoice | undefined {
  const voices = refreshVoices();
  const jp = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jp.length === 0) return undefined;
  // Prefer neural/high-quality Japanese voices if available
  return (
    jp.find((v) => /google|nanami|haruka|kyoko|o-ren/i.test(v.name)) ??
    jp.find((v) => v.localService) ??
    jp[0]
  );
}

/** Splits long Japanese sentences into <= 160-char chunks at natural punctuation. */
function chunkJapanese(text: string): string[] {
  if (text.length <= 160) return [text];
  const parts = text.split(/(?<=[。！？、])/);
  const chunks: string[] = [];
  let current = '';
  for (const part of parts) {
    if ((current + part).length > 160 && current) {
      chunks.push(current.trim());
      current = part;
    } else {
      current += part;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function playFallbackAudio(text: string, rate = 0.95): void {
  stopSpeaking();
  fallbackQueueAbort = false;
  const chunks = chunkJapanese(text);

  const playIndex = (idx: number) => {
    if (fallbackQueueAbort || idx >= chunks.length) {
      activeAudio = null;
      return;
    }
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${encodeURIComponent(
      chunks[idx]
    )}`;
    const audio = new Audio(url);
    audio.playbackRate = Math.min(Math.max(rate, 0.75), 1.15);
    activeAudio = audio;
    audio.onended = () => playIndex(idx + 1);
    audio.onerror = () => {
      activeAudio = null;
    };
    audio.play().catch(() => {
      activeAudio = null;
    });
  };

  playIndex(0);
}

/**
 * 2-Tier Japanese Audio Engine:
 * 1) Uses native browser Web Speech API when a real `ja-JP` voice is installed.
 * 2) Automatically falls back to native `ja` MP3 TTS stream on OS/browsers
 *    without a Japanese speech pack (e.g. default Windows en-US installs).
 */
export function speakJapanese(rawText: string, rate = 0.94): void {
  if (!isSpeechSupported()) return;
  const text = stripRuby(rawText)
    .replace(/[[\]／]/g, '')
    .trim();
  if (!text) return;

  stopSpeaking();

  const jpVoice = getJapaneseVoice();
  if (!jpVoice) {
    playFallbackAudio(text, rate);
    return;
  }

  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.voice = jpVoice;
    utter.rate = rate;
    utter.onerror = () => {
      // If browser Web Speech synthesis fails mid-call, fall back cleanly
      playFallbackAudio(text, rate);
    };

    // Guard against Chromium's cancel()-then-speak() drop bug
    window.speechSynthesis.resume();
    window.setTimeout(() => {
      window.speechSynthesis.speak(utter);
    }, 30);
  } catch {
    playFallbackAudio(text, rate);
  }
}

export function stopSpeaking(): void {
  fallbackQueueAbort = true;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  }
}
