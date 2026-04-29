import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicPlayer({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [muted, setMuted] = useState(false);

  // Auto-attempt play on mount (browsers block until user gesture)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = true;

    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    };

    // Try after first user interaction
    const onInteract = () => {
      tryPlay();
      window.removeEventListener("click", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };

    window.addEventListener("click", onInteract);
    window.addEventListener("keydown", onInteract);
    window.addEventListener("scroll", onInteract);

    return () => {
      window.removeEventListener("click", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };
    const onLoaded = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoaded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoaded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    setMuted(!muted);
  };

  const handleVolume = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    audio.currentTime = pct * duration;
  };

  const fmt = (s) => {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" loop />

      {/* Floating player */}
      <motion.div
        style={{
          position: "fixed",
          bottom: "32px",
          right: "32px",
          zIndex: 8000,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "8px",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        {/* Expanded panel */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              style={{
                background: "rgba(10,10,10,0.97)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
                padding: "20px",
                width: "260px",
                boxShadow: "0 0 40px rgba(204,0,0,0.15)",
              }}
            >
              {/* Track info */}
              <div style={{ marginBottom: "16px" }}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "0.9rem", letterSpacing: "0.15em",
                  color: "var(--white)", marginBottom: "2px",
                }}>
                  OTB4L — ORIGINAL TRACK
                </div>
                <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "var(--dim)" }}>
                  {playing ? "▶ NOW PLAYING" : "⏸ PAUSED"}
                </div>
              </div>

              {/* Waveform bars (visual only) */}
              <div style={{ display: "flex", alignItems: "center", gap: "2px", height: "24px", marginBottom: "12px" }}>
                {Array.from({ length: 28 }).map((_, i) => (
                  <motion.div
                    key={i}
                    style={{
                      flex: 1,
                      background: i / 28 < progress / 100 ? "var(--red)" : "rgba(255,255,255,0.1)",
                      borderRadius: "1px",
                    }}
                    animate={playing ? {
                      height: [`${Math.random() * 60 + 20}%`, `${Math.random() * 60 + 20}%`],
                    } : { height: "30%" }}
                    transition={playing ? {
                      duration: 0.4 + Math.random() * 0.4,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: i * 0.03,
                    } : {}}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div
                onClick={handleSeek}
                style={{
                  width: "100%", height: "3px",
                  background: "rgba(255,255,255,0.1)",
                  cursor: "none", marginBottom: "6px",
                  position: "relative",
                }}
              >
                <div style={{
                  width: progress + "%", height: "100%",
                  background: "var(--red)", transition: "width 0.3s linear",
                }} />
              </div>

              {/* Time */}
              <div style={{
                display: "flex", justifyContent: "space-between",
                fontSize: "0.6rem", color: "var(--dim)",
                letterSpacing: "0.1em", marginBottom: "16px",
              }}>
                <span>{fmt(currentTime)}</span>
                <span>{fmt(duration)}</span>
              </div>

              {/* Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button
                  onClick={toggleMute}
                  style={{
                    background: "none", border: "none",
                    color: muted ? "var(--dim)" : "var(--white)",
                    fontSize: "0.9rem", cursor: "none",
                    transition: "color 0.2s",
                  }}
                >
                  {muted ? "🔇" : "🔊"}
                </button>

                <input
                  type="range" min="0" max="1" step="0.01"
                  value={volume}
                  onChange={handleVolume}
                  style={{
                    flex: 1, height: "2px",
                    accentColor: "var(--red)",
                    cursor: "none",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main pill button */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Expand toggle */}
          <motion.button
            onClick={() => setExpanded((v) => !v)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: "rgba(10,10,10,0.9)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "var(--dim)",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "0.65rem", letterSpacing: "0.2em",
              padding: "8px 14px", cursor: "none",
              backdropFilter: "blur(10px)",
              transition: "color 0.2s",
            }}
          >
            {expanded ? "CLOSE" : "OTB4L RADIO"}
          </motion.button>

          {/* Play/pause button */}
          <motion.button
            onClick={togglePlay}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: "44px", height: "44px",
              borderRadius: "50%",
              background: playing ? "var(--red)" : "rgba(10,10,10,0.9)",
              border: playing ? "none" : "1px solid var(--red)",
              color: "var(--white)",
              fontSize: "1rem", cursor: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              backdropFilter: "blur(10px)",
              boxShadow: playing ? "0 0 20px rgba(204,0,0,0.5)" : "none",
              transition: "all 0.2s",
            }}
          >
            {playing ? "⏸" : "▶"}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
