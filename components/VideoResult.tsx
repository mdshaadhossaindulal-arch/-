/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useRef, useEffect } from 'react';
import { AspectRatio } from '../types';
import { ArrowPathIcon, DownloadIcon, SparklesIcon, FileImageIcon, PlusIcon } from './icons';
import { 
  BookOpen, 
  Music, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Bird, 
  CloudRain, 
  Wind, 
  Activity 
} from 'lucide-react';
// @ts-ignore
import gifshot from 'gifshot';

interface VideoResultProps {
  videoUrl: string;
  onRetry: () => void;
  onNewVideo: () => void;
  onExtend: () => void;
  canExtend: boolean;
  aspectRatio: AspectRatio;
}

interface SoundOverlay {
  id: string;
  name: string;
  bnName: string;
  tagline: string;
  bnTagline: string;
  url?: string;
  proceduralType?: 'birds' | 'rain' | 'wind' | 'drone';
  icon: string;
}

const RECITATION_OVERLAYS: SoundOverlay[] = [
  {
    id: 'fatiha',
    name: 'Surah Al-Fatiha',
    bnName: 'সূরা আল-ফাতিহা',
    tagline: 'Opening Gateway to Blessing',
    bnTagline: 'রহমত ও দোয়ার মহা চাবিকাঠি',
    url: 'https://server8.mp3quran.net/afs/001.mp3',
    icon: 'book',
  },
  {
    id: 'rahman',
    name: 'Surah Ar-Rahman',
    bnName: 'সূরা আর-রহমান',
    tagline: 'The Ultimate Spiritual Serenity',
    bnTagline: 'অসীম প্রশান্তি ও ওহীর অফুরন্ত বারতা',
    url: 'https://server8.mp3quran.net/afs/055.mp3',
    icon: 'book',
  },
  {
    id: 'duha',
    name: 'Surah Ad-Duha',
    bnName: 'সূরা আদ-দুহা',
    tagline: 'Comfort and Golden Dawn Energy',
    bnTagline: 'হতাশা দূরকারী সোনালী ভোরের আশা',
    url: 'https://server8.mp3quran.net/ghm/093.mp3',
    icon: 'book',
  },
  {
    id: 'ikhlas',
    name: 'Surah Al-Ikhlas',
    bnName: 'সূরা আল-ইখলাস',
    tagline: 'Purity of Oneness and faith',
    bnTagline: 'ঈমানের বিশুদ্ধতা ও একত্ববাদ',
    url: 'https://server8.mp3quran.net/afs/112.mp3',
    icon: 'book',
  }
];

const NATURE_OVERLAYS: SoundOverlay[] = [
  {
    id: 'birds',
    name: 'Dawn Birds & Breeze',
    bnName: 'ভোরের পাখি ও হাওয়া',
    tagline: 'Gentle procedural morning sounds',
    bnTagline: 'পাখির কলকাকলি ও হালকা মিষ্টি বাতাস',
    proceduralType: 'birds',
    icon: 'bird',
  },
  {
    id: 'rain',
    name: 'Blessings Rain',
    bnName: 'রহমতের মৃদু বৃষ্টি',
    tagline: 'Calm pitter-patter soundscapes',
    bnTagline: 'শান্ত ও আরামদায়ক মৃদু বৃষ্টিধারা',
    proceduralType: 'rain',
    icon: 'rain',
  },
  {
    id: 'wind',
    name: 'Forest Whispers',
    bnName: 'ঝাউবনের স্নিগ্ধ বাতাস',
    tagline: 'Acoustic rustles and deep breaths',
    bnTagline: 'পাতার খসখস ও গভীর বনের হিমেল বায়ু',
    proceduralType: 'wind',
    icon: 'wind',
  },
  {
    id: 'drone',
    name: 'Spiritual Drone',
    bnName: 'ধ্যানমগ্ন আধ্যাত্মিক গুঞ্জন',
    tagline: 'Peaceful synthesized triad chords',
    bnTagline: 'মন শান্তকারী মিষ্টি হরমনিক প্যাড',
    proceduralType: 'drone',
    icon: 'drone',
  }
];

const VideoResult: React.FC<VideoResultProps> = ({
  videoUrl,
  onRetry,
  onNewVideo,
  onExtend,
  canExtend,
  aspectRatio,
}) => {
  const isPortrait = aspectRatio === AspectRatio.PORTRAIT;
  const [isConvertingGif, setIsConvertingGif] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sound Overlay states
  const [selectedRecitation, setSelectedRecitation] = useState<string>('none');
  const [selectedNature, setSelectedNature] = useState<string>('none');
  const [recitationVolume, setRecitationVolume] = useState<number>(0.6);
  const [natureVolume, setNatureVolume] = useState<number>(0.3);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true); // video autoplayers are typically active on render

  // Web Audio & Stream references
  const recitationAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const natureNodesRef = useRef<any[] | null>(null);
  const natureGainNodeRef = useRef<GainNode | null>(null);
  const birdTimerRef = useRef<any>(null);
  const isSynthesizingRef = useRef<boolean>(false);

  // Synchronise play-states and unload audios on destroy
  useEffect(() => {
    return () => {
      if (recitationAudioRef.current) {
        recitationAudioRef.current.pause();
        recitationAudioRef.current = null;
      }
      stopNature();
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(e => console.warn(e));
        audioContextRef.current = null;
      }
    };
  }, []);

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);

    // Resume Audio Context safely
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(e => console.warn(e));
    }

    if (recitationAudioRef.current) {
      recitationAudioRef.current.play().catch(e => console.warn("Recitation playback block:", e));
    } else if (selectedRecitation !== 'none') {
      handleSelectRecitation(selectedRecitation);
    }

    if (selectedNature !== 'none' && !natureGainNodeRef.current) {
      playNature(selectedNature, natureVolume, isAudioMuted);
    }
  };

  const handleVideoPause = () => {
    setIsVideoPlaying(false);

    if (recitationAudioRef.current) {
      recitationAudioRef.current.pause();
    }
    stopNature();
  };

  const handleSelectRecitation = (id: string) => {
    setSelectedRecitation(id);

    // Unload existing recitation track safely
    if (recitationAudioRef.current) {
      recitationAudioRef.current.pause();
      recitationAudioRef.current = null;
    }

    if (id === 'none') return;

    const overlay = RECITATION_OVERLAYS.find(r => r.id === id);
    if (!overlay || !overlay.url) return;

    // Standard HTML5 Audio element bypasses remote CORS policies on directly routed audio outputs.
    const audio = new Audio(overlay.url);
    audio.volume = isAudioMuted ? 0 : recitationVolume;
    audio.loop = true;

    recitationAudioRef.current = audio;

    // Only auto-trigger if the main video in view is active
    if (videoRef.current && !videoRef.current.paused) {
      audio.play().catch(e => console.warn("Recitation play blocked by browser policy:", e));
    }
  };

  const handleSelectNature = (id: string) => {
    setSelectedNature(id);
    stopNature();

    if (id === 'none') return;

    // Only start sound synthesis in sync when video is actively playing
    if (videoRef.current && !videoRef.current.paused) {
      playNature(id, natureVolume, isAudioMuted);
    }
  };

  const playNature = (id: string, vol: number, muted: boolean) => {
    stopNature();

    const nature = NATURE_OVERLAYS.find(n => n.id === id);
    if (!nature || !nature.proceduralType) return;

    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioCtx();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(e => console.warn(e));
      }

      isSynthesizingRef.current = true;

      // Nature gain fader channel
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(muted ? 0 : vol, ctx.currentTime);
      gainNode.connect(ctx.destination);
      natureGainNodeRef.current = gainNode;

      const activeNodes: any[] = [];

      if (nature.proceduralType === 'birds') {
        // Synthesise low-frequency rustling wind (pink/white rolling filters)
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(140, ctx.currentTime);
        filter.Q.setValueAtTime(1.0, ctx.currentTime);

        source.connect(filter);
        filter.connect(gainNode);
        source.start();
        activeNodes.push(source);

        // Recursive random scheduler for chirping oscillators
        const runChirp = () => {
          if (!isSynthesizingRef.current || !natureGainNodeRef.current || !ctx) return;
          if (videoRef.current && videoRef.current.paused) {
            birdTimerRef.current = setTimeout(runChirp, 1000);
            return;
          }

          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const chirpGain = ctx.createGain();

          osc.type = 'sine';
          // Sweep curves for realistic chirps
          osc.frequency.setValueAtTime(1150 + Math.random() * 250, now);
          osc.frequency.exponentialRampToValueAtTime(1750 + Math.random() * 750, now + 0.12);
          osc.frequency.exponentialRampToValueAtTime(700 + Math.random() * 150, now + 0.25);

          chirpGain.gain.setValueAtTime(0, now);
          chirpGain.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.04, now + 0.04);
          chirpGain.gain.linearRampToValueAtTime(0, now + 0.25);

          osc.connect(chirpGain);
          chirpGain.connect(natureGainNodeRef.current);
          osc.start();
          osc.stop(now + 0.28);

          birdTimerRef.current = setTimeout(runChirp, 1500 + Math.random() * 3200);
        };
        runChirp();
      } else if (nature.proceduralType === 'rain') {
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = data[i];
          data[i] *= 3.8;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'peaking';
        filter.frequency.setValueAtTime(720, ctx.currentTime);
        filter.Q.setValueAtTime(1.0, ctx.currentTime);
        filter.gain.setValueAtTime(3.2, ctx.currentTime);

        const filterLP = ctx.createBiquadFilter();
        filterLP.type = 'lowpass';
        filterLP.frequency.setValueAtTime(2200, ctx.currentTime);

        source.connect(filter);
        filter.connect(filterLP);
        filterLP.connect(gainNode);
        source.start();
        activeNodes.push(source);
      } else if (nature.proceduralType === 'wind') {
        const bufferSize = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filterLP = ctx.createBiquadFilter();
        filterLP.type = 'lowpass';
        filterLP.frequency.setValueAtTime(120, ctx.currentTime);

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.07;
        lfoGain.gain.value = 35; // LFO modulation swings the wind filter cutoff slightly

        lfo.connect(lfoGain);
        lfoGain.connect(filterLP.frequency);

        source.connect(filterLP);
        filterLP.connect(gainNode);

        lfo.start();
        source.start();
        activeNodes.push(source);
        activeNodes.push(lfo);
      } else if (nature.proceduralType === 'drone') {
        const freqs = [110, 165, 220, 275, 330];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          osc.detune.setValueAtTime((idx - 2) * 5, ctx.currentTime);

          oscGain.gain.setValueAtTime(0, ctx.currentTime);

          osc.connect(oscGain);
          oscGain.connect(gainNode);
          osc.start();
          oscGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5);

          activeNodes.push(osc);
          activeNodes.push(oscGain);

          const runSwell = () => {
            if (!isSynthesizingRef.current || !oscGain || !ctx) return;
            if (videoRef.current && videoRef.current.paused) {
              birdTimerRef.current = setTimeout(runSwell, 1000);
              return;
            }

            const targetVal = 0.02 + Math.random() * 0.035;
            const durationVal = 4 + Math.random() * 4;
            try {
              oscGain.gain.exponentialRampToValueAtTime(targetVal, ctx.currentTime + durationVal);
            } catch (e) {}

            birdTimerRef.current = setTimeout(runSwell, durationVal * 1000);
          };
          setTimeout(runSwell, 1000);
        });
      }

      natureNodesRef.current = activeNodes;
    } catch (e) {
      console.warn("Teatime audio failure:", e);
    }
  };

  const stopNature = () => {
    isSynthesizingRef.current = false;
    if (birdTimerRef.current) {
      clearTimeout(birdTimerRef.current);
      birdTimerRef.current = null;
    }
    if (natureNodesRef.current) {
      natureNodesRef.current.forEach(node => {
        try {
          node.stop();
        } catch (e) {}
        try {
          node.disconnect();
        } catch (e) {}
      });
      natureNodesRef.current = null;
    }
    if (natureGainNodeRef.current) {
      try {
        natureGainNodeRef.current.disconnect();
      } catch (e) {}
      natureGainNodeRef.current = null;
    }
  };

  const handleMuteToggle = () => {
    const isMutedNewValue = !isAudioMuted;
    setIsAudioMuted(isMutedNewValue);

    if (recitationAudioRef.current) {
      recitationAudioRef.current.volume = isMutedNewValue ? 0 : recitationVolume;
    }

    if (natureGainNodeRef.current && audioContextRef.current) {
      natureGainNodeRef.current.gain.setValueAtTime(
        isMutedNewValue ? 0 : natureVolume, 
        audioContextRef.current.currentTime
      );
    }
  };

  const handleRecitationVolumeChange = (vol: number) => {
    setRecitationVolume(vol);
    if (recitationAudioRef.current) {
      recitationAudioRef.current.volume = isAudioMuted ? 0 : vol;
    }
  };

  const handleNatureVolumeChange = (vol: number) => {
    setNatureVolume(vol);
    if (natureGainNodeRef.current && audioContextRef.current) {
      natureGainNodeRef.current.gain.setValueAtTime(
        isAudioMuted ? 0 : vol, 
        audioContextRef.current.currentTime
      );
    }
  };

  const handleDownloadGif = async (frames: number) => {
    if (!videoUrl) return;
    
    setIsConvertingGif(true);
    
    try {
      const video = document.createElement('video');
      video.src = videoUrl;
      video.muted = true;
      video.playsInline = true;
      video.crossOrigin = "anonymous";

      await new Promise((resolve) => {
        if (video.readyState >= 1) {
          resolve(null);
        } else {
          video.onloadedmetadata = () => resolve(null);
        }
      });

      const duration = video.duration;
      const width = isPortrait ? 360 : 640;
      const height = isPortrait ? 640 : 360;
      const step = duration / frames;

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const images: string[] = [];

      for (let i = 0; i < frames; i++) {
        const time = i * step;
        
        if (time > 0) {
          video.currentTime = time;
          await new Promise((resolve) => {
             const onSeeked = () => {
               video.removeEventListener('seeked', onSeeked);
               resolve(null);
             };
             video.addEventListener('seeked', onSeeked);
          });
        }
        
        if (ctx) {
          ctx.drawImage(video, 0, 0, width, height);
          images.push(canvas.toDataURL('image/jpeg', 0.8));
        }
      }

      gifshot.createGIF({
        images: images,
        interval: 0.1,
        gifWidth: width,
        gifHeight: height,
        numFrames: frames,
        sampleInterval: 10,
      }, (obj: any) => {
        if (!obj.error) {
          const link = document.createElement('a');
          link.href = obj.image;
          link.download = `veo-studio-creation-${(frames/10).toFixed(1)}s.gif`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          console.error('GIF generation failed:', obj.error);
          alert('Failed to generate GIF. Try again.');
        }
        setIsConvertingGif(false);
      });

    } catch (error) {
      console.error('Error preparing GIF:', error);
      setIsConvertingGif(false);
      alert('An error occurred while preparing the GIF.');
    }
  };

  const getDurationLabel = (divisor: number) => {
    if (!videoDuration) return divisor === 1 ? '8s' : divisor === 2 ? '4s' : '2s';
    return `${Math.round(videoDuration / divisor)}s`;
  };

  const getFrames = (divisor: number) => {
    const duration = videoDuration || 8;
    return Math.floor((duration / divisor) * 10);
  };

  const renderSoundIcon = (iconName: string) => {
    switch (iconName) {
      case 'book':
        return <BookOpen className="w-4 h-4 text-amber-400" />;
      case 'bird':
        return <Bird className="w-4 h-4 text-emerald-400" />;
      case 'rain':
        return <CloudRain className="w-4 h-4 text-sky-400" />;
      case 'wind':
        return <Wind className="w-4 h-4 text-teal-400" />;
      case 'drone':
        return <Activity className="w-4 h-4 text-purple-400" />;
      default:
        return <Music className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="w-full relative flex flex-col items-center gap-8 p-6 md:p-12 bg-gray-800/50 rounded-lg border border-gray-700 shadow-2xl overflow-visible">
      {/* New Video Button top-left corner */}
      <button
        onClick={onNewVideo}
        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-purple-600/80 hover:bg-purple-600 text-white text-xs font-semibold rounded-lg transition-all active:scale-95 shadow-lg shadow-purple-900/20 z-10"
      >
        <PlusIcon className="w-4 h-4" />
        New Video
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-200">
          Your Creation is Ready!
        </h2>
        <p className="text-sm text-gray-400 mt-1 italic font-sans">
          High-fidelity cinematic output generated with Veo 3.1
        </p>
      </div>

      <div 
        className={`w-full ${
          isPortrait ? 'max-w-xs aspect-[9/16]' : 'max-w-2xl aspect-video'
        } rounded-lg overflow-hidden bg-black shadow-[0_0_50px_rgba(79,70,229,0.2)] border border-indigo-500/30 transition-all duration-500`}
      >
        <video
          ref={videoRef}
          src={videoUrl}
          controls
          autoPlay
          loop
          className="w-full h-full object-contain"
          onLoadedMetadata={(e) => setVideoDuration(e.currentTarget.duration)}
          onPlay={handleVideoPlay}
          onPause={handleVideoPause}
          onEnded={handleVideoPause}
        />
      </div>

      {/* 🔮 এআই ভিডিও সাউন্ড মিক্সার স্টুডিও (REAL-TIME HYBRID WEB-AUDIO MIXER BOARD) */}
      <div className="w-full max-w-2xl bg-[#111827]/70 rounded-xl border border-indigo-500/20 p-5 md:p-6 flex flex-col gap-6 text-left glow-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-indigo-600/20 rounded-lg">
                <Music className="w-5 h-5 text-indigo-400" />
              </span>
              <h3 className="text-base md:text-lg font-bold text-gray-200">
                এআই ভিডিও সাউন্ড মিক্সার স্টুডিও
              </h3>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              সাউন্ড ফিল্টার ও পবিত্র কুরআন তিলাওয়াত মিক্স করে আপনার ভিডিওর গভীরতা বৃদ্ধি করুন
            </p>
          </div>
          
          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
            {isVideoPlaying ? (
              <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 font-extrabold px-2 py-1 rounded text-[10px] uppercase tracking-wider animate-pulse border border-emerald-500/10">
                <div className="flex items-end gap-0.5 h-3">
                  <div className="w-0.5 bg-emerald-400 eq-bar-1 h-2"></div>
                  <div className="w-0.5 bg-emerald-400 eq-bar-2 h-3"></div>
                  <div className="w-0.5 bg-emerald-400 eq-bar-3 h-1"></div>
                  <div className="w-0.5 bg-emerald-400 eq-bar-4 h-2.5"></div>
                </div>
                <span>সক্রিয় (Active)</span>
              </div>
            ) : (
              <div className="text-[10px] text-gray-500 bg-gray-800 px-2 py-1 rounded uppercase font-bold border border-gray-700/50">
                ⏸️ পজড (Paused)
              </div>
            )}
            
            <button
              onClick={handleMuteToggle}
              className={`p-2 rounded-lg transition-colors border ${
                isAudioMuted
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : 'bg-gray-800 border-gray-700 text-gray-300 hover:text-white'
              }`}
              title={isAudioMuted ? 'আনমিউট করুন' : 'মিউট করুন'}
            >
              {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: Quranic Recitation Foreground */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              তিলাওয়াত সংযুক্তি (Foreground)
            </h4>
            <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1">
              {/* Silent option card */}
              <button
                onClick={() => handleSelectRecitation('none')}
                className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all ${
                  selectedRecitation === 'none'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-sm'
                    : 'bg-black/40 border-gray-800 hover:border-gray-700 hover:bg-gray-900/30'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center p-0.5 ${
                  selectedRecitation === 'none' ? 'border-amber-400' : 'border-gray-600'
                }`}>
                  {selectedRecitation === 'none' && <div className="w-full h-full rounded-full bg-amber-400" />}
                </div>
                <div>
                  <p className="text-xs font-bold">❌ তিলাওয়াত ছাড়া</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Silent / Standard audio</p>
                </div>
              </button>

              {RECITATION_OVERLAYS.map((r) => {
                const isSelected = selectedRecitation === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => handleSelectRecitation(r.id)}
                    className={`relative flex items-start gap-3 p-2.5 rounded-lg border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-600/10 border-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.1)] text-white'
                        : 'bg-black/40 border-gray-850 hover:border-gray-700 hover:bg-gray-900/30 text-gray-400'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {renderSoundIcon(r.icon)}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-bold ${isSelected ? 'text-amber-300' : 'text-gray-300'}`}>
                          {r.bnName}
                        </p>
                        {isSelected && isVideoPlaying && !isAudioMuted && (
                          <div className="flex items-end gap-0.5 h-3 shrink-0">
                            <div className="w-0.5 bg-amber-400 eq-bar-1 h-2"></div>
                            <div className="w-0.5 bg-amber-400 eq-bar-3 h-3"></div>
                            <div className="w-0.5 bg-amber-400 eq-bar-2 h-1.5"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400 leading-tight mt-0.5">
                        {r.bnTagline}
                      </p>
                      <p className="text-[9px] text-gray-500 font-mono tracking-tighter mt-1 uppercase">
                        {r.name} • {r.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Nature Ambient Background */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5" />
              প্রাকৃতিক স্নিগ্ধ আবহ (Background)
            </h4>
            <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1">
              {/* Silent option card */}
              <button
                onClick={() => handleSelectNature('none')}
                className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all ${
                  selectedNature === 'none'
                    ? 'bg-sky-500/10 border-sky-500/40 text-sky-300 shadow-sm'
                    : 'bg-black/40 border-gray-800 hover:border-gray-700 hover:bg-gray-900/30'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center p-0.5 ${
                  selectedNature === 'none' ? 'border-sky-400' : 'border-gray-600'
                }`}>
                  {selectedNature === 'none' && <div className="w-full h-full rounded-full bg-sky-400" />}
                </div>
                <div>
                  <p className="text-xs font-bold">❌ ব্যাকগ্রাউন্ড ছাড়া</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">No ambient background</p>
                </div>
              </button>

              {NATURE_OVERLAYS.map((n) => {
                const isSelected = selectedNature === n.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => handleSelectNature(n.id)}
                    className={`relative flex items-start gap-3 p-2.5 rounded-lg border text-left transition-all ${
                      isSelected
                        ? 'bg-sky-600/10 border-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.1)] text-white'
                        : 'bg-black/40 border-gray-850 hover:border-gray-700 hover:bg-gray-900/30 text-gray-400'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {renderSoundIcon(n.icon)}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-bold ${isSelected ? 'text-sky-300' : 'text-gray-300'}`}>
                          {n.bnName}
                        </p>
                        {isSelected && isVideoPlaying && !isAudioMuted && (
                          <div className="flex items-end gap-0.5 h-3 shrink-0">
                            <div className="w-0.5 bg-sky-400 eq-bar-2 h-2.5"></div>
                            <div className="w-0.5 bg-sky-400 eq-bar-4 h-1.5"></div>
                            <div className="w-0.5 bg-sky-400 eq-bar-3 h-3"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400 leading-tight mt-0.5">
                        {n.bnTagline}
                      </p>
                      <p className="text-[9px] text-gray-500 font-mono tracking-tighter mt-1 uppercase">
                        {n.name} • {n.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Studio Mixer Channel Sliders Console */}
        <div className="bg-black/50 rounded-xl border border-gray-800 p-4">
          <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            স্টুডিও কনসোল ফেডারস (MIXER CHANNELS)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fader 1 */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-amber-300">
                  <BookOpen className="w-3.5 h-3.5" />
                  তিলাওয়াত ফেডার (Recitation)
                </span>
                <span className="font-mono text-xs bg-slate-900 border border-slate-800 p-0.5 px-2 rounded">
                  {selectedRecitation === 'none' ? 'MUTED' : `${Math.round(recitationVolume * 100)}%`}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={recitationVolume}
                onChange={(e) => handleRecitationVolumeChange(parseFloat(e.target.value))}
                disabled={selectedRecitation === 'none'}
                className="flex-grow accent-amber-500 bg-gray-900 h-1.5 rounded-lg cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>

            {/* Fader 2 */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-sky-300">
                  <Wind className="w-3.5 h-3.5" />
                  আবহ ফেডার (Nature Ambient)
                </span>
                <span className="font-mono text-xs bg-slate-900 border border-slate-800 p-0.5 px-2 rounded">
                  {selectedNature === 'none' ? 'MUTED' : `${Math.round(natureVolume * 125)}%`}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="0.8"
                step="0.05"
                value={natureVolume}
                onChange={(e) => handleNatureVolumeChange(parseFloat(e.target.value))}
                disabled={selectedNature === 'none'}
                className="flex-grow accent-sky-500 bg-gray-900 h-1.5 rounded-lg cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>
          </div>
          
          <p className="text-[10px] text-slate-500 text-center italic mt-3 border-t border-gray-800/80 pt-3">
            💡 সাউন্ড সিঙ্ক: ভিডিও প্লেয়ার চালু/বন্ধ করার সাথে সাথে আপনার মিক্স ট্র্যাকগুলোও স্বয়ংক্রিয়ভাবে প্লে/পজ হবে।
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all active:scale-95"
          title="Regenerate with same parameters">
          <ArrowPathIcon className="w-5 h-5" />
          Retry
        </button>
        
        <a
          href={videoUrl}
          download="veo-studio-creation.mp4"
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all active:scale-95 shadow-lg shadow-emerald-900/20">
          <DownloadIcon className="w-5 h-5" />
          Download MP4
        </a>

        {/* GIF Download Dropdown with hover bridge fix */}
        <div className="relative group">
          <button
            disabled={isConvertingGif}
            onClick={() => handleDownloadGif(getFrames(1))}
            className={`flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg transition-all active:scale-95 shadow-lg shadow-amber-900/20 disabled:opacity-50 disabled:cursor-wait`}
          >
            {isConvertingGif ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <FileImageIcon className="w-5 h-5" />
            )}
            {isConvertingGif ? 'Converting...' : 'Download GIF'}
          </button>
          
          {!isConvertingGif && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-gray-800 border border-gray-700 rounded-xl shadow-2xl overflow-visible opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-30
            after:content-[''] after:absolute after:top-full after:left-0 after:w-full after:h-4">
              <div className="overflow-hidden rounded-xl bg-gray-800">
                <div className="p-3 text-[10px] text-gray-400 uppercase tracking-widest border-b border-gray-700 text-center font-bold">
                  Select GIF Duration
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDownloadGif(getFrames(4)); }}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-amber-600/50 transition-colors flex justify-between items-center group/item"
                >
                  <span>{getDurationLabel(4)}</span>
                  <span className="text-[10px] text-gray-500 group-hover/item:text-white">4x Speed</span>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDownloadGif(getFrames(2)); }}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-amber-600/50 transition-colors flex justify-between items-center group/item"
                >
                  <span>{getDurationLabel(2)}</span>
                  <span className="text-[10px] text-gray-500 group-hover/item:text-white">2x Speed</span>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDownloadGif(getFrames(1)); }}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-amber-600/50 transition-colors flex justify-between items-center group/item"
                >
                  <span>{getDurationLabel(1)}</span>
                  <span className="text-[10px] text-gray-500 group-hover/item:text-white">Normal</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {canExtend ? (
          <button
            onClick={onExtend}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-all active:scale-95 shadow-lg shadow-indigo-900/20"
            title="Extend this video by 7 seconds">
            <SparklesIcon className="w-5 h-5" />
            Extend
          </button>
        ) : (
          <button
            disabled
            className="flex items-center gap-2 px-6 py-3 bg-gray-700/50 text-gray-500 font-semibold rounded-lg cursor-not-allowed opacity-60 border border-gray-700"
            title="Lite model, 1080p, and 4k videos can't be extended">
            <SparklesIcon className="w-5 h-5" />
            Extend
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoResult;
