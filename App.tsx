/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Video } from '@google/genai';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Wind,
  Volume2,
  VolumeX,
  BookOpen,
  Heart,
  Clock,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Copy,
  Volume1,
  Compass,
  Tv,
  Users,
  AlertCircle,
  Megaphone,
  Mic,
  Smile,
  Info
} from 'lucide-react';
import ApiKeyDialog from './components/ApiKeyDialog';
import { CurvedArrowDownIcon } from './components/icons';
import LoadingIndicator from './components/LoadingIndicator';
import PromptForm from './components/PromptForm';
import VideoResult from './components/VideoResult';
import HabibaIslamicWorld from './components/HabibaIslamicWorld';
import { generateVideo } from './services/geminiService';
import {
  AppState,
  AspectRatio,
  GenerateVideoParams,
  GenerationMode,
  Resolution,
  VeoModel,
  VideoFile,
} from './types';
import {
  BENGALI_HADITHS,
  HABIBA_STORY,
  BANGLADESH_CITIES,
  SereneAudioSynthesizer,
  getBangladeshPrayerTimes,
  getNextPrayerCountdown,
  convertToBengaliDigits,
  getBengaliCalendarDate,
  getHijriCalendarDate,
  getGregorianDateBangla,
  BENGALI_WEEKDAYS,
  Hadith,
  StoryChapter,
  WeatherInfo,
  Dua,
  DAILY_DUAS,
  getRecommendedDua
} from './data';

const App: React.FC = () => {
  // Application Modes & Tabs
  const [activeTab, setActiveTab] = useState<'story' | 'prayer' | 'veo' | 'world'>('story');
  
  // Welcome and engagement overlay state
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [welcomeHadith, setWelcomeHadith] = useState<Hadith>(BENGALI_HADITHS[0]);

  // Core application states
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastConfig, setLastConfig] = useState<GenerateVideoParams | null>(null);
  const [lastVideoObject, setLastVideoObject] = useState<Video | null>(null);
  const [lastVideoBlob, setLastVideoBlob] = useState<Blob | null>(null);
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);
  const [initialFormValues, setInitialFormValues] = useState<GenerateVideoParams | null>(null);

  // Time, Prayer & Weather States
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date>(new Date());
  const [selectedCity, setSelectedCity] = useState<string>('Dhaka');
  const [randomHadith, setRandomHadith] = useState<Hadith>(BENGALI_HADITHS[1]);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Story states
  const [currentStoryIndex, setCurrentStoryIndex] = useState<number>(0);
  const [isNarrating, setIsNarrating] = useState<boolean>(false);
  const [activeHadithSpeech, setActiveHadithSpeech] = useState<boolean>(false);

  // Dua Section States
  const [selectedDuaId, setSelectedDuaId] = useState<string | null>(null);
  const [speakingDuaId, setSpeakingDuaId] = useState<string | null>(null);
  const [speakingDuaLang, setSpeakingDuaLang] = useState<'ar' | 'bn' | null>(null);
  const [copiedDuaId, setCopiedDuaId] = useState<string | null>(null);

  // Audio elements
  const audioSynthRef = useRef<SereneAudioSynthesizer | null>(null);
  const [activeSoundscape, setActiveSoundscape] = useState<'none' | 'dawn' | 'rain' | 'spiritual'>('none');
  const [toastMessage, setToastMessage] = useState<string>('');

  // Auto randomizing welcome Hadith on boot
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * BENGALI_HADITHS.length);
    setWelcomeHadith(BENGALI_HADITHS[randomIndex]);
    setRandomHadith(BENGALI_HADITHS[(randomIndex + 1) % BENGALI_HADITHS.length]);
  }, []);

  // API Key Checks
  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio) {
        try {
          if (!(await window.aistudio.hasSelectedApiKey())) {
            setShowApiKeyDialog(true);
          }
        } catch (error) {
          console.warn(
            'aistudio.hasSelectedApiKey check failed, assuming no key selected.',
            error,
          );
          setShowApiKeyDialog(true);
        }
      }
    };
    checkApiKey();
  }, []);

  // Update second based clocks and tickers
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Clean on unmount
  useEffect(() => {
    return () => {
      if (audioSynthRef.current) {
        audioSynthRef.current.stop();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Show status / trigger feedback
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const showStatusError = (message: string) => {
    setErrorMessage(message);
    setAppState(AppState.ERROR);
  };

  // Video generation handler
  const handleGenerate = useCallback(async (params: GenerateVideoParams) => {
    if (window.aistudio) {
      try {
        if (!(await window.aistudio.hasSelectedApiKey())) {
          setShowApiKeyDialog(true);
          return;
        }
      } catch (error) {
        console.warn(
          'aistudio.hasSelectedApiKey check failed, assuming no key selected.',
          error,
        );
        setShowApiKeyDialog(true);
        return;
      }
    }

    setAppState(AppState.LOADING);
    setErrorMessage(null);
    setLastConfig(params);
    setInitialFormValues(null);

    try {
      const { objectUrl, blob, video } = await generateVideo(params);
      setVideoUrl(objectUrl);
      setLastVideoBlob(blob);
      setLastVideoObject(video);
      setAppState(AppState.SUCCESS);
      triggerToast("চমৎকার ভিডিওটি প্রস্তুত করা হয়েছে!");
    } catch (error) {
      console.error('Video generation failed:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred.';

      let userFriendlyMessage = `ভিডিও তৈরিতে সমস্যা হয়েছে: ${errorMessage}`;
      let shouldOpenDialog = false;

      if (typeof errorMessage === 'string') {
        if (errorMessage.includes('Requested entity was not found.')) {
          userFriendlyMessage =
            'মডেল খুঁজে পাওয়া যায়নি। এটি নিষ্ক্রিয় এপিআই কি অথবা অনুমতি সমস্যার ফলেও হতে পারে। মেহেরবানি করে আপনার এপিআই কি যাচাই করুন।';
          shouldOpenDialog = true;
        } else if (
          errorMessage.includes('API_KEY_INVALID') ||
          errorMessage.includes('API key not valid') ||
          errorMessage.toLowerCase().includes('permission denied') ||
          errorMessage.includes('403')
        ) {
          userFriendlyMessage =
            'আপনার এপিআই কি-টি সঠিক নয় অথবা পর্যাপ্ত অনুমতি নেই। অনুগ্রহ করে একটি সঠিক ও বিলিং-সক্রিয় পরিশোধিত এপিআই কি ব্যবহার করুন।';
          shouldOpenDialog = true;
        }
      }

      setErrorMessage(userFriendlyMessage);
      setAppState(AppState.ERROR);

      if (shouldOpenDialog) {
        setShowApiKeyDialog(true);
      }
    }
  }, []);

  const handleRetry = useCallback(() => {
    if (lastConfig) {
      handleGenerate(lastConfig);
    }
  }, [lastConfig, handleGenerate]);

  const handleApiKeyDialogContinue = async () => {
    setShowApiKeyDialog(false);
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
    }
    if (appState === AppState.ERROR && lastConfig) {
      handleRetry();
    }
  };

  const handleNewVideo = useCallback(() => {
    setAppState(AppState.IDLE);
    setVideoUrl(null);
    setErrorMessage(null);
    setLastConfig(null);
    setLastVideoObject(null);
    setLastVideoBlob(null);
    setInitialFormValues(null);
  }, []);

  const handleTryAgainFromError = useCallback(() => {
    if (lastConfig) {
      setInitialFormValues(lastConfig);
      setAppState(AppState.IDLE);
      setErrorMessage(null);
    } else {
      handleNewVideo();
    }
  }, [lastConfig, handleNewVideo]);

  const handleExtend = useCallback(async () => {
    if (lastConfig && lastVideoBlob && lastVideoObject) {
      try {
        const file = new File([lastVideoBlob], 'last_video.mp4', {
          type: lastVideoBlob.type,
        });
        const videoFile: VideoFile = { file, base64: '' };

        setInitialFormValues({
          ...lastConfig,
          model: lastConfig.model === VeoModel.VEO_LITE ? VeoModel.VEO_FAST : lastConfig.model,
          mode: GenerationMode.EXTEND_VIDEO,
          prompt: '',
          inputVideo: videoFile,
          inputVideoObject: lastVideoObject,
          resolution: Resolution.P720,
          startFrame: null,
          endFrame: null,
          referenceImages: [],
          styleImage: null,
          isLooping: false,
        });

        setAppState(AppState.IDLE);
        setVideoUrl(null);
        setErrorMessage(null);
        setActiveTab('veo');
        triggerToast("বর্ধিতকরণের জন্য ভিডিও লোড করা হয়েছে");
      } catch (error) {
        console.error('Failed to process video for extension:', error);
        const message =
          error instanceof Error ? error.message : 'An unknown error occurred.';
        showStatusError(`ভিডিও বর্দ্ধিতকরণে ত্রুটি: ${message}`);
      }
    }
  }, [lastConfig, lastVideoBlob, lastVideoObject]);

  // Audio procedural synthesizer control
  const handleToggleSoundscape = (type: 'dawn' | 'rain' | 'spiritual' | 'none') => {
    if (!audioSynthRef.current) {
      audioSynthRef.current = new SereneAudioSynthesizer();
    }

    // Cancel text speech when soundscape is triggered
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
      setActiveHadithSpeech(false);
    }

    audioSynthRef.current.toggle(type, (active, msg) => {
      if (active) {
        setActiveSoundscape(type);
      } else {
        setActiveSoundscape('none');
      }
      triggerToast(msg);
    });
  };

  // Text-To-Speech (TTS) Narration
  const speakTextBengali = (text: string, isHadith: boolean = false) => {
    if (!('speechSynthesis' in window)) {
      triggerToast("দুঃখিত, আপনার ব্রাউজারে বাংলা ভয়েস ওভার সমর্থিত নয়।");
      return;
    }

    // Turn off procedural audio if playing to hear speech clearly
    if (audioSynthRef.current && activeSoundscape !== 'none') {
      audioSynthRef.current.stop();
      setActiveSoundscape('none');
    }

    window.speechSynthesis.cancel();
    setSpeakingDuaId(null);
    setSpeakingDuaLang(null);

    if (isHadith && activeHadithSpeech) {
      setActiveHadithSpeech(false);
      return;
    }
    if (!isHadith && isNarrating) {
      setIsNarrating(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'bn-BD';
    utterance.rate = 0.88; // Calm gentle reading pace
    
    utterance.onend = () => {
      setIsNarrating(false);
      setActiveHadithSpeech(false);
    };
    utterance.onerror = () => {
      setIsNarrating(false);
      setActiveHadithSpeech(false);
    };

    if (isHadith) {
      setActiveHadithSpeech(true);
      setIsNarrating(false);
    } else {
      setIsNarrating(true);
      setActiveHadithSpeech(false);
    }

    window.speechSynthesis.speak(utterance);
    triggerToast("ভয়েসওভার শুরু হয়েছে...");
  };

  const speakDuaText = (dua: Dua, lang: 'ar' | 'bn') => {
    if (!('speechSynthesis' in window)) {
      triggerToast("দুঃখিত, আপনার ব্রাউজারে ভয়েস ওভার সমর্থিত নয়।");
      return;
    }

    // Stop soundscapes if playing
    if (audioSynthRef.current && activeSoundscape !== 'none') {
      audioSynthRef.current.stop();
      setActiveSoundscape('none');
    }

    window.speechSynthesis.cancel();
    setIsNarrating(false);
    setActiveHadithSpeech(false);

    // If already playing this exact config, stop speaking
    if (speakingDuaId === dua.id && speakingDuaLang === lang) {
      setSpeakingDuaId(null);
      setSpeakingDuaLang(null);
      triggerToast("দোয়া পাঠ বন্ধ করা হয়েছে");
      return;
    }

    const textToSpeak = lang === 'ar' ? dua.audioArabic : dua.audioBangla;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    if (lang === 'ar') {
      utterance.lang = 'ar-SA';
      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find(v => v.lang.startsWith('ar'));
      if (arVoice) {
        utterance.voice = arVoice;
      }
      utterance.rate = 0.82;
    } else {
      utterance.lang = 'bn-BD';
      const voices = window.speechSynthesis.getVoices();
      const bnVoice = voices.find(v => v.lang.startsWith('bn'));
      if (bnVoice) {
        utterance.voice = bnVoice;
      }
      utterance.rate = 0.88;
    }

    utterance.onend = () => {
      setSpeakingDuaId(null);
      setSpeakingDuaLang(null);
    };
    utterance.onerror = () => {
      setSpeakingDuaId(null);
      setSpeakingDuaLang(null);
    };

    setSpeakingDuaId(dua.id);
    setSpeakingDuaLang(lang);
    window.speechSynthesis.speak(utterance);

    const langName = lang === 'ar' ? 'আরবি' : 'বাংলা';
    triggerToast(`এআই ভয়েস: দুআর ${langName} পাঠ চালু হয়েছে...`);
  };

  const handleStopNarration = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsNarrating(false);
    setActiveHadithSpeech(false);
    setSpeakingDuaId(null);
    setSpeakingDuaLang(null);
    triggerToast("ভয়েসওভার বন্ধ করা হয়েছে");
  };

  const handleCopyDua = (dua: Dua) => {
    const textToCopy = `✨ ${dua.title} (${dua.prayerName} ওয়াক্তের দুআ) ✨\n\nআরবি:\n${dua.arabic}\n\nউচ্চারণ:\n${dua.transliteration}\n\nঅর্থ:\n${dua.meaning}\n\nসূত্র: ${dua.reference}\n\nহাবিবা ইসলামিক স্টুডিও থেকে সংগৃহীত।`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedDuaId(dua.id);
      triggerToast("দুআটি কপি করা হয়েছে। আপনার প্রিয়জনদের সাথে শেয়ার করুন!");
      setTimeout(() => setCopiedDuaId(null), 3050);
    });
  };

  // Copy Hadith Text to Clipboard (Keep them engaged!)
  const handleCopyHadith = (hadith: Hadith) => {
    const formattedText = `"${hadith.text}" \n— ${hadith.reference}\n\nমনের প্রশান্তি: ${hadith.reflection}\n\nসংগৃহীত: হাবিবা স্টুডিও`;
    navigator.clipboard.writeText(formattedText).then(() => {
      setCopiedId(hadith.id);
      triggerToast("হাদিসটি কপি করা হয়েছে। আপনার বন্ধুদের সাথে শেয়ার করুন!");
      setTimeout(() => setCopiedId(null), 3000);
    });
  };

  // Alternate Random Hadith
  const handleRotateHadith = () => {
    let nextHadith = randomHadith;
    while (nextHadith.id === randomHadith.id) {
      const idx = Math.floor(Math.random() * BENGALI_HADITHS.length);
      nextHadith = BENGALI_HADITHS[idx];
    }
    setRandomHadith(nextHadith);
    // cancel speech if playing
    if (activeHadithSpeech) {
      window.speechSynthesis.cancel();
      setActiveHadithSpeech(false);
    }
    triggerToast("নতুন হাদীস লোড হয়েছে");
  };

  // Automated preset simulation: takes story panel description to the Veo custom engine!
  const loadStoryToVeo = (story: StoryChapter) => {
    setInitialFormValues({
      prompt: story.prompt,
      model: VeoModel.VEO_LITE,
      aspectRatio: AspectRatio.LANDSCAPE,
      resolution: Resolution.P720,
      mode: GenerationMode.TEXT_TO_VIDEO,
      startFrame: null,
      endFrame: null,
      referenceImages: [],
      styleImage: null,
      isLooping: false,
    });
    setAppState(AppState.IDLE);
    setVideoUrl(null);
    setErrorMessage(null);
    setActiveTab('veo');
    triggerToast(`${story.step} এর প্রম্পটটি ভিডিও জেনারেটরে লোড হয়েছে!`);
  };

  // Derived calendar results (always synchronized with live current clock)
  const bCalendar = getBengaliCalendarDate(currentTime);
  const hCalendar = getHijriCalendarDate(currentTime);
  const bnYear = convertToBengaliDigits(bCalendar.year);
  const bnDay = convertToBengaliDigits(bCalendar.day);
  const hDay = convertToBengaliDigits(hCalendar.day);
  const hYear = convertToBengaliDigits(hCalendar.year);

  // Derived results for the interactive calendar day browser
  const selBCalendar = getBengaliCalendarDate(selectedCalendarDate);
  const selHCalendar = getHijriCalendarDate(selectedCalendarDate);
  const selBnYear = convertToBengaliDigits(selBCalendar.year);
  const selBnDay = convertToBengaliDigits(selBCalendar.day);
  const selHDay = convertToBengaliDigits(selHCalendar.day);
  const selHYear = convertToBengaliDigits(selHCalendar.year);
  const selGregorianStr = getGregorianDateBangla(selectedCalendarDate);

  // Time formatting in Bangla
  const formatTimeBangla = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const period = hours >= 12 ? "অপরাহ্ন" : "পূর্বাহ্ন";
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    const hStr = convertToBengaliDigits(hours.toString().padStart(2, '0'));
    const mStr = convertToBengaliDigits(minutes.toString().padStart(2, '0'));
    const sStr = convertToBengaliDigits(seconds.toString().padStart(2, '0'));
    
    return `${period} ${hStr}টা : ${mStr}মি : ${sStr}সে`;
  };

  // Active City Weather
  const cityWeather = BANGLADESH_CITIES.find(c => c.city === selectedCity) || BANGLADESH_CITIES[0];
  
  // Active City Prayers & remaining timer using the selected browsed calendar date
  const prayerTimesList = getBangladeshPrayerTimes(selectedCity, selectedCalendarDate);
  const nextPrayer = getNextPrayerCountdown(selectedCity, currentTime);
  const canExtend = lastConfig?.resolution === Resolution.P720 && lastConfig?.model !== VeoModel.VEO_LITE;

  const renderError = (message: string) => (
    <div className="text-center bg-red-950/40 border border-red-500/50 p-8 rounded-2xl max-w-lg mx-auto">
      <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h2 className="text-2xl font-bold text-red-400 mb-2">ত্রুটি ঘটেছে</h2>
      <p className="text-red-300 text-sm leading-relaxed mb-6">{message}</p>
      <div className="flex gap-4 justify-center">
        <button
          onClick={handleTryAgainFromError}
          className="px-6 py-2.5 bg-[#1e1b4b] border border-indigo-500/30 text-indigo-300 rounded-lg hover:bg-indigo-900/30 transition-all text-sm font-medium">
          আবার চেষ্টা করুন
        </button>
        <button
          onClick={handleNewVideo}
          className="px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-all text-sm font-medium">
          নতুন ভিডিও শুরু
        </button>
      </div>
    </div>
  );

  const activeStoryChapter = HABIBA_STORY[currentStoryIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-gray-200 flex flex-col font-sans selection:bg-purple-800 selection:text-white relative overflow-x-hidden md:p-2">
      {/* Background Ambient Canvas Blur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-purple-900/10 filter blur-[100px] pointer-events-none ambient-glow"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-yellow-500/5 filter blur-[100px] pointer-events-none ambient-glow" style={{ animationDelay: '3s' }}></div>

      {showApiKeyDialog && <ApiKeyDialog onContinue={handleApiKeyDialogContinue} />}

      {/* Toast Notifications */}
      {toastMessage && (
        <div id="toast-banner" className="fixed bottom-6 right-6 max-w-sm bg-slate-900 border border-yellow-500/30 text-yellow-400 py-3.5 px-5 rounded-xl shadow-2xl flex items-center gap-3 z-50 animate-bounce transition-all duration-300">
          <Sparkles className="w-5 h-5 shrink-0 text-yellow-500" />
          <span className="text-sm font-medium text-slate-100">{toastMessage}</span>
        </div>
      )}

      {/* 🇧🇩 WELCOME BANNER SCREEN - Engaging Bangladesh Swagotom overlay */}
      {showWelcome && (
        <div id="welcome-modal" className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border-2 border-yellow-600/30 rounded-3xl max-w-xl w-full p-8 shadow-[0_0_50px_rgba(234,179,8,0.1)] text-center relative overflow-hidden flex flex-col items-center">
            {/* Bangladesh Flag aesthetic strip */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-600 via-red-600 to-emerald-600"></div>
            
            <div className="bg-emerald-600/10 p-4 rounded-full mb-4 mt-2">
              <Compass className="w-12 h-12 text-emerald-400" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-yellow-400 to-emerald-400 bg-clip-text text-transparent mb-1">
              ওয়েলকাম বাংলাদেশ স্বাগতম
            </h2>
            <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mb-6">
              হাবিবার পুণ্যময় জীবন ও সরাসরি ইবাদত স্টুডিও
            </p>

            {/* Heart Winning Hadith Intro */}
            <div className="w-full bg-slate-950/60 border border-slate-800/80 p-5 rounded-2xl mb-6 relative">
              <span className="absolute -top-3 left-4 bg-yellow-500/20 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                হৃদয়স্পর্শী দিনের বাণী
              </span>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed text-serif italic mb-3">
                &ldquo;{welcomeHadith.text}&rdquo;
              </p>
              <p className="text-xs text-yellow-500 font-semibold mb-2">
                — {welcomeHadith.reference}
              </p>
              <div className="border-t border-slate-900/50 pt-3 text-[11px] text-slate-400 leading-relaxed">
                <span className="text-yellow-500/70 font-bold">মন ছুয়ে যাওয়ার মতো ব্যাখ্যা:</span> {welcomeHadith.reflection}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              আজ হাবিবা নামের সেই ১০ বছরের পরহেজগার মাদ্রাসা পড়ুয়া বাচ্চা মেয়েটির ভালোবাসার গল্প পড়ব, যার সততা ও বাবা-মায়ের প্রতি ভালোবাসা এক জান্নাতি সুখ বয়ে আনে। সাথে সরাসরি বাংলা নামাজ এবং লাইভ আবহাওয়ার খোঁজ থাকবে।
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
              <button
                onClick={() => {
                  const currentIndex = BENGALI_HADITHS.findIndex(h => h.id === welcomeHadith.id);
                  let nextIdx = Math.floor(Math.random() * BENGALI_HADITHS.length);
                  if (nextIdx === currentIndex) {
                    nextIdx = (nextIdx + 1) % BENGALI_HADITHS.length;
                  }
                  setWelcomeHadith(BENGALI_HADITHS[nextIdx]);
                  triggerToast("হৃদয়স্পর্শী অন্য একটি হাদিস লোড করা হয়েছে!");
                }}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-all hover:scale-[1.02] flex items-center justify-center gap-1.5 order-2 sm:order-1"
                type="button">
                <Sparkles className="w-4 h-4 text-yellow-400" /> অন্য হাদিস পড়ুন
              </button>
              
              <button
                onClick={() => {
                  setShowWelcome(false);
                  // Trigger ambient hum automatically
                  handleToggleSoundscape('spiritual');
                }}
                className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-500 hover:to-yellow-500 text-white font-semibold rounded-xl tracking-wide shadow-lg hover:shadow-yellow-500/10 transition-all hover:scale-105 active:scale-95 text-base order-1 sm:order-2"
                type="button">
                অনুপ্রবেশ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD HEADER - Live details & weather directly updated */}
      <header className="border-b border-slate-850 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
              <Compass className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-300 via-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                হাবিবা স্টুডিও <span className="text-xs font-normal text-slate-400 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-full">Veo Video Studio</span>
              </h1>
              <p className="text-xs text-slate-400 font-medium">বাবার হাত ধরে সন্তানের জয়ের পথ</p>
            </div>
          </div>

          {/* Realtime Live Bangladeshi Widget */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:self-end">
            {/* Clock and Calendar */}
            <div className="bg-slate-900/60 border border-slate-800 p-2.5 px-4 rounded-xl flex items-center gap-3">
              <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
              <div className="text-left font-mono">
                <div className="text-xs sm:text-sm font-semibold text-slate-200">
                  {formatTimeBangla(currentTime)}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 flex flex-wrap gap-1 leading-none">
                  <span>{bCalendar.weekday}</span> •
                  <span className="text-indigo-400">{bnDay} {bCalendar.month} {bnYear} বঙ্গাব্দ</span> •
                  <span className="text-emerald-400">{hDay} {hCalendar.month} {hYear} হিজরি</span>
                </div>
              </div>
            </div>

            {/* Weather Station widget */}
            <div className="bg-slate-900/60 border border-slate-800 p-2 py-1.5 rounded-xl flex items-center gap-2">
              <div className="flex flex-col text-left">
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold leading-none">লাইভ আবহাওয়া</span>
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    triggerToast(`${e.target.value} এর লাইভ তথ্য ও নামাজের সময় আপডেট করা হয়েছে!`);
                  }}
                  className="bg-transparent text-xs text-slate-200 font-bold focus:outline-none cursor-pointer mt-0.5 select-none pr-4">
                  {BANGLADESH_CITIES.map(c => (
                    <option key={c.city} value={c.city} className="bg-slate-900 text-slate-200">
                      {c.bnCity}
                    </option>
                  ))}
                </select>
              </div>
              <div className="h-6 w-px bg-slate-800"></div>
              <div className="flex items-center gap-1">
                {cityWeather.condition.includes("Rain") || cityWeather.condition.includes("Storm") ? (
                  <CloudRain className="w-4 h-4 text-blue-400 shrink-0" />
                ) : cityWeather.condition.includes("Cloud") ? (
                  <CloudSun className="w-4 h-4 text-indigo-300 shrink-0" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                )}
                <div className="text-left leading-none">
                  <span className="text-xs font-bold text-slate-200 font-mono">{convertToBengaliDigits(cityWeather.temp)}°C</span>
                  <p className="text-[9px] text-slate-400 font-semibold">{cityWeather.bnCondition}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HADITH & MASTER SOUNDSCAPE CONTROLS - Heart touching engage strip */}
      <section className="bg-slate-900/20 border-b border-slate-900 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-4 items-stretch">
        {/* Heart Warming Quran/Hadith rotating card */}
        <div className="flex-grow bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-500/5 rounded-full filter blur-xl"></div>
          <div className="bg-yellow-500/10 p-3 rounded-xl shrink-0">
            <Heart className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-xs bg-yellow-500/10 text-yellow-500 font-bold px-2 py-0.5 rounded">হাদিস কণা</span>
              <span className="text-[10px] text-slate-500 font-medium font-mono">{randomHadith.reference}</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-serif">
              &ldquo;{randomHadith.text}&rdquo;
            </p>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              <Smile className="w-3.5 h-3.5 text-yellow-500/60" />
              <span>{randomHadith.reflection}</span>
            </p>
          </div>
          
          {/* Action Row */}
          <div className="flex md:flex-col items-center gap-2 shrink-0 md:border-l md:border-slate-800 md:pl-4 md:py-1 w-full md:w-auto justify-end mt-2 md:mt-0 pt-2 md:pt-0 border-t border-slate-800 md:border-t-0">
            <button
              onClick={() => speakTextBengali(`হাদীসে এসেছে: ${randomHadith.text}। হাদীসের রেফারেন্স: ${randomHadith.reference}।`, true)}
              className={`p-2 rounded-lg text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 ${activeHadithSpeech ? 'bg-indigo-600/30 text-indigo-400' : 'hover:bg-slate-800'}`}
              title="হাদিসটি ভয়েস শুনুন">
              <Volume2 className="w-4 h-4" />
              <span className="md:hidden">শুনুন</span>
            </button>
            <button
              onClick={() => handleCopyHadith(randomHadith)}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1"
              title="কপি করুন">
              <Copy className="w-4 h-4" />
              <span className="md:hidden">কপি</span>
            </button>
            <button
              onClick={handleRotateHadith}
              className="p-2 px-3 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 hover:text-indigo-300 border border-indigo-500/25 text-xs font-bold whitespace-nowrap"
              title="নতুন হাদিস দেখুন">
              অন্য হাদিস
            </button>
          </div>
        </div>

        {/* Ambient Synthesizer Controls - "অডিও ঢুকিয়ে দাও" procedural generator */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 lg:w-96 shrink-0 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-purple-400" /> পরিপার্শ্বিক প্রশান্তি সুর (অডিও)
              </span>
              {activeSoundscape !== 'none' && (
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                  <span className="text-[9px] text-green-400 uppercase font-mono font-bold">অনলাইন সাউন্ড</span>
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-400 mb-3 leading-relaxed">
              গল্প পাঠ করার সময় আপনার চারপাশের আবহকে শান্ত করতে এআই সংশ্লেষিত বায়ুমণ্ডলের জীবন্ত প্রাকৃতিক শব্দ চালনা করুন।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleToggleSoundscape('dawn')}
              className={`text-left p-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${activeSoundscape === 'dawn' ? 'bg-indigo-600/30 border-indigo-500 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
              🌤️ ভোরের পাখি
            </button>
            <button
              onClick={() => handleToggleSoundscape('rain')}
              className={`text-left p-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${activeSoundscape === 'rain' ? 'bg-indigo-600/30 border-indigo-500 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
              🌧️ রহমতের বৃষ্টি
            </button>
            <button
              onClick={() => handleToggleSoundscape('spiritual')}
              className={`text-left p-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${activeSoundscape === 'spiritual' ? 'bg-indigo-600/30 border-indigo-500 text-white' : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'}`}>
              🕌 আধ্যাত্মিক গুঞ্জন
            </button>
            <button
              onClick={() => handleToggleSoundscape('none')}
              className={`text-left p-2 px-2.5 rounded-xl border text-xs font-medium transition-all ${activeSoundscape === 'none' ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-red-950/30 border-red-500/30 text-red-400 hover:bg-red-500/10'}`}>
              🔇 অডিও বন্ধ
            </button>
          </div>
        </div>
      </section>

      {/* PRIMARY TAB CONTROLS */}
      <nav id="navigation-tabs" className="max-w-7xl w-full mx-auto p-4 pb-0 flex gap-2 border-b border-slate-900">
        <button
          onClick={() => {
            setActiveTab('story');
            if (activeHadithSpeech) {
              window.speechSynthesis.cancel();
              setActiveHadithSpeech(false);
            }
          }}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === 'story' ? 'border-yellow-500 text-yellow-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
          <BookOpen className="w-4 h-4" /> 📖 হাবিবার জীবনের গল্প
        </button>
        <button
          onClick={() => {
            setActiveTab('prayer');
            if (isNarrating || activeHadithSpeech) {
              window.speechSynthesis.cancel();
              setIsNarrating(false);
              setActiveHadithSpeech(false);
            }
          }}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === 'prayer' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
          <Compass className="w-4 h-4" /> 🕌 নামাজ ও ইবাদত স্টুডিও
        </button>
        <button
          onClick={() => {
            setActiveTab('veo');
            if (isNarrating || activeHadithSpeech) {
              window.speechSynthesis.cancel();
              setIsNarrating(false);
              setActiveHadithSpeech(false);
            }
          }}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === 'veo' ? 'border-purple-500 text-purple-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
          <Tv className="w-4 h-4" /> 🎬 Veo এআই ভিডিও নির্মাতা
        </button>
        <button
          onClick={() => {
            setActiveTab('world');
            if (isNarrating || activeHadithSpeech) {
              window.speechSynthesis.cancel();
              setIsNarrating(false);
              setActiveHadithSpeech(false);
            }
          }}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${activeTab === 'world' ? 'border-pink-500 text-pink-400 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
          <Sparkles className="w-4 h-4 text-pink-500" /> ✨ হাবিবার ইসলামিক দুনিয়া
        </button>
      </nav>

      {/* MAIN LAYOUT GATEWAYS */}
      <main className="flex-grow w-full max-w-7xl mx-auto p-4 flex flex-col gap-6">
        
        {/* TAB 1: STORY VIEW AND IMAGE READERS */}
        {activeTab === 'story' && (
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Story Panel Viewer Card - Immersive ebook */}
            <div className="flex-grow bg-slate-900/40 border border-slate-850 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
              
              {/* Dynamic progress and controller */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs bg-slate-850 text-slate-300 font-mono py-1 px-3 rounded-full border border-slate-800">
                  ৯টি কমিক ফ্রেমের মধ্যে ফ্রেম: {convertToBengaliDigits(currentStoryIndex + 1)}/৯
                </span>
                
                {/* Story specific Speech controllers */}
                <div className="flex items-center gap-2">
                  {isNarrating ? (
                    <button
                      onClick={handleStopNarration}
                      className="px-3.5 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5">
                      <VolumeX className="w-3.5 h-3.5" /> স্টপ
                    </button>
                  ) : (
                    <button
                      onClick={() => speakTextBengali(`${activeStoryChapter.step}: ${activeStoryChapter.title}। বর্ণনা: ${activeStoryChapter.narration}। নীতিশিক্ষা বা মূলভাব: ${activeStoryChapter.moral}`)}
                      className="px-3.5 py-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5">
                      <Volume1 className="w-3.5 h-3.5" /> গল্পটি শুনুন (অডিও)
                    </button>
                  )}
                </div>
              </div>

              {/* Main Illustration Details and gradient backdrop */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-6">
                
                {/* Visual Art illustration */}
                <div className="md:col-span-5 relative rounded-2xl overflow-hidden min-h-[180px] sm:min-h-[220px] shadow-2xl flex flex-col justify-between p-5 border border-slate-800">
                  {/* Decorative corner lines */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${activeStoryChapter.sceneColor} opacity-50`}></div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_60%,rgba(0,0,0,0.85))]"></div>
                  
                  <div className="relative z-10">
                    <span className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest bg-yellow-400/10 py-0.5 px-2 rounded">
                      Visual Illustration Outline
                    </span>
                  </div>
                  
                  {/* Visual narrative symbol */}
                  <div className="relative z-10 my-4 text-center">
                    <Compass className="w-16 h-16 text-yellow-500/35 mx-auto animate-spin" style={{ animationDuration: '40s' }} />
                  </div>

                  <div className="relative z-10">
                    <span className="text-xs text-slate-300 antialiased font-serif leading-relaxed block italic bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                      {activeStoryChapter.illustration}
                    </span>
                  </div>
                </div>

                {/* Literary Description content and narration */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="text-sm font-bold text-yellow-500 tracking-wide block mb-1">
                      {activeStoryChapter.step}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-100 italic mb-4">
                      {activeStoryChapter.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-sans font-light bg-slate-900/40 p-4 border-l-2 border-indigo-500/40 rounded-r-xl mb-4">
                      {activeStoryChapter.narration}
                    </p>
                  </div>

                  {/* Moral highlighted frame */}
                  <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest block mb-1">
                      নীতিশিক্ষা / মূলভাব
                    </span>
                    <p className="text-sm text-emerald-300 font-medium leading-relaxed leading-6">
                      {activeStoryChapter.moral}
                    </p>
                  </div>
                </div>

              </div>

              {/* Slider controls and prompt generators block */}
              <div className="border-t border-slate-850 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Story slider nav arrows */}
                <div className="flex items-center gap-3">
                  <button
                    disabled={currentStoryIndex === 0}
                    onClick={() => {
                      setCurrentStoryIndex(p => p - 1);
                      if (isNarrating) handleStopNarration();
                    }}
                    className="p-3 bg-slate-900 text-slate-300 rounded-xl hover:bg-slate-850 border border-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="পূর্ববর্তী ফ্রেম">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="font-semibold text-sm text-slate-400 font-mono">
                    কমিক ধাপ {convertToBengaliDigits(currentStoryIndex + 1)}
                  </span>
                  <button
                    disabled={currentStoryIndex === HABIBA_STORY.length - 1}
                    onClick={() => {
                      setCurrentStoryIndex(p => p + 1);
                      if (isNarrating) handleStopNarration();
                    }}
                    className="p-3 bg-slate-900 text-slate-300 rounded-xl hover:bg-slate-850 border border-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="পরবর্তী ফ্রেম">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Highly aligned creative bridge: loads illustration description directly as prompt with preset settings */}
                <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-grow max-w-xl">
                  <div className="text-left">
                    <span className="text-[9px] text-yellow-500 uppercase tracking-widest font-bold block mb-0.5">Veo prompt helper bridge</span>
                    <p className="text-xs text-slate-300 font-medium leading-tight">এই দৃশ্যের জন্য নিজে একটি চমৎকার এআই ভিডিও তৈরি করবেন?</p>
                  </div>
                  <button
                    onClick={() => loadStoryToVeo(activeStoryChapter)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-bold text-white transition-all hover:scale-105 shrink-0 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> এআই ভিডিও তৈরি করুন
                  </button>
                </div>

              </div>

            </div>

            {/* Stories List Rail sidebar (Keep them engaged with direct selections) */}
            <div className="lg:w-80 shrink-0 bg-slate-900/30 border border-slate-850 rounded-3xl p-5 flex flex-col gap-4">
              <div>
                <h4 className="text-sm font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></span> গল্প সূচিপত্র (৯টি কমিক ফ্রেম)
                </h4>
                <p className="text-[10px] text-slate-500 uppercase font-semibold leading-none mb-3">সরাসরি পড়তে নিচে যেকোনো ধাপে ক্লিক করুন</p>
              </div>

              <div className="flex flex-col gap-2 overflow-y-auto max-h-[380px] pr-1">
                {HABIBA_STORY.map((story, index) => (
                  <button
                    key={story.id}
                    onClick={() => {
                      setCurrentStoryIndex(index);
                      if (isNarrating) handleStopNarration();
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${index === currentStoryIndex ? 'bg-indigo-600/10 border-indigo-500/50 text-white shadow-sm scale-[1.01]' : 'bg-slate-950/30 border-slate-850 text-slate-400 hover:border-slate-800 hover:text-slate-300'}`}>
                    <span className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${index === currentStoryIndex ? 'bg-indigo-600 text-white font-extrabold' : 'bg-slate-900 border border-slate-800'}`}>
                      {index + 1}
                    </span>
                    <div className="leading-tight">
                      <span className="text-[11px] font-bold block">{story.step}</span>
                      <p className="text-[10px] opacity-75 truncate max-w-[150px]">{story.title}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Direct Moral summary */}
              <div className="bg-slate-950/80 border border-slate-850 p-4 rounded-xl text-center">
                <span className="text-[10px] text-yellow-500 uppercase tracking-widest font-bold block mb-1">গল্পের মূল শিক্ষা</span>
                <p className="text-xs text-slate-300 italic leading-snug">
                  &ldquo;সন্তানের সততা, দোয়া আর ভালোবাসাই একজন বাবার সবচেয়ে বড় শক্তি। আর হাবিবার মতো মেয়েরাই বাবার সব কষ্টের অবসান ঘটিয়ে জয়ের চূড়ায় নিয়ে যায়।&rdquo;
                </p>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PRAYERS & LIVE DEVOTIONAL DASHBOARD */}
        {activeTab === 'prayer' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Primary Live Devotional card */}
            <div className="lg:col-span-8 bg-slate-900/40 border border-slate-850 p-6 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">ইসলামিক ড্যাশবোর্ড</span>
                    <h3 className="text-xl font-bold font-serif text-slate-100 flex items-center gap-2 mt-0.5">
                      🕌 ইবাদত ও ক্যালেন্ডার স্টুডিও
                    </h3>
                  </div>
                  <div className="bg-slate-950/60 border border-slate-850 p-1.5 px-3 rounded-xl font-mono text-[10px] font-bold text-slate-400">
                    অবস্থান: <span className="text-indigo-400 font-bold">বাংলাদেশ ({cityWeather.bnCity})</span>
                  </div>
                </div>

                {/* Selected Date Calendars conversion strip */}
                <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-2xl mb-5 text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full filter blur-xl"></div>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded uppercase">
                    সরাসরি বর্ষপঞ্জি ও তারিখ রুপান্তর
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-100 font-serif mt-2">
                    {selGregorianStr}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1.5 flex flex-wrap gap-2 items-center">
                    <span className="text-yellow-500 font-semibold">{selBCalendar.weekday}</span> •
                    <span className="text-indigo-300">{selBnDay} {selBCalendar.month} {selBnYear} বঙ্গাব্দ</span> •
                    <span className="text-emerald-400">{selHDay} {selHCalendar.month} {selHYear} হিজরি</span>
                  </p>
                </div>

                {/* Inner Grid: 6 Waqt list + Calendar sheet */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  {/* Left Column: 6 Waqt Times */}
                  <div className="sm:col-span-6 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-2">🕌 নামাজের সময়সূচী ({cityWeather.bnCity})</span>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">১. ফজর</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.fajr)}</span>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">২. সূর্যোদয়</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.sunrise)}</span>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">৩. যোহর</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.dhuhr)}</span>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">৪. আসর</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.asr)}</span>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">৫. মাগরিব</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.maghrib)}</span>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-855 p-3 rounded-xl text-center">
                          <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">৬. এশা</span>
                          <span className="text-xs font-bold text-slate-200 block mt-1 font-mono">{convertToBengaliDigits(prayerTimesList.isha)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Next prayer countdown embedded here */}
                    <div className="bg-slate-950 border border-slate-850 p-3 rounded-xl mt-4">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-semibold leading-none">লাইভ কাউন্টডাউন</span>
                      <p className="text-xs text-indigo-400 font-bold mt-1">
                        {nextPrayer.name} এর ওয়াক্ত বাকি আছে: <span className="font-mono">{convertToBengaliDigits(nextPrayer.hours.toString().padStart(2, '0'))} ঘণ্টা {convertToBengaliDigits(nextPrayer.minutes.toString().padStart(2, '0'))} মিনিট</span>
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Month Calendar Sheet */}
                  <div className="sm:col-span-6">
                    <span className="text-xs font-bold text-slate-400 block mb-2">📅 সরাসরি ক্যালেন্ডার শশী</span>
                    {/* Render Interactive Calendar Grid */}
                    {(() => {
                      const year = selectedCalendarDate.getFullYear();
                      const month = selectedCalendarDate.getMonth();
                      const totalDays = new Date(year, month + 1, 0).getDate();
                      const firstDay = new Date(year, month, 1).getDay();
                      const monthLabel = GREGORIAN_MONTHS_BN[month];
                      const dayButtons = [];
                      for (let i = 0; i < firstDay; i++) {
                        dayButtons.push(<div key={`empty-${i}`} className="p-1"></div>);
                      }
                      for (let d = 1; d <= totalDays; d++) {
                        const isToday = d === currentTime.getDate() && month === currentTime.getMonth() && year === currentTime.getFullYear();
                        const isSelected = d === selectedCalendarDate.getDate() && month === selectedCalendarDate.getMonth() && year === selectedCalendarDate.getFullYear();
                        dayButtons.push(
                          <button
                            key={`day-${d}`}
                            onClick={() => {
                              const newD = new Date(year, month, d);
                              setSelectedCalendarDate(newD);
                              triggerToast(`তারিখ পরিবর্তন: ${getGregorianDateBangla(newD)} নির্বাচিত হয়েছে!`);
                            }}
                            className={`p-1 text-[11px] sm:text-xs rounded-lg font-mono transition-all relative flex items-center justify-center ${
                              isSelected
                                ? 'bg-indigo-600 font-bold text-white shadow-md scale-105 z-10 border border-indigo-400'
                                : isToday
                                ? 'bg-emerald-600/20 text-emerald-400 font-bold border border-emerald-500/40'
                                : 'hover:bg-slate-800 text-slate-300'
                            }`}
                            style={{ minHeight: '28px' }}>
                            {convertToBengaliDigits(d)}
                            {isToday && !isSelected && (
                              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full"></span>
                            )}
                          </button>
                        );
                      }
                      return (
                        <div className="bg-slate-950/60 border border-slate-850 p-3.5 rounded-2xl">
                          <div className="flex justify-between items-center mb-2.5">
                            <button
                              onClick={() => {
                                const prev = new Date(year, month - 1, 1);
                                setSelectedCalendarDate(prev);
                                triggerToast(`${GREGORIAN_MONTHS_BN[prev.getMonth()]} ${convertToBengaliDigits(prev.getFullYear())} লোড করা হয়েছে`);
                              }}
                              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                              title="পূর্ববর্তী মাস">
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="text-xs font-bold text-slate-200">
                              {monthLabel} {convertToBengaliDigits(year)}
                            </span>
                            <button
                              onClick={() => {
                                const next = new Date(year, month + 1, 1);
                                setSelectedCalendarDate(next);
                                triggerToast(`${GREGORIAN_MONTHS_BN[next.getMonth()]} ${convertToBengaliDigits(next.getFullYear())} লোড করা হয়েছে`);
                              }}
                              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                              title="পরবর্তী মাস">
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="grid grid-cols-7 text-center text-[10px] text-slate-500 font-bold mb-1.5 border-b border-slate-900 pb-1">
                            <span>রবি</span>
                            <span>সোম</span>
                            <span>মঙ্গল</span>
                            <span>বুধ</span>
                            <span>বৃহ</span>
                            <span>শুক্র</span>
                            <span>শনি</span>
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center">
                            {dayButtons}
                          </div>
                          <div className="mt-2.5 flex items-center justify-between border-t border-slate-900/50 pt-2 text-[10px]">
                            <span className="text-slate-500 italic">* দিন ক্লিক করুন</span>
                            <button
                              onClick={() => {
                                setSelectedCalendarDate(new Date());
                                triggerToast("আজকের দিনে ফিরে এসেছেন!");
                              }}
                              className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                              আজকের দিনে ফিরুন
                            </button>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Disclaimer with information icon */}
              <div className="mt-6 border-t border-slate-850 pt-4 text-[11px] text-slate-500 flex items-center gap-2">
                <Info className="w-4 h-4 shrink-0 text-slate-600" />
                <p>মেহেরবানি করে মনে রাখবেন যে এই সময়গুলো গাণিতিক হিসাব এবং ভৌগোলিক দূরত্বের কারণে স্থানীয় মসজিদ ও ইসলামিক ফাউন্ডেশনের সময় তালিকার সাথে ১-২ মিনিট কমবেশি হতে পারে।</p>
              </div>
            </div>

            {/* Weather Station & climate details sidebar */}
            <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 p-6 rounded-3xl flex flex-col justify-between">
              <div>
                <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest block mb-0.5">রিয়েল-টাইম ক্লাইমেট</span>
                <h4 className="text-lg font-bold text-slate-200 mb-4">🌦️ বাংলাদেশ আবহাওয়া তথ্য</h4>

                <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl text-center mb-4">
                  {cityWeather.condition.includes("Rain") || cityWeather.condition.includes("Storm") ? (
                    <CloudRain className="w-12 h-12 text-blue-400 mx-auto mb-2 animate-bounce" />
                  ) : cityWeather.condition.includes("Cloud") ? (
                    <CloudSun className="w-12 h-12 text-indigo-300 mx-auto mb-2" />
                  ) : (
                    <Sun className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-spin" style={{ animationDuration: '40s' }} />
                  )}
                  <h5 className="text-3xl font-extrabold font-mono text-slate-100">
                    {convertToBengaliDigits(cityWeather.temp)}°C
                  </h5>
                  <p className="text-sm font-semibold text-slate-300 mt-1">{cityWeather.bnCondition}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-tighter">অবস্থান: {cityWeather.bnCity}, বাংলাদেশ</p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl">
                    <span>আর্দ্রতা (Humidity)</span>
                    <span className="font-bold font-mono text-slate-200">{convertToBengaliDigits(cityWeather.humidity)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl">
                    <span>বাতাসের গতিবেগ</span>
                    <span className="font-bold font-mono text-slate-200">{convertToBengaliDigits(cityWeather.windSpeed)} কিমি/ঘণ্টা</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl">
                    <span>ভোরের সূর্যোদয়</span>
                    <span className="font-bold font-mono text-slate-200">{prayerTimesList.sunrise}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-xl">
                    <span>সন্ধ্যার সূর্যাস্ত</span>
                    <span className="font-bold font-mono text-slate-200">{prayerTimesList.maghrib}</span>
                  </div>
                </div>
              </div>

              {/* Info alert footer inside sidebar */}
              <div className="bg-slate-950 border border-slate-850 p-3 rounded-xl mt-6">
                <p className="text-[10px] text-slate-500 italic leading-snug">
                  গ্রীষ্ম ও বর্ষার মওসুমে বাংলাদেশে তাপমাত্রা সাধারণত ৩০° থেকে ৩৫° সেলসিয়াসের মাঝে ওঠানামা করে। লাইভ আবহাওয়ার তথ্যটি আপনার নির্ধারিত জেলার ক্ষেত্রে সঠিক।
                </p>
              </div>
            </div>

          </div>

          {/* DUA OF THE DAY SECTION */}
          {(() => {
            const currentRecommendedDua = getRecommendedDua(selectedCity, currentTime);
            const activeDua = selectedDuaId 
              ? (DAILY_DUAS.find(d => d.id === selectedDuaId) || currentRecommendedDua) 
              : currentRecommendedDua;
            const isRecommendedActive = activeDua.id === currentRecommendedDua.id;

            return (
              <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-3xl mt-6 flex flex-col gap-5 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850/85 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> দিনের বিশেষ দুআ ও মুনাজাত (Dua of the Day)
                    </h4>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold leading-none">
                      ওয়াক্ত ভিত্তিক এআই ভয়েস সমর্থিত সরাসরি দুআ লাইব্রেরি
                    </p>
                  </div>
                  {selectedDuaId && (
                    <button
                      onClick={() => {
                        setSelectedDuaId(null);
                        if (speakingDuaId) {
                          window.speechSynthesis.cancel();
                          setSpeakingDuaId(null);
                          setSpeakingDuaLang(null);
                        }
                        triggerToast("স্বয়ংক্রিয় রিকমেন্ডেড সময়ে ফিরে যাওয়া হয়েছে");
                      }}
                      className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 border border-dashed border-indigo-500/25 hover:border-indigo-500/45 p-1.5 px-3 rounded-lg bg-indigo-950/20 transition-all self-start">
                      🔄 বর্তমান ওয়াক্তের দুআয় ফিরুন
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  {/* Left block - Active Dua details (8 columns) */}
                  <div className="md:col-span-8 flex flex-col justify-between bg-slate-950/40 border border-slate-855 rounded-2xl p-5 md:p-6 gap-5">
                    <div>
                      {/* Badge and Title */}
                      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                        <div>
                          <span className="text-[10px] bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 font-bold px-2 py-0.5 rounded leading-none">
                            {activeDua.prayerName} ওয়াক্তের আমল
                          </span>
                          <h3 className="text-base font-bold text-slate-100 font-serif mt-1.5 font-medium">
                            📖 {activeDua.title}
                          </h3>
                        </div>
                        
                        {isRecommendedActive ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 animate-pulse">
                            <Sparkles className="w-3 h-3 text-amber-400" /> বর্তমানে রিকমেন্ডেড
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-750">
                            <Clock className="w-3 h-3 text-slate-400" /> আর্কাইভে ব্রাউজকৃত
                          </span>
                        )}
                      </div>

                      {/* Beautiful Arabic script panel */}
                      <div className="bg-slate-950/80 border border-slate-850 p-5 md:p-6 rounded-xl flex flex-col items-center justify-center relative min-h-[90px] mb-4 shadow-inner">
                        <p className="text-emerald-200 text-xl md:text-2xl leading-loose font-serif font-medium text-center selection:bg-emerald-800/40" style={{ fontFamily: 'Georgia, serif' }} dir="rtl">
                          {activeDua.arabic}
                        </p>
                      </div>

                      {/* Transliteration and Translation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900/50">
                          <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block mb-1">উচ্চারণ (আরবি থেকে বাংলা)</span>
                          <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">{activeDua.transliteration}</p>
                        </div>
                        <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900/50">
                          <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block mb-1">বঙ্গানুবাদ ও বাংলা অর্থ</span>
                          <p className="text-xs sm:text-sm text-indigo-300 font-medium leading-relaxed">{activeDua.meaning}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900 pt-4 mt-2">
                      <div className="flex flex-wrap gap-2">
                        {/* Arabic speaker */}
                        <button
                          onClick={() => speakDuaText(activeDua, 'ar')}
                          className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            speakingDuaId === activeDua.id && speakingDuaLang === 'ar'
                              ? 'bg-amber-600 border border-amber-500 text-white animate-pulse shadow-md'
                              : 'bg-emerald-600/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-600/20'
                          }`}>
                          {speakingDuaId === activeDua.id && speakingDuaLang === 'ar' ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5 animate-spin" /> পাঠ থামান
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" /> আরবি শুনুন
                            </>
                          )}
                        </button>

                        {/* Bengali audio translator */}
                        <button
                          onClick={() => speakDuaText(activeDua, 'bn')}
                          className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                            speakingDuaId === activeDua.id && speakingDuaLang === 'bn'
                              ? 'bg-indigo-600 border border-indigo-500 text-white animate-pulse shadow-md'
                              : 'bg-indigo-600/10 border border-indigo-500/25 text-indigo-400 hover:bg-indigo-600/20'
                          }`}>
                          {speakingDuaId === activeDua.id && speakingDuaLang === 'bn' ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5 animate-spin" /> অনুবাদ থামান
                            </>
                          ) : (
                            <>
                              <Volume1 className="w-3.5 h-3.5" /> বাংলা শুনুন
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-slate-500 italic font-mono">সূত্র: {activeDua.reference}</span>
                        <button
                          onClick={() => handleCopyDua(activeDua)}
                          className="p-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-lg text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1"
                          title="দোয়া কপি করুন">
                          <Copy className="w-3.5 h-3.5" /> {copiedDuaId === activeDua.id ? 'কপি হয়েছে' : 'কপি'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right block - Dua selector index (4 columns) */}
                  <div className="md:col-span-4 bg-slate-950/20 border border-slate-855 rounded-2xl p-4 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] text-slate-550 uppercase tracking-widest font-bold block mb-1 bg-slate-950/40 p-2 rounded-lg border border-slate-900">
                        🕌 দিনলিপির দুআ ব্রাউজার
                      </span>
                      
                      <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[280px] pr-0.5">
                        {DAILY_DUAS.map((dua) => {
                          const isRecommended = dua.id === currentRecommendedDua.id;
                          const isSelected = dua.id === activeDua.id;
                          
                          return (
                            <button
                              key={dua.id}
                              onClick={() => {
                                setSelectedDuaId(dua.id);
                                if (speakingDuaId) {
                                  window.speechSynthesis.cancel();
                                  setSpeakingDuaId(null);
                                  setSpeakingDuaLang(null);
                                }
                                triggerToast(`${dua.prayerName} সূচির দুআ নির্বাচিত হয়েছে`);
                              }}
                              className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                                isSelected
                                  ? 'bg-indigo-600/10 border-indigo-500/50 text-white shadow-sm scale-[1.01]'
                                  : 'bg-slate-950/30 border-slate-850/60 text-slate-400 hover:border-slate-800 hover:text-slate-300'
                              }`}>
                              <div className="flex items-center gap-2 max-w-[70%]">
                                <span className={`w-5 h-5 rounded-md text-[9px] font-bold flex items-center justify-center shrink-0 ${
                                  isSelected 
                                    ? 'bg-indigo-600 text-white font-extrabold' 
                                    : 'bg-slate-900 border border-slate-800'
                                }`}>
                                  {dua.prayerName[0]}
                                </span>
                                <div className="leading-tight truncate">
                                  <span className="text-[11px] font-bold block truncate">{dua.title}</span>
                                  <span className="text-[9px] opacity-60 font-mono">{dua.prayerName} ওয়াক্ত</span>
                                </div>
                              </div>
                              
                              {isRecommended && (
                                <span className="text-[9px] bg-amber-500/10 text-amber-400 font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 shrink-0 animate-pulse">
                                  ★ চলনসই
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-900/50">
                      <p className="text-[10px] text-slate-500 italic leading-snug">
                        দোয়া ও নামাজ মুমিনের প্রধান হাতিয়ার। ওয়াক্ত অনুযায়ী দোয়া পাঠে আত্মিক শান্তি ও প্রশান্তি বৃদ্ধি পায়।
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
          </>
        )}

        {/* TAB 3: POWERFUL VEO ANIMATED VIDEO STUDIO Generator */}
        {activeTab === 'veo' && (
          <div className="w-full">
            {appState === AppState.IDLE ? (
              <div className="flex flex-col gap-6 max-w-4xl mx-auto">
                
                {/* Visual Intro warning & prompt tips */}
                <div className="bg-slate-900/60 border border-slate-850 rounded-2xl p-5 flex items-start gap-4">
                  <div className="bg-purple-600/10 p-2.5 rounded-xl shrink-0">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-200 mb-1">Veo এআই ভিডিও জেনারেটর স্টুডিওতে স্বাগতম!</h5>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      হাবিবার জীবনের যেকোনো দৃশ্যের টেক্সট কপি করে নিচে পেস্ট করুন, অথবা আপনার কল্পনা অনুযায়ী যেকোনো কিছুর বর্ণনা লিখে বাস্তবসম্মত চমৎকার ভিডিও ক্লিপস উৎপন্ন করুন। এটি গুগল এর সর্বাধুনিক <span className="text-purple-400 font-bold">Veo 3.1</span> ভিডিও জেনারেশন এঞ্জিন ব্যবহার করে থাকে।
                    </p>
                  </div>
                </div>

                <div className="flex-grow flex items-center justify-center min-h-[140px] border border-dashed border-slate-800 rounded-2xl bg-slate-950/40 p-6">
                  <div className="relative text-center max-w-md">
                    <h2 className="text-lg text-slate-500 font-bold uppercase tracking-widest">
                      Type or Load a prompt in the box below
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 italic">
                      You can click the &ldquo;এআই ভিডিও তৈরি করুন&rdquo; button inside the Story tab to prepopulate prompt values instantly
                    </p>
                    <CurvedArrowDownIcon className="mx-auto mt-4 w-12 h-12 text-slate-800 animate-bounce" />
                  </div>
                </div>

                <div className="pb-4">
                  <PromptForm
                    onGenerate={handleGenerate}
                    initialValues={initialFormValues}
                  />
                </div>

              </div>
            ) : (
              <div className="flex-grow flex items-center justify-center py-10">
                {appState === AppState.LOADING && (
                  <div className="flex flex-col items-center gap-4">
                    <LoadingIndicator />
                    <p className="text-xs text-purple-400 font-bold uppercase tracking-widest animate-pulse mt-2">
                      এআই ভিডিও ক্লিপ তৈরি হচ্ছে... অনুগ্রহ করে একটু অপেক্ষা করুন...
                    </p>
                  </div>
                )}
                {appState === AppState.SUCCESS && videoUrl && (
                  <div className="w-full max-w-4xl">
                    <VideoResult
                      videoUrl={videoUrl}
                      onRetry={handleRetry}
                      onNewVideo={handleNewVideo}
                      onExtend={handleExtend}
                      canExtend={canExtend}
                      aspectRatio={lastConfig?.aspectRatio || AspectRatio.LANDSCAPE}
                    />
                  </div>
                )}
                {appState === AppState.SUCCESS && !videoUrl &&
                  renderError('ভিডিও সফলভাবে জেনারেট হয়েছে কিন্তু ভিডিও ইউআরএল পাওয়া যায়নি। অনুগ্রহ করে আবার ট্রাই করুন।')
                }
                {appState === AppState.ERROR && errorMessage && renderError(errorMessage)}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: HABIBA'S ENTIRE ISLAMIC WORLD LIBRARY AND LEARNER */}
        {activeTab === 'world' && (
          <HabibaIslamicWorld />
        )}

      </main>

      {/* FOOTER & GREETINGS BRAND */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-4 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">বাবার হাত ধরবে হাবিবা</h5>
            <p className="text-[10px] text-slate-500 mt-0.5">রিয়াল-টাইম ইসলামিক ফিচারসমূহ, সরাসরি বাংলা ওয়াক্ত এবং অববাহিকায় সমৃদ্ধ এটুজেড পোর্টাল</p>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 bg-slate-900/40 border border-slate-800/80 p-1.5 px-3 rounded-lg block font-mono">
              Designed for Google AI Studio • ২০২৬-০৬-০২
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
