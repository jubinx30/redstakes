// Mock data for Red Stakes Golf mobile app

export const MOCK_USER = {
  name: "Alex Reed",
  handle: "@alexreed_golf",
  handicap: "+1.4",
  membership: "RSG Founder #0412",
  avatar: "/images/lifestyle_1.png",
  avatarFallback: "AR",
  homeStudio: "Bay 04 • Detroit Metro Club",
  totalShots: "14,892",
  lifetimeSoftware: true,
  currentBag: [
    { id: "driver", name: "Driver", spec: "9.0° • Stealth 2 Plus • Ventus Black 6X", loft: 9.0, type: "wood" },
    { id: "3wood", name: "3-Wood", spec: "15.0° • Qi10 Tour • Ventus TR Blue 7X", loft: 15.0, type: "wood" },
    { id: "5iron", name: "5-Iron", spec: "26.0° • P770 • Dynamic Gold Tour Issue X100", loft: 26.0, type: "iron" },
    { id: "8iron", name: "8-Iron", spec: "37.0° • P770 • Dynamic Gold Tour Issue X100", loft: 37.0, type: "iron" },
    { id: "pw", name: "Pitching Wedge", spec: "46.0° • MG4 • Dynamic Gold Tour Issue S400", loft: 46.0, type: "wedge" },
    { id: "56w", name: "56° Wedge", spec: "56.12° SB • MG4 High Bounce • Tour Issue S400", loft: 56.0, type: "wedge" }
  ]
};

export const TELEMETRY_SHOTS = {
  driver: {
    shotNumber: 24,
    club: "Driver (9.0°)",
    shaft: "Stealth 2 Plus • Ventus Black 6X",
    distance: "278 YD",
    carryYardage: 278,
    totalYardage: 299,
    pinYardage: "241 YD (15.4 FT DOWNHILL)",
    flightMicroStats: {
      apex: "94 FT",
      curvature: "-1.4 DRAW",
      offline: "2.1 R"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "167.4", unit: "MPH", baseline: "168.0", pgaBaseline: 168, status: "OPTIMAL", color: "emerald", percentage: 99 },
      { id: "club-speed", label: "CLUB SPEED", value: "114.2", unit: "MPH", baseline: "115.0", pgaBaseline: 115, status: "OPTIMAL", color: "emerald", percentage: 98 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.47", unit: "", baseline: "1.49", pgaBaseline: 1.49, status: "OPTIMAL", color: "emerald", percentage: 97 },
      { id: "spin-rate", label: "SPIN RATE", value: "2,420", unit: "RPM", baseline: "2,500", pgaBaseline: 2500, status: "IDEAL", note: "Axis: 3.2° L Draw", color: "emerald", percentage: 96 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "12.8", unit: "°", baseline: "11–14°", status: "IN WINDOW", color: "lime", percentage: 92 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "-1.2", unit: "°", baseline: "0.0°", status: "CLOSED DRAW", color: "cyan", percentage: 88 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "+2.4", unit: "°", baseline: "+2.0°", status: "ASCENDING", color: "emerald", percentage: 94 }
    ],
    impactRadar: {
      point: "+2mm Toe • High Flush",
      offsetX: 14,
      offsetY: -6,
      dynamicLoft: "13.6°",
      faceAngle: "0.8° Open",
      clubPath: "2.0° In-to-Out"
    },
    aiCoach: {
      score: "94%",
      recommendation: "Gate Tee Face Centering",
      duration: "2 min 14 sec",
      analysis: "Kinematic sequence fired with 98% rotational efficiency. Slight heel drag avoided; clubface rotated square 0.8ms prior to impact."
    }
  },
  "3wood": {
    shotNumber: 18,
    club: "3-Wood (15.0°)",
    shaft: "Qi10 Tour • Ventus TR Blue 7X",
    distance: "254 YD",
    carryYardage: 246,
    totalYardage: 262,
    pinYardage: "248 YD (2.1 FT UPHILL)",
    flightMicroStats: {
      apex: "102 FT",
      curvature: "-0.8 BABY DRAW",
      offline: "1.2 L"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "158.1", unit: "MPH", baseline: "157.0", pgaBaseline: 157, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "club-speed", label: "CLUB SPEED", value: "108.5", unit: "MPH", baseline: "108.0", pgaBaseline: 108, status: "OPTIMAL", color: "emerald", percentage: 99 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.46", unit: "", baseline: "1.48", pgaBaseline: 1.48, status: "OPTIMAL", color: "emerald", percentage: 96 },
      { id: "spin-rate", label: "SPIN RATE", value: "3,180", unit: "RPM", baseline: "3,200", pgaBaseline: 3200, status: "IDEAL", note: "Axis: 1.8° L", color: "emerald", percentage: 98 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "11.4", unit: "°", baseline: "10–13°", status: "IN WINDOW", color: "lime", percentage: 95 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "-0.6", unit: "°", baseline: "0.0°", status: "SQUARE", color: "cyan", percentage: 95 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "-1.1", unit: "°", baseline: "-1.5°", status: "SWEEPING", color: "emerald", percentage: 96 }
    ],
    impactRadar: {
      point: "DEAD CENTER • PURE FLUSH",
      offsetX: 0,
      offsetY: 2,
      dynamicLoft: "14.2°",
      faceAngle: "0.2° Open",
      clubPath: "0.8° In-to-Out"
    },
    aiCoach: {
      score: "97%",
      recommendation: "Hold Finish Extension",
      duration: "1 min 45 sec",
      analysis: "Near flawless strike trajectory. Smash efficiency meets PGA tour baseline. Apex high enough for soft green landing."
    }
  },
  "8iron": {
    shotNumber: 31,
    club: "8-Iron (37.0°)",
    shaft: "P770 • Dynamic Gold Tour Issue X100",
    distance: "168 YD",
    carryYardage: 164,
    totalYardage: 168,
    pinYardage: "165 YD (FLAT)",
    flightMicroStats: {
      apex: "118 FT",
      curvature: "0.0 STRAIGHT",
      offline: "0.4 L"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "122.4", unit: "MPH", baseline: "120.0", pgaBaseline: 120, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "club-speed", label: "CLUB SPEED", value: "89.6", unit: "MPH", baseline: "88.0", pgaBaseline: 88, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.37", unit: "", baseline: "1.36", pgaBaseline: 1.36, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "spin-rate", label: "SPIN RATE", value: "7,840", unit: "RPM", baseline: "7,800", pgaBaseline: 7800, status: "IDEAL", note: "Axis: 0.1°", color: "emerald", percentage: 100 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "19.2", unit: "°", baseline: "18–21°", status: "IN WINDOW", color: "lime", percentage: 98 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "+0.1", unit: "°", baseline: "0.0°", status: "SQUARE", color: "cyan", percentage: 99 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "-4.6", unit: "°", baseline: "-4.5°", status: "DESCENDING", color: "emerald", percentage: 99 }
    ],
    impactRadar: {
      point: "GROOVE 3 • HIGH CENTER",
      offsetX: -2,
      offsetY: 4,
      dynamicLoft: "28.4°",
      faceAngle: "0.0° Square",
      clubPath: "0.1° In-to-Out"
    },
    aiCoach: {
      score: "99%",
      recommendation: "Tempo Replication 3:1",
      duration: "1 min 10 sec",
      analysis: "Tour-grade compression and spin generation. Ball will check and bite within 3 feet of pitch mark."
    }
  },
  "5iron": {
    shotNumber: 19,
    club: "5-Iron (26.0°)",
    shaft: "P770 • Dynamic Gold Tour Issue X100",
    distance: "212 YD",
    carryYardage: 206,
    totalYardage: 212,
    pinYardage: "210 YD (BUNKER RIGHT)",
    flightMicroStats: {
      apex: "112 FT",
      curvature: "-0.4 SLIGHT DRAW",
      offline: "0.8 L"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "138.6", unit: "MPH", baseline: "137.0", pgaBaseline: 137, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "club-speed", label: "CLUB SPEED", value: "98.2", unit: "MPH", baseline: "97.0", pgaBaseline: 97, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.41", unit: "", baseline: "1.41", pgaBaseline: 1.41, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "spin-rate", label: "SPIN RATE", value: "5,420", unit: "RPM", baseline: "5,500", pgaBaseline: 5500, status: "IDEAL", note: "Axis: 1.1°", color: "emerald", percentage: 98 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "14.8", unit: "°", baseline: "14–17°", status: "IN WINDOW", color: "lime", percentage: 97 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "-0.4", unit: "°", baseline: "0.0°", status: "SQUARE", color: "cyan", percentage: 98 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "-3.8", unit: "°", baseline: "-3.5°", status: "DESCENDING", color: "emerald", percentage: 99 }
    ],
    impactRadar: {
      point: "SWEET SPOT • FLUSH",
      offsetX: 2,
      offsetY: 1,
      dynamicLoft: "21.6°",
      faceAngle: "0.2° Closed",
      clubPath: "0.6° In-to-Out"
    },
    aiCoach: {
      score: "96%",
      recommendation: "Hold Spine Angle",
      duration: "1 min 25 sec",
      analysis: "Solid long-iron compression. Clean turf interaction simulation with optimal landing descent angle of 48 degrees."
    }
  },
  "pw": {
    shotNumber: 27,
    club: "Pitching Wedge (46.0°)",
    shaft: "MG4 • Dynamic Gold Tour Issue S400",
    distance: "136 YD",
    carryYardage: 134,
    totalYardage: 136,
    pinYardage: "135 YD (FRONT PIN)",
    flightMicroStats: {
      apex: "108 FT",
      curvature: "0.0 PIN HIGH",
      offline: "0.2 R"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "102.8", unit: "MPH", baseline: "102.0", pgaBaseline: 102, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "club-speed", label: "CLUB SPEED", value: "83.1", unit: "MPH", baseline: "83.0", pgaBaseline: 83, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.24", unit: "", baseline: "1.23", pgaBaseline: 1.23, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "spin-rate", label: "SPIN RATE", value: "9,250", unit: "RPM", baseline: "9,300", pgaBaseline: 9300, status: "IDEAL", note: "Axis: 0.0°", color: "emerald", percentage: 99 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "24.2", unit: "°", baseline: "23–26°", status: "IN WINDOW", color: "lime", percentage: 99 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "0.0", unit: "°", baseline: "0.0°", status: "DEAD SQUARE", color: "cyan", percentage: 100 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "-5.2", unit: "°", baseline: "-5.0°", status: "TRAPPED", color: "emerald", percentage: 98 }
    ],
    impactRadar: {
      point: "DEAD CENTER SWEET SPOT",
      offsetX: 0,
      offsetY: 0,
      dynamicLoft: "34.2°",
      faceAngle: "0.0° Square",
      clubPath: "0.0° Square"
    },
    aiCoach: {
      score: "98%",
      recommendation: "Pinch & Hold Release",
      duration: "1 min 05 sec",
      analysis: "Laser accurate wedge flight. Clean zip spin with rapid check-and-release pattern."
    }
  },
  "56w": {
    shotNumber: 22,
    club: "56° Wedge (56.0°)",
    shaft: "MG4 High Bounce • Tour Issue S400",
    distance: "104 YD",
    carryYardage: 102,
    totalYardage: 104,
    pinYardage: "105 YD (ELEVATED)",
    flightMicroStats: {
      apex: "96 FT",
      curvature: "0.0 DROP & STOP",
      offline: "0.1 L"
    },
    metrics: [
      { id: "ball-speed", label: "BALL SPEED", value: "88.4", unit: "MPH", baseline: "88.0", pgaBaseline: 88, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "club-speed", label: "CLUB SPEED", value: "76.5", unit: "MPH", baseline: "76.0", pgaBaseline: 76, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "smash-factor", label: "SMASH FACTOR", value: "1.16", unit: "", baseline: "1.15", pgaBaseline: 1.15, status: "OPTIMAL", color: "emerald", percentage: 100 },
      { id: "spin-rate", label: "SPIN RATE", value: "10,180", unit: "RPM", baseline: "10,200", pgaBaseline: 10200, status: "TOUR MAXIMUM", note: "Axis: 0.1°", color: "emerald", percentage: 100 },
      { id: "launch-angle", label: "LAUNCH ANGLE", value: "29.8", unit: "°", baseline: "28–32°", status: "IN WINDOW", color: "lime", percentage: 98 },
      { id: "face-to-path", label: "FACE-TO-PATH", value: "+0.1", unit: "°", baseline: "0.0°", status: "SQUARE", color: "cyan", percentage: 99 },
      { id: "attack-angle", label: "ATTACK ANGLE", value: "-5.8", unit: "°", baseline: "-5.5°", status: "DESCENDING", color: "emerald", percentage: 99 }
    ],
    impactRadar: {
      point: "GROOVE 2 • LOW SWEET SPOT",
      offsetX: 1,
      offsetY: -3,
      dynamicLoft: "42.1°",
      faceAngle: "0.1° Open",
      clubPath: "0.1° In-to-Out"
    },
    aiCoach: {
      score: "99%",
      recommendation: "Low Flight Wedge Control",
      duration: "1 min 15 sec",
      analysis: "High spin generation with controlled apex window. Ball lands softly with immediate 2-foot backspin bite."
    }
  }
};

export const COURSES_CATALOG = [
  { id: "c1", name: "Pebble Bay Links", location: "Monterey, CA", par: 72, yardage: "7,075 YD", difficulty: "Championship", badge: "4K LiDAR", image: "/images/lifestyle_wide.png" },
  { id: "c2", name: "Spyglass Dunes Championship", location: "Carmel, CA", par: 72, yardage: "6,960 YD", difficulty: "Tour Pin", badge: "RSG Tour", image: "/images/simulator_bay.png" },
  { id: "c3", name: "Old Course St. Andrews", location: "Fife, Scotland", par: 72, yardage: "7,305 YD", difficulty: "Links Wind", badge: "LiDAR Ultra", image: "/images/lifestyle_2.png" },
  { id: "c4", name: "Pinehurst No. 2", location: "Pinehurst, NC", par: 70, yardage: "7,588 YD", difficulty: "Extreme Turtleback", badge: "Laser Mapped", image: "/images/lifestyle_1.png" },
  { id: "c5", name: "RSG Ocean Links Arena", location: "Brighton, MI", par: 71, yardage: "7,180 YD", difficulty: "High Stakes", badge: "Arena Hub", image: "/images/header_banner.png" }
];

export const ARENA_LEADERBOARD = [
  { rank: 1, name: "Marcus Vance", country: "US", avatar: "MV", score: "-8", total: 64, thru: "F", prize: "$10,000 + Trophy", isUser: false },
  { rank: 2, name: "Dave K.", country: "CA", avatar: "DK", score: "-7", total: 65, thru: "16", prize: "$5,000", isUser: false },
  { rank: 3, name: "Alex Reed", country: "US", avatar: "AR", score: "-5", total: 67, thru: "14", prize: "$3,500", isUser: true },
  { rank: 4, name: "Tyler H.", country: "UK", avatar: "TH", score: "-4", total: 68, thru: "F", prize: "$2,000", isUser: false },
  { rank: 5, name: "Cameron Diaz", country: "AU", avatar: "CD", score: "-3", total: 69, thru: "17", prize: "$1,500", isUser: false },
  { rank: 6, name: "Soren K.", country: "DK", avatar: "SK", score: "-2", total: 70, thru: "F", prize: "$1,000", isUser: false }
];

export const PRODUCTS = [
  {
    id: "pro-studio-club",
    title: "RSG Pro Studio | Club Edition",
    tagline: "FLAGSHIP TURN-KEY SIMULATOR",
    category: "Studios",
    price: 16500,
    regularPrice: 16500,
    savings: 0,
    image: "/images/shop/pro-studio-club.png",
    imageFit: "cover",
    badge: "FLAGSHIP TURN-KEY",
    deliveryStatus: "IN STOCK • READY IN 30 DAYS",
    sensorBadge: "1,000 FPS SENSOR",
    sensorSub: "OVERHEAD DUAL-VISION",
    rating: 4.9,
    reviewCount: 412,
    description:
      "Bring a premium, American-made golf simulator experience into your home with the RSG Pro Studio | Club Edition. Combines tour-level dual-camera precision with a complete professional studio setup, lifetime RSG Club platform access, and zero recurring software fees.",
    whatsIncluded: [
      "RSG Pro Dual-Camera Overhead Simulator",
      "4' × 10' Pro Stance Mat with flush sensor routing",
      "4K Ultra-Short Throw HD Laser Projector",
      "9'H × 12'W × 5'D Aerospace-Grade Full Enclosure",
      "RSG Club Game Engine & RSG Swing Analysis",
      "Monthly swing analysis with coach Nick Bradley"
    ],
    requirements: "Dedicated space (min. 9'6\" ceiling height) & Windows 11 PC.",
    features: [
      "Dual-camera machine vision ceiling unit (3,200 FPS ball & club capture)",
      "9'H x 12'W x 5'D aerospace-grade acoustic impact enclosure",
      "High-density triple-layer premium woven polyester projection screen",
      "150+ LiDAR 4K courses included with lifetime free software updates",
      "Pro hitting turf with seamless flush stance mat integration",
      "High-spec 4K ultra-short throw laser projector package"
    ],
    reviews: [
      {
        id: "r1",
        author: "Grant M.",
        location: "Austin, TX",
        rating: 5,
        date: "2 weeks ago",
        verified: true,
        title: "Tour-level numbers without the yearly fees",
        comment: "Compared ball speed and spin side-by-side with a Trackman at my club—within 1% across driver and wedges. Having zero annual subscription fees sold me immediately."
      },
      {
        id: "r2",
        author: "Derek H.",
        location: "Bloomfield Hills, MI",
        rating: 5,
        date: "1 month ago",
        verified: true,
        title: "Cleanest turn-key bay on the market",
        comment: "The 9x12x5 enclosure is dead quiet on driver impacts and the 4K projector looks unreal. White-glove setup had us playing Pebble Bay the same afternoon."
      }
    ],
    inCart: true
  },
  {
    id: "pro-studio-vanish",
    title: "RSG Pro Studio | Vanish Edition",
    tagline: "RETRACTABLE GARAGE STUDIO",
    category: "Studios",
    price: 15000,
    regularPrice: 15000,
    savings: 0,
    image: "/images/shop/pro-studio-vanish.gif",
    imageFit: "cover",
    badge: "RETRACTABLE BAY",
    deliveryStatus: "SHIPS IN 2–3 WEEKS",
    sensorBadge: "1,200 FPS VISION",
    sensorSub: "MOTORIZED RETRACTABLE",
    rating: 4.9,
    reviewCount: 164,
    description:
      "The fully retractable golf simulator studio engineered for multi-purpose garages and living spaces. Deploys in seconds with motorized precision and pairs with the RSG Pro overhead launch monitor.",
    whatsIncluded: [
      "RSG Pro Overhead Launch Monitor",
      "Motorized Retractable Impact Screen & Side Curtains",
      "Short-Throw Laser Projector & Ceiling Mount",
      "Pro Hitting Mat & Turf Kit"
    ],
    requirements: "Dedicated space (min. 9'6\" ceiling height) & Windows 11 PC.",
    features: [
      "Full motorized retraction clears your garage or room in under 30 seconds",
      "Overhead dual-camera optical tracking with zero floor clutter",
      "Heavy-duty impact screen rated for 200+ MPH ball speeds",
      "10 included virtual courses with zero mandatory subscriptions"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "pro-studio-edition",
    title: "RSG Pro | Studio Edition",
    tagline: "COMPLETE PRO SIMULATOR BAY",
    category: "Studios",
    price: 12100,
    regularPrice: 12100,
    savings: 0,
    image: "/images/shop/pro-studio-edition.jpg",
    imageFit: "cover",
    badge: "BEST SELLER",
    deliveryStatus: "IN STOCK",
    sensorBadge: "1,200 FPS VISION",
    sensorSub: "DUAL-CAMERA OVERHEAD",
    rating: 4.9,
    reviewCount: 289,
    description:
      "Complete overhead golf simulator package pairing the RSG Pro Launch Monitor with a commercial-grade enclosure, HD projector, and Pro Stance Mat.",
    whatsIncluded: [
      "RSG Pro Dual-Camera Launch Monitor",
      "RSG Premium Simulator Enclosure & Impact Screen",
      "HD Short-Throw Projector",
      "RSG Center Strike Hitting Mat"
    ],
    requirements: "Dedicated space (min. 9' ceiling height) & Windows 11 PC.",
    features: [
      "Ceiling-mounted dual-camera tracking for right- and left-handed play",
      "No marked golf balls required",
      "10 virtual golf courses and 3 practice ranges included",
      "365-day money-back guarantee"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "one-studio-edition",
    title: "RSG One | Studio Edition",
    tagline: "COMPLETE HOME SIMULATOR",
    category: "Studios",
    price: 7100,
    regularPrice: 7100,
    savings: 0,
    image: "/images/shop/one-studio-edition.png",
    imageFit: "cover",
    badge: "POPULAR STUDIO",
    deliveryStatus: "SHIPS IN 5 DAYS",
    sensorBadge: "OPTICAL SPIN",
    sensorSub: "RSG ONE + ENCLOSURE",
    rating: 4.8,
    reviewCount: 215,
    description:
      "Everything you need for an immersive indoor golf studio at home—featuring the RSG One Launch Monitor, full enclosure with impact screen, projector, and stance mat.",
    whatsIncluded: [
      "RSG One Portable Launch Monitor",
      "RSG Standard Simulator Enclosure & Screen",
      "HD Projector & Mounting Kit",
      "Pro Hitting Mat"
    ],
    requirements: "Windows 11 PC for full simulator play.",
    features: [
      "Down-the-line optical tracking with spin-based shot shape",
      "Foam ball & standard golf ball compatible",
      "10 virtual courses + 3 practice ranges included",
      "Quick assembly frame with heavy-duty impact screen"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "one-starter-edition",
    title: "RSG One | Starter Edition",
    tagline: "PRACTICE NET & LAUNCH MONITOR",
    category: "Studios",
    price: 3650,
    regularPrice: 3650,
    savings: 0,
    image: "/images/shop/one-starter-edition.png",
    imageFit: "cover",
    badge: "STARTER BUNDLE",
    deliveryStatus: "SHIPS IN 48 HOURS",
    sensorBadge: "PORTABLE + NET",
    sensorSub: "INDOOR / OUTDOOR",
    rating: 4.8,
    reviewCount: 178,
    description:
      "The fastest way to start practicing at home or in the backyard. Combines the RSG One Launch Monitor with a heavy-duty practice net and stance mat.",
    whatsIncluded: [
      "RSG One Launch Monitor",
      "Heavy-Duty Practice Net",
      "Pro Stance Mat",
      "10 Virtual Courses & 3 Practice Ranges"
    ],
    requirements: "Windows 11 PC or iOS/Android device.",
    features: [
      "15-minute setup for indoor garages or outdoor patios",
      "Tracks ball speed, launch angle, carry, total, and spin",
      "8.5-hour rechargeable battery for range portability",
      "365-day money-back guarantee"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "multi-media-bundle",
    title: "Multi-Media Bundle",
    tagline: "PROJECTOR & ENCLOSURE MEDIA KIT",
    category: "Studios",
    price: 3272.5,
    regularPrice: 3850,
    savings: 577.5,
    image: "/images/shop/multi-media-bundle.png",
    imageFit: "cover",
    badge: "MEDIA BUNDLE",
    deliveryStatus: "IN STOCK",
    sensorBadge: "HD PROJECTION",
    sensorSub: "BAY + VISUALS",
    rating: 4.7,
    reviewCount: 94,
    description:
      "Upgrade any launch monitor into a full-screen theater simulator bay with our matched enclosure, impact screen, turf, and high-lumen projector bundle.",
    whatsIncluded: [
      "RSG Enclosure & Impact Screen",
      "High-Lumen Short-Throw Projector",
      "Pro Hitting Turf & Landing Pad"
    ],
    requirements: "Compatible with RSG Pro, RSG One, or third-party launch monitors.",
    features: [
      "Bright, crisp course visuals even in ambient garage lighting",
      "Triple-layer quiet impact screen",
      "Heavy-duty steel frame and protective side netting"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "pro-launch-monitor",
    title: "RSG Pro Launch Monitor",
    tagline: "CEILING MACHINE VISION",
    category: "Monitors",
    price: 7000,
    regularPrice: 7000,
    savings: 0,
    image: "/images/shop/pro-launch-monitor.png",
    imageFit: "contain",
    badge: "PGA TOUR CALIBRATED",
    deliveryStatus: "SHIPS IN 48 HOURS",
    sensorBadge: "1,200 FPS CAPTURE",
    sensorSub: "DUAL HIGH-SPEED VISION",
    rating: 4.9,
    reviewCount: 684,
    description:
      "RSG Pro delivers premium club and ball data through a synchronized dual-camera system built for precision, consistency, and real performance. Includes 10 full virtual courses, 3 practice ranges, and putting mode with no mandatory subscription.",
    whatsIncluded: [
      "RSG Pro Dual-Camera Launch Monitor",
      "10 Included Virtual Golf Courses (No Subscription)",
      "3 Practice Ranges (Driving, Chipping & Putting)",
      "Online Tournaments & Wager Match Access",
      "Universal Ceiling Mounting Bracket & Gigabit Ethernet"
    ],
    requirements: "Windows 11 PC & dedicated indoor bay with proper ceiling height.",
    features: [
      "1,200 FPS high-speed optical tracking with sub-millimeter precision",
      "Zero marked ball requirement – tracks any standard golf ball",
      "Club path, face angle, impact location, dynamic loft & angle of attack",
      "Ethernet gigabit instant telemetry with <2ms display latency",
      "Mounting hardware & universal ceiling bracket included"
    ],
    reviews: [
      {
        id: "r4",
        author: "Kevin B.",
        location: "Chicago, IL",
        rating: 5,
        date: "1 week ago",
        verified: true,
        title: "Punches way above its price point",
        comment: "No special marked golf balls needed—just tee up your gamer Pro V1 and swing. Face-to-path and spin axis read instantly with zero lag."
      }
    ],
    inCart: false
  },
  {
    id: "rsg-one-portable",
    title: "RSG One Launch Monitor",
    tagline: "HYBRID INDOOR / RANGE UNIT",
    category: "Monitors",
    price: 3000,
    regularPrice: 3000,
    savings: 0,
    image: "/images/shop/one-launch-monitor.png",
    imageFit: "contain",
    badge: "PORTABLE TOUR TECH",
    deliveryStatus: "SAME DAY DISPATCH",
    sensorBadge: "8.5 HR BATTERY",
    sensorSub: "INDOOR / RANGE HYBRID",
    rating: 4.8,
    reviewCount: 529,
    description:
      "Designed for convenience and built for performance, the RSG One features down-the-line optical tracking and delivers advanced shot data and spin-based shot shape from the comfort of home or on the range—now compatible with foam golf balls for indoor safety.",
    whatsIncluded: [
      "RSG One Portable Launch Monitor",
      "10 Virtual Golf Courses & 3 Practice Ranges",
      "Realistic Shot Shape using Spin Logic + Putting Mode",
      "USB-C Fast Charger & Protective Travel Case",
      "Foam Ball & Standard Golf Ball Indoor Compatibility"
    ],
    requirements: "Windows 11 PC for full simulator play, or standalone iOS/Android.",
    features: [
      "Rugged CNC milled aluminum chassis with all-weather water resistance",
      "Built-in 8.5 hour high-capacity lithium battery for driving range sessions",
      "Direct Wi-Fi 6 & Bluetooth 5.3 low-energy connectivity to iOS/Android",
      "High-visibility OLED sunlight display for standalone outdoor practice",
      "Compact footprint fits seamlessly into golf bag side pocket"
    ],
    reviews: [
      {
        id: "r6",
        author: "Travis L.",
        location: "Denver, CO",
        rating: 5,
        date: "5 days ago",
        verified: true,
        title: "Simple to set up, dead-on carry numbers",
        comment: "Takes 30 seconds to align down-the-line. I use it in my garage with foam balls during the week and bring it to the range on Saturdays."
      }
    ],
    inCart: false
  },
  {
    id: "sportscreen-enclosure",
    title: "RSG SportScreen Premium Square Pole Enclosure",
    tagline: "HEAVY-DUTY SQUARE POLE BAY",
    category: "Bays",
    price: 2400,
    regularPrice: 2400,
    savings: 0,
    image: "/images/shop/sportscreen-enclosure.jpg",
    imageFit: "cover",
    badge: "COMMERCIAL GRADE",
    deliveryStatus: "IN STOCK",
    sensorBadge: "SQUARE POLE",
    sensorSub: "SPORTSCREEN SERIES",
    rating: 4.9,
    reviewCount: 112,
    description:
      "Commercial-grade square pole simulator enclosure paired with SportScreen impact protection for ultra-quiet, wrinkle-free 4K projection.",
    whatsIncluded: [
      "Square Pole Structural Steel Frame",
      "SportScreen Premium Impact Screen",
      "Blackout Acoustic Side & Top Panels"
    ],
    requirements: "Flat indoor flooring.",
    features: [
      "Rigid square-tube framing eliminates screen sag",
      "Acoustic dampening side walls reduce driver noise",
      "Supports 4K ultra-short-throw projection"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "pro-bay",
    title: "Red Stakes Golf Pro Bay",
    tagline: "MULTI-SIZE STUDIO ENCLOSURE",
    category: "Bays",
    price: 2300,
    regularPrice: 2300,
    savings: 0,
    image: "/images/shop/pro-bay.jpg",
    imageFit: "cover",
    badge: "PRO BAY",
    deliveryStatus: "IN STOCK",
    sensorBadge: "MULTI-SIZE",
    sensorSub: "CUSTOM FIT BAY",
    rating: 4.8,
    reviewCount: 143,
    description:
      "Available in multiple widths and depths to fit garages, basements, and commercial bays. Built with heavy-duty aluminum framing and premium impact screen.",
    whatsIncluded: [
      "Modular Pro Bay Frame",
      "Triple-Layer Impact Screen",
      "Protective Foam Pole Pads & Side Netting"
    ],
    requirements: "Flat indoor flooring.",
    features: [
      "Available in multiple sizes to fit your room",
      "High-contrast woven impact screen",
      "Tool-free corner connectors for fast setup"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "premium-enclosure",
    title: "RSG Premium Enclosure",
    tagline: "HIGH-DENSITY IMPACT ENCLOSURE",
    category: "Bays",
    price: 1470,
    regularPrice: 1470,
    savings: 0,
    image: "/images/shop/premium-enclosure.jpg",
    imageFit: "cover",
    badge: "POPULAR BAY",
    deliveryStatus: "SHIPS IN 48 HOURS",
    sensorBadge: "HD SCREEN",
    sensorSub: "PREMIUM SERIES",
    rating: 4.9,
    reviewCount: 204,
    description:
      "Our most popular home simulator enclosure, combining a rigid powder-coated frame with a high-definition triple-layer impact screen.",
    whatsIncluded: [
      "RSG Premium Steel Frame",
      "HD Triple-Layer Impact Screen",
      "Light-Blocking Top & Side Shroud"
    ],
    requirements: "Flat indoor flooring.",
    features: [
      "Blocks ambient light for crisp projection contrast",
      "Rated for full-speed driver shots up to 210 MPH",
      "Quick bungee tensioning system"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "standard-enclosure",
    title: "RSG Standard Enclosure",
    tagline: "ESSENTIAL SIMULATOR BAY",
    category: "Bays",
    price: 1200,
    regularPrice: 1200,
    savings: 0,
    image: "/images/shop/standard-enclosure.jpg",
    imageFit: "cover",
    badge: "VALUE PICK",
    deliveryStatus: "IN STOCK",
    sensorBadge: "STANDARD BAY",
    sensorSub: "GARAGE READY",
    rating: 4.8,
    reviewCount: 186,
    description:
      "Clean, reliable simulator enclosure designed for residential garages and spare rooms—delivering great screen tension and ball containment.",
    whatsIncluded: [
      "RSG Standard Frame Kit",
      "Woven Impact Projection Screen",
      "Side & Top Enclosure Panels"
    ],
    requirements: "Flat indoor flooring.",
    features: [
      "Compact 5-foot depth fits standard garages",
      "Smooth projection surface with minimal bounce-back",
      "Easy two-person assembly"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "portable-enclosure",
    title: "RSG Portable Enclosure",
    tagline: "FOLDABLE POP-UP BAY",
    category: "Bays",
    price: 1200,
    regularPrice: 1200,
    savings: 0,
    image: "/images/shop/portable-enclosure.jpg",
    imageFit: "contain",
    badge: "PORTABLE",
    deliveryStatus: "IN STOCK",
    sensorBadge: "QUICK SETUP",
    sensorSub: "FOLDABLE FRAME",
    rating: 4.7,
    reviewCount: 92,
    description:
      "Set up and tear down your golf simulator bay in minutes. Ideal for renters, shared garages, and seasonal indoor practice.",
    whatsIncluded: [
      "Collapsible Portable Frame",
      "Detachable Impact Screen",
      "Carry & Storage Bag"
    ],
    requirements: "Flat indoor or covered patio surface.",
    features: [
      "Lightweight collapsible frame packs away cleanly",
      "Full projector-ready white impact screen",
      "Side barrier wings catch mis-hits"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "practice-enclosure",
    title: "Golf Practice Enclosure",
    tagline: "ENTRY PRACTICE NET & SCREEN",
    category: "Bays",
    price: 499,
    regularPrice: 499,
    savings: 0,
    image: "/images/shop/practice-enclosure.jpg",
    imageFit: "cover",
    badge: "ENTRY BAY",
    deliveryStatus: "SAME DAY DISPATCH",
    sensorBadge: "PRACTICE BAY",
    sensorSub: "INDOOR / OUTDOOR",
    rating: 4.7,
    reviewCount: 141,
    description:
      "Affordable, high-durability practice cage with integrated impact screen—perfect for pairing with the RSG One Launch Monitor.",
    whatsIncluded: [
      "Practice Cage Frame & Netting",
      "Center Impact Target Screen"
    ],
    requirements: "Indoor or outdoor level ground.",
    features: [
      "Full side and top netting for worry-free wedge & driver swings",
      "Works with standard or foam golf balls",
      "Sets up in under 20 minutes"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "club-lifetime",
    title: "RSG Club Lifetime",
    tagline: "UNLIMITED LIFETIME MEMBERSHIP",
    category: "Gear",
    price: 750,
    regularPrice: 750,
    savings: 0,
    image: "/images/shop/club-lifetime.png",
    imageFit: "contain",
    badge: "LIFETIME ACCESS",
    deliveryStatus: "INSTANT DIGITAL ACTIVATION",
    sensorBadge: "150+ COURSES",
    sensorSub: "ZERO ANNUAL FEES",
    rating: 5.0,
    reviewCount: 310,
    description:
      "One-time upgrade unlocking all 150+ LiDAR 4K courses, online tournaments, wager matches, and lifetime software updates for your RSG Launch Monitor.",
    whatsIncluded: [
      "Lifetime RSG Club Software License",
      "150+ LiDAR-Mapped 4K Courses",
      "Online Arena Tournaments & Wager Play",
      "All Future Course & Feature Updates"
    ],
    requirements: "RSG Pro or RSG One Launch Monitor.",
    features: [
      "Pay once—never pay an annual simulator subscription",
      "Instant account activation upon checkout",
      "Includes cloud shot history & AI swing telemetry"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "center-strike-mat",
    title: "RSG Center Strike Mat",
    tagline: "PRECISION TURF & STANCE MAT",
    category: "Gear",
    price: 799,
    regularPrice: 799,
    savings: 0,
    image: "/images/shop/center-strike-mat.jpg",
    imageFit: "contain",
    badge: "TOUR STANCE TECH",
    deliveryStatus: "IN STOCK",
    sensorBadge: "5' X 5' SURFACE",
    sensorSub: "TRUE-TURF REAL FEEL",
    rating: 4.8,
    reviewCount: 318,
    description:
      "Built with high-density shock-absorbing foam and dual-pile True-Turf that accepts real wooden tees while eliminating wrist and elbow fatigue.",
    whatsIncluded: [
      "RSG Center Strike Hitting Mat (1.25\" thick)",
      "Heavy-Duty Non-Slip Rubber Underlayment",
      "Adjustable Rubber Tee Holders"
    ],
    requirements: "Flat indoor concrete, wood, or garage flooring.",
    features: [
      "True-Turf dual pile realistic grass feel that accepts real wooden tees",
      "Prevents joint fatigue and elbow strain with medical shock dampening",
      "Heavy duty non-slip rubber base resistant to indoor humidity"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "terrashield",
    title: "TerraShield Enclosure",
    tagline: "FLOOR PROJECTOR ARMOR",
    category: "Gear",
    price: 349.99,
    regularPrice: 349.99,
    savings: 0,
    image: "/images/shop/terrashield.jpg",
    imageFit: "contain",
    badge: "BAY PROTECTION",
    deliveryStatus: "IN STOCK",
    sensorBadge: "TURF TOPPED",
    sensorSub: "STEEL SHIELD",
    rating: 4.9,
    reviewCount: 87,
    description:
      "Heavy-duty steel floor projector enclosure topped with realistic turf to protect your short-throw projector from stray golf balls and club hits.",
    whatsIncluded: [
      "TerraShield Powder-Coated Steel Housing",
      "Integrated Turf Topper",
      "Ventilation & Cable Pass-Through Ports"
    ],
    requirements: "Compatible with floor-mounted short-throw projectors.",
    features: [
      "Deflects 180+ MPH golf ball impacts safely",
      "Side ventilation keeps projectors cool during long sessions",
      "Blends seamlessly into simulator bay turf"
    ],
    reviews: [],
    inCart: false
  },
  {
    id: "usb-cable",
    title: "High-Speed USB Cable",
    tagline: "SHIELDED TELEMETRY CABLE",
    category: "Gear",
    price: 30,
    regularPrice: 30,
    savings: 0,
    image: "/images/shop/usb-cable.jpg",
    imageFit: "contain",
    badge: "ESSENTIAL GEAR",
    deliveryStatus: "SAME DAY DISPATCH",
    sensorBadge: "HIGH-SPEED",
    sensorSub: "DATA LINK",
    rating: 4.9,
    reviewCount: 152,
    description:
      "Shielded high-speed USB data cable engineered for rock-solid, zero-drop telemetry between your RSG Launch Monitor and simulator PC.",
    whatsIncluded: [
      "High-Speed Shielded USB Cable"
    ],
    requirements: "Standard USB port.",
    features: [
      "EMI-shielded jacket prevents signal interference in simulator bays",
      "Reinforced strain-relief connectors",
      "Plug-and-play compatibility with RSG hardware"
    ],
    reviews: [],
    inCart: false
  }
];

export const RSG_TOURNAMENTS = [
  {
    id: 'rsg-stroke-play',
    title: 'RSG Club Stroke Play',
    shortTitle: 'Club Stroke Play',
    course: "Palmer's Place",
    format: '18 Holes · Stroke Play',
    scoringType: 'stroke',
    status: 'LIVE',
    roundLabel: 'Round 2 of 2',
    timeRemaining: '4d 06h',
    prizePool: '$5,000 Club Credit + Trophy',
    entryLabel: 'Included with Club',
    players: 618,
    defaultEntered: false,
    leaderboard: [
      { rank: 1, name: 'Marcus Vance', avatar: 'MV', club: 'Scottsdale Bay', hcp: '+2.1', thru: 'F', gross: '-6 (66)', net: '-4 (68)', prize: '$2,000', stats: { fir: '86%', gir: '83%', putts: '27', bestHole: 'Eagle #13' }, isUser: false },
      { rank: 2, name: 'Dave K.', avatar: 'DK', club: 'Toronto Links', hcp: '+1.8', thru: '16', gross: '-5 (67)', net: '-4 (68)', prize: '$1,200', stats: { fir: '79%', gir: '78%', putts: '28', bestHole: 'Birdie #11' }, isUser: false },
      { rank: 3, name: 'Tyler H.', avatar: 'TH', club: 'London Studio', hcp: '+0.9', thru: 'F', gross: '-4 (68)', net: '-3 (69)', prize: '$800', stats: { fir: '71%', gir: '72%', putts: '29', bestHole: 'Birdie #17' }, isUser: false },
      { rank: 4, name: 'Cameron D.', avatar: 'CD', club: 'Melbourne Club', hcp: '+1.2', thru: '17', gross: '-3 (69)', net: '-2 (70)', prize: '$500', stats: { fir: '75%', gir: '72%', putts: '30', bestHole: 'Birdie #9' }, isUser: false },
      { rank: 5, name: 'Soren K.', avatar: 'SK', club: 'Copenhagen Bay', hcp: '0.4', thru: 'F', gross: '-2 (70)', net: '-2 (70)', prize: '$300', stats: { fir: '68%', gir: '67%', putts: '29', bestHole: 'Birdie #4' }, isUser: false },
      { rank: 6, name: 'Elena R.', avatar: 'ER', club: 'Austin Metro', hcp: '1.6', thru: '15', gross: '-1 (71)', net: '-3 (69)', prize: '$200', stats: { fir: '82%', gir: '67%', putts: '30', bestHole: 'Birdie #12' }, isUser: false },
      { rank: 7, name: 'Jordan M.', avatar: 'JM', club: 'Chicago Club', hcp: '2.3', thru: 'F', gross: 'E (72)', net: '-2 (70)', prize: '—', stats: { fir: '64%', gir: '61%', putts: '31', bestHole: 'Birdie #6' }, isUser: false }
    ]
  },
  {
    id: 'ctp-hole-7',
    title: 'Closest to the Pin — Hole 7',
    shortTitle: 'Hole 7 CTP',
    course: 'Oregon Dunes',
    format: '1 Hole · 164 yds · Live Stakes',
    scoringType: 'ctp',
    status: 'LIVE',
    roundLabel: '3 Attempts Max',
    timeRemaining: '2d 14h',
    prizePool: '$1,500 + RSG Pro Pack',
    entryLabel: 'Free Entry',
    players: 342,
    defaultEntered: true,
    leaderboard: [
      { rank: 1, name: 'Liam O.', avatar: 'LO', club: 'Portland Bay', hcp: '+0.4', thru: '3/3', gross: '1 ft 7 in', net: '1 ft 7 in', prize: '$750', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 8i' }, isUser: false },
      { rank: 2, name: 'Noah P.', avatar: 'NP', club: 'Seattle Studio', hcp: '1.1', thru: '3/3', gross: '2 ft 2 in', net: '2 ft 2 in', prize: '$400', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 7i' }, isUser: false },
      { rank: 3, name: 'Alex Reed', avatar: 'AR', club: 'Detroit Metro', hcp: '+1.4', thru: '2/3', gross: '3 ft 4 in', net: '3 ft 4 in', prize: '$225', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 8i' }, isUser: true },
      { rank: 4, name: 'Priya S.', avatar: 'PS', club: 'Bay Area Club', hcp: '2.8', thru: '3/3', gross: '4 ft 1 in', net: '4 ft 1 in', prize: '$125', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 7i' }, isUser: false },
      { rank: 5, name: 'Marcus Vance', avatar: 'MV', club: 'Scottsdale Bay', hcp: '+2.1', thru: '1/3', gross: '5 ft 6 in', net: '5 ft 6 in', prize: '—', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 8i' }, isUser: false },
      { rank: 6, name: 'Devon W.', avatar: 'DW', club: 'Denver Links', hcp: '3.5', thru: '3/3', gross: '6 ft 9 in', net: '6 ft 9 in', prize: '—', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '164 yds · 7i' }, isUser: false }
    ]
  },
  {
    id: 'oak-hill-par3',
    title: 'Oak Hill Par 3 Tourney',
    shortTitle: 'Oak Hill Par 3',
    course: 'Oak Hill Par 3',
    format: '4 Holes · Stroke Play',
    scoringType: 'stroke',
    status: 'OPEN',
    roundLabel: 'Single Round',
    timeRemaining: '3d 08h',
    prizePool: '$1,200 Pro Shop Credit',
    entryLabel: 'Included with Club',
    players: 184,
    defaultEntered: false,
    leaderboard: [
      { rank: 1, name: 'Soren K.', avatar: 'SK', club: 'Copenhagen Bay', hcp: '0.4', thru: 'F', gross: '-3 (9)', net: '-3 (9)', prize: '$600', stats: { fir: '—', gir: '100%', putts: '5', bestHole: 'Birdie #3' }, isUser: false },
      { rank: 2, name: 'Elena R.', avatar: 'ER', club: 'Austin Metro', hcp: '1.6', thru: 'F', gross: '-2 (10)', net: '-3 (9)', prize: '$350', stats: { fir: '—', gir: '75%', putts: '6', bestHole: 'Birdie #2' }, isUser: false },
      { rank: 3, name: 'Dave K.', avatar: 'DK', club: 'Toronto Links', hcp: '+1.8', thru: '3', gross: '-2 (7)', net: '-2 (7)', prize: '$150', stats: { fir: '—', gir: '100%', putts: '4', bestHole: 'Birdie #1' }, isUser: false },
      { rank: 4, name: 'Jordan M.', avatar: 'JM', club: 'Chicago Club', hcp: '2.3', thru: 'F', gross: '-1 (11)', net: '-2 (10)', prize: '$100', stats: { fir: '—', gir: '75%', putts: '7', bestHole: 'Birdie #4' }, isUser: false },
      { rank: 5, name: 'Tyler H.', avatar: 'TH', club: 'London Studio', hcp: '+0.9', thru: 'F', gross: 'E (12)', net: 'E (12)', prize: '—', stats: { fir: '—', gir: '50%', putts: '7', bestHole: 'Par #2' }, isUser: false }
    ]
  },
  {
    id: 'coastal-ctp',
    title: 'Coastal Challenge CTP',
    shortTitle: 'Coastal CTP',
    course: 'Coastal Challenge',
    format: 'Par 3 · 157 yds',
    scoringType: 'ctp',
    status: 'LIVE',
    roundLabel: '3 Attempts Max',
    timeRemaining: '1d 19h',
    prizePool: '$1,000 + RSG Towel Pack',
    entryLabel: 'Free Entry',
    players: 219,
    defaultEntered: false,
    leaderboard: [
      { rank: 1, name: 'Cameron D.', avatar: 'CD', club: 'Melbourne Club', hcp: '+1.2', thru: '3/3', gross: '2 ft 4 in', net: '2 ft 4 in', prize: '$500', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '157 yds · 8i' }, isUser: false },
      { rank: 2, name: 'Elena R.', avatar: 'ER', club: 'Austin Metro', hcp: '1.6', thru: '3/3', gross: '2 ft 11 in', net: '2 ft 11 in', prize: '$275', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '157 yds · 7i' }, isUser: false },
      { rank: 3, name: 'Dave K.', avatar: 'DK', club: 'Toronto Links', hcp: '+1.8', thru: '2/3', gross: '3 ft 8 in', net: '3 ft 8 in', prize: '$150', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '157 yds · 8i' }, isUser: false },
      { rank: 4, name: 'Noah P.', avatar: 'NP', club: 'Seattle Studio', hcp: '1.1', thru: '3/3', gross: '4 ft 5 in', net: '4 ft 5 in', prize: '$75', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '157 yds · 8i' }, isUser: false },
      { rank: 5, name: 'Priya S.', avatar: 'PS', club: 'Bay Area Club', hcp: '2.8', thru: '3/3', gross: '5 ft 2 in', net: '5 ft 2 in', prize: '—', stats: { fir: '100%', gir: '100%', putts: '—', bestHole: '157 yds · 7i' }, isUser: false }
    ]
  }
];

export const RSG_CLUB_TOURNAMENTS = [
  {
    id: "rsg-club-championship",
    title: "RSG Club Championship",
    course: "Palmer's Place",
    format: "18 Holes · Stroke Play",
    purse: "$5,000 Purse",
    status: "LIVE",
    roundLabel: "Round 2 in progress",
    timeRemaining: "1d 18h",
    playersCount: 618,
    defaultEntered: true,
    leaderboard: [
      {
        rank: 1,
        name: "Marcus Vance",
        avatar: "MV",
        handicap: "+2.4",
        thru: "F",
        score: "-8",
        netScore: "-6",
        total: 64,
        prize: "$2,000",
        isUser: false,
        stats: { front: 32, back: 32, gir: "83%", fw: "79%", avgDrive: "294 YD" }
      },
      {
        rank: 2,
        name: "Dave K.",
        avatar: "DK",
        handicap: "+0.9",
        thru: "16",
        score: "-7",
        netScore: "-6",
        total: 65,
        prize: "$1,250",
        isUser: false,
        stats: { front: 33, back: 32, gir: "78%", fw: "71%", avgDrive: "286 YD" }
      },
      {
        rank: 3,
        name: "Alex Reed",
        avatar: "AR",
        handicap: "+1.4",
        thru: "14",
        score: "-5",
        netScore: "-4",
        total: 67,
        prize: "$750",
        isUser: true,
        stats: { front: 33, back: 34, gir: "75%", fw: "78%", avgDrive: "289 YD" }
      },
      {
        rank: 4,
        name: "Tyler H.",
        avatar: "TH",
        handicap: "1.2",
        thru: "F",
        score: "-4",
        netScore: "-5",
        total: 68,
        prize: "$500",
        isUser: false,
        stats: { front: 35, back: 33, gir: "72%", fw: "64%", avgDrive: "278 YD" }
      },
      {
        rank: 5,
        name: "Soren K.",
        avatar: "SK",
        handicap: "2.1",
        thru: "F",
        score: "-2",
        netScore: "-4",
        total: 70,
        prize: "$300",
        isUser: false,
        stats: { front: 34, back: 36, gir: "67%", fw: "71%", avgDrive: "274 YD" }
      },
      {
        rank: 6,
        name: "Jordan Miller",
        avatar: "JM",
        handicap: "+0.8",
        thru: "15",
        score: "-1",
        netScore: "E",
        total: 71,
        prize: "$200",
        isUser: false,
        stats: { front: 36, back: 35, gir: "61%", fw: "69%", avgDrive: "281 YD" }
      }
    ]
  },
  {
    id: "oregon-dunes-major",
    title: "Oregon Dunes Major",
    course: "Oregon Dunes",
    format: "18 Holes · Net + Gross",
    purse: "$2,500 Purse",
    status: "LIVE",
    roundLabel: "Final round",
    timeRemaining: "2d 14h",
    playersCount: 412,
    defaultEntered: false,
    leaderboard: [
      {
        rank: 1,
        name: "Elena Rostova",
        avatar: "ER",
        handicap: "0.4",
        thru: "F",
        score: "-6",
        netScore: "-6",
        total: 66,
        prize: "$1,000",
        isUser: false,
        stats: { front: 32, back: 34, gir: "80%", fw: "86%", avgDrive: "268 YD" }
      },
      {
        rank: 2,
        name: "Marcus Vance",
        avatar: "MV",
        handicap: "+2.4",
        thru: "F",
        score: "-5",
        netScore: "-3",
        total: 67,
        prize: "$650",
        isUser: false,
        stats: { front: 34, back: 33, gir: "78%", fw: "75%", avgDrive: "296 YD" }
      },
      {
        rank: 3,
        name: "Chris P.",
        avatar: "CP",
        handicap: "3.5",
        thru: "17",
        score: "-3",
        netScore: "-6",
        total: 69,
        prize: "$450",
        isUser: false,
        stats: { front: 35, back: 34, gir: "72%", fw: "71%", avgDrive: "272 YD" }
      },
      {
        rank: 4,
        name: "Alex Reed",
        avatar: "AR",
        handicap: "+1.4",
        thru: "12",
        score: "-2",
        netScore: "-1",
        total: 70,
        prize: "$250",
        isUser: true,
        stats: { front: 35, back: 35, gir: "70%", fw: "75%", avgDrive: "285 YD" }
      },
      {
        rank: 5,
        name: "Liam O'Connor",
        avatar: "LO",
        handicap: "1.8",
        thru: "F",
        score: "E",
        netScore: "-2",
        total: 72,
        prize: "$150",
        isUser: false,
        stats: { front: 36, back: 36, gir: "61%", fw: "64%", avgDrive: "279 YD" }
      }
    ]
  },
  {
    id: "oak-hill-par3-shootout",
    title: "Oak Hill Par 3 Shootout",
    course: "Oak Hill Par 3",
    format: "9 Holes · Par 27",
    purse: "$1,000 Purse",
    status: "OPEN",
    roundLabel: "Qualifying open",
    timeRemaining: "3d 08h",
    playersCount: 184,
    defaultEntered: false,
    leaderboard: [
      {
        rank: 1,
        name: "Tyler H.",
        avatar: "TH",
        handicap: "1.2",
        thru: "F",
        score: "-4",
        netScore: "-4",
        total: 23,
        prize: "$450",
        isUser: false,
        stats: { front: 23, back: "-", gir: "89%", fw: "100%", avgDrive: "162 YD" }
      },
      {
        rank: 2,
        name: "Dave K.",
        avatar: "DK",
        handicap: "+0.9",
        thru: "F",
        score: "-3",
        netScore: "-3",
        total: 24,
        prize: "$300",
        isUser: false,
        stats: { front: 24, back: "-", gir: "78%", fw: "100%", avgDrive: "158 YD" }
      },
      {
        rank: 3,
        name: "Jordan Miller",
        avatar: "JM",
        handicap: "+0.8",
        thru: "8",
        score: "-2",
        netScore: "-2",
        total: 25,
        prize: "$150",
        isUser: false,
        stats: { front: 25, back: "-", gir: "75%", fw: "100%", avgDrive: "160 YD" }
      },
      {
        rank: 4,
        name: "Soren K.",
        avatar: "SK",
        handicap: "2.1",
        thru: "F",
        score: "-1",
        netScore: "-2",
        total: 26,
        prize: "$100",
        isUser: false,
        stats: { front: 26, back: "-", gir: "67%", fw: "100%", avgDrive: "155 YD" }
      }
    ]
  }
];
