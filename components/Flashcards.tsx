"use client";
import { toast } from "sonner";
import { useState } from "react";

type Card = {
  front: string;
  back: string;
};

type Props = {
  title: string;
  description: string;
};

export default function Flashcards({
  title,
  description,
}: Props) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [flipped, setFlipped] = useState<number | null>(null);

  async function generateCards() {
    setLoading(true);

    try {
      const response = await fetch("/api/flashcards", {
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

      setCards(data.cards || []);
    } catch (error) {
      console.error(error);
    toast.error( "Unable to generate flashcards.");
    }

    setLoading(false);
  }

  return (
    <div className="mt-10 bg-zinc-900 rounded-xl p-6">
      <button
        onClick={generateCards}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {loading ? "Generating..." : "🃏 Generate Flashcards"}
      </button>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() =>
              setFlipped(
                flipped === index ? null : index
              )
            }
            className="cursor-pointer bg-zinc-800 rounded-xl p-6 min-h-[180px] flex items-center justify-center text-center hover:bg-zinc-700 transition"
          >
            <div>
              <h3 className="font-bold text-xl mb-3">
                {flipped === index
                  ? "Answer"
                  : "Question"}
              </h3>

              <p className="text-lg">
                {flipped === index
                  ? card.back
                  : card.front}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}