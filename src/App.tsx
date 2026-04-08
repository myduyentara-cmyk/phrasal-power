/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  PenTool, 
  Trophy, 
  Mic, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  Home as HomeIcon,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Star
} from 'lucide-react';
import { phrasalVerbsData, PhrasalVerb } from './data/phrasalVerbs';

type View = 'home' | 'learn' | 'practice' | 'quiz' | 'speaking';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [currentVerbIndex, setCurrentVerbIndex] = useState(0);

  // Text to Speech
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleBack = () => {
    if (selectedLetter && currentView === 'learn') {
      setSelectedLetter(null);
    } else {
      setCurrentView('home');
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-bg-soft shadow-2xl relative overflow-hidden">
      {/* Header */}
      <header className="p-6 flex items-center justify-between z-10">
        {currentView !== 'home' ? (
          <button 
            onClick={handleBack}
            className="p-2 rounded-xl bg-white shadow-sm text-slate-600 hover:text-primary transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        ) : (
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <BookOpen size={24} />
          </div>
        )}
        
        <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
          Phrasal Power <span className="text-primary">A-Z</span>
        </h1>

        <div className="w-10" /> {/* Spacer */}
      </header>

      <main className="flex-1 px-6 pb-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Home onNavigate={setCurrentView} />
            </motion.div>
          )}
          
          {currentView === 'learn' && (
            <motion.div key="learn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Learn 
                selectedLetter={selectedLetter} 
                setSelectedLetter={setSelectedLetter}
                currentVerbIndex={currentVerbIndex}
                setCurrentVerbIndex={setCurrentVerbIndex}
                speak={speak}
              />
            </motion.div>
          )}

          {currentView === 'practice' && (
            <motion.div key="practice" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Practice speak={speak} />
            </motion.div>
          )}

          {currentView === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Quiz />
            </motion.div>
          )}

          {currentView === 'speaking' && (
            <motion.div key="speaking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Speaking speak={speak} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar (Mobile style) */}
      {currentView !== 'home' && (
        <nav className="bg-white border-t border-slate-100 p-4 flex justify-around items-center">
          <NavButton active={currentView === 'learn'} onClick={() => setCurrentView('learn')} icon={<BookOpen size={20} />} label="Learn" />
          <NavButton active={currentView === 'practice'} onClick={() => setCurrentView('practice')} icon={<PenTool size={20} />} label="Practice" />
          <NavButton active={currentView === 'home'} onClick={() => setCurrentView('home')} icon={<HomeIcon size={20} />} label="Home" />
          <NavButton active={currentView === 'quiz'} onClick={() => setCurrentView('quiz')} icon={<Trophy size={20} />} label="Quiz" />
          <NavButton active={currentView === 'speaking'} onClick={() => setCurrentView('speaking')} icon={<Mic size={20} />} label="Speak" />
        </nav>
      )}
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-slate-400'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}

// --- VIEWS ---

function Home({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col gap-6 pt-4"
    >
      <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-primary/30">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold mb-2">Ready to learn?</h2>
          <p className="text-primary-foreground/80 font-medium">Master common phrasal verbs the fun way!</p>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12">
          <BookOpen size={120} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <MenuCard 
          title="Learn" 
          description="A-Z Phrasal Verbs" 
          icon={<BookOpen size={32} />} 
          color="bg-blue-500" 
          onClick={() => onNavigate('learn')} 
        />
        <MenuCard 
          title="Practice" 
          description="Fun Exercises" 
          icon={<PenTool size={32} />} 
          color="bg-orange-500" 
          onClick={() => onNavigate('practice')} 
        />
        <MenuCard 
          title="Quiz" 
          description="Test your skills" 
          icon={<Trophy size={32} />} 
          color="bg-emerald-500" 
          onClick={() => onNavigate('quiz')} 
        />
        <MenuCard 
          title="Speaking" 
          description="Pronunciation" 
          icon={<Mic size={32} />} 
          color="bg-purple-500" 
          onClick={() => onNavigate('speaking')} 
        />
      </div>

      <div className="mt-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Star className="text-accent fill-accent" size={18} />
          Daily Tip
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Try to use one new phrasal verb in a sentence today! For example: "I <b>get up</b> early."
        </p>
      </div>
    </motion.div>
  );
}

function MenuCard({ title, description, icon, color, onClick }: { title: string, description: string, icon: React.ReactNode, color: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-start p-5 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group text-left"
    >
      <div className={`${color} p-3 rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
      <p className="text-slate-500 text-xs font-medium">{description}</p>
    </button>
  );
}

function Learn({ 
  selectedLetter, 
  setSelectedLetter, 
  currentVerbIndex, 
  setCurrentVerbIndex,
  speak
}: { 
  selectedLetter: string | null, 
  setSelectedLetter: (l: string | null) => void,
  currentVerbIndex: number,
  setCurrentVerbIndex: (i: number) => void,
  speak: (t: string) => void
}) {
  const verbs = useMemo(() => {
    if (!selectedLetter) return [];
    return phrasalVerbsData.find(g => g.letter === selectedLetter)?.items || [];
  }, [selectedLetter]);

  const currentVerb = verbs[currentVerbIndex];

  if (!selectedLetter) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-4"
      >
        <h2 className="text-2xl font-extrabold text-slate-800 mb-6">Choose a letter</h2>
        <div className="grid grid-cols-4 gap-3">
          {phrasalVerbsData.map((group) => (
            <button
              key={group.letter}
              onClick={() => {
                setSelectedLetter(group.letter);
                setCurrentVerbIndex(0);
              }}
              className="aspect-square bg-white rounded-2xl border-2 border-slate-100 flex items-center justify-center text-2xl font-black text-primary hover:border-primary hover:bg-primary/5 transition-all shadow-sm"
            >
              {group.letter}
            </button>
          ))}
        </div>
      </motion.div>
    );
  }

  if (!currentVerb) {
    return (
      <div className="pt-10 text-center">
        <p className="text-slate-500 font-bold">No phrasal verbs found for this letter yet!</p>
        <button onClick={() => setSelectedLetter(null)} className="btn-outline mt-4 mx-auto">Go Back</button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-4 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800">Letter {selectedLetter}</h2>
        <span className="text-sm font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          {currentVerbIndex + 1} / {verbs.length}
        </span>
      </div>

      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVerb.phrasal_verb}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="bg-white rounded-[2.5rem] p-8 card-shadow border border-slate-50 flex flex-col items-center text-center gap-6"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
              <BookOpen size={40} />
            </div>

            <div>
              <h3 className="text-4xl font-black text-slate-900 mb-2">{currentVerb.phrasal_verb}</h3>
              <p className="text-slate-400 font-mono text-lg">{currentVerb.ipa}</p>
            </div>

            <div className="bg-accent/10 px-6 py-3 rounded-2xl">
              <p className="text-accent-dark font-bold text-xl">{currentVerb.meaning}</p>
            </div>

            <div className="w-full text-left bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Example</p>
              <p className="text-slate-700 text-lg font-medium leading-relaxed italic">
                "{currentVerb.example}"
              </p>
            </div>

            <button 
              onClick={() => speak(currentVerb.phrasal_verb)}
              className="btn-primary w-full py-4 text-lg"
            >
              <Volume2 size={24} />
              Listen
            </button>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 mt-8">
          <button 
            disabled={currentVerbIndex === 0}
            onClick={() => setCurrentVerbIndex(currentVerbIndex - 1)}
            className="flex-1 btn-outline disabled:opacity-30"
          >
            <ChevronLeft size={20} />
            Prev
          </button>
          <button 
            disabled={currentVerbIndex === verbs.length - 1}
            onClick={() => setCurrentVerbIndex(currentVerbIndex + 1)}
            className="flex-1 btn-primary disabled:opacity-30"
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function Practice({ speak }: { speak: (t: string) => void }) {
  const allVerbs = useMemo(() => phrasalVerbsData.flatMap(g => g.items), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const question = useMemo(() => {
    const verb = allVerbs[Math.floor(Math.random() * allVerbs.length)];
    const options = [verb.meaning];
    while (options.length < 4) {
      const randomVerb = allVerbs[Math.floor(Math.random() * allVerbs.length)];
      if (!options.includes(randomVerb.meaning)) {
        options.push(randomVerb.meaning);
      }
    }
    return {
      verb: verb.phrasal_verb,
      correct: verb.meaning,
      options: options.sort(() => Math.random() - 0.5)
    };
  }, [currentStep, allVerbs]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(answer);
    const correct = answer === question.correct;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
    
    setTimeout(() => {
      if (currentStep < 4) {
        setCurrentStep(s => s + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center pt-10">
        <div className="w-32 h-32 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
          <Trophy size={64} />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Practice Done!</h2>
        <p className="text-slate-500 mb-8 font-medium">You scored {score} out of 5</p>
        <button onClick={() => { setShowResult(false); setCurrentStep(0); setScore(0); }} className="btn-primary mx-auto">
          <RotateCcw size={20} />
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-extrabold text-slate-800">Practice</h2>
        <span className="text-sm font-bold text-slate-400">Step {currentStep + 1} / 5</span>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 card-shadow border border-slate-50 text-center mb-8">
        <p className="text-slate-400 font-bold uppercase tracking-widest mb-4">What does this mean?</p>
        <h3 className="text-4xl font-black text-primary mb-6">{question.verb}</h3>
        <button onClick={() => speak(question.verb)} className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors">
          <Volume2 size={24} />
        </button>
      </div>

      <div className="grid gap-3">
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className={`p-5 rounded-2xl border-2 text-left font-bold transition-all flex justify-between items-center
              ${selectedAnswer === opt 
                ? (isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700')
                : (selectedAnswer && opt === question.correct ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-slate-100 hover:border-primary/30')
              }
            `}
          >
            {opt}
            {selectedAnswer === opt && (isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />)}
            {selectedAnswer && opt === question.correct && selectedAnswer !== opt && <CheckCircle2 size={20} />}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function Quiz() {
  const allVerbs = useMemo(() => phrasalVerbsData.flatMap(g => g.items), []);
  const [quizVerbs, setQuizVerbs] = useState<PhrasalVerb[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    const shuffled = [...allVerbs].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizVerbs(shuffled);
  }, [allVerbs]);

  useEffect(() => {
    if (quizVerbs.length > 0 && currentIdx < quizVerbs.length) {
      const current = quizVerbs[currentIdx];
      const opts = [current.phrasal_verb];
      while (opts.length < 4) {
        const randomVerb = allVerbs[Math.floor(Math.random() * allVerbs.length)].phrasal_verb;
        if (!opts.includes(randomVerb)) {
          opts.push(randomVerb);
        }
      }
      setOptions(opts.sort(() => Math.random() - 0.5));
    }
  }, [currentIdx, quizVerbs, allVerbs]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;
    
    const correct = answer === quizVerbs[currentIdx].phrasal_verb;
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (currentIdx < quizVerbs.length - 1) {
        setCurrentIdx(i => i + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  if (finished) {
    return (
      <div className="text-center pt-10">
        <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
          <Star size={64} fill="currentColor" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Quiz Finished!</h2>
        <p className="text-slate-500 mb-8 font-medium">Excellent! You got {score} / {quizVerbs.length}</p>
        <button onClick={() => window.location.reload()} className="btn-primary mx-auto">
          <RotateCcw size={20} />
          Restart App
        </button>
      </div>
    );
  }

  if (quizVerbs.length === 0) return null;

  const current = quizVerbs[currentIdx];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-extrabold text-slate-800">Quiz</h2>
        <span className="text-sm font-bold text-slate-400">{currentIdx + 1} / {quizVerbs.length}</span>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 card-shadow border border-slate-50 mb-8">
        <p className="text-slate-400 font-bold uppercase tracking-widest mb-4 text-center">Choose the correct verb</p>
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-6">
          <p className="text-slate-700 text-xl font-medium leading-relaxed italic text-center">
            "{current.quiz_example}"
          </p>
        </div>
        <p className="text-center text-slate-500 font-bold mb-2">Meaning: {current.meaning}</p>
      </div>

      <div className="grid gap-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className={`p-5 rounded-2xl border-2 text-center font-bold text-lg transition-all flex justify-between items-center
              ${selectedAnswer === opt 
                ? (isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700')
                : (selectedAnswer && opt === current.phrasal_verb ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-slate-100 hover:border-primary/30')
              }
            `}
          >
            <span className="flex-1">{opt}</span>
            {selectedAnswer === opt && (isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />)}
            {selectedAnswer && opt === current.phrasal_verb && selectedAnswer !== opt && <CheckCircle2 size={20} />}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function Speaking({ speak }: { speak: (t: string) => void }) {
  const allVerbs = useMemo(() => phrasalVerbsData.flatMap(g => g.items), []);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const [transcript, setTranscript] = useState('');

  const current = allVerbs[currentIdx];

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setResult(null);
      setTranscript('');
    };

    recognition.onresult = (event: any) => {
      const speechResult = event.results[0][0].transcript.toLowerCase();
      setTranscript(speechResult);
      const target = current.phrasal_verb.toLowerCase();
      
      if (speechResult.includes(target) || target.includes(speechResult)) {
        setResult('success');
      } else {
        setResult('fail');
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4">
      <h2 className="text-2xl font-extrabold text-slate-800 mb-8">Speaking Practice</h2>

      <div className="bg-white rounded-[2.5rem] p-8 card-shadow border border-slate-50 text-center flex flex-col items-center gap-6">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
          <Mic size={40} />
        </div>

        <div>
          <h3 className="text-4xl font-black text-slate-900 mb-2">{current.phrasal_verb}</h3>
          <p className="text-slate-400 font-mono text-lg">{current.ipa}</p>
        </div>

        <button 
          onClick={() => speak(current.phrasal_verb)}
          className="p-4 bg-slate-100 rounded-2xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors flex items-center gap-2 font-bold"
        >
          <Volume2 size={20} />
          Listen First
        </button>

        <div className="w-full h-px bg-slate-100 my-2" />

        <div className="relative">
          <button 
            onClick={startListening}
            disabled={isListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl
              ${isListening ? 'bg-rose-500 animate-pulse scale-110' : 'bg-primary hover:bg-primary-dark'}
            `}
          >
            <Mic size={40} className="text-white" />
          </button>
          {isListening && (
            <div className="absolute -inset-4 border-4 border-rose-500/30 rounded-full animate-ping" />
          )}
        </div>

        <p className="font-bold text-slate-500">
          {isListening ? "Listening..." : "Tap to speak"}
        </p>

        {transcript && (
          <div className="bg-slate-50 p-4 rounded-2xl w-full border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">You said:</p>
            <p className="text-slate-700 font-bold text-lg italic">"{transcript}"</p>
          </div>
        )}

        <AnimatePresence>
          {result === 'success' && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-emerald-600 font-black text-xl">
              <CheckCircle2 size={28} />
              Great job!
            </motion.div>
          )}
          {result === 'fail' && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-rose-600 font-black text-xl">
              <XCircle size={28} />
              Try again!
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => {
            setCurrentIdx((currentIdx + 1) % allVerbs.length);
            setResult(null);
            setTranscript('');
          }}
          className="btn-outline w-full mt-4"
        >
          Next Word
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
