import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowClockwise, ArrowDown, ArrowLeft, ArrowRight, ArrowUp,
  CaretDown, CaretLeft, CaretRight, ChartBar, Check, ClockCounterClockwise, Compass, Disc, DotsThree,
  GearSix, Heart, List, MagnifyingGlass, Monitor, Moon, MusicNotes, Plus, Play,
  Queue, SignOut, Sparkle, Sun, UserCircle, UsersThree, X,
} from '@phosphor-icons/react';
import { IconButton, ImmersivePlayer, MiniPlayer, QueuePanel } from './Player.jsx';
import { artists, clock, dailyIds, demoLibrary, emptyLibrary, matches, media, mixes, read, save, sharedIds, songById } from './music';
import { usePlayer, useWindowMode } from './player.js';

const shortcuts = [
  ['home', '发现音乐', Compass], ['daily', '每日推荐', Sparkle],
  ['artists', '歌手', UsersThree], ['charts', '排行榜', ChartBar],
];
const personal = [
  ['library', '曲库', Disc], ['favorites', '我的收藏', Heart], ['history', '最近播放', ClockCounterClockwise],
];
const themes = [['system', '跟随系统', Monitor], ['light', '浅色', Sun], ['dark', '深色', Moon]];
const colors = matchMedia('(prefers-color-scheme: dark)');
const compactWindow = matchMedia('(max-width: 999px) and (min-width: 696px)');
const defaultProfile = { name: '音乐旅人', key: 'demo' };
const chartIds = ['love', 'rainbow', 'galaxy', 'nocturne', 'shore', 'city'];
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Popover({ dialog, title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const modal = ref.current;
    if (dialog && !modal.open) modal.showModal();
    if (!dialog && modal.open) modal.close();
  }, [dialog]);
  return <dialog ref={ref} className="dialog" aria-labelledby="dialog-title"
    onCancel={event => { event.preventDefault(); close(); }} onClick={event => {
      if (event.target === ref.current) {
        const bounds = ref.current.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
      }
    }}>
    {dialog && <><div className="panel-heading"><h2 id="dialog-title">{title}</h2><IconButton icon={X} label="关闭对话框" onClick={close} /></div>{children}</>}
  </dialog>;
}

function TrackList({ ids, player, favorites, onPlay, onFavorite, onMenu, compact = false, rank = false, playlist, move }) {
  if (!ids.length) return <div className="empty"><MusicNotes size={29} /><strong>这里还没有歌曲</strong><p>找一首喜欢的歌，随时回来听。</p></div>;
  return <div className={compact ? 'track-table track-compact' : 'track-table'} aria-label="歌曲列表">
    {!compact && <div className="track-labels"><span>{rank ? '排名' : '#'}</span><span>歌曲</span><span>专辑</span><span>时长</span><span /></div>}
    {ids.map((id, index) => {
      const song = songById[id];
      const current = player.song.id === id;
      return <div className="track-row" key={id} data-current={current || undefined}>
        {!compact && <span className="track-number">{current && player.playing ? <MusicNotes size={16}/> : String(index + 1).padStart(2, '0')}</span>}
        <button type="button" className="track-main" aria-label={'播放 ' + song.title} onClick={() => onPlay(id, ids)}>
          <span className="row-cover"><img src={song.cover} alt="" /><span><Play size={18} weight="fill" /></span></span>
          <span className="track-text"><strong>{song.title}</strong><small>{song.artist}</small></span>
        </button>
        {!compact && <span className="track-album">{song.album}</span>}
        <time className="track-time">{clock(song.seconds)}</time>
        <div className="track-actions">
          <IconButton icon={Heart} label={(favorites.includes(id) ? '取消收藏 ' : '收藏 ') + song.title}
            active={favorites.includes(id)} className="heart" weight={favorites.includes(id) ? 'fill' : 'regular'}
            onClick={() => onFavorite(id)} size={17} />
          {playlist && <>
            <IconButton icon={ArrowUp} label={'上移 ' + song.title} onClick={() => move(index, -1)} disabled={index === 0} size={16} />
            <IconButton icon={ArrowDown} label={'下移 ' + song.title} onClick={() => move(index, 1)} disabled={index === ids.length - 1} size={16} />
          </>}
          <IconButton icon={DotsThree} label={song.title + '更多操作'} onClick={() => onMenu(id)} size={21} />
        </div>
      </div>;
    })}
  </div>;
}

function PageTitle({ name, description, children }) {
  return <header className="page-heading"><div><h1>{name}</h1>{description && <p>{description}</p>}</div>{children}</header>;
}

function InstallIcon({ size = 20, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M7 5H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M12 18v3m-4 0h8" />
    <path d="M12 3v10m-3.5-3.5L12 13l3.5-3.5" />
  </svg>;
}

function Appearance({ preference, onTheme, installed, install }) {
  return <>
    <PageTitle name="设置" />
    <section className="settings-block">
      <h2>外观</h2>
      <div className="theme-choices">{themes.map(([value, label, Icon]) =>
        <button className="theme-option" key={value} aria-pressed={preference === value} onClick={() => onTheme(value)}>
          <Icon size={24} /><span>{label}</span>{preference === value && <Check size={17} weight="bold" />}
        </button>)}</div>
    </section>
    <section className="settings-block">
      <h2>桌面应用</h2>
      <div className="settings-row"><div><strong>{installed ? '已在桌面应用中打开' : '添加到桌面'}</strong>
        <p>{installed ? '使用系统窗口控件管理 My Music。' : '从桌面或程序坞快速打开 My Music。'}</p></div>
        {!installed && <button className="button" onClick={install}><InstallIcon size={17} /> 安装应用</button>}</div>
    </section>
  </>;
}

export function App() {
  const [preference, setPreference] = useState(() => {
    const stored = read('appearance', 'system');
    return themes.some(([value]) => value === stored) ? stored : 'system';
  });
  const [systemDark, setSystemDark] = useState(colors.matches);
  const theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;
  const windowMode = useWindowMode();
  const [profile, setProfile] = useState(() => read('profile', defaultProfile));
  const profileKey = profile?.key || 'guest';
  const [library, setLibrary] = useState(() => read('library:' + profileKey, profileKey === 'demo' ? demoLibrary : emptyLibrary));
  const [catalog, setCatalog] = useState(() => read('catalog', sharedIds));
  const [routeTrail, setRouteTrail] = useState({ views: ['home'], index: 0 });
  const route = routeTrail.views[routeTrail.index];
  const [query, setQuery] = useState('');
  const [enhanced, setEnhanced] = useState('idle');
  const [importState, setImportState] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [queueOpen, setQueueOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [compactByWidth, setCompactByWidth] = useState(compactWindow.matches);
  const [sidebarOverride, setSidebarOverride] = useState(null);
  const sidebarCollapsed = sidebarOverride ?? compactByWidth;
  const [notice, setNotice] = useState('');
  const [immersion, setImmersion] = useState('mini');
  const [fullscreen, setFullscreen] = useState(false);
  const [stageStyle, setStageStyle] = useState({});
  const [idle, setIdle] = useState(false);
  const scrollArea = useRef(null);
  const scrollPositions = useRef({});
  const searchField = useRef(null);
  const mobileMenu = useRef(null);
  const miniCard = useRef(null);
  const stage = useRef(null);
  const expandFrom = useRef(null);
  const fullscreenCollapse = useRef(false);
  const noticeTimer = useRef();
  const searchTimer = useRef();
  const importTimer = useRef();
  const collapseTimer = useRef();
  const idleTimer = useRef();
  useEffect(() => {
    const update = () => setCompactByWidth(compactWindow.matches);
    compactWindow.addEventListener('change', update);
    update();
    return () => compactWindow.removeEventListener('change', update);
  }, []);

  const notify = useCallback(message => {
    setNotice(message);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(''), 3300);
  }, []);
  const rememberPlay = useCallback(id => {
    setLibrary(current => current.history[0] === id ? current :
      ({ ...current, history: [id, ...current.history.filter(item => item !== id)] }));
  }, []);
  const player = usePlayer(rememberPlay, notify);
  const immersive = immersion !== 'mini';
  const activePlaylist = route.startsWith('playlist:') ? library.playlists.find(item => item.id === route.slice(9)) : null;
  const activeArtist = route.startsWith('artist:') ? artists(catalog).find(item => item.name === route.slice(7)) : null;
  const activeMix = route.startsWith('mix:') ? mixes[route.slice(4)] : null;

  useEffect(() => {
    const update = event => setSystemDark(event.matches);
    colors.addEventListener('change', update);
    return () => colors.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#101312' : '#f3f5f5';
    save('appearance', preference);
  }, [theme, preference]);
  useEffect(() => save('profile', profile), [profile]);
  useEffect(() => save('library:' + profileKey, library), [profileKey, library]);
  useEffect(() => save('catalog', catalog), [catalog]);
  useEffect(() => {
    if (scrollArea.current) scrollArea.current.scrollTop = scrollPositions.current[route] || 0;
  }, [route]);
  useEffect(() => () => {
    [noticeTimer, searchTimer, importTimer, collapseTimer, idleTimer].forEach(timer => clearTimeout(timer.current));
  }, []);

  function select(next) {
    scrollPositions.current[route] = scrollArea.current?.scrollTop || 0;
    setDrawer(false);
    if (!profile && !['home', 'settings', 'search'].includes(next)) {
      setDialog({ type: 'auth', register: false });
      return;
    }
    if (route === next) return;
    setRouteTrail(({ views, index }) => ({ views: [...views.slice(0, index + 1), next], index: index + 1 }));
  }

  function traverse(direction) {
    if (routeTrail.index + direction < 0 || routeTrail.index + direction >= routeTrail.views.length) return;
    scrollPositions.current[route] = scrollArea.current?.scrollTop || 0;
    setRouteTrail(value => ({ ...value, index: value.index + direction }));
  }

  function setSearch(value) {
    clearTimeout(searchTimer.current);
    setQuery(value);
    setEnhanced('idle');
    if (value.trim()) select('search');
    else if (route === 'search') traverse(-1);
  }

  function enhance() {
    if (!query.trim()) return searchField.current?.focus();
    setEnhanced('pending');
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => setEnhanced('ready'), 450);
  }

  function favorite(id) {
    if (!profile) { setDialog({ type: 'auth', register: false }); return; }
    if (!catalog.includes(id)) { notify('歌曲入库后即可收藏'); return; }
    const exists = library.favorites.includes(id);
    setLibrary(current => ({ ...current, favorites: exists ? current.favorites.filter(value => value !== id) : [...current.favorites, id] }));
    notify(exists ? '已取消收藏' : '已添加到我的收藏');
  }

  function importSong(fail = false) {
    if (!profile) { setDialog({ type: 'auth', register: false }); return; }
    setDialog(null);
    player.play('letters', ['letters', ...dailyIds]);
    setImportState('pending');
    clearTimeout(importTimer.current);
    importTimer.current = setTimeout(() => {
      if (fail) setImportState('failed');
      else {
        setCatalog(current => current.includes('letters') ? current : [...current, 'letters']);
        setImportState('saved');
      }
    }, 2300);
  }

  function switchProfile(next) {
    const key = next?.key || 'guest';
    setProfile(next);
    setLibrary(read('library:' + key, key === 'demo' ? demoLibrary : emptyLibrary));
    player.audio.current.pause();
    setQueueOpen(false);
    select('home');
    setDialog(next ? null : { type: 'auth', register: false });
  }

  function openPlaylistForm(playlist) {
    if (!profile) { setDialog({ type: 'auth', register: false }); return; }
    setDialog({ type: 'playlist', playlist });
  }

  function savePlaylist(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name').trim();
    if (!name) { notify('请输入歌单名称'); return; }
    const id = dialog.playlist?.id || globalThis.crypto.randomUUID?.() || 'playlist-' + Date.now();
    setLibrary(current => ({
      ...current,
      playlists: dialog.playlist ? current.playlists.map(item => item.id === id ? { ...item, name } : item)
        : [...current.playlists, { id, name, songs: [] }],
    }));
    setDialog(null);
    select('playlist:' + id);
  }

  function updatePlaylist(id, update) {
    setLibrary(current => ({
      ...current,
      playlists: current.playlists.map(item => item.id === id ? { ...item, songs: update(item.songs) } : item),
    }));
  }

  function reorder(index, direction) {
    updatePlaylist(activePlaylist.id, ids => {
      const next = [...ids];
      [next[index], next[index + direction]] = [next[index + direction], next[index]];
      return next;
    });
  }

  async function install() {
    try {
      if (!await windowMode.install()) setDialog({ type: 'install' });
    } catch { setDialog({ type: 'install' }); }
  }

  function measureCard() {
    const box = miniCard.current?.getBoundingClientRect();
    if (!box) return;
    setStageStyle({
      '--mini-top': box.top + 'px', '--mini-left': box.left + 'px',
      '--mini-right': Math.max(0, window.innerWidth - box.right) + 'px',
      '--mini-bottom': Math.max(0, window.innerHeight - box.bottom) + 'px',
    });
  }

  function expand(event) {
    if (immersive) return;
    expandFrom.current = event?.currentTarget;
    measureCard();
    setQueueOpen(false);
    setImmersion('open');
    requestAnimationFrame(() => stage.current?.querySelector('button')?.focus({ preventScroll: true }));
  }

  const endImmersion = useCallback(() => {
    setQueueOpen(false);
    setImmersion('mini');
    requestAnimationFrame(() => expandFrom.current?.focus({ preventScroll: true }));
  }, []);

  const animateCollapse = useCallback(() => {
    if (reduceMotion()) endImmersion();
    else {
      setImmersion('closing');
      clearTimeout(collapseTimer.current);
      collapseTimer.current = setTimeout(endImmersion, 390);
    }
  }, [endImmersion]);

  const collapse = useCallback(async () => {
    setQueueOpen(false);
    if (document.fullscreenElement) {
      fullscreenCollapse.current = true;
      try { await document.exitFullscreen(); }
      catch { fullscreenCollapse.current = false; notify('暂时无法退出全屏，请按 Esc'); }
      return;
    }
    measureCard();
    animateCollapse();
  }, [animateCollapse, notify]);

  async function toggleFull() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.current.requestFullscreen();
    } catch { notify('当前窗口无法进入全屏'); }
  }

  useEffect(() => {
    const changed = () => {
      const isFull = document.fullscreenElement === stage.current && !!stage.current;
      setFullscreen(isFull);
      if (!isFull && fullscreenCollapse.current) {
        fullscreenCollapse.current = false;
        requestAnimationFrame(() => { measureCard(); animateCollapse(); });
      }
    };
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, [animateCollapse]);

  const wake = useCallback(() => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    if (fullscreen && !queueOpen) idleTimer.current = setTimeout(() => setIdle(true), 3000);
  }, [fullscreen, queueOpen]);
  useEffect(() => { wake(); return () => clearTimeout(idleTimer.current); }, [wake]);

  useEffect(() => {
    const handleKey = event => {
      if (event.isComposing || event.defaultPrevented || dialog) return;
      if (event.key === 'Escape') {
        if (document.fullscreenElement) return;
        if (queueOpen) { event.preventDefault(); setQueueOpen(false); }
        else if (immersion === 'open') { event.preventDefault(); collapse(); }
        else if (drawer) { event.preventDefault(); setDrawer(false); }
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !immersive) {
        event.preventDefault();
        searchField.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [dialog, queueOpen, immersion, drawer, immersive, collapse]);

  const trackMenu = id => {
    if (!profile) { setDialog({ type: 'auth', register: false }); return; }
    if (!catalog.includes(id)) { notify('歌曲入库后即可添加到歌单'); return; }
    setDialog({ type: 'track', id, from: activePlaylist?.id });
  };
  const requireProfile = action => (...args) => {
    if (profile) action(...args);
    else setDialog({ type: 'auth', register: false });
  };
  const playSong = requireProfile(player.play);
  const controls = { ...player, play: playSong, toggle: requireProfile(player.toggle), skip: requireProfile(player.skip) };
  const listProps = { player, favorites: library.favorites, onPlay: playSong, onFavorite: favorite, onMenu: trackMenu };
  const queryResults = catalog.filter(id => matches(songById[id], query));
  const externalMatch = !catalog.includes('letters') && matches(songById.letters, query);
  const layout = windowMode.geometry;
  const safeStyle = layout ? {
    '--title-bottom': (layout.top + layout.height) + 'px',
    '--native-left': layout.left + 'px', '--native-top': layout.top + 'px', '--drag-height': layout.height + 'px',
    '--drag-width': layout.width + 'px', '--native-right': layout.right + 'px',
  } : {};
  const queueToggle = () => setQueueOpen(value => !value);
  const playAll = (ids, label = '播放全部') => ids.length > 0 &&
    <button className="button green" onClick={() => playSong(ids[0], ids)}><Play size={15} weight="fill" /> {label}</button>;

  function home() {
    return <>
      <PageTitle name="发现音乐" />
      <section className="featured-region" aria-label="精选推荐">
        <div className="featured">
          <article className="featured-hero">
            <img src={media('nocturne.webp')} alt="" className="hero-image" />
            <div className="hero-copy">
              <span>为你推荐</span>
              <h2>夜色留声</h2>
              <p>给夜晚留一点声音</p>
              <div className="hero-actions">
                {playAll(mixes.night.songs, '播放歌单')}
                <button type="button" className="hero-link" onClick={() => select('mix:night')}>查看歌单 <CaretRight size={14} /></button>
              </div>
            </div>
          </article>
          <button className="tile tile-warm" onClick={() => select('mix:coast')}>
            <img src={media('rainbow-feature.webp')} alt="" /><span className="tile-caption"><strong>海风慢拍</strong><small>3 首歌曲</small></span>
            <span className="tile-arrow"><ArrowRight size={17} /></span>
          </button>
          <button className="tile tile-favorite" onClick={() => select('favorites')}>
            <img src={media('love.webp')} alt="" /><span className="tile-caption"><strong>我的收藏</strong><small>{library.favorites.length} 首歌曲</small></span>
            <span className="tile-arrow"><Heart size={17} /></span>
          </button>
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading"><h2>猜你喜欢</h2><button className="quiet-button" onClick={() => select('daily')}>更多 <CaretRight size={15}/></button></div>
        <TrackList {...listProps} ids={dailyIds} compact/>
      </section>
      <section className="home-section">
        <div className="section-heading"><h2>最近播放</h2><button className="quiet-button" onClick={() => select('history')}>全部 <CaretRight size={15}/></button></div>
        <TrackList {...listProps} ids={library.history.slice(0, 4)} compact />
      </section>
    </>;
  }

  function page() {
    if (route === 'home') return home();
    if (route === 'settings') return <Appearance {...{ preference }} onTheme={setPreference} installed={windowMode.installed} install={install} />;
    if (route === 'search') return <>
      <PageTitle name="搜索结果" description={query.trim() ? '“' + query.trim() + '”' : undefined}>
        <button className="button green" onClick={enhance} disabled={enhanced === 'pending'}>
          <Sparkle size={17} /> {enhanced === 'pending' ? '搜索中…' : '增强搜索'}
        </button>
      </PageTitle>
      <section className="search-section"><div className="section-heading"><h2>曲库</h2><span>{queryResults.length} 首</span></div>
        {queryResults.length ? <TrackList {...listProps} ids={queryResults} /> :
          <div className="empty"><MagnifyingGlass size={30}/><strong>曲库里没有找到匹配的歌曲</strong><p>试试其他关键词，或使用增强搜索。</p></div>}
      </section>
      {enhanced !== 'idle' && <section className="search-section" aria-live="polite">
        <div className="section-heading"><h2>增强搜索</h2></div>
        {enhanced === 'pending' ? <p className="task-status">正在搜索更多来源…</p> :
          externalMatch ? <>
            <TrackList {...listProps} ids={['letters']} onPlay={requireProfile(() => setDialog({ type: 'candidate' }))} />
            <div className="task-status">点播后会自动添加到曲库</div>
          </> : <p className="task-status">没有找到更多结果，可以修改关键词再试。</p>}
      </section>}
    </>;
    if (route === 'artists') return <>
      <PageTitle name="歌手" description="按歌手浏览曲库" />
      <div className="artist-grid">{artists(catalog).map(artist => <button key={artist.name} className="artist-card"
        onClick={() => select('artist:' + artist.name)}><img src={artist.cover} alt="" /><strong>{artist.name}</strong><small>{artist.songs.length} 首歌曲</small></button>)}</div>
    </>;
    if (activeArtist || activeMix) {
      const collection = activeArtist || activeMix;
      return <>
        <header className="collection-header"><img src={collection.cover} alt="" /><div>
          <h1>{collection.name}</h1><p>{collection.songs.length} 首歌曲{collection.description ? ' · ' + collection.description : ''}</p>
          {playAll(collection.songs)}
        </div></header>
        <TrackList {...listProps} ids={collection.songs} />
      </>;
    }
    if (activePlaylist) return <>
      <PageTitle name={activePlaylist.name} description={activePlaylist.songs.length + ' 首歌曲'}>
        <div className="title-actions">
          {playAll(activePlaylist.songs)}
          <button className="button" onClick={() => openPlaylistForm(activePlaylist)}>重命名</button>
          <IconButton icon={DotsThree} label="歌单更多操作" onClick={() => setDialog({ type: 'playlistMenu', playlist: activePlaylist })}/>
        </div>
      </PageTitle>
      <TrackList {...listProps} ids={activePlaylist.songs} playlist move={reorder}/>
    </>;
    const pages = {
      daily: ['每日推荐', '从曲库挑选的歌曲', dailyIds],
      charts: ['排行榜', '大家最近在听的歌曲', chartIds],
      library: ['曲库', '全部 ' + catalog.length + ' 首歌曲', catalog],
      favorites: ['我的收藏', library.favorites.length + ' 首歌曲', library.favorites],
      history: ['最近播放', library.history.length + ' 首歌曲', library.history],
    };
    const [label, description, ids] = pages[route] || pages.library;
    return <>
      <PageTitle name={label} description={description}><div className="title-actions">
        {route === 'library' && <button className="button" onClick={() => select('artists')}><UsersThree size={17}/> 按歌手浏览</button>}
        {playAll(ids)}
      </div></PageTitle>
      <TrackList {...listProps} ids={ids} rank={route === 'charts'} />
    </>;
  }

  const dialogTitle = dialog ? {
    auth: dialog.register ? '注册 My Music' : '登录 My Music',
    account: '我的账户', install: '添加到桌面', candidate: '选择要播放的版本',
    playlist: dialog.playlist ? '重命名歌单' : '新建歌单',
    track: songById[dialog.id]?.title, playlistMenu: dialog.playlist?.name, delete: '删除歌单',
  }[dialog.type] : '';

  function dialogContent() {
    if (!dialog) return null;
    if (dialog.type === 'auth') return <form className="dialog-form" key={dialog.register ? 'register' : 'login'} onSubmit={event => {
      event.preventDefault();
      const email = String(new FormData(event.currentTarget).get('email')).trim().toLowerCase();
      switchProfile({ name: email.split('@')[0], key: email });
      notify(dialog.register ? '演示账号已创建' : '已登录');
    }}>
      <p>原型使用本地演示账号，请使用测试邮箱和密码。</p>
      <label>邮箱<input name="email" type="email" placeholder="name@example.com" required autoComplete="off" /></label>
      <label>密码<input name="password" type="password" placeholder="输入演示密码" required minLength={6}
        autoComplete={dialog.register ? 'new-password' : 'current-password'} /></label>
      <button className="button green" type="submit">{dialog.register ? '注册' : '登录'}</button>
      <button className="quiet-button" type="button" onClick={() => setDialog({ type: 'auth', register: !dialog.register })}>
        {dialog.register ? '已有账号，去登录' : '没有账号，去注册'}</button>
    </form>;
    if (dialog.type === 'account') return <div className="dialog-menu">
      <div className="account-summary"><UserCircle size={38} /><div><strong>{profile?.name}</strong><small>{profile?.key === 'demo' ? '演示账号' : profile?.key}</small></div></div>
      <button onClick={() => setDialog({ type: 'auth', register: false })}><UserCircle size={18} /> 切换账号 <CaretRight size={16} /></button>
      <button onClick={() => { switchProfile(null); notify('已退出登录'); }}><SignOut size={18} /> 退出登录</button>
    </div>;
    if (dialog.type === 'install') return <div className="dialog-body">
      <p>在浏览器菜单中选择「安装应用」或「将此站点安装为应用」。</p>
      <p>在 macOS Safari 中，从「文件」菜单选择「添加到程序坞」。</p>
      <button className="button green" onClick={() => setDialog(null)}>知道了</button>
    </div>;
    if (dialog.type === 'candidate') return <div className="dialog-menu">
      <p>找到两份音频，选择想听的版本。</p>
      <button onClick={() => importSong()}><MusicNotes size={20} /><span>未寄出的信 · 标准版 <small>MP3</small></span><Play size={16}/></button>
      <button onClick={() => importSong(true)}><MusicNotes size={20} /><span>未寄出的信 · 现场版 <small>MP3</small></span><Play size={16}/></button>
    </div>;
    if (dialog.type === 'playlist') return <form className="dialog-form" onSubmit={savePlaylist} key={dialog.playlist?.id || 'new'}>
      <label>歌单名称<input autoFocus name="name" defaultValue={dialog.playlist?.name} placeholder="给歌单起个名字" maxLength={80} required /></label>
      <div className="dialog-actions"><button className="button" type="button" onClick={() => setDialog(null)}>取消</button>
        <button type="submit" className="button green">{dialog.playlist ? '保存' : '创建歌单'}</button></div>
    </form>;
    if (dialog.type === 'track') return <div className="dialog-menu">
      <button onClick={() => { player.play(dialog.id, [...player.queue, dialog.id]); setDialog(null); }}><Play size={17} /> 播放歌曲</button>
      <p>添加到歌单</p>
      {library.playlists.length ? library.playlists.map(item => <button key={item.id} onClick={() => {
        updatePlaylist(item.id, ids => ids.includes(dialog.id) ? ids : [...ids, dialog.id]);
        notify('已添加到' + item.name);
        setDialog(null);
      }}><List size={18} /> {item.name}{item.songs.includes(dialog.id) && <Check size={16} />}</button>) :
        <button onClick={() => openPlaylistForm()}><Plus size={18} /> 先创建歌单</button>}
      {dialog.from && <button className="danger" onClick={() => {
        updatePlaylist(dialog.from, ids => ids.filter(id => id !== dialog.id)); setDialog(null); notify('已移出歌单');
      }}>从当前歌单移除</button>}
    </div>;
    if (dialog.type === 'playlistMenu') return <div className="dialog-menu">
      <button onClick={() => openPlaylistForm(dialog.playlist)}>重命名</button>
      <button className="danger" onClick={() => setDialog({ type: 'delete', playlist: dialog.playlist })}>删除歌单</button>
    </div>;
    if (dialog.type === 'delete') return <div className="dialog-body">
      <p>确定删除「{dialog.playlist.name}」？歌单里的歌曲仍可在曲库找到。</p>
      <div className="dialog-actions"><button className="button" onClick={() => setDialog(null)}>取消</button>
        <button className="button destructive" onClick={() => {
          setLibrary(current => ({ ...current, playlists: current.playlists.filter(item => item.id !== dialog.playlist.id) }));
          setDialog(null); select('library'); notify('歌单已删除');
        }}>删除歌单</button></div>
    </div>;
    return null;
  }

  return <div className="app" data-theme={theme} data-overlay={!!layout} data-idle={idle && fullscreen} style={safeStyle}
    onPointerMove={fullscreen ? wake : undefined} onKeyDown={fullscreen ? wake : undefined} onFocusCapture={fullscreen ? wake : undefined}>
    <audio ref={player.audio} preload="metadata" {...player.events} />
    {!fullscreen && <div className="window-drag-region" aria-hidden="true" />}
    <div className="desktop" inert={immersive || undefined} data-stage={immersion} data-sidebar-collapsed={sidebarCollapsed}>
      {drawer && <button className="drawer-overlay" aria-label="关闭导航" onClick={() => setDrawer(false)} />}
      <aside id="sidebar" className="sidebar" data-drawer={drawer} aria-label="侧边栏">
        <div id="side-navigation" className="side-navigation">
          <button type="button" className="profile" aria-label={profile ? '我的账户' : '登录'}
            onClick={() => setDialog({ type: profile ? 'account' : 'auth', register: false })}>
            <span className="avatar"><UserCircle size={30} weight="duotone" /></span>
            <span className="profile-label"><strong>{profile?.name || '登录 My Music'}</strong><small>{profile ? '我的账户' : '打开个人曲库'}</small></span>
            <CaretDown className="profile-caret" size={13} />
          </button>
          <div className="side-content">
            <nav className="shortcuts" aria-label="快捷导航">
              {shortcuts.map(([path, label, Icon]) => <button key={path} title={label} aria-label={label}
                aria-current={route === path ? 'page' : undefined} onClick={() => select(path)}><Icon size={20} weight={route === path ? 'fill' : 'regular'} /><span>{label}</span></button>)}
            </nav>
            <nav className="side-list" aria-label="我的音乐">
              <h2>我的音乐</h2>
              {personal.map(([path, label, Icon]) => <button key={path} title={label} aria-label={label}
                aria-current={route === path ? 'page' : undefined} onClick={() => select(path)}><Icon size={19}/><span>{label}</span></button>)}
            </nav>
            <nav className="side-list playlists" aria-label="我的歌单">
              <div className="playlist-heading"><h2>我的歌单</h2><IconButton icon={Plus} size={17} label="新建歌单" onClick={() => openPlaylistForm()}/></div>
              <div className="playlist-items">
                {library.playlists.map(item => <button key={item.id} title={item.name} aria-label={item.name}
                  aria-current={route === 'playlist:' + item.id ? 'page' : undefined} onClick={() => select('playlist:' + item.id)}><Queue size={18} /><span>{item.name}</span></button>)}
              </div>
              <div className="sidebar-drag" aria-hidden="true" />
            </nav>
          </div>
        </div>
        <div className="sidebar-actions">
          <IconButton className="side-settings" icon={GearSix} label="设置" aria-current={route === 'settings' ? 'page' : undefined}
            onClick={() => select('settings')} />
          <IconButton className="sidebar-toggle" icon={sidebarCollapsed ? CaretRight : CaretLeft}
            label={sidebarCollapsed ? '展开左侧菜单' : '收起左侧菜单'} aria-expanded={!sidebarCollapsed}
            aria-controls="side-navigation" onClick={() => setSidebarOverride(!sidebarCollapsed)} />
          <IconButton className="drawer-close" icon={CaretLeft} label="收起左侧菜单" onClick={() => {
            setDrawer(false);
            mobileMenu.current?.focus();
          }} />
        </div>
      </aside>
      <div className="workspace">
        <main className="content-card">
          <div className="toolbar">
            <IconButton ref={mobileMenu} className="mobile-menu" icon={List} label={drawer ? '收起左侧菜单' : '展开左侧菜单'}
              aria-expanded={drawer} aria-controls="sidebar" onClick={() => setDrawer(current => !current)} />
            <div className="toolbar-nav">
              <IconButton icon={ArrowLeft} label="返回" onClick={() => traverse(-1)} disabled={routeTrail.index === 0} size={19}/>
              <IconButton icon={ArrowRight} label="前进" onClick={() => traverse(1)} disabled={routeTrail.index === routeTrail.views.length - 1} size={19}/>
              <IconButton icon={ArrowClockwise} label="刷新" onClick={() => { scrollArea.current.scrollTop = 0; notify('已刷新当前页面'); }} size={17}/>
            </div>
            <form className="searchbox" role="search" onSubmit={event => { event.preventDefault(); if (query.trim()) select('search'); }}>
              <MagnifyingGlass size={18} aria-hidden="true" />
              <input ref={searchField} aria-label="搜索歌名或歌手" value={query} placeholder="搜索歌名或歌手" onChange={event => setSearch(event.target.value)} />
              {query ? <IconButton icon={X} label="清空搜索" onClick={() => { setSearch(''); searchField.current.focus(); }} size={14} /> : <kbd>⌘ / Ctrl K</kbd>}
            </form>
            <div className="toolbar-actions">
              <IconButton icon={theme === 'dark' ? Moon : Sun} label="切换浅色或深色" size={19}
                onClick={() => setPreference(theme === 'dark' ? 'light' : 'dark')} />
              {!windowMode.installed && <IconButton icon={InstallIcon} label="安装应用" onClick={install} />}
            </div>
          </div>
          <div className="scroll-area" ref={scrollArea}>{page()}</div>
        </main>
        <MiniPlayer {...{ player: controls, expand, toggleFavorite: favorite, trackMenu, queueOpen }} playerCard={miniCard}
          favorite={library.favorites.includes(player.song.id)} toggleQueue={queueToggle} />
      </div>
    </div>
    {immersive && <ImmersivePlayer {...{ player: controls, fullscreen, collapse, toggleFull, stageStyle, queueOpen }} sectionRef={stage}
      closing={immersion === 'closing'} canFull={!!document.fullscreenEnabled} favorite={library.favorites.includes(player.song.id)}
      toggleFavorite={favorite} toggleQueue={queueToggle}>
      {queueOpen && <QueuePanel player={controls} close={() => setQueueOpen(false)} />}
    </ImmersivePlayer>}
    {queueOpen && !immersive && <QueuePanel player={controls} close={() => setQueueOpen(false)} />}
    {importState && !fullscreen && <div className="import-status" role="status">
      <span>{importState === 'pending' ? '未寄出的信 · 正在添加到曲库' : importState === 'saved' ? '未寄出的信 · 已加入曲库' : '未寄出的信 · 暂未加入曲库'}</span>
      {importState === 'failed' ? <button onClick={() => { setImportState('pending'); importTimer.current = setTimeout(() => {
        setCatalog(current => current.includes('letters') ? current : [...current, 'letters']); setImportState('saved');
      }, 1250); }}>重试入库</button> : <IconButton icon={X} label="关闭入库提示" size={15} onClick={() => setImportState(null)} />}
    </div>}
    {notice && !fullscreen && <div className="toast" role="status">{notice}</div>}
    <Popover dialog={dialog} title={dialogTitle} close={() => setDialog(null)}>{dialogContent()}</Popover>
  </div>;
}
