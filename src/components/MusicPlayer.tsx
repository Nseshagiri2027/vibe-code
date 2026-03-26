import React, { useState, useEffect, useRef } from 'react';

const TRACKS = [
  { id: 1, title: 'DATA_STREAM_01.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEURAL_LINK_02.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'VOID_NOISE_03.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch((e) => console.error("AUDIO_ERR:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  return (
    <div className="w-full max-w-md mx-auto bg-black border-2 border-fuchsia-500 p-6 mt-6">
      <audio ref={audioRef} src={currentTrack.url} onEnded={() => {
        setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
        setIsPlaying(true);
      }} preload="auto" />
      
      <div className="flex flex-col items-center space-y-8">
        <div className="text-center space-y-2 w-full border-b-2 border-cyan-500 pb-4">
          <h3 className="text-fuchsia-500 font-mono text-xs uppercase animate-pulse">
            {'>'} AUDIO_OUTPUT_ACTIVE
          </h3>
          <p className="text-cyan-400 font-mono text-sm truncate w-full bg-cyan-900/30 p-2 border border-cyan-500">
            {currentTrack.title}
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4 w-full">
          <button
            onClick={() => {
              setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
              setIsPlaying(true);
            }}
            className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black font-mono text-xs px-3 py-2 transition-colors"
          >
            [PREV]
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="border-2 border-fuchsia-500 bg-fuchsia-500 text-black hover:bg-black hover:text-fuchsia-500 font-mono text-sm px-6 py-3 transition-colors"
          >
            {isPlaying ? '[PAUSE]' : '[PLAY]'}
          </button>
          
          <button
            onClick={() => {
              setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
              setIsPlaying(true);
            }}
            className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black font-mono text-xs px-3 py-2 transition-colors"
          >
            [NEXT]
          </button>
        </div>

        <div className="flex flex-col space-y-2 w-full pt-4 border-t-2 border-cyan-500">
          <div className="flex justify-between text-xs font-mono text-fuchsia-500">
            <span>VOL_MIN</span>
            <span>VOL_MAX</span>
          </div>
          <input
            type="range" min="0" max="1" step="0.01" value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-black border border-cyan-500 appearance-none cursor-pointer accent-fuchsia-500"
          />
        </div>
      </div>
    </div>
  );
}
