import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Lock, Unlock, RefreshCw, Key, Timer, Send, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useMultiKeyPress } from '../hooks/useMultiKeyPress';
import { fetchRandomMessage, explainEncryption } from '../services/geminiService';
import { generatePuzzle } from '../utils/cryptoUtils';
import { PuzzleState, CipherMethod } from '../types';

const CommonKey: React.FC = () => {
  const [stage, setStage] = useState(1);
  const [puzzle, setPuzzle] = useState<PuzzleState | null>(null);
  const [showSpec, setShowSpec] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Time Attack State
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  
  const timerRef = useRef<number | null>(null);

  const initPuzzle = useCallback(async () => {
    setLoading(true);
    setShowSpec(false);
    setShowHint(false);
    setExplanation('');
    setUserInput('');
    setIsSolved(false);
    setFeedback(null);
    setElapsedTime(0);
    setStartTime(null);
    
    if (timerRef.current) window.clearInterval(timerRef.current);

    const text = await fetchRandomMessage(stage);
    setPuzzle(generatePuzzle(text, stage));
    setLoading(false);
    
    // Start Timer
    const start = Date.now();
    setStartTime(start);
    timerRef.current = window.setInterval(() => {
      setElapsedTime((Date.now() - start) / 1000);
    }, 100);
  }, [stage]);

  useEffect(() => {
    initPuzzle();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [initPuzzle]);

  const stopTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleNextStage = () => {
    setStage(prev => Math.min(prev + 1, 3));
  };

  const handleGuess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!puzzle || isSolved) return;

    if (userInput.trim() === puzzle.original) {
      // Correct
      stopTimer();
      setIsSolved(true);
      setFeedback('correct');
      handleShowSpec(); // Automatically show spec on solve
    } else {
      // Incorrect
      setFeedback('incorrect');
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  const handleShowSpec = async () => {
    if (!showSpec && puzzle) {
      setShowSpec(true);
      let methodName = '';
      if (puzzle.method === CipherMethod.CAESAR) methodName = 'シーザー暗号（文字ずらし）';
      else if (puzzle.method === CipherMethod.REVERSE) methodName = '転置式暗号（逆さ文字）';
      else if (puzzle.method === CipherMethod.REVERSE_CAESAR) methodName = '複合暗号（逆さ＋ずらし）';
      
      const exp = await explainEncryption(methodName);
      setExplanation(exp);
    }
  };

  const handleShowHint = () => {
    if (!showHint) setShowHint(true);
  };

  // Shortcuts (Hidden features)
  useMultiKeyPress(['shift', 'c', 'r', 'y'], handleShowSpec);
  useMultiKeyPress(['shift', 'h'], handleShowHint);

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl mx-auto">
      <div className="bg-orange-100 border-l-4 border-orange-500 p-4 text-orange-800 flex justify-between items-center">
        <div>
          <p className="font-bold mb-1">使い方ミッション</p>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>暗号を解読して、元のメッセージを入力しよう！</li>
          </ul>
        </div>
        <div className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold shadow">
          Stage {stage} / 3
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 text-center relative overflow-hidden border border-orange-100">
        
        {/* Timer Display */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 bg-orange-50 px-3 py-1 rounded-full text-orange-600 font-mono font-bold">
          <Timer size={18} />
          <span>{elapsedTime.toFixed(1)}s</span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : puzzle ? (
          <>
            <div className="mb-2 text-sm text-gray-500 font-bold uppercase tracking-widest">Encrypted Message</div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-slate-800 break-all p-6 bg-slate-100 rounded-lg mb-8 relative border-2 border-slate-200">
              {puzzle.encrypted}
              <div className="absolute top-2 right-2 text-slate-300">
                <Lock size={24} />
              </div>
            </div>

            {/* Input Area */}
            <div className="mb-8">
              <form onSubmit={handleGuess} className="relative max-w-lg mx-auto">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="ここに解読したメッセージを入力..."
                  disabled={isSolved}
                  className={`w-full px-4 py-3 pr-12 rounded-xl border-2 text-lg focus:outline-none transition-colors placeholder-slate-400 ${
                    isSolved 
                      ? 'bg-green-900 border-green-500 text-green-100'
                      : feedback === 'incorrect' 
                        ? 'border-red-500 bg-red-900 text-white focus:border-red-400' 
                        : 'bg-slate-800 border-slate-600 text-white focus:border-orange-500'
                  }`}
                />
                {!isSolved && (
                  <button
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition shadow-sm"
                  >
                    <Send size={20} />
                  </button>
                )}
                
                {feedback === 'incorrect' && (
                  <div className="absolute -bottom-6 left-0 w-full text-center text-red-500 text-sm font-bold animate-bounce flex justify-center items-center gap-1">
                    <AlertCircle size={14} /> 違うようです...
                  </div>
                )}
                
                {isSolved && (
                  <div className="absolute -bottom-8 left-0 w-full text-center text-green-600 font-bold text-lg animate-pulse flex justify-center items-center gap-2">
                    <CheckCircle2 size={24} /> 正解！ 記録: {elapsedTime.toFixed(2)}秒
                  </div>
                )}
              </form>
            </div>

            <div className={`transition-all duration-500 ease-in-out transform ${showSpec ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 h-0 overflow-hidden'}`}>
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-left shadow-inner">
                <div className="flex items-center gap-2 mb-4 text-green-700">
                  <Unlock size={24} />
                  <h3 className="text-xl font-bold">復号完了 (仕様書)</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-green-600 font-bold mb-1">元のメッセージ</p>
                    <p className="text-lg font-bold text-gray-800 p-3 bg-white rounded border border-green-100">{puzzle.original}</p>
                  </div>
                  <div>
                    <p className="text-sm text-green-600 font-bold mb-1">使用されたアルゴリズム</p>
                    <div className="text-lg text-gray-800 p-3 bg-white rounded border border-green-100">
                       {puzzle.method === CipherMethod.CAESAR && (
                         <div className="flex items-center gap-2"><span>文字ずらし (Caesar)</span> <span className="text-xs bg-green-200 px-2 py-0.5 rounded">+{puzzle.shiftAmount}</span></div>
                       )}
                       {puzzle.method === CipherMethod.REVERSE && (
                         <div>文字反転 (Reverse)</div>
                       )}
                       {puzzle.method === CipherMethod.REVERSE_CAESAR && (
                         <div>
                            <div>1. {puzzle.shiftAmount}文字ずらし</div>
                            <div>2. 文字反転</div>
                         </div>
                       )}
                    </div>
                  </div>
                </div>
                
                {explanation && (
                   <div className="mt-4 pt-4 border-t border-green-200">
                     <p className="text-sm text-green-800 font-bold">AI解説:</p>
                     <p className="text-sm text-green-700">{explanation}</p>
                   </div>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className="flex justify-center items-center gap-4">
        <button 
          onClick={() => initPuzzle()}
          className="flex items-center space-x-2 bg-white border-2 border-orange-200 hover:border-orange-500 text-orange-600 hover:text-orange-700 px-6 py-3 rounded-full font-bold shadow-sm transition"
        >
          <RefreshCw size={18} />
          <span>別の問題</span>
        </button>

        {isSolved && stage < 3 && (
          <button 
            onClick={handleNextStage}
            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold shadow-lg transition transform hover:scale-105 animate-bounce-subtle"
          >
            <span>次のステージへ</span>
            <ArrowRight size={20} />
          </button>
        )}

        {isSolved && stage === 3 && (
          <div className="px-6 py-3 bg-yellow-100 text-yellow-800 rounded-full font-bold border border-yellow-300">
            🎉 全ステージクリア！
          </div>
        )}
      </div>
    </div>
  );
};

export default CommonKey;