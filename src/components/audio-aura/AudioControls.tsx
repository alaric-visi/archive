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

  const progressPercent = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;

  return (
    <div className="controls-panel w-full md:w-72 h-full flex flex-col overflow-y-auto scrollbar-custom">
      {/* Mobile Close Button */}
      <div className="md:hidden flex justify-end mb-2">
        <Button variant="ghost" size="sm" onClick={onClose} className="text-foreground/60">
          Close
        </Button>
      </div>
      {/* Track info */}
      <div className="mb-3">
        <div className="text-[10px] uppercase tracking-wider text-foreground/45 font-sans mb-0.5 truncate">
          {state.currentTrackIndex >= 0
            ? `${state.currentTrackIndex + 1} / ${playlist.length} · ${state.albumName}`
            : state.albumName}
        </div>
        <h2 className="text-sm font-sans text-foreground/95 break-words leading-snug">{state.songTitle}</h2>
        <div className="text-xs text-foreground/50 font-sans mt-0.5">
          {formatTime(state.currentTime)} / {formatTime(state.duration)}
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="h-1 bg-foreground/10 rounded-full mb-3 cursor-pointer relative overflow-hidden shrink-0"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const percent = (e.clientX - rect.left) / rect.width;
          onSeek(percent * state.duration);
        }}
      >
        <div
          className="h-full bg-foreground/80 transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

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
      <div className="mb-4 pb-3 border-b border-foreground/10">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-[10px] uppercase tracking-wider text-foreground/50 flex items-center gap-1">
            <Music className="h-3 w-3" />
            <span>Library ({visibleTracks.length})</span>
          </label>
        </div>
        <Select value={selectedAlbum} onValueChange={setSelectedAlbum}>
          <SelectTrigger className="h-8 text-xs bg-background/50 mb-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-black/95 backdrop-blur-xl border-white/10 max-h-64">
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
                href={`/notes/music-26/${track.albumSlug}/${track.trackSlug}/`}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onSelectTrack(index);
                  }
                }}
                className={`w-full text-left px-2 py-1.5 rounded text-[11px] font-sans transition-colors truncate block ${
                  active
                    ? 'bg-white text-black font-semibold'
                    : 'text-foreground/75 hover:bg-white/10 hover:text-foreground'
                }`}
                title={`${track.album} — ${track.title}`}
              >
                <span className="opacity-50 mr-1.5">{index + 1}.</span>
                {track.title}
              </a>
            );
          })}
        </div>
      </div>

      {/* Visualization mode */}
      <div className="mb-4">
        <label className="text-[10px] uppercase tracking-wider text-foreground/50 mb-1 block">Mode</label>
        <Select value={visualizationMode} onValueChange={onModeChange}>
          <SelectTrigger className="h-10 md:h-8 text-xs bg-background/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-black/90 backdrop-blur-xl border-white/10">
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
        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Bass</label>
            <span className="text-[10px] font-sans text-foreground/50">{settings.bassBoost.toFixed(1)}</span>
          </div>
          <Slider
            value={[settings.bassBoost]}
            min={0.5}
            max={3}
            step={0.1}
            onValueChange={([v]) => onSettingsChange({ bassBoost: v })}
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Treble</label>
            <span className="text-[10px] font-sans text-foreground/50">{settings.trebleBoost.toFixed(1)}</span>
          </div>
          <Slider
            value={[settings.trebleBoost]}
            min={0.5}
            max={3}
            step={0.1}
            onValueChange={([v]) => onSettingsChange({ trebleBoost: v })}
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Intensity</label>
            <span className="text-[10px] font-sans text-foreground/50">{settings.intensity.toFixed(1)}</span>
          </div>
          <Slider
            value={[settings.intensity]}
            min={0.5}
            max={2}
            step={0.1}
            onValueChange={([v]) => onSettingsChange({ intensity: v })}
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Stereo</label>
            <span className="text-[10px] font-sans text-foreground/50">{settings.stereoWidth.toFixed(1)}</span>
          </div>
          <Slider
            value={[settings.stereoWidth]}
            min={-1}
            max={1}
            step={0.1}
            onValueChange={([v]) => onSettingsChange({ stereoWidth: v })}
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Reverb</label>
            <span className="text-[10px] font-sans text-foreground/50">{(settings.reverbMix * 100).toFixed(0)}%</span>
          </div>
          <Slider
            value={[settings.reverbMix]}
            min={0}
            max={1}
            step={0.05}
            onValueChange={([v]) => onSettingsChange({ reverbMix: v })}
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-[10px] uppercase tracking-wider text-foreground/50">Compress</label>
            <span className="text-[10px] font-sans text-foreground/50">{settings.compressorThreshold}dB</span>
          </div>
          <Slider
            value={[settings.compressorThreshold]}
            min={-50}
            max={0}
            step={1}
            onValueChange={([v]) => onSettingsChange({ compressorThreshold: v })}
          />
        </div>
      </div>

      {/* FPS counter */}
      <div className="mt-4 pt-3 border-t border-foreground/10">
        <div className="flex items-center gap-2 text-[10px] font-sans text-foreground/40">
          <Volume2 className="h-3 w-3" />
          <span>FPS: {state.fps}</span>
        </div>
      </div>
    </div>
  );
}
