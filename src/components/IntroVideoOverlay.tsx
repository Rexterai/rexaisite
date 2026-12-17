import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { assetUrl } from '../utils/urls';

interface IntroVideoOverlayProps {
  onEnter: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function IntroVideoOverlay({ onEnter }: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const enterBtnRef = useRef<HTMLButtonElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Keep audio off (no autoplay audio).
    video.muted = true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    enterBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onEnter]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setCurrentTime(video.currentTime);
    setProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <div
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-dialog-title"
    >
      <div className="intro-video-stage">
        <video
          ref={videoRef}
          className="intro-video"
          src={assetUrl('assets/rex-intro.mp4')}
          muted
          playsInline
          preload="auto"
          aria-label="rex.ai official introduction video"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />
      </div>

      <div className="intro-topbar">
        <div className="intro-brand">
          <img src={assetUrl('assets/rex-logo.jpg')} alt="rex.ai logo" width={36} height={36} />
          <span id="intro-dialog-title">rex.ai</span>
        </div>

        <button type="button" className="btn btn-ghost btn-sm" onClick={onEnter}>
          Skip Intro
        </button>
      </div>

      <div className="intro-bottom-dock">
        <div className="intro-controls-bar">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <div className="intro-progress-wrap">
            <div className="intro-progress-track" aria-hidden="true">
              <div className="intro-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="intro-time">
              {formatSeconds(currentTime)} / {formatSeconds(duration)}
            </span>
          </div>

          <button
            ref={enterBtnRef}
            type="button"
            className="btn btn-primary"
            onClick={onEnter}
          >
            <span>Enter rex.ai</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
