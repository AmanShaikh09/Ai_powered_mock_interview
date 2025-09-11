"use client";
import { useEffect, useState } from "react";
import { useBrowserVoice } from "@/lib/voice/useBrowserVoice";

// Adjust these imports to your actual helpers if paths differ
import { createInterviewQuestion, submitUserAnswer } from "@/lib/interview";

export default function InterviewFreePage() {
  const [question, setQuestion] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const { supported, listening, transcript, start, stop, speak, setTranscript } = useBrowserVoice();

  useEffect(() => {
    (async () => {
      const q = await createInterviewQuestion();
      setQuestion(q);
      if (supported) speak(`Let's begin. ${q}`);
    })();
  }, [supported]);

  const handleStop = async () => {
    stop();
    const fb = await submitUserAnswer({ question, answer: transcript });
    setFeedback(fb);
    if (supported) speak(fb);
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Mock Interview (Free Voice)</h1>

      <section className="space-y-1">
        <p className="text-sm text-muted-foreground">Question</p>
        <p className="text-lg">{question || "Generating..."}</p>
      </section>

      <section className="space-x-2">
        {!listening ? (
          <button className="px-3 py-2 rounded bg-black text-white" onClick={start}>
            🎤 Start (free voice)
          </button>
        ) : (
          <button className="px-3 py-2 rounded bg-black text-white" onClick={handleStop}>
            ⏹️ Stop & get feedback
          </button>
        )}
      </section>

      <section className="space-y-1">
        <p className="text-sm text-muted-foreground">Your transcript (editable)</p>
        <textarea
          className="w-full h-32 border rounded p-2"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
        />
      </section>

      {!!feedback && (
        <section className="space-y-1">
          <p className="text-sm text-muted-foreground">AI Feedback</p>
          <div className="p-3 border rounded whitespace-pre-wrap">{feedback}</div>
        </section>
      )}
    </main>
  );
}
