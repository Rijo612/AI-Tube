"use client";
import { toast } from "sonner";
import { Mic } from "lucide-react";

type Props = {
  onResult: (text: string) => void;
};

export default function VoiceSearch({ onResult }: Props) {
  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onResult(text);
    };

    recognition.start();
  };

  return (
    <button
      onClick={startListening}
      className="bg-zinc-800 hover:bg-zinc-700 p-3 rounded-full"
    >
      <Mic size={22} />
    </button>
  );
}