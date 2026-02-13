
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppState } from './types';
import FloatingHearts from './components/FloatingHearts';
import { 
  Heart, Crown, Sparkles, BookHeart, 
  Stars, Flower, Music, Coffee, Moon,
  Camera, Gift, PartyPopper, ChevronDown,
  RefreshCw, MailOpen, HeartHandshake
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const Bow: React.FC<{ className?: string }> = ({ className }) => (
  <span className={`inline-block select-none animate-bounce ${className}`} style={{ animationDuration: '3s' }}>🎀</span>
);

const GlitterBurst: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      tx: `${(Math.random() - 0.5) * 300}px`,
      ty: `${(Math.random() - 0.5) * 300}px`,
      ts: 0.5 + Math.random() * 1.2,
      delay: `${Math.random() * 0.5}s`,
    }));
  }, []);

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="glitter-particle"
          style={{
            '--tx': p.tx,
            '--ty': p.ty,
            '--ts': p.ts,
            animationDelay: p.delay,
            top: '50%',
            left: '50%',
          } as React.CSSProperties}
        />
      ))}
    </>
  );
};

const App: React.FC = () => {
  const [step, setStep] = useState<AppState>(AppState.EXCUSE_ME);
  const [showSub, setShowSub] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noMsg, setNoMsg] = useState("No");
  const [yesSize, setYesSize] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Your memory images
  const images = [
    '/valentines-proposal/1.png',
    '/valentines-proposal/2.png',
    '/valentines-proposal/3.png',
    '/valentines-proposal/4.png',
    '/valentines-proposal/5.png',
    '/valentines-proposal/6.png',
    '/valentines-proposal/7.png',
    '/valentines-proposal/8.png',
    '/valentines-proposal/9.png',
    '/valentines-proposal/10.png',
    '/valentines-proposal/11.png',
    '/valentines-proposal/12.png',
    '/valentines-proposal/13.png',
    '/valentines-proposal/14.png',
  ];

  useEffect(() => {
    if (step === AppState.EXCUSE_ME) {
      setTimeout(() => setShowSub(true), 1200);
      setTimeout(() => setStep(AppState.STEAL_AWAY), 4000);
    } else if (step === AppState.STEAL_AWAY) {
      setTimeout(() => setShowButton(true), 1500);
    }
  }, [step]);

  // Auto-play gallery
  useEffect(() => {
    if (step === AppState.GALLERY) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }, 3000); // 3 seconds per image

      return () => clearInterval(interval);
    }
  }, [step, images.length]);

  const moveNo = useCallback(() => {
    const range = 350;
    const newX = (Math.random() - 0.5) * range;
    const newY = (Math.random() - 0.5) * range;
    setNoPos({ x: newX, y: newY });
    setYesSize(prev => Math.min(prev + 0.2, 4));
    
    const msgs = [
      "Wait! 😭", "Wrong button... 🎀", "Try again? 🥺", 
      "Click the pink one! ✨", "Rude! 😂", "Can't catch me! 🏃‍♀️",
      "I buy you coffee? ☕", "Besties forever? 🫂"
    ];
    setNoMsg(msgs[Math.floor(Math.random() * msgs.length)]);
  }, []);

  const handleYes = () => {
    setStep(AppState.CELEBRATION);
  };

  if (step === AppState.GALLERY) {
    return (
      <div className="min-h-screen bg-[#fffafa] flex items-center justify-center p-6 relative overflow-hidden">
        <FloatingHearts />
        <div className="max-w-2xl w-full glass-card coquette-border rounded-3xl p-12 relative animate-in fade-in zoom-in duration-1000 shadow-2xl overflow-hidden">
          <div className="absolute -top-10 -right-10 transform rotate-12 hidden md:block">
            <div className="bg-pink-100 p-4 rounded-2xl border-2 border-white shadow-lg">
              <Camera size={48} className="text-pink-500" />
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="font-fancy text-5xl text-pink-600 mb-8">Our Memories 🎀</h2>
            
            <div className="relative flex flex-col items-center space-y-6">
              {/* Image Frame */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-4 border-pink-200 shadow-lg bg-white">
                <img
                  src={images[currentImageIndex]}
                  alt={`Memory ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover animate-in fade-in duration-500"
                />
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-pink-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-pink-500 h-full transition-all duration-[3000ms] linear"
                  style={{ width: `${((currentImageIndex + 1) / images.length) * 100}%` }}
                />
              </div>
              
              {/* Image Counter */}
              <p className="font-handwriting text-2xl text-pink-500">
                {currentImageIndex + 1} of {images.length}
              </p>
              
              {/* Cute Message */}
              <p className="font-handwriting text-xl text-pink-400 italic">
                Don't worry babe! They slide automatically... but you can click if you want! 🎀
              </p>
              
              {/* Navigation Buttons */}
              <div className="flex gap-6 justify-center w-full">
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="px-8 py-4 bg-pink-200 text-pink-600 rounded-full font-handwriting text-2xl shadow-lg hover:bg-pink-300 hover:scale-105 transition-all active:scale-95"
                >
                  ← Previous
                </button>
                
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="px-8 py-4 bg-pink-500 text-white rounded-full font-handwriting text-2xl shadow-lg hover:bg-pink-600 hover:scale-105 transition-all active:scale-95"
                >
                  Next →
                </button>
              </div>
            </div>
            
            <div className="pt-10">
              <button 
                onClick={() => setStep(AppState.CELEBRATION)}
                className="w-full py-4 bg-white/80 border-2 border-pink-200 text-pink-400 rounded-full font-handwriting text-2xl shadow-lg hover:bg-pink-50 hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <ChevronDown className="rotate-90" size={20} /> Back to celebration
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === AppState.LETTER) {
    return (
      <div className="min-h-screen bg-[#fffafa] flex items-center justify-center p-6 relative overflow-hidden">
        <FloatingHearts />
        <div className="max-w-2xl w-full glass-card coquette-border rounded-[3rem] p-12 md:p-16 relative animate-in fade-in zoom-in duration-1000 shadow-2xl overflow-y-auto max-h-[90vh]">
          <div className="absolute -top-10 -right-10 transform rotate-12 hidden md:block">
            <div className="bg-pink-100 p-4 rounded-2xl border-2 border-white shadow-lg">
               <HeartHandshake size={48} className="text-pink-500" />
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="font-fancy text-5xl text-pink-600 mb-8 border-b-2 border-pink-50 pb-4">To My Dearest Person,</h2>
            
            <div className="font-handwriting text-2xl md:text-3xl text-pink-800 leading-relaxed space-y-6 text-left opacity-90">
              <p>I miss you. I miss you more than I can explain.</p>
              
              <p>
                Whenever I see some friends sitting together and laughing loudly like crazy people, my heart feels something. 
                It reminds me of us. And in that moment, I don’t just smile… I miss you even more.
              </p>
              
              <p>
                I miss your presence. I miss sitting next to you. 
                I miss our random talks that made no sense but meant everything.
              </p>
              
              <p>
                The thing I miss the most is calling you when I am in a bad mood. I call you feeling tired, stressed, or upset… 
                and somehow, by the end of the call, I am laughing so much. All my stress goes away. 
                You don’t even try too hard. You just talk, and I feel better. 
                You always turn my worst days into lighter ones.
              </p>
              
              <p className="font-bold text-rose-500 italic">You are my comfort.</p>
              
              <p>Life feels different without you around. A little quieter. A little less bright.</p>
              
              <p>
                I just want you to know that you are very special to me. Our memories mean so much to me. 
                And no matter how busy life gets or how far we are, you will always have a very big place in my heart.
              </p>
              
              <p>I miss you. I love you. And I can’t wait to laugh like mad people together again.</p>
              
              <p className="text-rose-400 font-bold">Happy Galentine’s 💕</p>
            </div>
            
            <div className="pt-10 text-right border-t-2 border-pink-50">
              <p className="font-handwriting text-4xl text-pink-500">— From your Sametha 🤍</p>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
             <button 
               onClick={() => setStep(AppState.CELEBRATION)}
               className="font-handwriting text-2xl text-pink-300 hover:text-pink-500 transition-colors flex items-center gap-2"
             >
               <ChevronDown className="rotate-90" size={20} /> Back to celebration
             </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === AppState.CELEBRATION) {
    return (
      <div className="min-h-screen bg-[#fffafa] flex items-center justify-center relative overflow-hidden">
        <FloatingHearts />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="space-y-12 animate-in zoom-in duration-1000">
            <Crown className="w-24 h-24 text-pink-300 mx-auto animate-bounce" />
            <h1 className="text-8xl md:text-[12rem] font-fancy text-pink-600 leading-none drop-shadow-2xl">
              YAAYYYYY! <Bow className="text-5xl" />
            </h1>
            <p className="font-handwriting text-5xl md:text-7xl text-pink-400 font-bold italic mt-8">
              I'm the luckiest to have a bestie like you! 🎀
            </p>
            <div className="pt-10 flex justify-center gap-4">
               <Sparkles className="text-pink-200 animate-pulse" size={48} />
               <Heart className="text-pink-400 fill-pink-400 animate-bounce" size={48} />
               <Sparkles className="text-pink-200 animate-pulse" size={48} />
            </div>

            <div className="pt-8 animate-bounce">
              <p className="font-handwriting text-3xl md:text-4xl text-pink-500">↓ Scroll down ↓</p>
            </div>
            
            <div className="pt-16 flex flex-col md:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => setStep(AppState.LETTER)}
                className="group relative px-12 py-6 bg-white/80 border-2 border-pink-200 text-pink-400 rounded-full font-handwriting text-4xl shadow-xl hover:shadow-2xl hover:scale-105 hover:bg-pink-50 transition-all flex items-center gap-4 mx-auto"
              >
                Read my letter to you 💌
              </button>
              <button 
                onClick={() => setStep(AppState.GALLERY)}
                className="group relative px-12 py-6 bg-pink-500 text-white border-2 border-pink-300 rounded-full font-handwriting text-4xl shadow-xl hover:shadow-2xl hover:scale-105 hover:bg-pink-600 transition-all flex items-center gap-4 mx-auto"
              >
                Surprise 🎀
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#fffafa] relative overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10 text-center px-8 max-w-5xl w-full">
        {step === AppState.EXCUSE_ME && (
          <div className="space-y-8">
            <h1 className="text-6xl md:text-9xl font-serif italic text-pink-300 animate-in fade-in duration-1000">excuse me</h1>
            <div className={`transition-all duration-1000 transform ${showSub ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-10'}`}>
              <h1 className="text-9xl md:text-[16rem] font-fancy text-pink-600 text-shimmer leading-none py-4">
                miss!!!
              </h1>
            </div>
          </div>
        )}

        {step === AppState.STEAL_AWAY && (
          <div className="space-y-16 animate-in zoom-in duration-1000">
            <div className="space-y-6">
              <h2 className="text-7xl md:text-[10rem] font-fancy text-pink-600 leading-tight">Can I steal you away?</h2>
              <p className="font-handwriting text-5xl md:text-8xl text-pink-400 italic font-bold tracking-tight">just for a moment...</p>
            </div>
            <div className={`transition-all duration-1000 transform ${showButton ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-90 pointer-events-none'}`}>
              <button 
                onClick={() => setStep(AppState.FINAL_PROPOSAL)}
                className="group relative px-20 py-8 bg-pink-500 text-white rounded-full font-handwriting text-5xl shadow-2xl hover:bg-rose-500 transition-all active:scale-95 flex items-center gap-6 mx-auto"
              >
                Yes, please! <Heart size={32} fill="currentColor" className="animate-pulse" />
              </button>
            </div>
          </div>
        )}

        {step === AppState.FINAL_PROPOSAL && (
          <div className="space-y-20 py-10 relative">
            <div className="relative inline-block">
              <Bow className="absolute -top-16 -right-16 text-7xl rotate-12" />
              <Bow className="absolute -bottom-16 -left-16 text-7xl -rotate-12" />
              <h1 className="text-8xl md:text-[12rem] font-fancy text-pink-600 leading-none drop-shadow-2xl">
                will you be my <br/> GALENTINE?
              </h1>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-16 min-h-[400px] relative">
              <div className="group relative">
                <GlitterBurst />
                <button 
                  onClick={handleYes}
                  style={{ transform: `scale(${yesSize})` }}
                  className="px-20 py-10 bg-pink-500 text-white rounded-full font-handwriting text-6xl shadow-[0_20px_50px_rgba(255,105,180,0.5)] hover:bg-pink-600 transition-all duration-300 z-10 border-4 border-white/30 whitespace-nowrap relative"
                >
                  YESSS! ✨
                </button>
              </div>
              
              <div 
                className="transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] absolute md:relative"
                style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
                onMouseEnter={moveNo}
              >
                <button 
                  className="px-14 py-8 bg-white/90 backdrop-blur-xl text-pink-300 rounded-full font-handwriting text-4xl shadow-xl border-2 border-pink-50 select-none whitespace-nowrap hover:bg-pink-50 transition-colors hover-wiggle"
                  onClick={(e) => { e.preventDefault(); moveNo(); }}
                >
                  {noMsg}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
