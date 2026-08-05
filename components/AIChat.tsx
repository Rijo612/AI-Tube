"use client";

import { useState } from "react";

type Props = {
  title: string;
  description: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AIChat({
  title,
  description,
}: Props) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

async function sendMessage() {
  if (!question.trim()) return;

  const userMessage: Message = {
    role: "user",
    content: question,
  };

  const updatedMessages: Message[] = [
    ...messages,
    userMessage,
  ];

  setMessages(updatedMessages);
  setLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        question,
        history: updatedMessages,
      }),
    });

    const data = await response.json();

    const assistantMessage: Message = {
      role: "assistant",
      content: data.answer,
    };

    setMessages([
      ...updatedMessages,
      assistantMessage,
    ]);
  } catch (error) {
    console.error(error);

    const assistantMessage: Message = {
      role: "assistant",
      content: "Unable to answer.",
    };

    setMessages([
      ...updatedMessages,
      assistantMessage,
    ]);
  }

  setQuestion("");
  setLoading(false);
}

  return (
    <div className="mt-10 bg-zinc-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-5">
        🤖 AI Chat
      </h2>

      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
           className={`p-4 rounded-xl max-w-full sm:max-w-[85%] ${
          msg.role === "user"
          ? "bg-blue-600 ml-auto"
          : "bg-zinc-800 mr-auto"
          }`}
          >
            <p className="whitespace-pre-wrap">
              {msg.content}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          className="flex-1 bg-zinc-800 rounded-lg px-4 py-3 outline-none"
          placeholder="Ask anything about this video..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg font-semibold"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}