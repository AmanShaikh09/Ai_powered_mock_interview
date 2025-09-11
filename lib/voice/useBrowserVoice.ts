import { useEffect, useRef, useState } from "react";

// Free STT/TTS via Chrome's Web Speech API
export function useBrowserVoice() {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const start = () => {
    if (!recognitionRef.current) return;
    recognitionRef.current.lang = "en-US";
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.start();
    setListening(true);
  };

  const stop = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  useEffect(() => {
    const SR = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SR) return setSupported(false);
    const r = new SR();
    r.onresult = (e: any) => {
      let finalText = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        finalText += e.results[i][0].transcript;
      }
      setTranscript(finalText.trim());
    };
    r.onend = () => setListening(false);
    recognitionRef.current = r;
    setSupported(true);
  }, []);

  return { supported, listening, transcript, start, stop, speak, setTranscript };
}
