import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  BookOpen, 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Info, 
  X,
  Gift,
  Star,
  Zap,
  Target
} from 'lucide-react';
import { 
  ORDINAL_THEORY, 
  ORDINAL_QUESTIONS, 
  GOR_AVATAR, 
  GAYANE_AVATAR,
  GIFT_IMAGE,
  TENNIS_COURT
} from './constants';

type GameState = 'start' | 'theory' | 'playing' | 'end';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [activePlayer, setActivePlayer] = useState<'Gor' | 'Gayane'>('Gor');
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showGift, setShowGift] = useState(false);

  const shuffledQuestions = useMemo(() => {
    return [...ORDINAL_QUESTIONS].sort(() => Math.random() - 0.5);
  }, [gameState === 'playing' && currentIndex === 0]);

  const currentQuestion = shuffledQuestions[currentIndex];

  const handleChoice = (choice: string) => {
    if (feedback) return;
    
    const isCorrect = choice === currentQuestion.target;
    if (isCorrect) {
      setScores(s => ({ ...s, [activePlayer]: s[activePlayer] + 1 }));
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentIndex < shuffledQuestions.length - 1) {
        setCurrentIndex(i => i + 1);
        setActivePlayer(activePlayer === 'Gor' ? 'Gayane' : 'Gor');
        setFeedback(null);
      } else {
        setGameState('end');
      }
    }, 1500);
  };

  const restart = () => {
    setGameState('start');
    setCurrentIndex(0);
    setScores({ Gor: 0, Gayane: 0 });
    setFeedback(null);
    setShowGift(false);
    setActivePlayer('Gor');
  };

  const winner = scores.Gor > scores.Gayane ? 'Gor' : scores.Gayane > scores.Gor ? 'Gayane' : 'Both';

  return (
    <div className="min-h-screen bg-[#2d5a27] text-white font-sans overflow-x-hidden selection:bg-yellow-400/30">
      {/* Tennis Background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none z-0">
        <img src={TENNIS_COURT} className="w-full h-full object-cover" alt="Background" />
      </div>

      {/* Background Court Lines */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
         <div className="absolute top-1/2 left-0 right-0 h-1 bg-white" />
         <div className="absolute top-0 bottom-0 left-1/4 w-1 bg-white" />
         <div className="absolute top-0 bottom-0 right-1/4 w-1 bg-white" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute top-20 right-20 opacity-20"
            >
               <Zap className="w-32 h-32 text-yellow-400" />
            </motion.div>

            <div className="flex gap-4 md:gap-16 mb-12 relative">
               <motion.div whileHover={{ scale: 1.1 }} className="relative">
                  <div className="w-28 h-28 md:w-52 md:h-52 rounded-full overflow-hidden border-8 border-yellow-400 shadow-2xl bg-slate-800">
                     <img src={GOR_AVATAR} className="w-full h-full object-cover" alt="Gor" />
                  </div>
                  <div className="absolute -bottom-4 inset-x-0 bg-yellow-400 text-slate-900 rounded-full text-xs md:text-lg font-black py-2 uppercase tracking-widest shadow-lg">ԳՈՌ</div>
               </motion.div>
               
               <div className="flex flex-col items-center justify-center">
                  <div className="text-4xl md:text-8xl font-black text-white/20 italic transform -rotate-12">GRAND</div>
                  <div className="text-2xl md:text-5xl font-black text-yellow-400 italic">SLAM</div>
               </div>

               <motion.div whileHover={{ scale: 1.1 }} className="relative">
                  <div className="w-28 h-28 md:w-52 md:h-52 rounded-full overflow-hidden border-8 border-yellow-400 shadow-2xl bg-slate-800">
                     <img src={GAYANE_AVATAR} className="w-full h-full object-cover" alt="Gayane" />
                  </div>
                  <div className="absolute -bottom-4 inset-x-0 bg-yellow-400 text-slate-900 rounded-full text-xs md:text-lg font-black py-2 uppercase tracking-widest shadow-lg">ԳԱՅԱՆԵ</div>
               </motion.div>
            </div>

            <h1 className="text-5xl md:text-9xl font-black mb-8 tracking-tighter leading-none text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
              ԹԵՆԻՍԻ <br/> ՄՐՑԱՇԱՐ
            </h1>
            
            <div className="flex gap-4 items-center mb-12">
               <div className="h-1 w-12 bg-yellow-400" />
               <p className="text-yellow-400 font-black uppercase tracking-[0.3em] text-sm md:text-xl">Իսպաներենի Կարգային Թվեր</p>
               <div className="h-1 w-12 bg-yellow-400" />
            </div>

            <div className="flex flex-col sm:flex-row gap-6 w-full max-w-xl">
              <button 
                onClick={() => setGameState('theory')}
                className="flex-1 py-6 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all uppercase group"
              >
                <BookOpen className="w-6 h-6 text-yellow-400 group-hover:scale-125 transition-transform" />
                Թեորիա
              </button>
              <button 
                onClick={() => setGameState('playing')}
                className="flex-1 py-6 bg-yellow-400 text-slate-900 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-[0_10px_40px_rgba(250,204,21,0.3)] uppercase group"
              >
                <Play className="w-7 h-7 fill-current group-hover:scale-125 transition-transform" />
                ԽԱՂԻՆ
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'theory' && (
          <motion.div 
            key="theory"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-12"
          >
            <div className="w-full max-w-4xl bg-[#1e3d1a] backdrop-blur-xl rounded-[3rem] border-4 border-yellow-400/30 p-8 md:p-16 shadow-3xl overflow-y-auto max-h-[90vh] custom-scrollbar">
               <div className="flex items-center justify-between mb-12 pb-8 border-b-2 border-white/10">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center rotate-3 shadow-xl">
                        <Info className="w-10 h-10 text-slate-900" />
                     </div>
                     <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tight text-yellow-400">Կանոնագիրք</h2>
                  </div>
                  <button onClick={() => setGameState('start')} className="p-4 hover:bg-white/10 rounded-full transition-all">
                    <X className="w-10 h-10 text-white/50" />
                  </button>
               </div>

               <div className="bg-yellow-400 text-slate-900 p-8 rounded-[2rem] mb-12 transform -rotate-1">
                  <h3 className="font-black mb-3 uppercase text-lg tracking-widest">⚠️ ՈՒՇԱԴՐՈՒԹՅՈՒՆ</h3>
                  <p className="text-xl font-bold italic leading-relaxed">
                    "Primero" և "Tercero" բառերը կորցնում են վերջին տառը (**"Primer"** և **"Tercer"**), երբ դրվում են արական սեռի եզակի գոյականներից առաջ:
                    <br/><span className="text-slate-700 underline decoration-2 mt-4 block">Օրինակ՝ El primer set, el tercer partido.</span>
                  </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ORDINAL_THEORY.map((item, idx) => (
                    <div key={idx} className="bg-white/5 border-2 border-white/10 p-5 rounded-2xl flex items-center justify-between group hover:border-yellow-400 hover:bg-yellow-400/5 transition-all cursor-default">
                       <div className="flex items-center gap-4">
                          <span className="w-12 h-12 flex items-center justify-center bg-yellow-400 rounded-xl text-lg font-black text-slate-900 group-hover:scale-110 transition-transform">{item.number}</span>
                          <span className="font-black text-2xl tracking-tight">{item.ordinal}</span>
                       </div>
                       <span className="text-sm font-bold text-white/40 uppercase italic">{item.translation}</span>
                    </div>
                  ))}
               </div>

               <button 
                 onClick={() => setGameState('playing')}
                 className="w-full mt-16 py-8 bg-white text-slate-900 rounded-3xl font-black text-2xl hover:bg-yellow-400 transition-all flex items-center justify-center gap-5 shadow-2xl"
               >
                 ՍԿՍԵԼ ՄՐՑԱՇԱՐԸ <ChevronRight className="w-8 h-8" />
               </button>
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 min-h-screen flex flex-col p-4 md:p-12"
          >
            {/* Tennis Scoreboard */}
            <div className="w-full max-w-6xl mx-auto mb-12">
               <div className="bg-[#1e3d1a] border-4 border-yellow-400/50 rounded-[2.5rem] shadow-2xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-0">
                  {/* Gor */}
                  <div className={`flex-1 flex items-center gap-6 transition-all duration-500 ${activePlayer === 'Gor' ? 'opacity-100 scale-105' : 'opacity-40 grayscale'}`}>
                     <div className="relative">
                        <img src={GOR_AVATAR} className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-yellow-400 shadow-xl" />
                        {activePlayer === 'Gor' && (
                           <motion.div 
                              layoutId="activeIndicator"
                              className="absolute -top-3 -right-3 bg-white text-slate-900 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                           >
                              <Target className="w-6 h-6 animate-pulse" />
                           </motion.div>
                        )}
                     </div>
                     <div>
                        <div className="text-sm font-black text-yellow-400 uppercase tracking-widest mb-1">ԳՈՌ</div>
                        <div className="text-5xl md:text-7xl font-black tracking-tighter leading-none">{scores.Gor < 10 ? `0${scores.Gor}` : scores.Gor}</div>
                     </div>
                  </div>

                  {/* VS / Match Info */}
                  <div className="flex flex-col items-center px-12 border-x-2 border-white/10">
                     <div className="text-[10px] md:text-xs font-black text-white/40 uppercase tracking-[0.4em] mb-3">ROUND</div>
                     <div className="bg-white/10 px-8 py-3 rounded-2xl border-2 border-yellow-400/20 text-2xl md:text-4xl font-black tracking-tighter">
                        {currentIndex + 1} <span className="text-white/20 px-2">/</span> {shuffledQuestions.length}
                     </div>
                  </div>

                  {/* Gayane */}
                  <div className={`flex-1 flex items-center justify-end gap-6 transition-all duration-500 ${activePlayer === 'Gayane' ? 'opacity-100 scale-105' : 'opacity-40 grayscale'}`}>
                     <div className="text-right">
                        <div className="text-sm font-black text-yellow-400 uppercase tracking-widest mb-1">ԳԱՅԱՆԵ</div>
                        <div className="text-5xl md:text-7xl font-black tracking-tighter leading-none">{scores.Gayane < 10 ? `0${scores.Gayane}` : scores.Gayane}</div>
                     </div>
                     <div className="relative">
                        <img src={GAYANE_AVATAR} className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-yellow-400 shadow-xl" />
                        {activePlayer === 'Gayane' && (
                           <motion.div 
                              layoutId="activeIndicator"
                              className="absolute -top-3 -left-3 bg-white text-slate-900 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                           >
                              <Target className="w-6 h-6 animate-pulse" />
                           </motion.div>
                        )}
                     </div>
                  </div>
               </div>
            </div>

            {/* Match Area */}
            <div className="flex-1 flex flex-col items-center justify-center max-w-5xl w-full mx-auto relative">
               <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentIndex}
                    initial={{ opacity: 0, x: activePlayer === 'Gor' ? -100 : 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: activePlayer === 'Gor' ? 100 : -100 }}
                    className="w-full"
                  >
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative rounded-[3rem] overflow-hidden border-8 border-yellow-400/20 shadow-3xl aspect-[4/3] group">
                           <img src={currentQuestion.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Tennis context" />
                           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-10">
                              <p className="text-xl md:text-2xl font-bold italic text-yellow-400 mb-2">{currentQuestion.translation}</p>
                              <div className="flex items-center gap-3 opacity-60">
                                 <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                                 <span className="text-sm font-black uppercase tracking-widest">Match Point</span>
                              </div>
                           </div>
                        </div>

                        <div className="flex flex-col gap-8">
                           <div className="text-center lg:text-left">
                              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-[1.1]">
                                {currentQuestion.prompt.split('___').map((part, i) => (
                                  <React.Fragment key={i}>
                                    {part}
                                    {i === 0 && <span className="text-yellow-400 border-b-8 border-yellow-400/30 px-3 py-1 bg-yellow-400/10 rounded-xl mx-2">___</span>}
                                  </React.Fragment>
                                ))}
                              </h2>
                           </div>

                           <div className="grid grid-cols-1 gap-4">
                              {currentQuestion.choices.map(choice => (
                                <button
                                  key={choice}
                                  onClick={() => handleChoice(choice)}
                                  disabled={!!feedback}
                                  className={`group relative overflow-hidden py-8 md:py-10 rounded-[2rem] font-black text-3xl md:text-4xl transition-all border-b-8 ${
                                    feedback === 'correct' && choice === currentQuestion.target
                                      ? 'bg-emerald-500 border-emerald-800 text-white scale-105 z-10'
                                      : feedback === 'incorrect' && choice === choice
                                      ? 'bg-rose-500 border-rose-800 text-white translate-y-2'
                                      : 'bg-white/10 border-white/20 hover:bg-white/20 hover:border-yellow-400/50'
                                  }`}
                                >
                                  {choice}
                                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                                  </div>
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </AnimatePresence>

               {/* Feedback Overlay */}
               <AnimatePresence>
                  {feedback && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.2 }}
                      className={`fixed inset-0 z-50 flex items-center justify-center p-8 ${feedback === 'correct' ? 'bg-[#2d5a27]/90' : 'bg-rose-900/90'} backdrop-blur-xl`}
                    >
                       <div className="text-center relative">
                          <motion.div 
                             animate={{ rotate: [0, 10, -10, 0] }}
                             transition={{ duration: 0.5, repeat: Infinity }}
                          >
                             {feedback === 'correct' ? (
                                <CheckCircle2 className="w-48 h-48 text-yellow-400 mx-auto mb-8 drop-shadow-[0_0_50px_rgba(250,204,21,0.5)]" />
                             ) : (
                                <AlertCircle className="w-48 h-48 text-white mx-auto mb-8 drop-shadow-[0_0_50px_rgba(255,255,255,0.5)]" />
                             )}
                          </motion.div>
                          
                          <h3 className={`text-7xl md:text-9xl font-black uppercase italic mb-4 tracking-tighter ${feedback === 'correct' ? 'text-yellow-400' : 'text-white'}`}>
                             {feedback === 'correct' ? 'ACE!' : 'OUT!'}
                          </h3>
                          
                          <p className="text-2xl md:text-3xl font-black text-white/70 uppercase tracking-widest">
                             {feedback === 'incorrect' ? `Ճիշտը՝ ${currentQuestion.target}` : `Միավոր ${activePlayer}-ին!`}
                          </p>
                       </div>
                    </motion.div>
                  )}
               </AnimatePresence>
            </div>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div 
            key="end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6"
          >
             {!showGift ? (
                <div className="bg-[#1e3d1a] p-12 md:p-20 rounded-[4rem] border-8 border-yellow-400 shadow-[0_0_150px_rgba(250,204,21,0.2)] text-center max-w-5xl w-full relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-4 bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                  
                  <div className="relative z-10">
                     <div className="inline-flex items-center gap-4 bg-yellow-400 px-10 py-3 rounded-full text-slate-900 font-black text-xl mb-12 transform -rotate-3">
                        <Trophy className="w-8 h-8" />
                        FINAL RESULTS
                     </div>
                     
                     <h2 className="text-6xl md:text-9xl font-black mb-16 uppercase italic tracking-tighter leading-none">ՄՐՑԱՇԱՐՆ <br/> ԱՎԱՐՏՎԵՑ!</h2>
                     
                     <div className="flex flex-col md:flex-row gap-12 items-center justify-center mb-20">
                        <div className={`flex flex-col items-center flex-1 p-10 rounded-[3rem] border-4 transition-all duration-700 ${scores.Gor >= scores.Gayane ? 'bg-yellow-400/20 border-yellow-400 scale-110 shadow-2xl' : 'bg-white/5 border-white/10 opacity-30'}`}>
                           <img src={GOR_AVATAR} className="w-32 h-32 md:w-48 md:h-48 rounded-full border-8 border-yellow-400 mb-6 shadow-2xl" />
                           <div className="text-2xl font-black text-yellow-400 uppercase mb-2">ԳՈՌ</div>
                           <div className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none">{scores.Gor}</div>
                        </div>

                        <div className="text-5xl font-black text-white/20 italic">VS</div>

                        <div className={`flex flex-col items-center flex-1 p-10 rounded-[3rem] border-4 transition-all duration-700 ${scores.Gayane >= scores.Gor ? 'bg-yellow-400/20 border-yellow-400 scale-110 shadow-2xl' : 'bg-white/5 border-white/10 opacity-30'}`}>
                           <img src={GAYANE_AVATAR} className="w-32 h-32 md:w-48 md:h-48 rounded-full border-8 border-yellow-400 mb-6 shadow-2xl" />
                           <div className="text-2xl font-black text-yellow-400 uppercase mb-2">ԳԱՅԱՆԵ</div>
                           <div className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none">{scores.Gayane}</div>
                        </div>
                     </div>

                     <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto">
                        <button 
                           onClick={() => setShowGift(true)}
                           className="flex-1 py-10 bg-yellow-400 text-slate-900 rounded-[2.5rem] font-black text-3xl hover:scale-105 transition-all shadow-3xl flex items-center justify-center gap-6 group"
                        >
                           <Gift className="w-12 h-12 group-hover:rotate-12 transition-transform" />
                           ՆՎԵՐԸ
                        </button>
                        <button 
                           onClick={restart}
                           className="py-10 px-12 bg-white/10 text-white rounded-[2.5rem] font-black text-xl hover:bg-white/20 transition-all border-2 border-white/20 flex items-center justify-center gap-4 group"
                        >
                           <RotateCcw className="w-8 h-8 group-hover:rotate-180 transition-transform duration-700" />
                        </button>
                     </div>
                  </div>
                </div>
             ) : (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.5 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center p-8 flex flex-col items-center max-w-4xl"
                >
                   <div className="relative mb-16">
                      <motion.div 
                         animate={{ scale: [1, 1.1, 1] }} 
                         transition={{ duration: 2, repeat: Infinity }}
                         className="absolute -inset-20 bg-yellow-400 rounded-full blur-[120px] opacity-20" 
                      />
                      <div className="w-72 h-72 md:w-[30rem] md:h-[30rem] rounded-[4rem] overflow-hidden border-8 border-white shadow-[0_0_100px_rgba(0,0,0,0.5)] relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-700">
                         <img src={GIFT_IMAGE} className="w-full h-full object-cover" alt="The Prize" />
                      </div>
                      <motion.div 
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute -top-10 -right-10 bg-yellow-400 w-32 h-32 rounded-full flex items-center justify-center shadow-3xl z-20"
                      >
                         <Star className="w-16 h-16 text-slate-900 fill-current" />
                      </motion.div>
                   </div>
                   
                   <h2 className="text-6xl md:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-white to-yellow-400 uppercase italic tracking-tighter mb-6 leading-none">ՇՆՈՐՀԱՎՈՐՈՒՄ ԵՆՔ!</h2>
                   <p className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-widest mb-4">
                      ՉԵՄՊԻՈՆԱԿԱՆ ՆՎԵՐ! 🎁
                   </p>
                   <div className="bg-white px-8 py-4 rounded-2xl text-slate-900 font-black text-2xl uppercase italic tracking-tight">
                      {winner === 'Both' ? 'Դուք երկուսդ էլ չեմպիոն եք!' : `${winner}-ը հաղթեց մրցաշարը!`}
                   </div>

                   <button 
                     onClick={restart}
                     className="mt-20 px-20 py-8 bg-white text-slate-900 rounded-full font-black text-3xl hover:scale-110 transition-all shadow-3xl uppercase italic ring-[20px] ring-white/10"
                   >
                     Վերադառնալ
                   </button>
                </motion.div>
             )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
