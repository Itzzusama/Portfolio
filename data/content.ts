// Everything a client reads on the page lives here.

export const person = {
  name: "Usama Aman",
  /** Put a picture in public/ and write its path here, for example "/me.jpg". */
  photo: "",
  email: "usamaaman123@gmail.com",
  whatsapp: "https://wa.me/923071224772",
  fiverr: "https://www.fiverr.com/itzzaman",
  linkedin: "https://www.linkedin.com/in/usama-aman-039a20175/",
  github: "https://github.com/Itzzusama",
};

/** The messages a visitor can pick from after pressing WhatsApp. */
export const whatsappMessages = [
  "Hi Usama, I need a mobile app for my business.",
  "Hi Usama, I need a website.",
  "Hi Usama, my app has a problem. Can you fix it?",
  "Hi Usama, how much would my project cost?",
];

export const about = {
  statement:
    "I have spent five years building apps for other people's businesses. Rides, rentals, auctions, tailors, medicine reminders. Most of them run on iPhone and Android from one codebase.",
  facts: [
    ["Based in", "Lahore, Pakistan"],
    ["Builds with", "React Native, React, Node.js"],
    ["Goes native in", "Swift, Kotlin, Java"],
    ["Studied", "Computer Science, University of Gujrat"],
    ["Speaks", "Urdu and English"],
  ],
};

/** The things that fall into the toolbox on the home page. */
export const tools = [
  "React Native", "Next.js", "TypeScript", "Node.js", "Swift", "Kotlin", "Firebase", "MongoDB", "MySQL", "Stripe",
  "PayPal", "Google Maps", "Mapbox", "Socket.io", "Redux", "GraphQL", "Tailwind", "AWS", "Figma", "GPS tracking", "Push notifications",
];

/** Apps shown on the home page. The rest live on /portfolio. */
export const featured = ["saintkitts", "fliptick", "bins"];

export type App = {
  id: string;
  name: string;
  line: string;
  detail: string;
  built: string;
  icon: string;
  screens: string[];
  color: string;
  play?: string;
  ios?: string;
  site?: string;
};

export const apps: App[] = [
  {
    id: "saintkitts",
    name: "SaintKitts",
    line: "Rides and island tours in one app.",
    detail:
      "Riders book a car, follow it on the map and pay by card. Visitors use the same app to find and book tours.",
    built: "React Native, Node.js, MongoDB, Socket.io, Google Maps, Stripe",
    icon: "/icons/cab.webp",
    screens: ["/screens/saintkitts-1.webp", "/screens/saintkitts-2.webp"],
    color: "#4C294F",
    play: "https://play.google.com/store/apps/details?id=com.cabkn.app",
  },
  {
    id: "driver",
    name: "SaintKitts Driver",
    line: "The other half of the ride.",
    detail:
      "Drivers accept requests, follow the best route and see what they earned today. Location keeps updating in the background.",
    built: "React Native, native background service, Node.js, Socket.io",
    icon: "/icons/driver.webp",
    screens: ["/screens/driver-1.webp", "/screens/driver-2.webp"],
    color: "#321B35",
    play: "https://play.google.com/store/apps/details?id=com.cabkndriver.app",
  },
  {
    id: "bins",
    name: "Bins App",
    line: "Rent a dumpster from your phone.",
    detail:
      "Customers pick a size, a date and a drop-off spot, then pay. The company sees every order and sends a driver.",
    built: "React Native, Node.js, Stripe",
    icon: "/icons/bins.webp",
    screens: ["/screens/bins-1.webp", "/screens/bins-2.webp"],
    color: "#744B78",
    play: "https://play.google.com/store/apps/details?id=com.binsdumpsterrentals.app",
    ios: "https://apps.apple.com/pk/app/bins-app-dumpster-rental/id6736512889",
  },
  {
    id: "fliptick",
    name: "FlipTick",
    line: "Plan the day, then press Start.",
    detail:
      "Time blocks turn into a full-screen flip clock you can read from across the room. Reports show where the hours went.",
    built: "iPhone, iPad, Android and Apple Watch",
    icon: "/icons/fliptick.webp",
    screens: ["/screens/fliptick-1.webp", "/screens/fliptick-2.webp"],
    color: "#6E5230",
    play: "https://play.google.com/store/apps/details?id=com.ember.studyapp",
    ios: "https://apps.apple.com/app/id6806629449",
    site: "https://fliptick.riservo.tech/",
  },
  {
    id: "caresafe",
    name: "CareSafe",
    line: "Never wonder if you took it.",
    detail:
      "Medicine reminders, refill alerts and a way for family to follow along. Shared data is end-to-end encrypted.",
    built: "iPhone and Apple Watch",
    icon: "/icons/caresafe.webp",
    screens: ["/screens/caresafe-1.webp"],
    color: "#4A3A78",
    ios: "https://apps.apple.com/app/id6819983217",
    site: "https://caresafe.riservo.tech/",
  },
  {
    id: "walfajr",
    name: "WalFajr",
    line: "An alarm that makes sure you are up.",
    detail:
      "It keeps ringing until you solve a short challenge. Prayer times are worked out on the phone, with no internet.",
    built: "iPhone, Android and Apple Watch, 17 languages",
    icon: "/icons/walfajr.webp",
    screens: ["/screens/walfajr-1.webp"],
    color: "#2C3A44",
    play: "https://play.google.com/store/apps/details?id=com.prayerwake.app",
    ios: "https://apps.apple.com/app/id6819984316",
    site: "https://walfajr.riservo.tech/",
  },
  {
    id: "liberio",
    name: "Liberio",
    line: "Screen time limits that hold.",
    detail:
      "Block distracting apps in one tap, set daily limits that really lock, and keep the phone quiet at night.",
    built: "iPhone",
    icon: "/icons/liberio.webp",
    screens: ["/screens/liberio-1.webp"],
    color: "#7A4A3C",
    ios: "https://apps.apple.com/app/id6837964466",
    site: "https://liberio.riservo.tech/",
  },
  {
    id: "kolla",
    name: "Kolla",
    line: "Photo collages, ready to post.",
    detail: "Pick a template, drop in the photos and share it as a post, a story or a video.",
    built: "iPhone",
    icon: "/icons/kolla.webp",
    screens: ["/screens/kolla-1.webp"],
    color: "#5C2F4A",
    ios: "https://apps.apple.com/app/id6847542251",
    site: "https://kolla.riservo.tech/",
  },
  {
    id: "darzi",
    name: "Darzi Live",
    line: "Find a tailor and send your size.",
    detail:
      "Customers choose a local tailor, save their measurements, add a photo or voice note and pick a pickup date.",
    built: "React Native, Firebase",
    icon: "/icons/darzi.webp",
    screens: ["/screens/darzi-1.webp", "/screens/darzi-2.webp"],
    color: "#6B5320",
    play: "https://play.google.com/store/apps/details?id=com.darziLiveappLive",
  },
];

/** Live apps that are listed but not shown on the big phone. */
export const alsoLive = [
  {
    name: "Castle Auction",
    line: "Live bidding with instant updates",
    icon: "/icons/castle.webp",
    play: "https://play.google.com/store/apps/details?id=com.castleauction.app",
    ios: "https://apps.apple.com/pk/app/castleauction/id6746262462",
  },
  {
    name: "Variety Pals",
    line: "Find people to game with, then chat",
    icon: "/icons/variety.webp",
    ios: "https://apps.apple.com/pk/app/variety-pals/id6499273908",
  },
];

export const moreProjects = [
  "TribeVault", "Qosta AI", "God AI", "Move App", "Tide&Tidy", "Medoczen", "Give Wheel",
  "MuslimsOfIreland", "EventHub", "Materialinks", "TicketKN", "Gamer App", "TongLe", "Thamin",
  "Sayf", "Carebone", "ViteSpeedy", "Pedometer", "Dream Plastic Surgery",
];

/** Videos. Each id has a video and a cover in public/edits: id.mp4 and id.webp. The reel plays a small silent copy, preview/id.mp4. With wide, there is also id-wide.mp4 for computers. */
export const edits: { id: string; name: string; style: string; wide?: boolean }[] = [
  { id: "apps-and-web", name: "Apps and websites", style: "My React Native and web services", wide: true },
  { id: "video-editing", name: "Video editing", style: "My editing and motion services", wide: true },
  { id: "steve-jobs", name: "Steve Jobs", style: "Word-by-word captions and graphics" },
  { id: "spiderverse", name: "Spider-Verse", style: "Comic text, cut to the beat" },
  { id: "motion", name: "Motion graphics", style: "3D icons and a logo reveal" },
  { id: "batman", name: "The Batman", style: "Cinematic titles" },
  { id: "no-way-home", name: "No Way Home", style: "3D card gallery" },
  { id: "john-wick", name: "John Wick", style: "Fast action edit" },
  { id: "interstellar", name: "Interstellar", style: "Slow, emotional story" },
];

export const sites = [
  {
    id: "jacqlyn",
    name: "Women Are Worthy Network",
    host: "jacqlyncharles.com",
    url: "https://www.jacqlyncharles.com/",
    line: "A community for women over 50, with a podcast, events and a shop.",
    image: "/sites/jacqlyn.webp", h: 4147,
    mobile: "/sites/jacqlyn-m.webp", mh: 5062,
    alt: "Home page of the Women Are Worthy Network website",
  },
  {
    id: "clickdeliver",
    name: "ClickDeliver",
    host: "clickdeliver.vercel.app",
    url: "https://clickdeliver.vercel.app/",
    line: "Delivery and bike rides for one town. Text shown here in English.",
    image: "/sites/clickdeliver.webp", h: 3666,
    mobile: "/sites/clickdeliver-m.webp", mh: 5000,
    alt: "Home page of the ClickDeliver website",
  },
  {
    id: "riservo",
    name: "Riservo",
    host: "riservo.tech",
    url: "https://riservo.tech/",
    line: "One home for five apps, in three languages.",
    image: "/sites/riservo.webp", h: 3982,
    mobile: "/sites/riservo-m.webp", mh: 5170,
    alt: "Home page of the Riservo website",
  },
];

export const bugs = [
  { title: "App crashes on launch", fix: "Found the crash, fixed it, tested on real phones" },
  { title: "Login keeps failing", fix: "Sign-in works again, on both platforms" },
  { title: "Payment stuck on loading", fix: "Card payments go through" },
  { title: "Screen takes 9 seconds to open", fix: "Opens straight away" },
  { title: "Store rejected the update", fix: "Corrected and approved" },
];

export const numbers = [
  { value: 5, suffix: "", label: "years in React Native and web" },
  { value: 4, suffix: "", label: "years on Fiverr" },
  { value: 50, suffix: "+", label: "apps shipped" },
];
