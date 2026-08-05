"use client";
import { addRecentActivity } from "@/lib/activity";
import { toast } from "sonner";
import { useState } from "react";

type Question = {
  question: string;
  options: string[];
  answer: string;
};

type Props = {
  title: string;
  description: string;
};

export default function QuizGenerator({
  title,
  description,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);

  async function generateQuiz() {
    setLoading(true);

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      const data = await response.json();

      setQuestions(data.questions || []);
      setScore(null);
      setAnswers({});
    } catch (err) {
      console.error(err);
     toast.error("Unable to generate quiz.");
    }

    setLoading(false);
  }

function submitQuiz() {
  let total = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.answer) {
      total++;
    }
  });

  setScore(total);

  addRecentActivity(
    `🧠 Completed quiz "${title}" (${total}/${questions.length})`
  );
}
  return (
    <div className="mt-10 bg-zinc-900 rounded-xl p-6">
      <button
        onClick={generateQuiz}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {loading ? "Generating..." : "🧠 Generate Quiz"}
      </button>

      {questions.length > 0 && (
        <div className="mt-6 space-y-8">
          {questions.map((q, index) => (
            <div key={index}>
              <h3 className="font-bold mb-3">
                {index + 1}. {q.question}
              </h3>

              <div className="space-y-2">
                {q.options.map((option) => (
                  <label
                    key={option}
                    className="block bg-zinc-800 rounded-lg p-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={`q${index}`}
                      value={option}
                      onChange={() =>
                        setAnswers({
                          ...answers,
                          [index]: option,
                        })
                      }
                      className="mr-3"
                    />

                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={submitQuiz}
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Submit Quiz
          </button>

          {score !== null && (
            <div className="text-2xl font-bold">
              🎉 Score: {score}/{questions.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}