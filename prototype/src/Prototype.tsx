import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, CaretRight, Check, Disc, Heart, House,
  ListBullets, MagnifyingGlass, Monitor, Moon, Pause, Play, Queue, Repeat, RepeatOnce,
  SkipBack, SkipForward, Sun, User, Waveform, X,
} from '@phosphor-icons/react';
import {
  BottomSheet, KeyboardInput, MobileScroll, useKeyboard, useMobileDevice,
} from './mobile';
import { readTheme, resolveTheme, type ThemePreference } from './theme';

const songs = [
  { id: 'love', title: '修炼爱情', artist: '林俊杰', album: '因你而在', seconds: 287 },
  { id: 'rainbow', title: '彩虹', artist: '周杰伦', album: '我很忙', seconds: 263 },
  { id: 'galaxy', title: '银河少年', artist: '王啸坤 / 薛之谦', album: '银河少年', seconds: 229 },
  { id: 'nocturne', title: '落空', artist: '达达爱唱歌', album: '落空', seconds: 204 },
] as const;

type Song = typeof songs[number];
type LibraryView = 'artists' | 'songs';
type ArtistFilter = 'all' | 'recent' | 'favorites';
type Page = 'home' | 'library' | 'profile' | 'appearance' | 'mix' | 'favorites' | 'history';

const tabs = [
  { page: 'home', label: '首页', icon: House },
  { page: 'library', label: '曲库', icon: Disc },
  { page: 'profile', label: '我的', icon: User },
] as const;

const appearances = [
  { value: 'system', label: '跟随系统', icon: Monitor },
  { value: 'light', label: '浅色', icon: Sun },
  { value: 'dark', label: '深色', icon: Moon },
] as const;

const appearanceKey = 'my-music-appearance';
const systemQuery = '(prefers-color-scheme: dark)';
const artwork = {
  love: '/media/love.webp',
  rainbow: '/media/rainbow.webp',
  rainbowFeature: '/media/rainbow-feature.webp',
  galaxy: '/media/galaxy.webp',
  nocturne: '/media/nocturne.webp',
  vinyl: '/media/vinyl.webp',
  artistJay: '/media/artist-jay.webp',
  artistJj: '/media/artist-jj.webp',
};

const artistFilters = [
  { id: 'all', label: '全部' },
  { id: 'recent', label: '最近听过' },
  { id: 'favorites', label: '收藏的歌曲' },
] as const;

function songArtists(song: Song) {
  return song.artist.split(' / ');
}

const libraryArtists = [...new Set(songs.flatMap(songArtists))].map(name => {
  const tracks = songs.filter(song => songArtists(song).includes(name));
  const portraits: Record<string, string> = { '周杰伦': artwork.artistJay, '林俊杰': artwork.artistJj };
  return { name, artwork: portraits[name] ?? artwork[tracks[0].id], count: tracks.length };
});

function getPreference() {
  try {
    return readTheme(localStorage.getItem(appearanceKey));
  } catch {
    return 'system';
  }
}

function formatTime(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function Cover({ song }: { song: Song }) {
  return <img className="cover" src={artwork[song.id]} alt="" draggable={false} />;
}

function matchesSong(song: Song, term: string) {
  return (song.title + ' ' + song.artist).toLowerCase().includes(term);
}

function SearchField({ value, onChange, placeholder }: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const keyboard = useKeyboard();

  return (
    <div className="search-field">
      <MagnifyingGlass size={19} aria-hidden="true" />
      <KeyboardInput aria-label={placeholder} placeholder={placeholder} enterKeyHint="search"
        value={value} onChange={event => onChange(event.target.value)} onBlur={keyboard.hide}
        onKeyDown={event => {
          if (!event.nativeEvent.isComposing && (event.key === 'Enter' || event.key === 'Escape')) {
            keyboard.hide();
          }
        }} />
      {value && (
        <button className="icon-button" aria-label="清除搜索"
          onPointerDown={event => event.preventDefault()} onClick={() => onChange('')}>
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export default function Prototype() {
  const { device } = useMobileDevice();
  const keyboard = useKeyboard();
  const [preference, setPreference] = useState<ThemePreference>(getPreference);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(systemQuery).matches);
  const [page, setPage] = useState<Page>('home');
  const [query, setQuery] = useState('');
  const [homeQuery, setHomeQuery] = useState('');
  const [collectionOrigin, setCollectionOrigin] = useState<'home' | 'profile'>('home');
  const [artist, setArtist] = useState('');
  const [libraryView, setLibraryView] = useState<LibraryView>('artists');
  const [artistFilter, setArtistFilter] = useState<ArtistFilter>('all');
  const [current, setCurrent] = useState<Song>(songs[0]);
  const [history, setHistory] = useState<Song[]>([songs[0], songs[1], songs[2]]);
  const [favorites, setFavorites] = useState<string[]>(['rainbow']);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(76);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [repeatOne, setRepeatOne] = useState(false);
  const theme = resolveTheme(preference, systemDark);

  useEffect(() => {
    const mediaQuery = window.matchMedia(systemQuery);
    const update = () => setSystemDark(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  function play(song: Song) {
    setCurrent(song);
    setElapsed(0);
    setPlaying(true);
    setHistory(previous => [song, ...previous.filter(entry => entry.id !== song.id)]);
  }

  const songIndex = songs.findIndex(song => song.id === current.id);
  const nextSong = songs[(songIndex + 1) % songs.length];
  const previousSong = songs[(songIndex + songs.length - 1) % songs.length];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setElapsed(seconds => seconds + 1), 1000);
    return () => window.clearInterval(timer);
  }, [playing, current.id]);

  useEffect(() => {
    if (!playing || elapsed < current.seconds) return;
    play(repeatOne ? current : nextSong);
  }, [playing, elapsed, current, nextSong, repeatOne]);

  function changeAppearance(value: ThemePreference) {
    setPreference(value);
    try {
      localStorage.setItem(appearanceKey, value);
    } catch {
      // The current session still retains the selection if storage is unavailable.
    }
  }

  function navigate(destination: Page) {
    keyboard.hide();
    if (destination === 'history' || destination === 'favorites') {
      setCollectionOrigin(page === 'home' ? 'home' : 'profile');
    }
    setPage(destination);
  }

  function openArtist(name: string) {
    keyboard.hide();
    setQuery('');
    setArtist(name);
    setLibraryView('songs');
  }

  function openPlayer() {
    keyboard.hide();
    setPlayerOpen(true);
  }

  function toggleFavorite(id: string) {
    setFavorites(previous => previous.includes(id)
      ? previous.filter(entry => entry !== id)
      : [...previous, id]);
  }

  function favoriteButton(song: Song) {
    const liked = favorites.includes(song.id);
    return (
      <button className="icon-button favorite-button" data-liked={liked} aria-pressed={liked}
        aria-label={(liked ? '取消收藏 ' : '收藏 ') + song.title} onClick={() => toggleFavorite(song.id)}>
        <Heart size={23} weight={liked ? 'fill' : 'regular'} />
      </button>
    );
  }

  function playbackButton(className: string, size: number) {
    return (
      <button className={className} aria-label={playing ? '暂停' : '播放'} onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={size} weight="fill" /> : <Play size={size} weight="fill" />}
      </button>
    );
  }

  function songList(list: readonly Song[], selectSong = play) {
    return (
      <ul className="song-list" role="list">
        {list.map(song => {
          const isPlaying = current.id === song.id && playing;
          return (
            <li className="song-row" key={song.id} data-playing={isPlaying}>
              <button className="song-main" onClick={() => selectSong(song)}
                aria-current={isPlaying || undefined} aria-label={'播放 ' + song.title}>
                <Cover song={song} />
                <span className="song-meta">
                  <span className="song-title">
                    <strong>{song.title}</strong>
                    {isPlaying && <Waveform size={16} weight="bold" aria-hidden="true" />}
                  </span>
                  <small>{song.artist}</small>
                </span>
              </button>
              {favoriteButton(song)}
            </li>
          );
        })}
      </ul>
    );
  }

  const hasFixedSearch = page === 'home' || page === 'library';
  const homeTerm = homeQuery.trim().toLowerCase();
  const homeSongs = homeTerm ? songs.filter(song => matchesSong(song, homeTerm)) : [];
  const term = query.trim().toLowerCase();
  const librarySongs = songs.filter(song => (!artist || songArtists(song).includes(artist)) && matchesSong(song, term));
  const favoriteSongs = songs.filter(song => favorites.includes(song.id));
  const artistSource = artistFilter === 'all' ? songs : artistFilter === 'recent' ? history : favoriteSongs;
  const includedArtists = new Set(artistSource.flatMap(songArtists));
  const visibleArtists = libraryArtists.filter(entry =>
    includedArtists.has(entry.name) && entry.name.toLowerCase().includes(term));
  const firstFavorite = favoriteSongs[0];
  const appearanceLabel = appearances.find(option => option.value === preference)?.label;
  const activeTab = page === 'history' || page === 'favorites' ? collectionOrigin
    : page === 'mix' ? 'home' : page === 'library' || page === 'home' ? page : 'profile';
  const childPage = page === 'appearance' || page === 'mix' || page === 'favorites' || page === 'history';
  const pageTitle = {
    home: '首页', library: '曲库', profile: '我的', appearance: '外观',
    mix: '夜色留声', favorites: '我的收藏', history: '最近播放',
  }[page];

  return (
    <div className="music-app" data-theme={theme} data-platform={device.platform} data-keyboard={keyboard.visible}>
      {playerOpen ? (
        <div className="player-view">
          <header className="player-header">
            <button className="icon-button" aria-label="收起播放器" onClick={() => setPlayerOpen(false)}><ArrowDown size={24} /></button>
            <span>正在播放</span>
          </header>
          <div className="record-area">
            <div className="record" data-playing={playing}>
              <img className="record-disc" src={artwork.vinyl} alt="" draggable={false} />
              {current.id !== 'love' && <Cover song={current} />}
            </div>
          </div>
          <div className="player-details">
            <div className="player-title">
              <div><h1>{current.title}</h1><p>{current.artist} · {current.album}</p></div>
              {favoriteButton(current)}
            </div>
            <input className="seek" type="range" min={0} max={current.seconds} value={Math.min(elapsed, current.seconds)}
              aria-label="播放进度" onChange={event => setElapsed(Number(event.target.value))}
              style={{ '--seek-percent': (elapsed / current.seconds) * 100 + '%' } as React.CSSProperties} />
            <div className="time-labels"><span>{formatTime(Math.min(elapsed, current.seconds))}</span><span>{formatTime(current.seconds)}</span></div>
            <div className="transport">
              <button className="icon-button" aria-label={repeatOne ? '切换为列表循环' : '切换为单曲循环'}
                aria-pressed={repeatOne} onClick={() => setRepeatOne(!repeatOne)}>
                {repeatOne ? <RepeatOnce size={22} /> : <Repeat size={22} />}
              </button>
              <button className="icon-button" aria-label="上一首" onClick={() => play(previousSong)}><SkipBack size={29} weight="fill" /></button>
              {playbackButton('player-play', 31)}
              <button className="icon-button" aria-label="下一首" onClick={() => play(nextSong)}><SkipForward size={29} weight="fill" /></button>
              <button className="icon-button" aria-label="打开队列" onClick={() => setQueueOpen(true)}><ListBullets size={22} /></button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {hasFixedSearch && (
            <div className="fixed-search-bar" role="search" aria-label={page === 'home' ? '首页搜索' : '曲库搜索'}>
              <SearchField value={page === 'home' ? homeQuery : query}
                onChange={page === 'home' ? setHomeQuery : setQuery}
                placeholder={page === 'library' && libraryView === 'artists' ? '搜索歌手' : '搜索歌名或歌手'} />
            </div>
          )}
          <MobileScroll className={hasFixedSearch ? 'music-scroll music-scroll-with-search' : 'music-scroll'}
            key={page === 'library' ? libraryView + artist : page === 'home' && homeTerm ? 'home-results' : page}>
            <main className={hasFixedSearch ? 'music-content with-fixed-search' : 'music-content'}>
              {!hasFixedSearch && (
                <header className={'page-heading' + (childPage ? ' child-heading' : '')}>
                  {childPage && <button className="icon-button" aria-label="返回" onClick={() => navigate(activeTab)}><ArrowLeft size={23} /></button>}
                  <h1>{pageTitle}</h1>
                </header>
              )}
              {page === 'home' && homeTerm && (
                <section aria-labelledby="home-search-heading">
                  <h2 className="home-search-heading" id="home-search-heading">搜索结果</h2>
                  {homeSongs.length ? songList(homeSongs) : <p className="quiet-message">没有找到匹配的歌曲</p>}
                </section>
              )}
              {page === 'home' && !homeTerm && (
                <>
                  <section aria-labelledby="recommendation-heading">
                    <h2 id="recommendation-heading">为你推荐</h2>
                    <div className="feature-grid">
                      <div className="feature feature-mix">
                        <img src={artwork.nocturne} alt="" />
                        <button className="feature-link" onClick={() => navigate('mix')}>
                          <strong>夜色留声</strong><small>{songs.length} 首歌曲</small>
                        </button>
                        <button className="feature-play" aria-label="播放夜色留声" onClick={() => play(songs[3])}>
                          <Play size={18} weight="fill" />
                        </button>
                      </div>
                      <div className="feature feature-favorites">
                        {firstFavorite ? (
                          <img src={firstFavorite.id === 'rainbow' ? artwork.rainbowFeature : artwork[firstFavorite.id]} alt="" />
                        ) : <Heart className="feature-empty-icon" size={58} weight="light" aria-hidden="true" />}
                        <button className="feature-link" onClick={() => navigate('favorites')}>
                          <strong>我的收藏</strong><small>{favoriteSongs.length} 首歌曲</small>
                          <span className="feature-affordance" aria-hidden="true"><ArrowRight size={19} /></span>
                        </button>
                      </div>
                    </div>
                  </section>
                  <section className="recent-section" aria-labelledby="recent-heading">
                    <div className="section-heading">
                      <h2 id="recent-heading">最近播放</h2>
                      <button className="text-button" onClick={() => navigate('history')}>全部 <ArrowRight size={15} /></button>
                    </div>
                    {songList(history.slice(0, 4))}
                  </section>
                </>
              )}
              {page === 'library' && (
                <>
                  <div className="library-views" role="group" aria-label="曲库浏览方式">
                    <button aria-pressed={libraryView === 'artists'} onClick={() => setLibraryView('artists')}>歌手</button>
                    <button aria-pressed={libraryView === 'songs'} onClick={() => setLibraryView('songs')}>歌曲</button>
                  </div>
                  {libraryView === 'artists' ? (
                    <>
                      {!term && artistFilter === 'all' && (
                        <div className="artist-feature" aria-label="曲库歌手推荐" role="group">
                          {[libraryArtists[0], libraryArtists[1], libraryArtists[2]].map(entry => (
                            <button className="artist-feature-item" key={entry.name} aria-label={entry.name}
                              onClick={() => openArtist(entry.name)}>
                              <img src={entry.artwork} alt="" draggable={false} />
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="artist-filters" role="group" aria-label="歌手筛选">
                        {artistFilters.map(({ id, label }) => (
                          <button key={id} aria-pressed={artistFilter === id} onClick={() => setArtistFilter(id)}>{label}</button>
                        ))}
                      </div>
                      <section aria-label="曲库歌手">
                        {visibleArtists.length ? (
                          <ul className="artist-list" role="list">
                            {visibleArtists.map(entry => (
                              <li key={entry.name}>
                                <button className="artist-row" onClick={() => openArtist(entry.name)}>
                                  <img src={entry.artwork} alt="" draggable={false} />
                                  <span><strong>{entry.name}</strong><small>{entry.count} 首</small></span>
                                  <CaretRight size={17} />
                                </button>
                              </li>
                            ))}
                          </ul>
                        ) : <p className="quiet-message">没有匹配的歌手</p>}
                      </section>
                    </>
                  ) : (
                    <section className="library-songs" aria-label="曲库歌曲">
                      {artist && (
                        <button className="artist-filter-clear" onClick={() => setArtist('')} aria-label={'清除歌手筛选 ' + artist}>
                          {artist}<X size={15} />
                        </button>
                      )}
                      {librarySongs.length ? songList(librarySongs) : <p className="quiet-message">没有找到匹配的歌曲</p>}
                    </section>
                  )}
                </>
              )}
              {page === 'profile' && (
                <div className="settings-list">
                  <button className="setting-row" onClick={() => navigate('favorites')}>
                    <Heart size={23} /><span>我的收藏</span><small>{favorites.length} 首</small><CaretRight size={16} />
                  </button>
                  <button className="setting-row" onClick={() => navigate('history')}>
                    <ListBullets size={23} /><span>最近播放</span><small>{history.length} 首</small><CaretRight size={16} />
                  </button>
                  <button className="setting-row" onClick={() => navigate('appearance')}>
                    <Sun size={23} /><span>外观</span><small>{appearanceLabel}</small><CaretRight size={16} />
                  </button>
                </div>
              )}
              {page === 'appearance' && (
                <div className="settings-list" aria-label="外观模式" role="group">
                  {appearances.map(({ value, label, icon: Icon }) => (
                    <button className="setting-row" key={value} aria-pressed={preference === value} onClick={() => changeAppearance(value)}>
                      <Icon size={23} /><span>{label}</span>{preference === value && <Check className="appearance-check" size={22} weight="bold" />}
                    </button>
                  ))}
                </div>
              )}
              {page === 'mix' && songList([songs[3], ...songs.slice(0, 3)])}
              {page === 'favorites' && (favorites.length ? songList(favoriteSongs) : <p className="quiet-message">还没有收藏的歌曲</p>)}
              {page === 'history' && songList(history)}
            </main>
          </MobileScroll>
          <footer className="app-dock">
            <section className="mini-player" aria-label="迷你播放器">
              <button className="mini-song" onClick={openPlayer} aria-label={'打开播放器 ' + current.title}>
                <Cover song={current} />
                <span className="song-meta"><strong>{current.title}</strong><small>{current.artist}</small></span>
              </button>
              {favoriteButton(current)}
              {playbackButton('icon-button mini-play', 23)}
              <button className="icon-button mini-queue" aria-label="播放队列" onClick={() => setQueueOpen(true)}><Queue size={23} /></button>
            </section>
            <nav className="tab-bar" aria-label="主导航">
              {tabs.map(({ page: destination, label, icon: Icon }) => (
                <button key={destination} aria-current={activeTab === destination ? 'page' : undefined}
                  onClick={() => navigate(destination)}>
                  <Icon size={23} weight={activeTab === destination ? 'fill' : 'regular'} /><span>{label}</span>
                </button>
              ))}
            </nav>
          </footer>
        </>
      )}
      <BottomSheet title="播放队列" description={songs.length + ' 首歌曲'} open={queueOpen} onOpenChange={setQueueOpen} snap={0.55}>
        <div className="queue-list">
          <button className="icon-button queue-close" aria-label="关闭队列" onClick={() => setQueueOpen(false)}><X size={22} /></button>
          {songList(songs, song => { play(song); setQueueOpen(false); })}
        </div>
      </BottomSheet>
    </div>
  );
}
