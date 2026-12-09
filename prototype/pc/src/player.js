import { useCallback, useEffect, useRef, useState } from 'react';
import { dailyIds, makeAudio, read, save, songById } from './music';

export function usePlayer(onStarted, report) {
  const audio = useRef(null);
  const source = useRef(null);
  const activeId = useRef('rainbow');
  const [id, setId] = useState('rainbow');
  const [queue, setQueue] = useState(dailyIds);
  const [position, setPosition] = useState(72);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(() => read('volume', 0.65));
  const [mode, setMode] = useState('list');
  const song = songById[id];

  useEffect(() => {
    const player = audio.current;
    const initial = makeAudio(songById.rainbow);
    source.current = initial;
    player.src = initial;
    player.currentTime = 72;
    return () => {
      player.pause();
      URL.revokeObjectURL(source.current);
      player.removeAttribute('src');
    };
  }, []);

  useEffect(() => {
    audio.current.volume = volume;
    save('volume', volume);
  }, [volume]);

  const start = useCallback(() => {
    audio.current.play().catch(error => {
      if (error.name !== 'AbortError') report('暂时无法播放，请再试一次');
    });
  }, [report]);

  const play = useCallback((next, list) => {
    if (list?.length) setQueue([...new Set(list)]);
    if (next !== activeId.current) {
      const player = audio.current;
      const previous = source.current;
      const url = makeAudio(songById[next]);
      source.current = url;
      activeId.current = next;
      player.src = url;
      if (previous) URL.revokeObjectURL(previous);
      setPosition(0);
      setId(next);
    }
    start();
  }, [start]);

  const toggle = useCallback(() => {
    if (audio.current.paused) start();
    else audio.current.pause();
  }, [start]);

  const skip = useCallback(direction => {
    if (!queue.length) return;
    const at = queue.indexOf(activeId.current);
    const next = at < 0 ? 0 : (at + direction + queue.length) % queue.length;
    play(queue[next]);
  }, [queue, play]);

  const seek = useCallback(value => {
    const target = Math.max(0, Math.min(songById[activeId.current].seconds, Number(value)));
    audio.current.currentTime = target;
    setPosition(target);
  }, []);

  function ended() {
    if (mode === 'one') {
      seek(0);
      start();
    } else {
      const next = queue.indexOf(activeId.current) + 1;
      if (mode === 'list' || next < queue.length) skip(1);
      else setPlaying(false);
    }
  }

  useEffect(() => {
    if (!('mediaSession' in navigator) || !('MediaMetadata' in window)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title, artist: song.artist, album: song.album, artwork: [{ src: song.cover }],
    });
    const actions = {
      play: start, pause: () => audio.current.pause(),
      previoustrack: () => skip(-1), nexttrack: () => skip(1),
      seekto: event => seek(event.seekTime),
    };
    for (const [name, handler] of Object.entries(actions)) {
      try { navigator.mediaSession.setActionHandler(name, handler); }
      catch { /* Some browsers expose a subset of actions. */ }
    }
    return () => {
      for (const name of Object.keys(actions)) {
        try { navigator.mediaSession.setActionHandler(name, null); }
        catch { /* Match the supported action subset. */ }
      }
    };
  }, [song, start, skip, seek]);

  return {
    audio, song, queue, position, playing, volume, mode,
    play, toggle, skip, seek, setVolume,
    cycle: () => setMode(value => ({ list: 'one', one: 'off', off: 'list' })[value]),
    events: {
      onTimeUpdate: () => setPosition(audio.current.currentTime),
      onPlaying: () => { setPlaying(true); onStarted(activeId.current); },
      onPause: () => setPlaying(false),
      onEnded: ended,
    },
  };
}

export function useWindowMode() {
  const [installed, setInstalled] = useState(false);
  const [geometry, setGeometry] = useState(null);
  const [prompt, setPrompt] = useState(null);
  useEffect(() => {
    const display = matchMedia('(display-mode: standalone)');
    const windowOverlay = navigator.windowControlsOverlay;
    const update = () => {
      setInstalled(display.matches || !!windowOverlay?.visible);
      if (!windowOverlay?.visible) { setGeometry(null); return; }
      const rect = windowOverlay.getTitlebarAreaRect();
      setGeometry({ left: rect.x, top: rect.y, width: rect.width, height: rect.height, right: Math.max(0, window.innerWidth - rect.right) });
    };
    const promptAvailable = event => { event.preventDefault(); setPrompt(event); };
    const installedApp = () => { setPrompt(null); update(); };
    update();
    display.addEventListener('change', update);
    windowOverlay?.addEventListener('geometrychange', update);
    window.addEventListener('resize', update);
    window.addEventListener('beforeinstallprompt', promptAvailable);
    window.addEventListener('appinstalled', installedApp);
    return () => {
      display.removeEventListener('change', update);
      windowOverlay?.removeEventListener('geometrychange', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('beforeinstallprompt', promptAvailable);
      window.removeEventListener('appinstalled', installedApp);
    };
  }, []);
  return {
    installed, geometry,
    install: async () => {
      if (!prompt) return false;
      await prompt.prompt();
      setPrompt(null);
      return true;
    },
  };
}
