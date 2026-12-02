import { useState, useMemo } from 'react';
import {
  Trophy,
  Check,
  CheckCircle2,
  ShoppingBag,
  Users,
  Clock,
  ChevronDown,
  ChevronUp,
  Search,
  BarChart3,
  Flame,
} from 'lucide-react';
import { PRODUCTS, RSG_TOURNAMENTS, MOCK_USER } from '../../data/mockData';

const FEATURED_COURSES = [
  'Oregon Dunes',
  "Palmer's Place",
  'Melbourne Golf Club',
  "Cog's Corner",
  'Desert Dunes',
  'Oak Hill Par 3',
  'Pines Paradise',
  'Coastal Challenge',
];

const CLUB_EVENTS = [
  {
    id: 'ctp-hole-7',
    title: 'Closest to the Pin — Hole 7',
    course: 'Oregon Dunes',
    meta: 'Oregon Dunes · 1 Hole · Live Stakes',
    timeRemaining: '2d 14h',
    lead: '1 ft 7 in',
    players: 342,
    defaultEntered: true,
  },
  {
    id: 'rsg-stroke-play',
    title: 'RSG Club Stroke Play',
    course: "Palmer's Place",
    meta: "Palmer's Place · 18 Holes · HCP",
    timeRemaining: '4d 06h',
    lead: '-6 (66)',
    players: 618,
    defaultEntered: false,
  },
  {
    id: 'coastal-ctp',
    title: 'Coastal Challenge CTP',
    course: 'Coastal Challenge',
    meta: 'Coastal Challenge · Par 3 · 157 yds',
    timeRemaining: '1d 19h',
    lead: '2 ft 4 in',
    players: 219,
    defaultEntered: false,
  },
  {
    id: 'oak-hill-par3',
    title: 'Oak Hill Par 3 Tourney',
    course: 'Oak Hill Par 3',
    meta: 'Oak Hill Par 3 · 4 Holes · Stroke Play',
    timeRemaining: '3d 08h',
    lead: '-3',
    players: 184,
    defaultEntered: false,
  },
];

const CORE_FEATURES = [
  'Curated courses and practice ranges',
  'Select events and live scoring',
];

const LIFETIME_FEATURES = [
  'All 8+ courses & ongoing additions',
  'Wager matches, leagues & charity events',
  'Included free in Club Edition studios',
];

const TOURNAMENT_IDS = new Set(RSG_TOURNAMENTS.map((t) => t.id));

function getRankStyle(rank) {
  if (rank === 1) return 'text-amber-400';
  if (rank === 2) return 'text-gray-300';
  if (rank === 3) return 'text-amber-600';
  return 'text-gray-400';
}

export default function RsgClubView({ cart = [], onAddToCart, onNavigateToCheckout }) {
  const [activeSubTab, setActiveSubTab] = useState('courses'); // 'courses' | 'tournaments' | 'membership'
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enteredEvents, setEnteredEvents] = useState(() => {
    const initial = {};
    CLUB_EVENTS.forEach((ev) => {
      initial[ev.id] = ev.defaultEntered;
    });
    RSG_TOURNAMENTS.forEach((t) => {
      if (initial[t.id] === undefined) {
        initial[t.id] = t.defaultEntered;
      }
    });
    return initial;
  });

  const [selectedTournamentId, setSelectedTournamentId] = useState(RSG_TOURNAMENTS[0].id);
  const [scoringMode, setScoringMode] = useState('gross'); // 'gross' | 'net'
  const [leaderboardSearch, setLeaderboardSearch] = useState('');
  const [expandedPlayer, setExpandedPlayer] = useState(null);

  const lifetimeProduct = PRODUCTS.find((p) => p.id === 'club-lifetime') || {
    id: 'club-lifetime',
    title: 'RSG Club Lifetime',
    price: 750,
  };

  const isLifetimeInCart = cart.some((item) => item.id === lifetimeProduct.id);

  const toggleEventEntry = (eventId) => {
    setEnteredEvents((prev) => ({
      ...prev,
      [eventId]: !prev[eventId],
    }));
  };

  const handleOpenTournamentLeaderboard = (tournamentId) => {
    setSelectedTournamentId(tournamentId);
    setExpandedPlayer(null);
    setLeaderboardSearch('');
    setActiveSubTab('tournaments');
  };

  const visibleEvents = selectedCourse
    ? CLUB_EVENTS.filter((ev) => ev.course === selectedCourse)
    : CLUB_EVENTS;

  const activeTournament =
    RSG_TOURNAMENTS.find((t) => t.id === selectedTournamentId) || RSG_TOURNAMENTS[0];

  const isTournamentEntered = Boolean(enteredEvents[activeTournament.id]);
  const displayPlayerCount =
    activeTournament.players +
    (isTournamentEntered && !activeTournament.defaultEntered ? 1 : 0) -
    (!isTournamentEntered && activeTournament.defaultEntered ? 1 : 0);

  const leaderboardRows = useMemo(() => {
    let rows = [...activeTournament.leaderboard];

    const hasUserInMock = rows.some((r) => r.isUser);
    if (isTournamentEntered && !hasUserInMock) {
      rows.push({
        rank: rows.length + 1,
        name: MOCK_USER.name,
        avatar: MOCK_USER.avatarFallback,
        club: 'Detroit Metro',
        hcp: MOCK_USER.handicap,
        thru: '0',
        gross: 'E (Tee)',
        net: 'E (Tee)',
        prize: 'Pending',
        stats: { fir: '—', gir: '—', putts: '—', bestHole: 'Tee Time Locked' },
        isUser: true,
      });
    } else if (!isTournamentEntered && hasUserInMock) {
      rows = rows
        .filter((r) => !r.isUser)
        .map((r, idx) => ({ ...r, rank: idx + 1 }));
    }

    const query = leaderboardSearch.trim().toLowerCase();
    if (!query) return rows;

    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.club.toLowerCase().includes(query)
    );
  }, [activeTournament, isTournamentEntered, leaderboardSearch]);

  return (
    <div className="flex flex-col gap-4 px-4 pt-3 pb-8 text-left animate-fade-in">
      {/* Pill Tab Switcher */}
      <div className="w-full p-1 rounded-xl bg-[#252d3d] light:bg-slate-200/80 border border-white/10 light:border-slate-900/10 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => setActiveSubTab('courses')}
          className={`py-2 px-2 rounded-lg text-[11px] font-semibold font-sans transition-all cursor-pointer truncate ${
            activeSubTab === 'courses'
              ? 'bg-[#dc2626] light:bg-[#dc2626] !text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
              : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
          }`}
        >
          Courses &amp; Play
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('tournaments')}
          className={`py-2 px-2 rounded-lg text-[11px] font-semibold font-sans transition-all cursor-pointer truncate ${
            activeSubTab === 'tournaments'
              ? 'bg-[#dc2626] light:bg-[#dc2626] !text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
              : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
          }`}
        >
          Tournaments
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('membership')}
          className={`py-2 px-2 rounded-lg text-[11px] font-semibold font-sans transition-all cursor-pointer truncate ${
            activeSubTab === 'membership'
              ? 'bg-[#dc2626] light:bg-[#dc2626] !text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
              : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
          }`}
        >
          Membership
        </button>
      </div>

      {activeSubTab === 'courses' && (
        <div className="flex flex-col gap-3.5 animate-fade-in">
          {/* Featured Courses Card */}
          <div className="rounded-2xl overflow-hidden border border-white/10 light:border-slate-900/10 bg-[#1f2634] shadow-sm">
            <div className="relative h-36 w-full overflow-hidden bg-[#171c26] border-b border-white/10 light:border-slate-900/10">
              <img
                src="/images/header_banner.png"
                alt="RSG Club Courses"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white font-display">
                  Featured courses
                </h2>
                {selectedCourse && (
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="text-[11px] font-medium text-[#ef4444] hover:underline cursor-pointer"
                  >
                    Show all
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FEATURED_COURSES.map((course) => {
                  const isSelected = selectedCourse === course;
                  return (
                    <button
                      key={course}
                      type="button"
                      onClick={() => setSelectedCourse(isSelected ? null : course)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#dc2626] text-white border-[#dc2626] shadow-sm'
                          : 'bg-[#252d3d] light:bg-slate-100 text-gray-200 light:text-slate-700 border-white/8 light:border-slate-200 hover:border-white/20 light:hover:border-slate-300'
                      }`}
                    >
                      {course}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Events List */}
          {visibleEvents.length > 0 ? (
            visibleEvents.map((event) => {
              const isEntered = Boolean(enteredEvents[event.id]);
              const hasLeaderboard = TOURNAMENT_IDS.has(event.id);
              return (
                <div
                  key={event.id}
                  className="rounded-2xl border border-white/10 light:border-slate-900/10 bg-[#1f2634] p-4 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-gray-400 shrink-0" />
                        <h3 className="text-sm font-bold text-white font-display truncate">
                          {event.title}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-400 font-sans">
                        {event.meta}
                      </p>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#252d3d] light:bg-slate-100 border border-white/8 light:border-slate-200 text-[11px] font-mono font-medium text-gray-300 light:text-slate-600">
                      {event.timeRemaining}
                    </span>
                  </div>

                  <div className="h-px bg-white/8 light:bg-slate-900/8" />

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-gray-400 font-sans">
                      Lead: <span className="text-gray-200 light:text-slate-700 font-medium">{event.lead}</span> · {event.players} players
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {hasLeaderboard && (
                        <button
                          type="button"
                          onClick={() => handleOpenTournamentLeaderboard(event.id)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#252d3d] light:bg-slate-100 hover:bg-[#303747] text-gray-200 light:text-slate-700 border border-white/10 light:border-slate-200 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <BarChart3 className="w-3.5 h-3.5" />
                          <span>Standings</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleEventEntry(event.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                          isEntered
                            ? 'bg-emerald-500/10 light:bg-emerald-50 text-emerald-400 light:text-emerald-700 border border-emerald-500/30 light:border-emerald-200'
                            : 'bg-[#dc2626] light:bg-slate-900 hover:bg-[#ef4444] light:hover:bg-slate-800 text-white shadow-sm'
                        }`}
                      >
                        {isEntered ? 'Entered' : 'Join event'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl border border-white/10 light:border-slate-900/10 bg-[#1f2634] p-5 text-center flex flex-col items-center gap-2">
              <p className="text-xs text-gray-300 font-sans">
                No active live events on <span className="font-semibold text-white">{selectedCourse}</span> right now.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="px-3 py-1.5 rounded-lg bg-[#252d3d] text-xs font-semibold text-white hover:bg-[#303747] cursor-pointer"
              >
                View all events
              </button>
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'tournaments' && (
        <div className="flex flex-col gap-3.5 animate-fade-in">
          {/* Tournament Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {RSG_TOURNAMENTS.map((tournament) => {
              const isSelected = tournament.id === activeTournament.id;
              return (
                <button
                  key={tournament.id}
                  type="button"
                  onClick={() => {
                    setSelectedTournamentId(tournament.id);
                    setExpandedPlayer(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#dc2626] !text-white border-[#dc2626] shadow-sm'
                      : 'bg-[#1f2634] text-gray-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  {tournament.status === 'LIVE' && (
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#ef4444]'}`} />
                  )}
                  <span>{tournament.shortTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tournament Spotlight Card */}
          <div className="rounded-2xl border border-white/10 light:border-slate-900/10 bg-[#1f2634] p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${
                      activeTournament.status === 'LIVE'
                        ? 'bg-[#dc2626]/15 text-[#ef4444] border border-[#dc2626]/30'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {activeTournament.status === 'LIVE' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" />
                    )}
                    {activeTournament.status}
                  </span>
                  <span className="text-[11px] font-mono text-gray-400">
                    {activeTournament.roundLabel}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white font-display leading-snug mt-0.5">
                  {activeTournament.title}
                </h2>
                <p className="text-xs text-gray-400 font-sans">
                  {activeTournament.course} · {activeTournament.format}
                </p>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#252d3d] border border-white/8 text-[11px] font-mono font-medium text-gray-300">
                <Clock className="w-3 h-3 text-gray-400" />
                {activeTournament.timeRemaining}
              </span>
            </div>

            {/* Prize & Field Grid */}
            <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#252d3d] border border-white/8">
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono uppercase text-gray-400">
                  Prize Pool
                </span>
                <span className="text-xs font-bold text-amber-300 truncate mt-0.5">
                  {activeTournament.prizePool}
                </span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] font-mono uppercase text-gray-400">
                  Field &amp; Entry
                </span>
                <span className="text-xs font-bold text-white font-mono mt-0.5 inline-flex items-center justify-end gap-1">
                  <Users className="w-3 h-3 text-emerald-400" />
                  {displayPlayerCount} · {activeTournament.entryLabel}
                </span>
              </div>
            </div>

            {/* Enter Tournament Button */}
            <button
              type="button"
              onClick={() => toggleEventEntry(activeTournament.id)}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold font-display uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isTournamentEntered
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/35'
                  : 'bg-[#dc2626] hover:bg-[#ef4444] text-white shadow-sm active:scale-[0.99]'
              }`}
            >
              {isTournamentEntered ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Entered · Tee Time Locked</span>
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4" />
                  <span>Enter Tournament</span>
                </>
              )}
            </button>
          </div>

          {/* Tournament Leaderboard Card */}
          <div className="rounded-2xl border border-white/10 light:border-slate-900/10 bg-[#1f2634] overflow-hidden shadow-sm">
            {/* Leaderboard Header */}
            <div className="p-3.5 border-b border-white/8 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white font-display">
                    Leaderboard
                  </h3>
                </div>

                {activeTournament.scoringType === 'stroke' ? (
                  <div className="p-0.5 rounded-lg bg-[#252d3d] border border-white/8 flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => setScoringMode('gross')}
                      className={`px-2 py-1 rounded-md text-[10px] font-mono font-semibold uppercase transition-all cursor-pointer ${
                        scoringMode === 'gross'
                          ? 'bg-[#dc2626] !text-white'
                          : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
                      }`}
                    >
                      Gross
                    </button>
                    <button
                      type="button"
                      onClick={() => setScoringMode('net')}
                      className={`px-2 py-1 rounded-md text-[10px] font-mono font-semibold uppercase transition-all cursor-pointer ${
                        scoringMode === 'net'
                          ? 'bg-[#dc2626] !text-white'
                          : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
                      }`}
                    >
                      Net
                    </button>
                  </div>
                ) : (
                  <span className="text-[10px] font-mono uppercase text-gray-400">
                    Proximity
                  </span>
                )}
              </div>

              {/* Search Players */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={leaderboardSearch}
                  onChange={(e) => setLeaderboardSearch(e.target.value)}
                  placeholder="Search player or club..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#252d3d] border border-white/8 text-xs text-white placeholder:text-gray-400 focus:outline-none focus:border-[#dc2626]/60"
                />
              </div>
            </div>

            {/* Column Labels */}
            <div className="px-3.5 py-2 bg-[#252d3d]/60 light:bg-slate-100 border-b border-white/8 light:border-slate-200 grid grid-cols-[28px_1fr_44px_76px] items-center text-[10px] font-mono font-semibold uppercase tracking-wider text-gray-400 light:text-slate-500">
              <span>Pos</span>
              <span>Player</span>
              <span className="text-center">Thru</span>
              <span className="text-right">
                {activeTournament.scoringType === 'ctp' ? 'Dist' : 'Score'}
              </span>
            </div>

            {/* Leaderboard Rows */}
            <div className="divide-y divide-white/5 light:divide-slate-200">
              {leaderboardRows.length > 0 ? (
                leaderboardRows.map((player) => {
                  const rowKey = `${activeTournament.id}-${player.name}`;
                  const isExpanded = expandedPlayer === rowKey;
                  const displayScore =
                    activeTournament.scoringType === 'stroke' && scoringMode === 'net'
                      ? player.net
                      : player.gross;
                  const isUnderPar = displayScore.startsWith('-');

                  return (
                    <div key={rowKey} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPlayer(isExpanded ? null : rowKey)
                        }
                        className={`w-full px-3.5 py-2.5 grid grid-cols-[28px_1fr_44px_76px] items-center text-left transition-colors cursor-pointer ${
                          player.isUser
                            ? 'bg-[#dc2626]/10 light:bg-red-50/80 border-l-2 border-l-[#dc2626] hover:bg-[#dc2626]/15 light:hover:bg-red-100/70'
                            : 'hover:bg-[#252d3d]/60 light:hover:bg-slate-50'
                        }`}
                      >
                        <span className={`font-mono text-xs font-bold ${getRankStyle(player.rank)}`}>
                          {player.rank}
                        </span>

                        <div className="flex items-center gap-2 min-w-0 pr-2">
                          <div
                            className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center font-mono text-[10px] font-bold ${
                              player.isUser
                                ? 'bg-[#dc2626] !text-white'
                                : 'bg-[#252d3d] light:bg-slate-100 text-gray-300 light:text-slate-700 border border-white/10 light:border-slate-200'
                            }`}
                          >
                            {player.avatar}
                          </div>
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-semibold text-white truncate">
                                {player.name}
                              </span>
                              {player.isUser && (
                                <span className="px-1.5 py-0.2 rounded bg-[#dc2626] !text-white text-[9px] font-mono font-bold">
                                  YOU
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-gray-400 truncate">
                              {player.club} · HCP {player.hcp}
                            </span>
                          </div>
                        </div>

                        <span className="text-center font-mono text-[11px] text-gray-300">
                          {player.thru}
                        </span>

                        <div className="flex items-center justify-end gap-1">
                          <span
                            className={`font-mono text-xs font-bold ${
                              isUnderPar || player.rank === 1
                                ? 'text-emerald-400'
                                : 'text-white'
                            }`}
                          >
                            {displayScore}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-3.5 py-2.5 bg-[#252d3d]/50 light:bg-slate-50 border-t border-white/5 light:border-slate-200 grid grid-cols-4 gap-2 text-center">
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono uppercase text-gray-400">FIR</span>
                            <span className="text-[11px] font-mono font-semibold text-white">
                              {player.stats.fir}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono uppercase text-gray-400">GIR</span>
                            <span className="text-[11px] font-mono font-semibold text-white">
                              {player.stats.gir}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono uppercase text-gray-400">Putts</span>
                            <span className="text-[11px] font-mono font-semibold text-white">
                              {player.stats.putts}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono uppercase text-gray-400">Proj. Prize</span>
                            <span className="text-[11px] font-mono font-semibold text-amber-300">
                              {player.prize}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-5 text-center text-xs text-gray-400">
                  No players match &ldquo;{leaderboardSearch}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'membership' && (
        <div className="flex flex-col gap-3.5 animate-fade-in">
          {/* RSG Club Core Card */}
          <div className="rounded-2xl border border-white/10 light:border-slate-900/10 bg-[#1f2634] p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-white font-display">
                RSG Club Core
              </h2>
              <span className="px-2.5 py-0.5 rounded-md bg-[#252d3d] light:bg-slate-100 border border-white/8 light:border-slate-200 text-[11px] font-medium text-gray-300 light:text-slate-600">
                Included free
              </span>
            </div>

            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Included with every RSG simulator and launch monitor.
            </p>

            <ul className="flex flex-col gap-2">
              {CORE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-xs text-gray-200 font-sans">
                  <Check className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RSG Club Lifetime Card */}
          <div className="rounded-2xl overflow-hidden border border-white/15 light:border-slate-900/15 shadow-lg">
            {/* Top Product Card Showcase */}
            <div className="bg-white p-6 flex items-center justify-center border-b border-slate-200">
              <img
                src="/images/shop/club-lifetime.png"
                alt="RSG Club Lifetime Pass"
                className="w-40 h-24 object-contain drop-shadow-md"
              />
            </div>

            {/* Bottom Dark Membership Details */}
            <div className="theme-preserve-dark bg-[#14171c] p-4 flex flex-col gap-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-base font-bold text-white font-display">
                  RSG Club Lifetime
                </h2>
                <span className="text-lg font-extrabold text-white font-mono">
                  $750
                </span>
              </div>

              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Full course catalog, unlimited tournaments, and zero renewals.
              </p>

              <ul className="flex flex-col gap-2">
                {LIFETIME_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-xs text-gray-300 font-sans">
                    <Check className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {isLifetimeInCart ? (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="py-2.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>In cart</span>
                  </div>
                  <button
                    type="button"
                    onClick={onNavigateToCheckout}
                    className="py-2.5 px-3 rounded-xl bg-[#d93832] hover:bg-[#e5433d] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Checkout</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddToCart && onAddToCart(lifetimeProduct)}
                  className="w-full py-3 px-4 rounded-xl bg-[#d93832] hover:bg-[#e5433d] active:scale-[0.99] text-white text-xs font-bold tracking-wide transition-all cursor-pointer shadow-md"
                >
                  Add lifetime pass to cart
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
