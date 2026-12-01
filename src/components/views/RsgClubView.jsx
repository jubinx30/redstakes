import { useState } from 'react';
import { Trophy, Check, CheckCircle2, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../../data/mockData';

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

export default function RsgClubView({ cart = [], onAddToCart, onNavigateToCheckout }) {
  const [activeSubTab, setActiveSubTab] = useState('courses'); // 'courses' | 'membership'
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enteredEvents, setEnteredEvents] = useState(() =>
    CLUB_EVENTS.reduce((acc, ev) => ({ ...acc, [ev.id]: ev.defaultEntered }), {})
  );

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

  const visibleEvents = selectedCourse
    ? CLUB_EVENTS.filter((ev) => ev.course === selectedCourse)
    : CLUB_EVENTS;

  return (
    <div className="flex flex-col gap-4 px-4 pt-3 pb-8 text-left animate-fade-in">
      {/* Pill Tab Switcher */}
      <div className="w-full p-1 rounded-xl bg-[#252d3d] light:bg-slate-200/80 border border-white/10 light:border-slate-900/10 grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setActiveSubTab('courses')}
          className={`py-2 px-3 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
            activeSubTab === 'courses'
              ? 'bg-[#dc2626] light:bg-[#dc2626] !text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
              : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
          }`}
        >
          Courses &amp; Play
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('membership')}
          className={`py-2 px-3 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
            activeSubTab === 'membership'
              ? 'bg-[#dc2626] light:bg-[#dc2626] !text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
              : 'text-gray-400 light:text-slate-600 hover:text-gray-200 light:hover:text-slate-900'
          }`}
        >
          Membership
        </button>
      </div>

      {activeSubTab === 'courses' ? (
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
      ) : (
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
