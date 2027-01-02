import { useRef, useCallback, useState, useEffect } from 'react';
import { MUSIC_PLAYLIST, type MusicTrack } from '../data/musicPlaylist';

export type { MusicTrack };

export interface AudioVisualizerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  error: string | null;
  fps: number;
  songTitle: string;
  albumName: string;
  currentTrackIndex: number;
}

export interface AudioSettings {
  bassBoost: number;
  trebleBoost: number;
  intensity: number;
  stereoWidth: number;
  reverbMix: number;
  compressorThreshold: number;
}

export interface FrequencyData {
  frequencyData: Uint8Array;
  timeData: Uint8Array;
  bassLevel: number;
  midLevel: number;
  trebleLevel: number;
}

const PLAYLIST = MUSIC_PLAYLIST;

function resolveInitialIndex(initialAlbum?: string, initialTrack?: string): number {
  if (initialAlbum && initialTrack) {
    const exact = PLAYLIST.findIndex(
      (t) => t.albumSlug === initialAlbum && t.trackSlug === initialTrack
    );
    if (exact !== -1) return exact;
  }
  if (initialAlbum) {
    const byAlbum = PLAYLIST.findIndex((t) => t.albumSlug === initialAlbum);
    if (byAlbum !== -1) return byAlbum;
  }
  return 0;
}

export function useAudioVisualizer(initialAlbum?: string, initialTrack?: string) {
  const initialIndex = resolveInitialIndex(initialAlbum, initialTrack);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const bassFilterRef = useRef<BiquadFilterNode | null>(null);
  const trebleFilterRef = useRef<BiquadFilterNode | null>(null);
  const stereoPannerRef = useRef<StereoPannerNode | null>(null);
  const compressorRef = useRef<DynamicsCompressorNode | null>(null);
  const convolverRef = useRef<ConvolverNode | null>(null);
  const dryGainRef = useRef<GainNode | null>(null);
  const wetGainRef = useRef<GainNode | null>(null);
  const currentIndexRef = useRef<number>(initialIndex);

  const frequencyDataRef = useRef<Uint8Array>(new Uint8Array(0));
  const timeDataRef = useRef<Uint8Array>(new Uint8Array(0));

  const [state, setState] = useState<AudioVisualizerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    isLoading: true,
    error: null,
    fps: 0,
    songTitle: PLAYLIST[initialIndex].title,
    albumName: PLAYLIST[initialIndex].album,
    currentTrackIndex: initialIndex,
  });

  const [settings, setSettings] = useState<AudioSettings>({
    bassBoost: 1,
    trebleBoost: 1,
    intensity: 1,
    stereoWidth: 0,
    reverbMix: 0,
    compressorThreshold: -24,
  });

  // Initialize audio context and nodes
  const initAudio = useCallback(async () => {
    if (audioContextRef.current) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioContext;

    // Create analyser
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 4096;
    analyser.smoothingTimeConstant = 0.6;
    analyserRef.current = analyser;

    // Create frequency/time data arrays
    frequencyDataRef.current = new Uint8Array(analyser.frequencyBinCount);
    timeDataRef.current = new Uint8Array(analyser.frequencyBinCount);

    // Create gain node
    const gainNode = audioContext.createGain();
    gainNode.gain.value = 0.8;
    gainNodeRef.current = gainNode;

    // Create bass filter
    const bassFilter = audioContext.createBiquadFilter();
    bassFilter.type = 'lowshelf';
    bassFilter.frequency.value = 200;
    bassFilter.gain.value = 0;
    bassFilterRef.current = bassFilter;

    // Create treble filter
    const trebleFilter = audioContext.createBiquadFilter();
    trebleFilter.type = 'highshelf';
    trebleFilter.frequency.value = 3000;
    trebleFilter.gain.value = 0;
    trebleFilterRef.current = trebleFilter;

    // Create stereo panner
    const stereoPanner = audioContext.createStereoPanner();
    stereoPanner.pan.value = 0;
    stereoPannerRef.current = stereoPanner;

    // Create compressor
    const compressor = audioContext.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 30;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.25;
    compressorRef.current = compressor;

    // Create convolver for reverb
    const convolver = audioContext.createConvolver();
    convolverRef.current = convolver;

    // Create impulse response for reverb
    const sampleRate = audioContext.sampleRate;
    const length = sampleRate * 2;
    const impulse = audioContext.createBuffer(2, length, sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }
    convolver.buffer = impulse;

    // Create dry/wet gains for reverb
    const dryGain = audioContext.createGain();
    dryGain.gain.value = 1;
    dryGainRef.current = dryGain;

    const wetGain = audioContext.createGain();
    wetGain.gain.value = 0;
    wetGainRef.current = wetGain;

    // Create audio element
    const audioElement = new Audio();
    audioElement.crossOrigin = 'anonymous';
    audioElement.preload = 'metadata'; // the track's length now, the rest when it is played
    audioElementRef.current = audioElement;

    // Audio event listeners
    audioElement.addEventListener('timeupdate', () => {
      setState(prev => ({ ...prev, currentTime: audioElement.currentTime }));
    });

    audioElement.addEventListener('loadedmetadata', () => {
      setState(prev => ({ ...prev, duration: audioElement.duration, isLoading: false }));
    });

    audioElement.addEventListener('ended', () => {
      setState(prev => ({ ...prev, isPlaying: false }));
    });

    audioElement.addEventListener('error', () => {
      setState(prev => ({ ...prev, error: 'Failed to load audio', isLoading: false }));
    });

    // Load initial track
    audioElement.src = PLAYLIST[currentIndexRef.current]?.url ?? PLAYLIST[0].url;
    audioElement.load();
  }, []);

  // Connect audio nodes
  const connectNodes = useCallback(() => {
    if (!audioContextRef.current || !audioElementRef.current || mediaSourceRef.current) return;

    const audioContext = audioContextRef.current;
    const audioElement = audioElementRef.current;

    const mediaSource = audioContext.createMediaElementSource(audioElement);
    mediaSourceRef.current = mediaSource;

    // Chain: source -> bass -> treble -> compressor -> stereoPanner -> gain -> (dry + wet) -> analyser -> destination
    mediaSource.connect(bassFilterRef.current!);
    bassFilterRef.current!.connect(trebleFilterRef.current!);
    trebleFilterRef.current!.connect(compressorRef.current!);
    compressorRef.current!.connect(stereoPannerRef.current!);
    stereoPannerRef.current!.connect(gainNodeRef.current!);

    // Dry path
    gainNodeRef.current!.connect(dryGainRef.current!);
    dryGainRef.current!.connect(analyserRef.current!);

    // Wet path (reverb)
    gainNodeRef.current!.connect(convolverRef.current!);
    convolverRef.current!.connect(wetGainRef.current!);
    wetGainRef.current!.connect(analyserRef.current!);

    analyserRef.current!.connect(audioContext.destination);
  }, []);

  // Play audio
  const play = useCallback(async () => {
    if (!audioElementRef.current || !audioContextRef.current) {
      await initAudio();
    }

    const audioContext = audioContextRef.current!;
    const audioElement = audioElementRef.current!;

    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    connectNodes();

    try {
      await audioElement.play();
      setState(prev => ({ ...prev, isPlaying: true }));
    } catch (error) {
      console.error('Playback failed:', error);
    }
  }, [initAudio, connectNodes]);

  // Pause audio
  const pause = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
    }
  }, []);

  // Stop audio
  const stop = useCallback(() => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
      setState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    }
  }, []);

  // Seek to time
  const seek = useCallback((time: number) => {
    if (audioElementRef.current) {
      audioElementRef.current.currentTime = time;
    }
  }, []);

  // Update settings
  const updateSettings = useCallback((newSettings: Partial<AudioSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };

      if (bassFilterRef.current && newSettings.bassBoost !== undefined) {
        bassFilterRef.current.gain.value = (updated.bassBoost - 1) * 20;
      }

      if (trebleFilterRef.current && newSettings.trebleBoost !== undefined) {
        trebleFilterRef.current.gain.value = (updated.trebleBoost - 1) * 20;
      }

      if (stereoPannerRef.current && newSettings.stereoWidth !== undefined) {
        stereoPannerRef.current.pan.value = updated.stereoWidth;
      }

      if (compressorRef.current && newSettings.compressorThreshold !== undefined) {
        compressorRef.current.threshold.value = updated.compressorThreshold;
      }

      if (dryGainRef.current && wetGainRef.current && newSettings.reverbMix !== undefined) {
        dryGainRef.current.gain.value = 1 - updated.reverbMix;
        wetGainRef.current.gain.value = updated.reverbMix;
      }

      return updated;
    });
  }, []);

  // Get frequency data
  const getFrequencyData = useCallback((): FrequencyData => {
    if (analyserRef.current) {
      analyserRef.current.getByteFrequencyData(frequencyDataRef.current as any);
      analyserRef.current.getByteTimeDomainData(timeDataRef.current as any);
    }

    const bufferLength = frequencyDataRef.current.length;

    // Calculate frequency bands
    const getAverage = (start: number, end: number) => {
      let sum = 0;
      let count = 0;
      for (let i = start; i < end && i < bufferLength; i++) {
        sum += frequencyDataRef.current[i];
        count++;
      }
      return count > 0 ? sum / count / 255 : 0;
    };

    const bassEnd = Math.floor(bufferLength * 0.1);
    const midEnd = Math.floor(bufferLength * 0.5);

    return {
      frequencyData: frequencyDataRef.current,
      timeData: timeDataRef.current,
      bassLevel: getAverage(0, bassEnd) * settings.bassBoost,
      midLevel: getAverage(bassEnd, midEnd),
      trebleLevel: getAverage(midEnd, bufferLength) * settings.trebleBoost,
    };
  }, [settings.bassBoost, settings.trebleBoost]);

  // Load audio file
  const loadFile = useCallback(async (file: File) => {
    if (!audioElementRef.current) {
      await initAudio();
    }

    const audioElement = audioElementRef.current!;
    const url = URL.createObjectURL(file);

    audioElement.src = url;
    audioElement.load();

    setState(prev => ({
      ...prev,
      songTitle: file.name.replace(/\.[^/.]+$/, ''),
      albumName: 'Local File',
      currentTrackIndex: -1,
      isLoading: true,
      error: null,
    }));
  }, [initAudio]);

  // Select a specific track by index in the playlist
  const selectTrack = useCallback(async (index: number, autoPlay = true) => {
    if (!audioElementRef.current || !audioContextRef.current) {
      await initAudio();
    }

    const audioElement = audioElementRef.current!;
    const safeIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
    currentIndexRef.current = safeIndex;
    const track = PLAYLIST[safeIndex];

    audioElement.src = track.url;
    audioElement.load();

    try {
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/music-26')) {
        window.history.replaceState(null, '', `/music-26/${track.albumSlug}/${track.trackSlug}/`);
      }
    } catch {
      // ignore
    }

    setState(prev => ({
      ...prev,
      songTitle: track.title,
      albumName: track.album,
      currentTrackIndex: safeIndex,
      currentTime: 0,
      duration: 0,
      isLoading: true,
      error: null,
    }));

    if (!autoPlay) return;

    try {
      if (audioContextRef.current?.state === 'suspended') {
        await audioContextRef.current.resume();
      }
      connectNodes();
      await audioElement.play();
      setState(prev => ({ ...prev, isPlaying: true }));
    } catch (error) {
      console.error('Playback failed:', error);
    }
  }, [initAudio, connectNodes]);

  // Play next song in playlist
  const playNext = useCallback(async () => {
    await selectTrack(currentIndexRef.current + 1, true);
  }, [selectTrack]);

  // Play previous song in playlist
  const playPrev = useCallback(async () => {
    await selectTrack(currentIndexRef.current - 1, true);
  }, [selectTrack]);

  // Initialize on mount
  useEffect(() => {
    initAudio();

    return () => {
      audioElementRef.current?.pause();
      void audioContextRef.current?.close();
    };
  }, [initAudio]);

  // Auto-advance to next track when current track ends
  useEffect(() => {
    const audioElement = audioElementRef.current;
    if (!audioElement) return;
    const onEnded = () => {
      if (currentIndexRef.current >= 0) {
        void selectTrack(currentIndexRef.current + 1, true);
      }
    };
    audioElement.addEventListener('ended', onEnded);
    return () => audioElement.removeEventListener('ended', onEnded);
  }, [selectTrack, state.isLoading]);

  return {
    state,
    settings,
    playlist: PLAYLIST,
    play,
    pause,
    stop,
    seek,
    playNext,
    playPrev,
    selectTrack,
    updateSettings,
    getFrequencyData,
    loadFile,
  };
}
