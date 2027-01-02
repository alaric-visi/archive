import "./audio-aura.css";

import { useRef, useState, useMemo } from 'react';
import { Play, Pause, Square, Upload, Volume2, SkipBack, SkipForward, Music } from 'lucide-react';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AudioVisualizerState, AudioSettings, MusicTrack } from '../../hooks/useAudioVisualizer';

interface AudioControlsProps {
  state: AudioVisualizerState;
  settings: AudioSettings;
  playlist: MusicTrack[];
  visualizationMode: string;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onSeek: (time: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectTrack: (index: number) => void;
  onSettingsChange: (settings: Partial<AudioSettings>) => void;
  onModeChange: (mode: string) => void;
  onFileLoad: (file: File) => void;
  onClose?: () => void;
}

const oneDecimal = (value: number) => value.toFixed(1);

const SLIDERS: { setting: keyof AudioSettings; label: string; min: number; max: number; step: number; show: (value: number) => string }[] = [
  { setting: 'bassBoost', label: 'Bass', min: 0.5, max: 3, step: 0.1, show: oneDecimal },
  { setting: 'trebleBoost', label: 'Treble', min: 0.5, max: 3, step: 0.1, show: oneDecimal },
  { setting: 'intensity', label: 'Intensity', min: 0.5, max: 2, step: 0.1, show: oneDecimal },
  { setting: 'stereoWidth', label: 'Stereo', min: -1, max: 1, step: 0.1, show: oneDecimal },
  { setting: 'reverbMix', label: 'Reverb', min: 0, max: 1, step: 0.05, show: (value) => `${(value * 100).toFixed(0)}%` },
  { setting: 'compressorThreshold', label: 'Compress', min: -50, max: 0, step: 1, show: (value) => `${value}dB` },
];

function formatTime(seconds: number): string {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function AudioControls({
  state,
  settings,
  playlist,
  visualizationMode,
  onPlay,
  onPause,
  onStop,
  onSeek,
  onPrev,
  onNext,
  onSelectTrack,
  onSettingsChange,
  onModeChange,
  onFileLoad,
  onClose,
}: AudioControlsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedAlbum, setSelectedAlbum] = useState<string>(() =>
    state.currentTrackIndex >= 0 ? state.albumName : '__all__'
  );

  const albums = useMemo(() => {
    const counts = new Map<string, number>();
    for (const track of playlist) {
      counts.set(track.album, (counts.get(track.album) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [playlist]);

  const visibleTracks = useMemo(
    () =>
      playlist
        .map((track, index) => ({ track, index }))
        .filter(({ track }) => selectedAlbum === '__all__' || track.album === selectedAlbum),
    [playlist, selectedAlbum]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileLoad(file);
    }
  };

  return (
    <div className="controls-panel w-full md:w-72 h-full flex flex-col overflow-y-auto scrollbar-custom">
      {/* Mobile Close Button */}
      <div className="md:hidden flex justify-end mb-2">
        <Button variant="ghost" size="sm" onClick={onClose} className="text-ink/60">
          Close
        </Button>
      </div>
      {/* Track info */}
      <div className="mb-3">
        <div className="text-label text-muted mb-0.5 truncate">
          {state.currentTrackIndex >= 0
            ? `${state.currentTrackIndex + 1} / ${playlist.length} · ${state.albumName}`
            : state.albumName}
        </div>
        <h2 className="font-display text-base font-medium text-ink break-words leading-snug">{state.songTitle}</h2>
        <div className="text-label tabular-nums text-muted mt-0.5">
          {formatTime(state.currentTime)} / {formatTime(state.duration)}
        </div>
      </div>

      <input
        type="range"
        aria-label="Position in the track"
        aria-valuetext={`${formatTime(state.currentTime)} of ${formatTime(state.duration)}`}
        min={0}
        max={state.duration || 1}
        step="any"
        value={state.currentTime}
        onChange={(e) => onSeek(Number(e.target.value))}
        onKeyDown={(e) => {
          // Five seconds at a time
          const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
          if (!step) return;
          e.preventDefault();
          onSeek(Math.min(Math.max(state.currentTime + step, 0), state.duration));
        }}
        className="mb-3 h-1 w-full shrink-0 cursor-pointer accent-ink"
      />

      {/* Playback controls */}
      <div className="flex items-center gap-1.5 mb-4 shrink-0">
        <Button
          variant="control"
          size="icon"
          onClick={onPrev}
          className="h-8 w-8"
          title="Previous Track"
        >
          <SkipBack className="h-3 w-3" />
        </Button>
        <Button
          variant="control"
          size="icon"
          onClick={state.isPlaying ? onPause : onPlay}
          disabled={state.isLoading}
          className="h-9 w-9"
          title={state.isPlaying ? 'Pause' : 'Play'}
        >
          {state.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          variant="control"
          size="icon"
          onClick={onNext}
          className="h-8 w-8"
          title="Next Track"
        >
          <SkipForward className="h-3 w-3" />
        </Button>
        <Button
          variant="control"
          size="icon"
          onClick={onStop}
          disabled={state.isLoading}
          className="h-8 w-8"
          title="Stop"
        >
          <Square className="h-3 w-3" />
        </Button>
        <Button
          variant="control"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          className="h-8 w-8 ml-auto"
          title="Load local audio file"
        >
          <Upload className="h-3 w-3" />
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Library / Track Browser */}
      <div className="mb-4 pb-3 border-b border-line">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-label text-muted flex items-center gap-1">
            <Music className="h-3 w-3" />
            <span>Library ({visibleTracks.length})</span>
          </p>
        </div>
        <Select value={selectedAlbum} onValueChange={setSelectedAlbum}>
          <SelectTrigger aria-label="Album" className="h-8 bg-transparent mb-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="dark">
            <SelectItem value="__all__">All Albums ({playlist.length})</SelectItem>
            {albums.map(([album, count]) => (
              <SelectItem key={album} value={album}>
                {album} ({count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="max-h-40 overflow-y-auto scrollbar-custom space-y-0.5 pr-1">
          {visibleTracks.map(({ track, index }) => {
            const active = index === state.currentTrackIndex;
            return (
              <a
                key={track.id}
                aria-current={active ? 'true' : undefined}
                href={`/music-26/${track.albumSlug}/${track.trackSlug}/`}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onSelectTrack(index);
                  }
                }}
                className={`w-full text-left px-2 py-1.5 rounded text-label font-normal transition-colors truncate block ${
                  active
                    ? 'bg-white text-black font-semibold'
                    : 'text-ink/75 hover:bg-white/10 hover:text-ink'
                }`}
                title={`${track.album} — ${track.title}`}
              >
                <span className="opacity-70 mr-1.5">{index + 1}.</span>
                {track.title}
              </a>
            );
          })}
        </div>
      </div>

      {/* Visualization mode */}
      <div className="mb-4">
        <p className="text-label text-muted mb-1">Mode</p>
        <Select value={visualizationMode} onValueChange={onModeChange}>
          <SelectTrigger aria-label="Mode" className="h-10 md:h-8 bg-transparent">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="dark">
            <SelectItem value="liquid">Liquid</SelectItem>
            <SelectItem value="waveform">Waveform</SelectItem>
            <SelectItem value="circular">Circular</SelectItem>
            <SelectItem value="tunnel">Tunnel</SelectItem>
            <SelectItem value="morph-tunnel">Morph Tunnel</SelectItem>
            <SelectItem value="particles">Particles</SelectItem>
            <SelectItem value="oscilloscope">Oscilloscope</SelectItem>
            <SelectItem value="galaxy">Galaxy</SelectItem>
            <SelectItem value="kaleidoscope">Kaleidoscope</SelectItem>
            <SelectItem value="matrix">Matrix</SelectItem>
            <SelectItem value="aurora">Aurora</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Audio settings */}
      <div className="space-y-3">
        {SLIDERS.map(({ setting, label, min, max, step, show }) => (
          <div key={setting}>
            <div className="mb-1 flex justify-between text-label text-muted">
              <span>{label}</span>
              <span className="tabular-nums">{show(settings[setting])}</span>
            </div>
            <Slider
              aria-label={label}
              value={[settings[setting]]}
              min={min}
              max={max}
              step={step}
              onValueChange={([value]) => onSettingsChange({ [setting]: value })}
            />
          </div>
        ))}
      </div>

      {/* FPS counter */}
      <div className="mt-4 pt-3 border-t border-line">
        <div className="flex items-center gap-2 text-label tabular-nums text-muted">
          <Volume2 className="h-3 w-3" />
          <span>FPS: {state.fps}</span>
        </div>
      </div>
    </div>
  );
}
