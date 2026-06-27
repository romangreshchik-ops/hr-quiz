'use client';

import { useState } from 'react';
import { questions, archetypes, Archetype } from '../data/quiz';

type Screen = 'welcome' | 'question' | 'results';

export default function Quiz() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Archetype[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const total = questions.length;

  function handleAnswer(index: number, archetype: Archetype) {
    setSelected(index);
    setTimeout(() => {
      const next = [...answers, archetype];
      setAnswers(next);
      setSelected(null);
      if (currentQ + 1 < total) {
        setCurrentQ(currentQ + 1);
      } else {
        setScreen('results');
      }
    }, 300);
  }

  function restart() {
    setScreen('welcome');
    setCurrentQ(0);
    setAnswers([]);
    setSelected(null);
  }

  function calcResults() {
    const counts: Record<Archetype, number> = {
      analyst: 0,
      innovator: 0,
      strategist: 0,
      mentor: 0,
    };
    answers.forEach((a) => counts[a]++);
    const sorted = (Object.keys(counts) as Archetype[]).sort(
      (a, b) => counts[b] - counts[a]
    );
    return { counts, sorted };
  }

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ backgroundColor: 'var(--bg)' }}>
        <div className="max-w-lg w-full text-center">
          <p className="text-sm font-semibold tracking-widest uppercase mb-6" style={{ color: 'var(--accent)' }}>
            HireFlow · Квиз
          </p>
          <h1
            className="text-4xl font-normal mb-6 leading-tight"
            style={{ fontFamily: 'Georgia, serif', color: 'var(--text)' }}
          >
            Какой ты тип найма?
          </h1>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            8 вопросов о том как ты принимаешь решения в найме. В конце — твой архетип с разбивкой по всем четырём типам.
          </p>
          <button
            onClick={() => setScreen('question')}
            className="px-10 py-4 rounded-xl text-base font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            Начать →
          </button>
          <p className="text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            Займёт около 3 минут
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'question') {
    const q = questions[currentQ];
    const progress = ((currentQ) / total) * 100;

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ backgroundColor: 'var(--bg)' }}>
        <div className="max-w-xl w-full">
          {/* Progress */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-0.5 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
            <span className="text-sm tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
              {currentQ + 1} / {total}
            </span>
          </div>

          {/* Question */}
          <div
            className="rounded-2xl p-8 mb-6"
            style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase mb-5" style={{ color: 'var(--accent)' }}>
              Принятие решений
            </p>
            <h2
              className="text-2xl font-normal leading-snug mb-8"
              style={{ fontFamily: 'Georgia, serif', color: 'var(--text)' }}
            >
              {q.text}
            </h2>

            {/* Answers */}
            <div className="flex flex-col gap-3">
              {q.answers.map((answer, i) => (
                <button
                  key={i}
                  onClick={() => selected === null && handleAnswer(i, answer.archetype)}
                  className="text-left px-5 py-4 rounded-xl text-base transition-all duration-200"
                  style={{
                    border: selected === i
                      ? '1.5px solid var(--accent)'
                      : '1.5px solid var(--border)',
                    backgroundColor: selected === i ? '#fdf6ec' : '#fff',
                    color: 'var(--text)',
                    cursor: selected !== null ? 'default' : 'pointer',
                    opacity: selected !== null && selected !== i ? 0.5 : 1,
                  }}
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  const { counts, sorted } = calcResults();
  const winner = sorted[0];
  const winnerData = archetypes[winner];

  return (
    <div className="min-h-screen px-4 py-16" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <p className="text-sm font-semibold tracking-widest uppercase mb-6 text-center" style={{ color: 'var(--accent)' }}>
          Твой результат
        </p>

        {/* Main archetype */}
        <div
          className="rounded-2xl p-8 mb-6 text-center"
          style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{ backgroundColor: '#fdf6ec', color: 'var(--accent)' }}
          >
            Доминирующий тип
          </div>
          <h2
            className="text-4xl font-normal mb-3"
            style={{ fontFamily: 'Georgia, serif', color: 'var(--text)' }}
          >
            {winnerData.name}
          </h2>
          <p className="text-base mb-5" style={{ color: 'var(--accent)' }}>
            {winnerData.tagline}
          </p>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {winnerData.description}
          </p>
        </div>

        {/* All percentages */}
        <div
          className="rounded-2xl p-8 mb-8"
          style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-6" style={{ color: 'var(--text-muted)' }}>
            Твой полный профиль
          </p>
          <div className="flex flex-col gap-5">
            {sorted.map((key) => {
              const pct = Math.round((counts[key] / total) * 100);
              const isWinner = key === winner;
              return (
                <div key={key}>
                  <div className="flex justify-between mb-2">
                    <span
                      className="text-sm font-medium"
                      style={{ color: isWinner ? 'var(--accent)' : 'var(--text)' }}
                    >
                      {archetypes[key].name}
                    </span>
                    <span className="text-sm tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isWinner ? 'var(--accent)' : '#d4b896',
                      }}
                    />
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', opacity: 0.7 }}>
                    {archetypes[key].tagline}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Restart */}
        <div className="text-center">
          <button
            onClick={restart}
            className="text-sm underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Пройти ещё раз
          </button>
        </div>
      </div>
    </div>
  );
}
