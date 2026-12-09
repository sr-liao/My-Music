import { useEffect, useRef } from 'react';
import {
  ArrowsIn, ArrowsOut, CaretDown, CaretUp, Heart, ListBullets, MicrophoneStage,
  Pause, Play, Repeat, RepeatOnce, SkipBack, SkipForward, SpeakerHigh, SpeakerSlash,
  X, DotsThree, MusicNotes, Waveform,
} from '@phosphor-icons/react';
import { clock, lyrics, media, songById } from './music';

export function IconButton({ icon: Icon, label, active, className = '', size = 20, weight, ...props }) {
  return <button type="button" className={'icon-button ' + className} title={label} aria-label={label}
    data-active={active || undefined} {...props}><Icon size={size} weight={weight} aria-hidden="true" /></button>;
}

export function Slider({ label, value, max, change, step = 1, className = '' }) {
  return <input aria-label={label} className={'slider ' + className} type="range" min="0" max={max} step={step}
    value={Math.min(value, max)} onChange={event => change(Number(event.target.value))}
    style={{ '--progress': (100 * value / (max || 1)) + '%' }} />;
}

function ControlDeck({ player }) {
  const paused = !player.playing;
  const loop = { list: '列表循环', one: '单曲循环', off: '顺序播放' }[player.mode];
  return <div className="deck">
    <div className="transport">
      <IconButton icon={player.mode === 'one' ? RepeatOnce : Repeat} label={loop + '，点击切换'}
        active={player.mode === 'one'} onClick={player.cycle} size={17} />
      <IconButton icon={SkipBack} label="上一首" weight="fill" onClick={() => player.skip(-1)} size={19} />
      <IconButton icon={paused ? Play : Pause} label={paused ? '播放' : '暂停'}
        weight="fill" className="accent-play" onClick={player.toggle} size={19} />
      <IconButton icon={SkipForward} label="下一首" weight="fill" onClick={() => player.skip(1)} size={19} />
      <span className="deck-balance" aria-hidden="true" />
    </div>
    <div className="timeline">
      <time>{clock(player.position)}</time>
      <Slider label="播放进度" value={player.position} max={player.song.seconds} change={player.seek} />
      <time>{clock(player.song.seconds)}</time>
    </div>
  </div>;
}

function Extras({ player, onLyrics, queueOpen, toggleQueue }) {
  return <div className="extras">
    <div className="volume">
      <IconButton icon={player.volume ? SpeakerHigh : SpeakerSlash} label={player.volume ? '静音' : '取消静音'}
        size={18} onClick={() => player.setVolume(player.volume ? 0 : 0.65)} />
      <Slider label="音量" value={player.volume} max={1} step={0.01} change={player.setVolume} />
    </div>
    {onLyrics && <IconButton icon={MicrophoneStage} label="打开歌词" onClick={onLyrics} size={19} />}
    <IconButton icon={ListBullets} label="播放队列" aria-expanded={queueOpen} active={queueOpen} onClick={toggleQueue} size={21} />
  </div>;
}

export function MiniPlayer({ player, playerCard, expand, favorite, toggleFavorite, trackMenu, queueOpen, toggleQueue }) {
  const song = player.song;
  return <footer className="player-card" ref={playerCard} aria-label="迷你播放器">
    <div className="mini-track">
      <button className="mini-art" type="button" onClick={expand} aria-label="展开播放器" title="展开播放器">
        <img src={song.cover} alt="" /><span><CaretUp size={24} weight="bold" /></span>
      </button>
      <div className="mini-details">
        <button className="mini-name" title="展开播放器" onClick={expand}>{song.title} <span>· {song.artist}</span></button>
        <div className="mini-actions">
          <IconButton icon={Heart} label={favorite ? '取消收藏' : '收藏当前歌曲'} weight={favorite ? 'fill' : 'regular'}
            className="heart" active={favorite} onClick={() => toggleFavorite(song.id)} size={16} />
          <IconButton icon={DotsThree} label="当前歌曲更多操作" onClick={() => trackMenu(song.id)} size={20} />
        </div>
      </div>
    </div>
    <ControlDeck player={player} />
    <Extras player={player} onLyrics={expand} queueOpen={queueOpen} toggleQueue={toggleQueue} />
  </footer>;
}

export function ImmersivePlayer({ player, sectionRef, closing, fullscreen, collapse, toggleFull, canFull, stageStyle,
  favorite, toggleFavorite, queueOpen, toggleQueue, children }) {
  const { song, position } = player;
  const line = Math.min(lyrics.length - 1, Math.floor(position / (song.seconds / lyrics.length)));
  const currentLine = useRef(null);
  const lyricPanel = useRef(null);

  useEffect(() => {
    if (!lyricPanel.current || !currentLine.current) return;
    lyricPanel.current.scrollTo({
      top: currentLine.current.offsetTop - lyricPanel.current.clientHeight * 0.45,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [line, song.id]);

  return <section ref={sectionRef} className={'immersive ' + (closing ? 'closing' : '')}
    aria-label="沉浸播放器" data-fullscreen={fullscreen} style={{ ...stageStyle, '--album-tone': song.tone, '--album-tint': song.tint }}>
    <img className="immersive-backdrop" src={song.id === 'rainbow' ? media('rainbow-feature.webp') : song.cover} alt="" />
    <div className="immersive-toolbar">
      <IconButton icon={CaretDown} label="收起播放器" onClick={collapse} />
      <IconButton icon={fullscreen ? ArrowsIn : ArrowsOut} label={fullscreen ? '退出全屏' : canFull ? '进入全屏' : '当前浏览器无法全屏'}
        onClick={toggleFull} disabled={!canFull && !fullscreen} />
    </div>
    <div className="immersive-center">
      <div className="immersive-track">
        <img className="immersive-cover" src={song.id === 'rainbow' ? media('rainbow-feature.webp') : song.cover} alt={song.title + '封面'} />
        <div className="immersive-meta">
          <div><h1>{song.title}</h1><p>{song.artist} <span>·</span> {song.album}</p></div>
          <IconButton icon={Heart} label={favorite ? '取消收藏' : '收藏当前歌曲'}
            weight={favorite ? 'fill' : 'regular'} className="heart" active={favorite} onClick={() => toggleFavorite(song.id)} />
        </div>
      </div>
      <div className="lyrics" ref={lyricPanel} aria-label="演示歌词">
        {lyrics.map((text, index) => <button type="button" key={text} ref={line === index ? currentLine : null}
          className="lyric" aria-current={line === index ? 'true' : undefined}
          onClick={() => player.seek(index * song.seconds / lyrics.length)}>{text}</button>)}
      </div>
    </div>
    <footer className="immersive-footer">
      <div className="lyric-label"><Waveform size={18} /> 演示歌词</div>
      <ControlDeck player={player} />
      <Extras player={player} queueOpen={queueOpen} toggleQueue={toggleQueue} />
    </footer>
    {children}
  </section>;
}

export function QueuePanel({ player, close }) {
  return <aside className="queue-panel" aria-label="播放队列">
    <div className="panel-heading"><div><h2>播放队列</h2><p>{player.queue.length} 首歌曲</p></div>
      <IconButton icon={X} label="关闭播放队列" onClick={close} /></div>
    <div className="queue-items">
      {player.queue.map((id, index) => {
        const song = songById[id];
        return <button className="queue-item" key={id} aria-current={id === player.song.id ? 'true' : undefined}
          onClick={() => player.play(id)}>
          {id === player.song.id ? <MusicNotes size={15} /> : <span>{index + 1}</span>}
          <img src={song.cover} alt="" /><span><strong>{song.title}</strong><small>{song.artist}</small></span>
          <time>{clock(song.seconds)}</time>
        </button>;
      })}
    </div>
  </aside>;
}
