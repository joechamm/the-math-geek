import React, { useMemo, useState } from 'react';

// Open practice quiz: generated arithmetic and fraction problems at
// several levels, with instant feedback. No accounts, no tracking —
// score and streak live only in this page session.

type CategoryId =
  | 'add-sub-single'
  | 'add-sub-multi'
  | 'multiply-single'
  | 'multiply-multi'
  | 'divide-single'
  | 'divide-remainder'
  | 'divide-long'
  | 'fractions-easy'
  | 'fractions-medium'
  | 'fractions-hard';

interface Problem {
  prompt: string;
  answer: string; // normalized expected answer
  hint: string;
  displayAnswer: string;
}

const CATEGORIES: { id: CategoryId; label: string; group: string }[] = [
  { id: 'add-sub-single', label: 'Add & subtract: single digits', group: 'Addition & subtraction' },
  { id: 'add-sub-multi', label: 'Add & subtract: multiple digits', group: 'Addition & subtraction' },
  { id: 'multiply-single', label: 'Multiply: single digits', group: 'Multiplication' },
  { id: 'multiply-multi', label: 'Multiply: multiple digits', group: 'Multiplication' },
  { id: 'divide-single', label: 'Divide by single digits', group: 'Division' },
  { id: 'divide-remainder', label: 'Divide with remainder', group: 'Division' },
  { id: 'divide-long', label: 'Long division', group: 'Division' },
  { id: 'fractions-easy', label: 'Fractions: same denominator', group: 'Fractions' },
  { id: 'fractions-medium', label: 'Fractions: unlike denominators', group: 'Fractions' },
  { id: 'fractions-hard', label: 'Fractions: multiply & divide, mixed numbers', group: 'Fractions' },
];

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(arr: T[]) => arr[rand(0, arr.length - 1)];
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

function fractionAnswer(n: number, d: number): { answer: string; display: string } {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(Math.abs(n), d) || 1;
  n /= g; d /= g;
  if (d === 1) return { answer: `${n}`, display: `${n}` };
  return { answer: `${n}/${d}`, display: `${n}/${d}` };
}

function makeProblem(cat: CategoryId): Problem {
  switch (cat) {
    case 'add-sub-single': {
      const a = rand(2, 9), b = rand(2, 9);
      if (Math.random() < 0.5) return { prompt: `${a} + ${b} = ?`, answer: `${a + b}`, displayAnswer: `${a + b}`, hint: 'Count on from the larger number.' };
      const hi = Math.max(a, b), lo = Math.min(a, b);
      return { prompt: `${hi} − ${lo} = ?`, answer: `${hi - lo}`, displayAnswer: `${hi - lo}`, hint: 'Think: what plus the smaller number makes the bigger one?' };
    }
    case 'add-sub-multi': {
      const a = rand(23, 987), b = rand(18, 876);
      if (Math.random() < 0.5) return { prompt: `${a} + ${b} = ?`, answer: `${a + b}`, displayAnswer: `${a + b}`, hint: 'Line up place values and carry when a column passes 9.' };
      const hi = Math.max(a, b), lo = Math.min(a, b);
      return { prompt: `${hi} − ${lo} = ?`, answer: `${hi - lo}`, displayAnswer: `${hi - lo}`, hint: 'Borrow from the next column when the top digit is smaller.' };
    }
    case 'multiply-single': {
      const a = rand(2, 9), b = rand(2, 9);
      return { prompt: `${a} × ${b} = ?`, answer: `${a * b}`, displayAnswer: `${a * b}`, hint: `Think of ${a} groups of ${b}, or skip-count by ${b}.` };
    }
    case 'multiply-multi': {
      const a = rand(12, 99), b = rand(3, 49);
      return { prompt: `${a} × ${b} = ?`, answer: `${a * b}`, displayAnswer: `${a * b}`, hint: `Break ${b} into tens and ones, multiply each part, then add.` };
    }
    case 'divide-single': {
      const b = rand(2, 9), q = rand(2, 12);
      return { prompt: `${b * q} ÷ ${b} = ?`, answer: `${q}`, displayAnswer: `${q}`, hint: `Ask: ${b} times what equals ${b * q}?` };
    }
    case 'divide-remainder': {
      const b = rand(3, 9), q = rand(3, 12), r = rand(1, b - 1);
      const n = b * q + r;
      return {
        prompt: `${n} ÷ ${b} = ?  (write as: quotient r remainder, e.g. 7 r 2)`,
        answer: `${q}r${r}`,
        displayAnswer: `${q} r ${r}`,
        hint: `Find the largest multiple of ${b} that fits in ${n}; what is left over?`,
      };
    }
    case 'divide-long': {
      const b = rand(12, 49), q = rand(12, 89);
      return { prompt: `${b * q} ÷ ${b} = ?`, answer: `${q}`, displayAnswer: `${q}`, hint: 'Long division: divide, multiply, subtract, bring down — repeat.' };
    }
    case 'fractions-easy': {
      const d = pick([4, 5, 6, 8, 10, 12]);
      const a = rand(1, d - 1), b = rand(1, d - 1);
      if (Math.random() < 0.5) {
        const f = fractionAnswer(a + b, d);
        return { prompt: `${a}/${d} + ${b}/${d} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Same denominator: add the tops, keep the bottom, then simplify.' };
      }
      const hi = Math.max(a, b), lo = Math.min(a, b);
      const f = fractionAnswer(hi - lo, d);
      return { prompt: `${hi}/${d} − ${lo}/${d} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Same denominator: subtract the tops, keep the bottom, then simplify.' };
    }
    case 'fractions-medium': {
      const d1 = pick([2, 3, 4, 5, 6]), d2 = pick([3, 4, 6, 8, 10].filter((x) => x !== d1));
      const a = rand(1, d1 - 1), b = rand(1, d2 - 1);
      if (Math.random() < 0.5) {
        const f = fractionAnswer(a * d2 + b * d1, d1 * d2);
        return { prompt: `${a}/${d1} + ${b}/${d2} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Find a common denominator first, then add.' };
      }
      // ensure positive result
      const left = a / d1, right = b / d2;
      const [n1, dd1, n2, dd2] = left >= right ? [a, d1, b, d2] : [b, d2, a, d1];
      const f = fractionAnswer(n1 * dd2 - n2 * dd1, dd1 * dd2);
      return { prompt: `${n1}/${dd1} − ${n2}/${dd2} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Find a common denominator first, then subtract.' };
    }
    case 'fractions-hard': {
      const kind = rand(0, 2);
      if (kind === 0) {
        const a = rand(1, 9), d1 = rand(2, 9), b = rand(1, 9), d2 = rand(2, 9);
        const f = fractionAnswer(a * b, d1 * d2);
        return { prompt: `${a}/${d1} × ${b}/${d2} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Multiply straight across, then simplify. Cancel common factors first to keep numbers small.' };
      }
      if (kind === 1) {
        const a = rand(1, 9), d1 = rand(2, 9), b = rand(1, 9), d2 = rand(2, 9);
        const f = fractionAnswer(a * d2, d1 * b);
        return { prompt: `${a}/${d1} ÷ ${b}/${d2} = ?  (simplify)`, answer: f.answer, displayAnswer: f.display, hint: 'Keep, change, flip: keep the first fraction, change ÷ to ×, flip the second.' };
      }
      const whole = rand(1, 5), d = pick([2, 3, 4, 5, 6, 8]), n = rand(1, d - 1);
      const f = fractionAnswer(whole * d + n, d);
      return { prompt: `Write ${whole} ${n}/${d} as an improper fraction (simplify)`, answer: f.answer, displayAnswer: f.display, hint: `Multiply the whole number by ${d}, add the numerator, keep the denominator.` };
    }
  }
}

function normalize(input: string): string {
  return input.trim().toLowerCase().replace(/\s+/g, '').replace('remainder', 'r');
}

const PracticePage: React.FC = () => {
  const [category, setCategory] = useState<CategoryId>('multiply-single');
  const [problem, setProblem] = useState<Problem>(() => makeProblem('multiply-single'));
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<null | { ok: boolean; text: string }>(null);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const groups = useMemo(() => {
    const map = new Map<string, typeof CATEGORIES>();
    CATEGORIES.forEach((c) => {
      if (!map.has(c.group)) map.set(c.group, []);
      map.get(c.group)!.push(c);
    });
    return Array.from(map.entries());
  }, []);

  const next = (cat: CategoryId) => {
    setProblem(makeProblem(cat));
    setInput('');
    setFeedback(null);
    setShowHint(false);
  };

  const choose = (cat: CategoryId) => {
    setCategory(cat);
    next(cat);
  };

  const check = () => {
    if (!input.trim() || feedback?.ok) return;
    const ok = normalize(input) === normalize(problem.answer);
    setAttempted((n) => n + 1);
    if (ok) {
      setScore((n) => n + 1);
      setStreak((n) => n + 1);
      setFeedback({ ok: true, text: 'Correct! Nice work.' });
    } else {
      setStreak(0);
      setFeedback({ ok: false, text: `Not quite — the answer is ${problem.displayAnswer}. Try the next one.` });
    }
  };

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 760, margin: '0 auto', padding: '1.5rem 1rem 3rem', color: '#232129' }}>
      <p><a href="/">← The Math Geek</a></p>
      <h1>Practice Quiz</h1>
      <p>
        Free practice, as much as you like. Pick a skill, work the problem, and check your answer.
        Fractions should be simplified; division with remainder is written like <em>7 r 2</em>.
      </p>

      {groups.map(([group, cats]) => (
        <div key={group} style={{ marginBottom: '0.75rem' }}>
          <strong style={{ display: 'block', marginBottom: '0.35rem' }}>{group}</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {cats.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => choose(c.id)}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: 999,
                  border: '1px solid #ccc',
                  background: category === c.id ? '#232129' : '#fff',
                  color: category === c.id ? '#fff' : '#232129',
                  cursor: 'pointer',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      <section style={{ border: '1px solid #e5e5e5', borderRadius: 12, padding: '1.5rem', marginTop: '1.25rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>{problem.prompt}</div>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') (feedback ? next(category) : check()); }}
            placeholder="Your answer"
            aria-label="Your answer"
            style={{ fontSize: '1.25rem', padding: '0.5rem 0.75rem', width: 200, textAlign: 'center', borderRadius: 8, border: '1px solid #bbb' }}
          />
          {!feedback && (
            <button type="button" onClick={check} style={{ fontSize: '1.1rem', padding: '0.5rem 1.2rem', borderRadius: 8, cursor: 'pointer' }}>
              Check
            </button>
          )}
          {feedback && (
            <button type="button" onClick={() => next(category)} style={{ fontSize: '1.1rem', padding: '0.5rem 1.2rem', borderRadius: 8, cursor: 'pointer' }}>
              Next problem
            </button>
          )}
        </div>
        {feedback && (
          <p style={{ color: feedback.ok ? '#137333' : '#b3261e', fontWeight: 600, marginTop: '1rem' }}>{feedback.text}</p>
        )}
        {!feedback && (
          <p style={{ marginTop: '1rem' }}>
            {showHint ? <em>Hint: {problem.hint}</em> : (
              <button type="button" onClick={() => setShowHint(true)} style={{ background: 'none', border: 'none', color: '#555', textDecoration: 'underline', cursor: 'pointer' }}>
                Show hint
              </button>
            )}
          </p>
        )}
        <p style={{ color: '#555', marginTop: '1.25rem' }}>
          Score: {score} / {attempted}{streak >= 3 ? ` · 🔥 ${streak} in a row` : ''}
        </p>
      </section>

      <p style={{ marginTop: '1.5rem', color: '#555' }}>
        Want a coach in your corner while you practice? <a href="/contact">Book a session</a> — in person in the
        Greenville/Spartanburg area or virtually wherever you are.
      </p>
    </main>
  );
};

export default PracticePage;

export const Head = () => <title>Practice Quiz · The Math Geek</title>;
