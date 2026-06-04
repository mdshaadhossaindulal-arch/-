/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Search, 
  Smile, 
  BookOpen, 
  Heart, 
  Sparkles, 
  Mic, 
  Activity, 
  Award, 
  Copy, 
  Check, 
  Music, 
  ArrowRight,
  Info,
  Flame,
  Trophy,
  HeartHandshake,
  Plus,
  Minus,
  RefreshCw,
  CheckSquare,
  Calendar
} from 'lucide-react';
import { 
  ARABIC_ALPHABETS, 
  getBengaliHadiths100, 
  HadithItem, 
  ArabicAlphabet 
} from '../hadithArabicData';
import { convertToBengaliDigits } from '../data';

const HabibaIslamicWorld: React.FC = () => {
  // Nested sub-mode
  const [subTab, setSubTab] = useState<'hadiths' | 'arabic' | 'tracker'>('hadiths');

  // Daily Tracker States
  const [trackerState, setTrackerState] = useState({
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
    quranToday: false,
    quranPages: 1,
    charityToday: false,
    goodDeedText: '',
  });

  const [trackerStats, setTrackerStats] = useState({
    streak: 1,
    totalPrayers: 6,
    totalQuranDays: 2,
    totalCharityDays: 1,
  });

  const [trackerSavedNotify, setTrackerSavedNotify] = useState(false);

  // 1-100 Hadiths states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSpeechHadithId, setActiveSpeechHadithId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Arabic Alphabets states
  const [activeSpeechLetter, setActiveSpeechLetter] = useState<string | null>(null);

  // Habiba special voice state
  const [isHabibaSpeaking, setIsHabibaSpeaking] = useState(false);

  // Instantiating 100 Hadiths
  const allHadiths = useMemo(() => getBengaliHadiths100(), []);

  // Compute Categories from the list of 100 Hadiths dynamically
  const categories = useMemo(() => {
    const list = new Set<string>();
    allHadiths.forEach(h => {
      if (h.category) list.add(h.category);
    });
    return ['all', ...Array.from(list)];
  }, [allHadiths]);

  // Helpers for tracker date and persistence
  const getTodayDateString = () => {
    const d = new Date();
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
  };

  // Load data for Tracker on Mount
  useEffect(() => {
    const todayStr = getTodayDateString();
    
    // Load general tracker stats
    const savedStats = localStorage.getItem('habiba_tracker_stats_v1');
    if (savedStats) {
      try {
        setTrackerStats(JSON.parse(savedStats));
      } catch (e) {
        console.error("Error parsing stats", e);
      }
    } else {
      // First time initial stats
      const initialStats = {
        streak: 3, // start with a nice encouraging streak
        totalPrayers: 12,
        totalQuranDays: 4,
        totalCharityDays: 3
      };
      setTrackerStats(initialStats);
      localStorage.setItem('habiba_tracker_stats_v1', JSON.stringify(initialStats));
    }

    // Load today's specific tracked checkboxes
    const savedToday = localStorage.getItem(`habiba_tracker_day_${todayStr}`);
    if (savedToday) {
      try {
        setTrackerState(JSON.parse(savedToday));
      } catch (e) {
        console.error("Error parsing today state", e);
      }
    }
  }, []);

  const updateDailyTrackerValue = (key: string, val: any) => {
    const updated = { ...trackerState, [key]: val };
    setTrackerState(updated);
    
    const todayStr = getTodayDateString();
    localStorage.setItem(`habiba_tracker_day_${todayStr}`, JSON.stringify(updated));

    // Handle stats updates on a smart reaction basis
    let diffPrayers = 0;
    let diffQuran = 0;
    let diffCharity = 0;

    if (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].includes(key)) {
      const wasTrue = (trackerState as any)[key];
      const isTrue = val;
      if (isTrue && !wasTrue) diffPrayers = 1;
      if (!isTrue && wasTrue) diffPrayers = -1;
    }

    if (key === 'quranToday') {
      const wasTrue = trackerState.quranToday;
      const isTrue = val;
      if (isTrue && !wasTrue) diffQuran = 1;
      if (!isTrue && wasTrue) diffQuran = -1;
    }

    if (key === 'charityToday') {
      const wasTrue = trackerState.charityToday;
      const isTrue = val;
      if (isTrue && !wasTrue) diffCharity = 1;
      if (!isTrue && wasTrue) diffCharity = -1;
    }

    if (diffPrayers !== 0 || diffQuran !== 0 || diffCharity !== 0) {
      setTrackerStats(prev => {
        const next = {
          ...prev,
          totalPrayers: Math.max(0, prev.totalPrayers + diffPrayers),
          totalQuranDays: Math.max(0, prev.totalQuranDays + diffQuran),
          totalCharityDays: Math.max(0, prev.totalCharityDays + diffCharity)
        };
        localStorage.setItem('habiba_tracker_stats_v1', JSON.stringify(next));
        return next;
      });
    }
  };

  const handleSaveGoodDeed = () => {
    const todayStr = getTodayDateString();
    localStorage.setItem(`habiba_tracker_day_${todayStr}`, JSON.stringify(trackerState));
    
    setTrackerSavedNotify(true);
    setTimeout(() => setTrackerSavedNotify(false), 2500);

    // Cute voice congratulations
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `${trackerState.goodDeedText ? 'মাশাআল্লাহ! আপনি সুন্দর সৎ মনের কথা লিখেছেন। ' : ''}আপনার আজকের আমলনামার বিশদ বিবরণ সফলভাবে সংরক্ষণ করা হয়েছে!`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bn-BD';
      utterance.pitch = 1.35;
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakHabibaTrackerEncouragement = () => {
    if (!('speechSynthesis' in window)) {
      alert("দুঃখিত, আপনার ব্রাউজারে স্পিচ সিন্থেসিস অডিও সাপোর্ট করছে না।");
      return;
    }

    window.speechSynthesis.cancel();
    
    // Check if they completed layout prayers today (fajr, dhuhr, asr, maghrib, isha)
    const prayersDone = [trackerState.fajr, trackerState.dhuhr, trackerState.asr, trackerState.maghrib, trackerState.isha].filter(Boolean).length;
    
    let text = '';
    if (prayersDone === 5) {
      text = "মাশাআল্লাহ, আলহামদুলিল্লাহ! প্রিয় দ্বীনি বন্ধু, আপনি আজ পাঁচ ওয়াক্ত সালাত সুন্দরভাবে আদায় করেছেন! আপনার এই সুন্দর সুন্নাহ ও ট্র্যাকিং ইবাদতের অভ্যাস হিল্লোল বয়ে আনবে পরকালে। আমি হাবিবা আজ অনেক অনেক খুশি হয়েছি! আল্লাহ আপনাকে অনেক বড় দ্বীনদার আলেম হোন এবং পিতা-মাতার চোখ জুড়ানো রত্ন করুন। আমিন!";
    } else if (prayersDone > 0) {
      text = `আলহামদুলিল্লাহ! আপনি আজ ইতিমধ্যেই ${convertToBengaliDigits(prayersDone)} ওয়াক্ত নামাজ তিলক মার্ক করেছেন। আপনার আজকের বাকি নামাজগুলোও সময়মতো আদায় করার চেষ্টা করুন সুহৃদ। কুরআন পড়া এবং ভালো কাজের অভ্যাসে লেগে থাকুন। আল্লাহ আপনার প্রতিটি পদক্ষেপ বরকতময় করুন! `;
    } else {
      text = "আসসালামু আলাইকুম! প্রতিদিনের নামাজ এবং আমলনামা সুন্দর করে ট্র্যাকিং করলে দ্বীনি শৃঙ্খলা বাড়ে। সোনামণি বন্ধু, আপনার আজকের ফজর, যোহর সালাতগুলোর কোন কোনটি পড়া হয়েছে? চটপট চেক বক্সে মার্ক করে ফেলুন এবং আমার সাথে দ্বীনি অগ্রগতিতে এগিয়ে যান! আমি হাবিবা আপনার জন্য দোয়া করি।";
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'bn-BD';
    utterance.pitch = 1.40; // Cute child high pitch
    utterance.rate = 0.82;

    utterance.onstart = () => {
      setIsHabibaSpeaking(true);
      setActiveSpeechHadithId(null);
      setActiveSpeechLetter(null);
    };

    utterance.onend = () => {
      setIsHabibaSpeaking(false);
    };

    utterance.onerror = () => {
      setIsHabibaSpeaking(false);
    };

    const voices = window.speechSynthesis.getVoices();
    const bnVoice = voices.find(v => v.lang.includes('bn') || v.lang.includes('BD'));
    if (bnVoice) utterance.voice = bnVoice;

    window.speechSynthesis.speak(utterance);
  };

  const handleBoostStreak = () => {
    setTrackerStats(prev => {
      const next = { ...prev, streak: prev.streak + 1 };
      localStorage.setItem('habiba_tracker_stats_v1', JSON.stringify(next));
      return next;
    });
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("আলহামদুলিল্লাহ! আপনার দ্বীনি ধারা বা ধারাবাহিকতা এক পয়েন্ট বৃদ্ধি করা হয়েছে!");
      utterance.lang = 'bn-BD';
      utterance.pitch = 1.30;
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleResetTracker = () => {
    if (window.confirm("আপনি কি আজকের সমস্ত চেকলিস্ট রিসেট করে আবার নতুন করে শুরু করতে চান?")) {
      const resetState = {
        fajr: false,
        dhuhr: false,
        asr: false,
        maghrib: false,
        isha: false,
        quranToday: false,
        quranPages: 1,
        charityToday: false,
        goodDeedText: '',
      };
      setTrackerState(resetState);
      const todayStr = getTodayDateString();
      localStorage.setItem(`habiba_tracker_day_${todayStr}`, JSON.stringify(resetState));
      
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance("আজকের ট্র্যাকার রিসেট করা হয়েছে। নামাজ দিয়ে শুরু হোক আপনার নতুন দিন!");
        utterance.lang = 'bn-BD';
        utterance.pitch = 1.30;
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  // Clean Speech-synthesis on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Filter Hadiths based on Search Query & Category
  const filteredHadiths = useMemo(() => {
    return allHadiths.filter(hadith => {
      const matchCategory = selectedCategory === 'all' || hadith.category === selectedCategory;
      
      const digitQuery = searchQuery.trim();
      const matchId = hadith.id.toString() === digitQuery || convertToBengaliDigits(hadith.id) === digitQuery;
      
      const textMatch = hadith.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        hadith.reflection.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        hadith.reference.toLowerCase().includes(searchQuery.toLowerCase());
                        
      return matchCategory && (searchQuery === '' ? true : (matchId || textMatch));
    });
  }, [allHadiths, searchQuery, selectedCategory]);

  // Handle Hadith Copy
  const handleCopyHadith = (hadith: HadithItem) => {
    const shareText = `হাদিস নং ${convertToBengaliDigits(hadith.id)}\n"${hadith.text}"\n- সূত্র: ${hadith.reference}\n\nঅন্তর স্পর্শী শিক্ষা: ${hadith.reflection}\n\n-- হাবিবার ইসলামিক দুনিয়া`;
    navigator.clipboard.writeText(shareText);
    setCopiedId(hadith.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Speaks Hadith Bengali narration with reflection
  const speakHadith = (hadith: HadithItem) => {
    if (!('speechSynthesis' in window)) {
      alert("দুঃখিত, আপনার ব্রাউজারে স্পিচ সিন্থেসিস অডিও সাপোর্ট করছে না।");
      return;
    }

    if (activeSpeechHadithId === hadith.id) {
      window.speechSynthesis.cancel();
      setActiveSpeechHadithId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const chantText = `হাদিস নম্বর ${hadith.id}. রাসুলে কারিম সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন— ${hadith.text}. হাদিসের সূত্র— ${hadith.reference}. এই হাদিস থেকে আমাদের শিক্ষা— ${hadith.reflection}`;
    
    const utterance = new SpeechSynthesisUtterance(chantText);
    utterance.lang = 'bn-BD';
    utterance.pitch = 1.05; // Pleasant calm teacher narration pitch
    utterance.rate = 0.85;  // Clear pace

    utterance.onstart = () => {
      setActiveSpeechHadithId(hadith.id);
      setActiveSpeechLetter(null);
      setIsHabibaSpeaking(false);
    };

    utterance.onend = () => {
      setActiveSpeechHadithId(null);
    };

    utterance.onerror = () => {
      setActiveSpeechHadithId(null);
    };

    // Find and enforce Bengali voice if present
    const voices = window.speechSynthesis.getVoices();
    const bnVoice = voices.find(v => v.lang.includes('bn') || v.lang.includes('BD'));
    if (bnVoice) utterance.voice = bnVoice;

    window.speechSynthesis.speak(utterance);
  };

  // Speaks Arabic alphabet name + Kids poetry rhyme
  const speakArabicAlphabet = (alphabet: ArabicAlphabet) => {
    if (!('speechSynthesis' in window)) {
      alert("দুঃখিত, আপনার ব্রাউজারে স্পিচ সিন্থেসিস অডিও সাপোর্ট করছে না।");
      return;
    }

    if (activeSpeechLetter === alphabet.letter) {
      window.speechSynthesis.cancel();
      setActiveSpeechLetter(null);
      return;
    }

    window.speechSynthesis.cancel();
    const chantText = `${alphabet.pronunciationBn}! ছন্দে ছন্দে ছড়া— ${alphabet.rhymeBn}`;
    
    const utterance = new SpeechSynthesisUtterance(chantText);
    utterance.lang = 'bn-BD';
    utterance.pitch = 1.35; // Cute child pitch representation
    utterance.rate = 0.82;  // Easy child-accessible pacing

    utterance.onstart = () => {
      setActiveSpeechLetter(alphabet.letter);
      setActiveSpeechHadithId(null);
      setIsHabibaSpeaking(false);
    };

    utterance.onend = () => {
      setActiveSpeechLetter(null);
    };

    utterance.onerror = () => {
      setActiveSpeechLetter(null);
    };

    const voices = window.speechSynthesis.getVoices();
    const bnVoice = voices.find(v => v.lang.includes('bn') || v.lang.includes('BD'));
    if (bnVoice) utterance.voice = bnVoice;

    window.speechSynthesis.speak(utterance);
  };

  // Interactive Voice: Habiba's Greeting (Salam) and heartfelt child Dua
  const speakHabibaGreetings = () => {
    if (!('speechSynthesis' in window)) {
      alert("দুঃখিত, আপনার ব্রাউজারে স্পিচ সিন্থেসিস অডিও সাপোর্ট করছে না।");
      return;
    }

    if (isHabibaSpeaking) {
      window.speechSynthesis.cancel();
      setIsHabibaSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const dialogText = "আসসালামু আলাইকুম ওয়া রহমতুল্লাহ! আমি আপনাদের ছোট্ট হাবিবা দুলাল। কেমন আছেন সোনামণি বন্ধুরা আর অভিভাবক সুধীজনরা? আমি আল্লাহর কাছে প্রার্থনা করছি যাতে তিনি আমাদের সবাইকে অত্যন্ত সুস্থ কুশলে রাখুন, আমাদের জীবনের সকল দুঃখ মুছে দিন এবং মনের নেক আশাগুলো কবুল করুন। আসুন সবার উদ্দেশ্যে আমরা বেশি বেশি সালাম বিনিময় করি এবং বড়দের মাথায় হাত রেখে ভালোবাসা জানাই। আসুন ইসলাম জানি, ইসলাম মানি, ইসলাম গ্রহণ করি। ইসলাম হচ্ছে পরম শান্তির ছায়া। আমার জন্য ও আমার শ্রদ্ধেয় আব্বু-আম্মুর জন্য পরম মনে দোয়া করবেন কিন্তু! আল্লাহ হাফেজ!";

    const utterance = new SpeechSynthesisUtterance(dialogText);
    utterance.lang = 'bn-BD';
    utterance.pitch = 1.40; // Cute children high-frequency voice representation
    utterance.rate = 0.81;  // Sweet, comfortable child pacing

    utterance.onstart = () => {
      setIsHabibaSpeaking(true);
      setActiveSpeechHadithId(null);
      setActiveSpeechLetter(null);
    };

    utterance.onend = () => {
      setIsHabibaSpeaking(false);
    };

    utterance.onerror = () => {
      setIsHabibaSpeaking(false);
    };

    const voices = window.speechSynthesis.getVoices();
    const bnVoice = voices.find(v => v.lang.includes('bn') || v.lang.includes('BD'));
    if (bnVoice) utterance.voice = bnVoice;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full flex flex-col gap-6" id="habiba-islamic-world">
      {/* EXQUISITE APP BANNER WITH BRANDING STATEMENTS */}
      <section className="bg-gradient-to-r from-violet-950 via-slate-900 to-indigo-950 rounded-3xl border border-violet-500/30 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Abstract vector dots decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-grow">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className="bg-violet-500/20 text-violet-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-violet-500/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-violet-400 animate-spin" />
                গর্বিত বাবা ৯৯০
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
                🔈 দ্বীনি এনগেজমেন্ট স্টুডিও
              </span>
            </div>
            
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-white tracking-tight glow-title leading-tight md:leading-normal">
              হাবিবার ইসলামিক দুনিয়া
            </h1>
            
            <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-2xl font-medium leading-relaxed">
              &ldquo;এই সেই ছোট্ট হাবিবা দুলাল আজ গর্ব করে। আপনার শিশুকে হাদীসের সঙ্গে নিবিড় এনগেজমেন্ট তৈরি করার একমাত্র সহজ রাস্তা। আসুন ইসলাম জানি, ইসলাম মানি, ইসলাম গ্রহণ করি— ইসলাম হচ্ছে সৃষ্টির পরম শান্তির ছায়া।&rdquo;
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-widest">হাবিবা ভয়েস চ্যানেল</p>
              <p className="text-xs text-slate-400 mt-0.5">১০০% রিয়েল-টাইম ক্লিকেবল</p>
            </div>
            <div className="relative">
              {isHabibaSpeaking && (
                <div className="absolute -inset-2 bg-pink-500/20 rounded-full animate-ping"></div>
              )}
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=320&q=80" 
                alt="Muslim Child Avatar" 
                className={`w-14 h-14 rounded-full object-cover border-2 transition-all duration-300 ${
                  isHabibaSpeaking ? 'border-pink-500 scale-105 shadow-[0_0_15px_rgba(236,72,153,0.4)]' : 'border-indigo-500'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 bg-indigo-600 p-1 rounded-full border border-slate-900 shadow-md">
                <Smile className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE INTEGRATION ROW: LEFT COLUMN (HABIBA GREETINGS), RIGHT COLUMN (HADITHS / ARABIC LESSONS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: HABIBA HECTOR INTERACTIVE AUDIO GREETINGS (3 COLUMNS SPAN) */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[#111827]/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between h-full relative overflow-hidden glow-border">
            {/* Background glowing sphere */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-pink-500/10 rounded-xl">
                  <Mic className="w-5 h-5 text-pink-400" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-gray-200">হাবিবার সালাম ও বিশেষ মোনাজাত</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">ক্লিক করে মিষ্টি কণ্ঠের শুভেচ্ছা শুনুন</p>
                </div>
              </div>

              {/* Character Audio Container representation */}
              <div className="bg-black/50 rounded-2xl p-5 border border-slate-900 flex flex-col items-center justify-center text-center py-6">
                
                {isHabibaSpeaking ? (
                  // Active talking soundwave
                  <div className="flex items-end gap-1.5 h-12 mb-4 justify-center">
                    <div className="w-1 bg-pink-500 rounded-full h-8 animate-pulse eq-bar-1" style={{ animationDuration: '0.5s' }}></div>
                    <div className="w-1 bg-violet-400 rounded-full h-12 animate-pulse eq-bar-2" style={{ animationDuration: '0.8s' }}></div>
                    <div className="w-1 bg-indigo-500 rounded-full h-6 animate-pulse eq-bar-3" style={{ animationDuration: '0.4s' }}></div>
                    <div className="w-1 bg-pink-400 rounded-full h-10 animate-pulse eq-bar-4" style={{ animationDuration: '0.6s' }}></div>
                    <div className="w-1 bg-purple-500 rounded-full h-7 animate-pulse eq-bar-1" style={{ animationDuration: '0.7s' }}></div>
                  </div>
                ) : (
                  // Pulse ring microphone
                  <div className="w-14 h-14 bg-pink-600/10 border border-pink-500/30 text-pink-400 rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-110 active:scale-95 duration-200">
                    <Mic className="w-6 h-6 animate-pulse" />
                  </div>
                )}

                <h4 className="text-xs font-bold text-slate-300">
                  {isHabibaSpeaking ? "🔊 হাবিবা কথা বলছে ও দোয়া করছে..." : "হাবিবার মিষ্ট কণ্ঠ চালু করুণ"}
                </h4>
                
                <p className="text-[10px] text-slate-400 max-w-xs mt-2 italic">
                  &ldquo;আসসালামু আলাইকুম ওয়া রহমতুল্লাহ! আমি ছোট্ট হাবিবা দুলাল। আপনার দ্বীনি পথ সুন্দর হোক...&rdquo;
                </p>

                {/* Big narration toggle trigger */}
                <button
                  onClick={speakHabibaGreetings}
                  className={`mt-4 w-full py-2.5 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                    isHabibaSpeaking 
                      ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20' 
                      : 'bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white shadow-md shadow-pink-900/10'
                  }`}
                >
                  {isHabibaSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      দোয়া বন্ধ করুন (Stop)
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 animate-bounce" />
                      মিষ্টি সালাম ও দোয়া শুনুন
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick parenting tips panel */}
            <div className="mt-4 bg-slate-900/50 rounded-2xl p-4 border border-slate-850">
              <div className="flex gap-2 text-xs">
                <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">হাবিবা গাইডেন্স টিপস</p>
                  <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                    মোবাইল স্ক্রিনের কুপ্রভাব থেকে শিশুদের দূরে রাখতে অডিওর সাথে সাথে তাদের ছড়াটি হাততালি দিয়ে পড়তে দিন। এটি শিশুর মেধা বিকাশে এবং আল্লাহর ভয় অন্তরে গ্রথিত করতে সাহায্য করে।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: CORE HADITHS / ARABIC LESSONS WRAPPED IN ELEGANT SUB-TAB DESIGNS (8 COLUMNS SPAN) */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-[#111827]/80 rounded-3xl border border-slate-800 p-6 flex flex-col gap-6 glow-border">
            
            {/* SUB TAB CONTROLLERS */}
            <div className="flex gap-2 border-b border-slate-900 pb-2 flex-wrap">
              <button
                onClick={() => {
                  setSubTab('hadiths');
                  window.speechSynthesis.cancel();
                  setActiveSpeechHadithId(null);
                  setActiveSpeechLetter(null);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  subTab === 'hadiths' 
                    ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-400' 
                    : 'bg-black/30 border-transparent text-slate-400 hover:text-slate-350 hover:bg-slate-900/50'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                ১ থেকে ১০০ অডিও হাদিস লাইব্রেরি ({convertToBengaliDigits(100)} হাদীস)
              </button>
              <button
                onClick={() => {
                  setSubTab('arabic');
                  window.speechSynthesis.cancel();
                  setActiveSpeechHadithId(null);
                  setActiveSpeechLetter(null);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  subTab === 'arabic' 
                    ? 'bg-amber-600/20 border-amber-500/40 text-amber-400' 
                    : 'bg-black/30 border-transparent text-slate-400 hover:text-slate-350 hover:bg-slate-900/50'
                }`}
              >
                <Award className="w-4 h-4" />
                শিশুদের ছন্দে ছন্দে আরবি হরফ শিক্ষা
              </button>
              <button
                onClick={() => {
                  setSubTab('tracker');
                  window.speechSynthesis.cancel();
                  setActiveSpeechHadithId(null);
                  setActiveSpeechLetter(null);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  subTab === 'tracker' 
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                    : 'bg-black/30 border-transparent text-slate-400 hover:text-slate-350 hover:bg-slate-900/50'
                }`}
              >
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                দৈনিক সালাত ও সুন্নাত ট্র্যাকার (Daily Tracker)
              </button>
            </div>

            {/********************** TAB A: 1 TO 100 BENGALI HADITHS **********************/}
            {subTab === 'hadiths' && (
              <div className="flex flex-col gap-5">
                
                {/* Search controller and category selector */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="relative sm:col-span-7">
                    <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="হাদিস নম্বর (যেমন ১২) অথবা কি-ওয়ার্ড (যেমন নামাজ, বাবা) দিয়ে খুঁজুন..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-black/40 border border-slate-800 hover:border-slate-700 focus:border-indigo-500/80 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 transition-all font-medium focus:ring-1 focus:ring-indigo-500/30"
                    />
                  </div>
                  
                  <div className="sm:col-span-5">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-black/40 border border-slate-800 hover:border-slate-700/85 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-slate-300 transition-all cursor-pointer font-medium"
                    >
                      <option value="all">সব হাদিস বিভাগ (All Categories)</option>
                      {categories.filter(c => c !== 'all').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Hadiths Count Badges */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900/40 px-4 py-2.5 rounded-xl border border-slate-850">
                  <span className="font-semibold">
                    প্রাপ্ত হাদিস সংখ্যা: <span className="text-indigo-400 font-bold">{convertToBengaliDigits(filteredHadiths.length)} টি</span>
                  </span>
                  <span className="font-mono text-[9px] uppercase text-indigo-400">INDEX: 001 - 100</span>
                </div>

                {/* Hadith List Container with search fallback */}
                {filteredHadiths.length === 0 ? (
                  <div className="text-center py-12 bg-black/20 rounded-2xl border border-dashed border-slate-800">
                    <p className="text-sm text-slate-400 font-medium">দুঃখিত, কোনো হাদিস পাওয়া যায়নি!</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                      className="text-xs text-indigo-400 hover:text-indigo-350 underline mt-2"
                    >
                      অনুসন্ধান ফিল্টার মুছে ফেলুন
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[460px] overflow-y-auto pr-1">
                    {filteredHadiths.map((h) => {
                      const isPlaying = activeSpeechHadithId === h.id;
                      const isCopied = copiedId === h.id;
                      
                      return (
                        <div 
                          key={h.id}
                          className={`bg-black/35 rounded-2xl p-4.5 border text-left flex flex-col justify-between gap-4 transition-all duration-300 ${
                            isPlaying 
                              ? 'border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.1)] bg-indigo-950/10' 
                              : 'border-slate-900/60 hover:border-slate-800 hover:bg-black/20'
                          }`}
                        >
                          <div className="flex flex-col gap-2">
                            {/* Hadith Index / Category Row */}
                            <div className="flex justify-between items-center gap-2 border-b border-slate-900 pb-2">
                              <span className="bg-indigo-600/10 text-indigo-400 text-[10px] font-bold py-0.5 px-2.5 rounded-full border border-indigo-500/10">
                                হাদিস নং: {convertToBengaliDigits(h.id)}
                              </span>
                              <span className="text-[10px] text-indigo-300 font-semibold bg-indigo-500/5 px-2 rounded">
                                {h.category}
                              </span>
                            </div>

                            {/* Bengali translation text */}
                            <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                              &ldquo;{h.text}&rdquo;
                            </p>
                            
                            {/* Source citation */}
                            <p className="text-[10px] text-slate-500 italic font-mono">
                              — সূত্র: {h.reference}
                            </p>
                          </div>

                          {/* Heart and reflection portion */}
                          <div className="bg-slate-900/30 p-2.5 rounded-xl border border-slate-850 flex items-start gap-2">
                            <Heart className="w-3.5 h-3.5 text-pink-400 mt-0.5 shrink-0 fill-pink-400/20" />
                            <div>
                              <p className="text-[9px] font-bold text-pink-400 uppercase tracking-wider">শিক্ষা ও অভিভাবক গাইড</p>
                              <p className="text-[10px] text-slate-300 leading-snug mt-0.5">{h.reflection}</p>
                            </div>
                          </div>

                          {/* Interactive controller card */}
                          <div className="flex justify-between items-center gap-2 mt-2 pt-2 border-t border-slate-900/50">
                            <button
                              onClick={() => speakHadith(h)}
                              className={`py-1.5 px-3 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                                isPlaying
                                  ? 'bg-red-500/10 border border-red-500/20 text-red-500'
                                  : 'bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white'
                              }`}
                            >
                              {isPlaying ? (
                                <>
                                  <VolumeX className="w-3.5 h-3.5" />
                                  Narration বন্ধ করো
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3.5 h-3.5" />
                                  🔈 অডিও হাদিস শুনুন
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => handleCopyHadith(h)}
                              className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-gray-200 hover:border-slate-700 active:scale-95 transition-colors"
                              title="শেয়ারের জন্য হাদিস কপি করুন"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/********************** TAB B: ARABIC ALPHABETS RHYMES FOR KIDS **********************/}
            {subTab === 'arabic' && (
              <div className="flex flex-col gap-4 text-left">
                
                {/* Visual Intro banner */}
                <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-start gap-3">
                  <span className="p-2 bg-amber-600/10 rounded-xl shrink-0">
                    <Music className="w-5 h-5 text-amber-400" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-amber-300">ভয়েস-সাপোর্টেড ছন্দে ছন্দে আরবি হরফ কীবোর্ড</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                      হরফের ওপর ক্লিক করার সাথে সাথে হাবিবা হরফের উচ্চারণ এবং চমৎকার শিক্ষামূলক ইসলামিক ছড়া শুনিয়ে দেবে। ছোট শিশুদের আরবি বর্ণমালা মুখস্থ করানোর এটি একটি জাদুকরী ও আনন্দদায়ক মাধ্যম।
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 max-h-[460px] overflow-y-auto pr-1">
                  {ARABIC_ALPHABETS.map((alb) => {
                    const isSpeaking = activeSpeechLetter === alb.letter;
                    return (
                      <button
                        key={alb.letter}
                        onClick={() => speakArabicAlphabet(alb)}
                        className={`p-4 rounded-2xl border text-left text-xs transition-all relative flex flex-col justify-between gap-3 overflow-hidden group ${
                          isSpeaking 
                            ? 'bg-amber-600/10 border-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.15)] scale-[1.02]' 
                            : 'bg-black/30 border-slate-900/80 hover:border-slate-800 hover:bg-black/20'
                        }`}
                      >
                        {/* Shimmer glowing line inside active letter */}
                        {isSpeaking && (
                          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500 animate-pulse"></div>
                        )}

                        <div className="flex items-center justify-between gap-1.5">
                          <span className="bg-slate-900/60 font-mono text-[9px] text-amber-400 px-2 py-0.5 rounded border border-slate-800">
                            {alb.pronunciationEn}
                          </span>

                          {isSpeaking && (
                            <div className="flex items-end gap-0.5 h-3 shrink-0">
                              <div className="w-0.5 bg-amber-400 eq-bar-1 h-2"></div>
                              <div className="w-0.5 bg-amber-400 eq-bar-3 h-3"></div>
                              <div className="w-0.5 bg-amber-400 eq-bar-2 h-1.5"></div>
                            </div>
                          )}
                        </div>

                        {/* Large Letter display */}
                        <div className="text-center py-2 relative">
                          <span className={`text-4xl font-black block transition-all duration-300 ${
                            isSpeaking ? 'text-amber-300 scale-115 drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]' : 'text-slate-100 group-hover:text-amber-200'
                          }`}>
                            {alb.letter}
                          </span>
                          <span className="text-[11px] font-bold text-slate-300 mt-1 block">
                            {alb.pronunciationBn}
                          </span>
                        </div>

                        {/* Poetic Rhyme displayed at bottom */}
                        <div className="bg-black/40 border border-slate-900 p-2 rounded-xl text-[10px] text-slate-400 text-center leading-normal">
                          {alb.rhymeBn}
                        </div>

                        {/* Audio bottom banner guide */}
                        <div className={`mt-1 border-t border-slate-900 pt-2 flex items-center justify-center gap-1.5 text-[9px] font-bold ${
                          isSpeaking ? 'text-red-400' : 'text-amber-400/80 group-hover:text-amber-400'
                        }`}>
                          <Volume2 className="w-3 h-3" />
                          <span>{isSpeaking ? 'বন্ধ করুন' : 'শুনুন (Audio)'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/********************** TAB C: DAILY PRAYER & SUNNAH TRACKER **********************/}
            {subTab === 'tracker' && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                
                {/* Header Banner info / Stats bar */}
                <div className="bg-gradient-to-r from-emerald-950/40 via-teal-950/20 to-slate-900 border border-emerald-800/40 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                      দৈনিক সালাত ও সুন্নাত ট্র্যাকার (Prayer & Habits Tracker)
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-sm leading-normal">
                      "নিশ্চয়ই নামাজ মুমিনদের ওপর নির্দিষ্ট সময়ে আদায় করা ফরজ।" - আল কুরআন। প্রতিদিনের ইবাদত পূরণ করুন এবং পরকালের স্থায়ী আলো অর্জন করুন।
                    </p>
                  </div>
                  
                  {/* Progress circle or indicator state */}
                  <div className="flex items-center gap-3 bg-black/40 px-4 py-2 border border-slate-800 rounded-xl">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-medium">আজকের সম্পন্ন:</span>
                      <span className="text-xs font-bold text-emerald-300">
                        {convertToBengaliDigits(
                          [trackerState.fajr, trackerState.dhuhr, trackerState.asr, trackerState.maghrib, trackerState.isha, trackerState.quranToday, trackerState.charityToday].filter(Boolean).length
                        )} / {convertToBengaliDigits(7)} সম্পন্ন
                      </span>
                    </div>
                    <div className="w-11 h-11 rounded-full border border-emerald-500/30 flex items-center justify-center bg-emerald-500/10">
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        {Math.round(
                          ([trackerState.fajr, trackerState.dhuhr, trackerState.asr, trackerState.maghrib, trackerState.isha, trackerState.quranToday, trackerState.charityToday].filter(Boolean).length / 7) * 100
                        )}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main section contents: Checklist & Diary */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  
                  {/* Left block: Checklist elements (7 Cols of grid) */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    
                    {/* Prayers item set */}
                    <div className="bg-black/30 border border-slate-900 p-4 rounded-2xl flex flex-col gap-3">
                      <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 border-b border-slate-850 pb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        আজকের পাঁচ ওয়াক্ত সালাত (Prayers Log)
                      </h4>

                      <div className="flex flex-col gap-2">
                        {[
                          { key: 'fajr', label: 'ফজর (Fajr)', reference: 'নামাজ ঘুমের চেয়ে উত্তম' },
                          { key: 'dhuhr', label: 'যোহর (Dhuhr)', reference: 'আল্লাহর রহমত কামনায়' },
                          { key: 'asr', label: 'আসর (Asr)', reference: 'বরকতময় সালাত' },
                          { key: 'maghrib', label: 'মাগরিব (Maghrib)', reference: 'দিনের প্রথম সালাত' },
                          { key: 'isha', label: 'এশা (Isha)', reference: 'রাতের উজ্জ্বল সালাত' },
                        ].map((item) => {
                          const isChecked = (trackerState as any)[item.key];
                          return (
                            <button
                              key={item.key}
                              onClick={() => updateDailyTrackerValue(item.key, !isChecked)}
                              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                                isChecked 
                                  ? 'bg-emerald-600/10 border-emerald-500/40 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.05)]' 
                                  : 'bg-black/20 border-slate-850 text-slate-400 hover:border-slate-800'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                                  isChecked 
                                    ? 'bg-emerald-500 border-emerald-400 text-black' 
                                    : 'border-slate-700 bg-transparent'
                                }`}>
                                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span className="font-semibold">{item.label}</span>
                              </div>
                              <span className="text-[10px] opacity-70 italic font-medium">{item.reference}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quran item set */}
                    <div className="bg-black/30 border border-slate-900 p-4 rounded-2xl flex flex-col gap-3">
                      <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5 border-b border-slate-850 pb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        কুরআন তিলাওয়াত ও আমল (Quran Reading)
                      </h4>

                      <div className="flex flex-col gap-3">
                        <button
                          onClick={() => updateDailyTrackerValue('quranToday', !trackerState.quranToday)}
                          className={`w-full flex items-center gap-2.5 p-3 rounded-xl border text-align-left text-xs transition-all cursor-pointer ${
                            trackerState.quranToday 
                              ? 'bg-amber-600/10 border-amber-500/40 text-amber-300' 
                              : 'bg-black/20 border-slate-850 text-slate-400 hover:border-slate-800'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                            trackerState.quranToday 
                              ? 'bg-amber-500 border-amber-400 text-black' 
                              : 'border-slate-700 bg-transparent'
                          }`}>
                            {trackerState.quranToday && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <div>
                            <span className="font-semibold block text-left">আজ কি কুরআন তিলাওয়াত / পড়াশোনা করা হয়েছে?</span>
                            <span className="text-[9px] text-slate-400 italic block mt-0.5 text-left">"কুরআনের প্রতি হরফে ১০টি নেকী অর্জিত হয়।"</span>
                          </div>
                        </button>

                        {/* Page counter step element */}
                        <div className="flex items-center justify-between bg-black/20 border border-slate-850 rounded-xl p-3 text-xs">
                          <span className="text-slate-300 font-semibold">আজ পড়া পৃষ্ঠার সংখ্যা:</span>
                          <div className="flex items-center gap-2 bg-black/40 border border-slate-800 rounded-lg p-1">
                            <button
                              onClick={() => updateDailyTrackerValue('quranPages', Math.max(1, trackerState.quranPages - 1))}
                              className="p-1 px-2.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all text-sm font-bold cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-center font-bold font-mono text-emerald-400 text-sm px-3 select-none">
                              {convertToBengaliDigits(trackerState.quranPages)} পৃষ্ঠা
                            </span>
                            <button
                              onClick={() => updateDailyTrackerValue('quranPages', trackerState.quranPages + 1)}
                              className="p-1 px-2.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all text-sm font-bold cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Right block: Charity ledger and statistics (5 Cols of grid) */}
                  <div className="md:col-span-5 flex flex-col gap-4">
                    
                    {/* Charity box */}
                    <div className="bg-black/30 border border-slate-900 p-4 rounded-2xl flex flex-col gap-3">
                      <h4 className="text-xs font-bold text-rose-400 flex items-center gap-1.5 border-b border-slate-850 pb-2">
                        <HeartHandshake className="w-3.5 h-3.5" />
                        দয়া ও দান-সদকা (Charity & Good Deeds)
                      </h4>

                      <button
                        onClick={() => updateDailyTrackerValue('charityToday', !trackerState.charityToday)}
                        className={`w-full flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                          trackerState.charityToday 
                            ? 'bg-rose-600/10 border-rose-500/40 text-rose-300' 
                            : 'bg-black/20 border-slate-850 text-slate-400 hover:border-slate-800'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                          trackerState.charityToday 
                            ? 'bg-rose-500 border-rose-400 text-black' 
                            : 'border-slate-700 bg-transparent'
                        }`}>
                          {trackerState.charityToday && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <span className="font-semibold block">আজ কি দান বা কাউকে সাহায্য করা হয়েছে?</span>
                          <span className="text-[9px] text-slate-400 italic block mt-0.5">বিড়াল পাখি খাওয়ানো বা সাহায্য করা সদকা সমতুল্য।</span>
                        </div>
                      </button>

                      <div className="mt-2 flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-300">আজকের বিশেষ আমল / ভালো কাজের ছোট্ট স্মৃতি ডায়েরি:</label>
                        <textarea
                          placeholder="আজ আমি আম্মুর কাজে হাত বাড়িয়েছি..."
                          value={trackerState.goodDeedText}
                          onChange={(e) => updateDailyTrackerValue('goodDeedText', e.target.value)}
                          className="w-full h-18 bg-black/40 border border-slate-800 focus:border-rose-500 rounded-xl p-2.5 text-xs text-white placeholder-slate-600 transition-all focus:ring-1 focus:ring-rose-500/20 resize-none outline-none"
                        />
                        <button
                          onClick={handleSaveGoodDeed}
                          className="w-full mt-1 bg-slate-900 border border-slate-855 hover:bg-slate-850 text-slate-300 hover:text-white py-1.5 px-3 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ডায়েরি ও আমল সংরক্ষণ করুন
                        </button>
                        
                        {trackerSavedNotify && (
                          <span className="text-[10px] text-center font-bold text-emerald-400 animate-pulse mt-0.5 block">
                            আলহামদুলিল্লাহ! আপনার আজকের ডায়েরিটি সংরক্ষিত হয়েছে।
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Milestones Achievements awards */}
                    <div className="bg-black/30 border border-slate-900 p-4 rounded-2xl flex flex-col gap-3">
                      <h4 className="text-xs font-bold text-indigo-400 flex items-center gap-1.5 border-b border-slate-850 pb-2">
                        <Trophy className="w-3.5 h-3.5" />
                        অর্জিত মাইলফলক ও পুরস্কার (Milestones)
                      </h4>

                      {/* Stats grids */}
                      <div className="grid grid-cols-2 gap-2 text-center text-xs">
                        <div className="bg-black/40 border border-slate-850 rounded-xl p-2.5 relative flex flex-col justify-center">
                          <button 
                            onClick={handleBoostStreak}
                            className="absolute top-1 right-1 text-orange-400 hover:text-orange-300 cursor-pointer text-[9px] bg-slate-900/85 px-1.5 py-0.5 rounded transition-all hover:scale-105"
                            title="ধারাবাহিকতা বৃদ্ধি করুন"
                          >
                            +১ দিন
                          </button>
                          <Flame className="w-4 h-4 text-orange-500 mx-auto mb-1 animate-pulse" />
                          <span className="text-[10px] text-slate-400 block font-semibold leading-none">সালাত স্ট্রাইক</span>
                          <span className="text-sm font-bold text-orange-400 mt-1">
                            {convertToBengaliDigits(trackerStats.streak)} দিন
                          </span>
                        </div>
                        <div className="bg-black/40 border border-slate-850 rounded-xl p-2.5">
                          <CheckSquare className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                          <span className="text-[10px] text-slate-400 block font-semibold leading-none">মোট সালাত</span>
                          <span className="text-sm font-bold text-emerald-400 mt-1">
                            {convertToBengaliDigits(trackerStats.totalPrayers)} ওয়াক্ত
                          </span>
                        </div>
                        <div className="bg-black/40 border border-slate-850 rounded-xl p-2.5">
                          <BookOpen className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                          <span className="text-[10px] text-slate-400 block font-semibold leading-none">কুরআন পড়াশোনা</span>
                          <span className="text-sm font-bold text-amber-400 mt-1">
                            {convertToBengaliDigits(trackerStats.totalQuranDays)} দিন
                          </span>
                        </div>
                        <div className="bg-black/40 border border-slate-850 rounded-xl p-2.5">
                          <HeartHandshake className="w-4 h-4 text-rose-500 mx-auto mb-1" />
                          <span className="text-[10px] text-slate-400 block font-semibold leading-none">মোট দান ও সেবা</span>
                          <span className="text-sm font-bold text-rose-400 mt-1">
                            {convertToBengaliDigits(trackerStats.totalCharityDays)} বার
                          </span>
                        </div>
                      </div>

                      {/* Displaying badges list */}
                      <div className="mt-2 flex flex-col gap-2">
                        <span className="text-[10px] font-bold text-slate-400 block pb-1 border-b border-slate-850 text-left">আপনার চমৎকার প্রাপ্তি সমূহ:</span>
                        
                        {/* Perfect Pray Badge */}
                        <div className={`p-2 rounded-xl flex items-center gap-2 border text-[10px] transition-all duration-300 ${
                          trackerStats.totalPrayers >= 5 
                            ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-300' 
                            : 'bg-black/20 border-slate-900/60 text-slate-500'
                        }`}>
                          <Trophy className={`w-4 h-4 shrink-0 ${trackerStats.totalPrayers >= 5 ? 'text-emerald-400' : 'text-slate-600'}`} />
                          <div className="text-left">
                            <span className="font-bold block">সালাত যোদ্ধা (Salah Warrior)</span>
                            <span className="text-[8px] opacity-70">৫ ওয়াক্ত বা তার বেশি পূর্ণ নামাজ আদায় করলে আনলক হয়।</span>
                          </div>
                        </div>

                        {/* Quran Session Badge */}
                        <div className={`p-2 rounded-xl flex items-center gap-2 border text-[10px] transition-all duration-300 ${
                          trackerStats.totalQuranDays >= 3 
                            ? 'bg-amber-950/25 border-amber-500/30 text-amber-300' 
                            : 'bg-black/20 border-slate-900/60 text-slate-500'
                        }`}>
                          <BookOpen className={`w-4 h-4 shrink-0 ${trackerStats.totalQuranDays >= 3 ? 'text-amber-400' : 'text-slate-600'}`} />
                          <div className="text-left">
                            <span className="font-bold block">নূরের সন্ধানী (Noor Seeker)</span>
                            <span className="text-[8px] opacity-70">৩ দিন বা তার বেশি কুরআন অধ্যয়ন সম্পন্ন হলে আনলক হয়।</span>
                          </div>
                        </div>

                        {/* Charity Badge */}
                        <div className={`p-2 rounded-xl flex items-center gap-2 border text-[10px] transition-all duration-300 ${
                          trackerStats.totalCharityDays >= 2 
                            ? 'bg-rose-950/25 border-rose-500/30 text-rose-300' 
                            : 'bg-black/20 border-slate-900/60 text-slate-500'
                        }`}>
                          <Heart className={`w-4 h-4 shrink-0 ${trackerStats.totalCharityDays >= 2 ? 'text-rose-400' : 'text-slate-600'}`} />
                          <div className="text-left">
                            <span className="font-bold block">সাহায্যকারী বন্ধু (Kind Helper)</span>
                            <span className="text-[8px] opacity-70">অন্তত ২ দিন মানুষকে সাহায্য বা দান করলে আনলক হয়।</span>
                          </div>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Bottom: Speak tracker encouraging audio status */}
                <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  <div className="flex items-center gap-2 text-left">
                    <Smile className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-200">হাবিবার সাথে কথা বলুন!</p>
                      <p className="text-[10px] text-slate-400 leading-none mt-0.5">আপনার ট্র্যাক করা আমলনামা হাবিবা পর্যবেক্ষণ করবে এবং সুন্দর দোয়া শোনাবে।</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 w-full sm:w-auto shrink-0">
                    <button
                      onClick={handleResetTracker}
                      className="p-2 border border-slate-800 hover:border-slate-700 bg-black/20 hover:bg-black/40 text-slate-400 hover:text-slate-300 rounded-xl transition-all cursor-pointer text-xs flex items-center justify-center"
                      title="আজকের ডাটা মুছে পুনরায় শুরু করুন"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={speakHabibaTrackerEncouragement}
                      className="flex-1 sm:flex-initial bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 min-w-[190px] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-emerald-100 animate-bounce shrink-0" />
                      হাবিবার কণ্ঠের অভিনন্দন শুনুন
                    </button>
                  </div>
                </div>

              </div>
            )}

            <div className="border-t border-slate-900/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] text-slate-400 italic">সার্বক্ষণিক সাহায্যকারী সেবাবাহিনী সক্রিয় রয়েছে</span>
              </div>
              <p className="text-[10px] text-indigo-400/80 font-mono tracking-tight font-semibold">
                CRAFTED FOR CHILDREN Islamic WORLD &bull; 2026 PRO EDITION
              </p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default HabibaIslamicWorld;
