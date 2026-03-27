import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = ["Must See", "Must Do", "Restaurants", "Viewpoints", "Hiking", "Activities"];

const MONASTERIES = [
  { name: "Varlaam", desc: "Second largest monastery with stunning 16th-century frescoes by Frangos Katelanos. The old rope-pulled net and winch tower are still on display.", img: "https://storage.googleapis.com/runable-templates/cli-uploads%2F1TbUQC4uH6J2XFXa4OFuaq5I6Stc8P2V%2FmkPAP25H3nxqSBsf9smA_%2Fvarlaam-monastery-meteora-panoramic-view_6.jpg", reasons: ["Free parking lot", "Museum in old refectory", "Jaw-dropping panoramic views", "160 steps — worth every one"] },
  { name: "Holy Trinity", desc: "The most dramatically situated monastery, perched on a sheer pillar of rock. Featured in the James Bond film 'For Your Eyes Only'.", img: "https://storage.googleapis.com/runable-templates/cli-uploads%2F1TbUQC4uH6J2XFXa4OFuaq5I6Stc8P2V%2FRcKX3zd7GqPEUqEZPUqHV%2Fholy-trinity-monastery-meteora-greece_7.jpg", reasons: ["Most dramatic setting in Meteora", "140 hand-carved steps", "Least crowded monastery", "James Bond filming location"] },
  { name: "St. Stephen", desc: "The most accessible monastery — no steps required, just a small bridge. Run by nuns who maintain a rich collection of icons and embroidered vestments.", img: "https://storage.googleapis.com/runable-templates/cli-uploads%2F1TbUQC4uH6J2XFXa4OFuaq5I6Stc8P2V%2F2dg5mi7XANeMgiaUfA877%2Fst-stephen-monastery-meteora_2.jpg", reasons: ["Wheelchair & stroller friendly", "No steps — bridge access only", "Large parking area", "Panoramic terrace over Thessaly"] },
  { name: "St. Nicholas Anapavsa", desc: "A compact gem with world-class frescoes by Theophanes the Cretan (1527). Intimate and layered across multiple levels on a narrow rock.", img: "https://storage.googleapis.com/runable-templates/cli-uploads%2F1TbUQC4uH6J2XFXa4OFuaq5I6Stc8P2V%2FmT7JA3EBqu4oZvl9mdnXE%2Fst-nicholas-anapavsa-monastery-meteora_8.jpg", reasons: ["World-class Theophanes frescoes", "Peaceful & uncrowded", "Stunning balcony views", "First monastery on the road"] },
];

const MUST_DO = [
  { icon: "🌅", title: "Watch the Sunset from the Rocks", desc: "Witness the golden light paint the pillars of stone as the sun dips behind the Pindus mountains." },
  { icon: "📸", title: "Photography Tour at Dawn", desc: "Capture the monasteries emerging from morning mist — a photographer's ultimate dream." },
  { icon: "⛪", title: "Attend a Byzantine Liturgy", desc: "Experience the ancient chants echoing through centuries-old walls in an active monastery." },
  { icon: "🏺", title: "Visit the Natural History Museum", desc: "Explore Meteora's geological story — 60 million years of formation told through fossils and exhibits." },
  { icon: "🍷", title: "Wine Tasting in Trikala", desc: "Discover local Thessalian wines at nearby vineyards, just 20 minutes from Kalambaka." },
  { icon: "🌙", title: "Stargazing on the Rocks", desc: "With minimal light pollution, Meteora offers a spectacular night sky over the ancient pillars." },
];

const RESTAURANTS = [
  { name: "Meteora Restaurant (Gkertsou Family)", location: "Kalambaka", type: "Traditional Greek", highlight: "Family-run since generations, authentic recipes with monastery views.", rating: "4.6" },
  { name: "Meteoron Panorama", location: "Kalambaka", type: "Greek Cuisine", highlight: "Panoramic terrace overlooking the rocks. Legendary moussaka.", rating: "4.5" },
  { name: "Valia Calda", location: "Kalambaka", type: "Modern Greek", highlight: "Contemporary twist on Thessalian cuisine. Excellent wine list.", rating: "4.7" },
  { name: "Panellinion", location: "Kalambaka", type: "Taverna", highlight: "Local institution since 1925. Try the lamb kleftiko and wild greens pie.", rating: "4.4" },
  { name: "Taverna Gardenia", location: "Kastraki", type: "Traditional Taverna", highlight: "Hidden garden setting. Homemade trachanas soup and grilled meats.", rating: "4.5" },
  { name: "Archontariki", location: "Kalambaka", type: "Fine Dining", highlight: "Upscale dining with locally-sourced ingredients and a rooftop terrace.", rating: "4.6" },
];

const VIEWPOINTS = [
  { name: "Sunset Rock (Psaropetra)", desc: "The most famous viewpoint. Watch the sun set behind all six monasteries from this natural rock platform.", best: "Sunset" },
  { name: "Meteora Observation Deck", desc: "Panoramic 360° view of the entire rock forest. Free access, parking available.", best: "Any time" },
  { name: "Roussanou Viewpoint", desc: "Iconic view of Roussanou monastery perched on its slender pillar with Varlaam behind.", best: "Morning light" },
  { name: "Holy Trinity Viewpoint", desc: "See Holy Trinity from across the valley — the most photographed angle of any monastery.", best: "Golden hour" },
  { name: "Kastraki Village View", desc: "From the village streets, look up at the massive pillars towering directly overhead.", best: "Early morning" },
];

const HIKING_TRAILS = [
  { name: "Kalambaka to Holy Trinity", distance: "3.2 km", difficulty: "Moderate", time: "1.5 hrs", desc: "Ancient monks' path through oak forest, arriving at the most dramatic monastery." },
  { name: "Grand Meteora Circuit", distance: "8 km", difficulty: "Moderate", time: "4 hrs", desc: "Complete loop visiting all monasteries with stunning views at every turn." },
  { name: "Kastraki to Holy Spirit Rock", distance: "2.4 km", difficulty: "Challenging", time: "1.5 hrs", desc: "Steep ascent to hermit caves with panoramic views of the entire valley." },
  { name: "Byzantine Church Trail", distance: "1.5 km", difficulty: "Easy", time: "45 min", desc: "Gentle walk to the 10th-century Church of the Virgin, hidden among the rocks." },
  { name: "Adrachti to Small Walls", distance: "5 km", difficulty: "Moderate", time: "2.5 hrs", desc: "Pass the iconic lone pillar of Adrachti and explore lesser-known rock formations." },
];

const ACTIVITIES = [
  { title: "Rock Climbing", desc: "Scale the same sandstone pillars that monks ascended centuries ago. Routes for all levels from beginner to expert.", icon: "🧗", price: "From €60" },
  { title: "Sunset & Monastery Tours", desc: "Guided tours covering all six monasteries with historical context and the best sunset spots.", icon: "🚐", price: "From €25" },
  { title: "E-Bike Adventures", desc: "Explore the winding roads between monasteries on electric bikes. Effortless climbs, maximum views.", icon: "🚲", price: "From €45" },
  { title: "River Rafting on Pinios", desc: "Navigate the rapids of the Pinios River through the stunning Vale of Tempe gorge.", icon: "🛶", price: "From €50" },
  { title: "Truffle Hunting", desc: "Join local foragers in the oak forests surrounding Meteora for a unique culinary adventure.", icon: "🍄", price: "From €80" },
  { title: "Helicopter Tour", desc: "See the monasteries from above — an unforgettable aerial perspective of the stone pillars.", icon: "🚁", price: "From €150" },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView(0.05);
  return (
    <section id={id} ref={ref} className={`${className} transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
      {children}
    </section>
  );
}

function SectionTitle({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-16 md:mb-20">
      <span className="text-[#c9a96e] uppercase tracking-[0.3em] text-sm font-body font-medium">{label}</span>
      <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6 text-gradient">{title}</h2>
      {subtitle && <p className="text-[#8a8a7a] font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export default function Index() {
  const [scrollY, setScrollY] = useState(0);
  const [activeNav, setActiveNav] = useState("");

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["must-see", "must-do", "restaurants", "viewpoints", "hiking", "activities"];
    const onScroll = () => {
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) { setActiveNav(id); return; }
      }
      setActiveNav("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f0] min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 100 ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-display text-2xl font-bold text-gradient">METEORA<span className="text-[#f5f5f0]">.</span>GUIDE</a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const id = item.toLowerCase().replace(/ /g, "-");
              return (
                <a key={id} href={`#${id}`} className={`font-body text-sm tracking-wide transition-colors ${activeNav === id ? "text-[#c9a96e]" : "text-[#8a8a7a] hover:text-[#f5f5f0]"}`}>
                  {item}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://storage.googleapis.com/runable-templates/cli-uploads%2F1TbUQC4uH6J2XFXa4OFuaq5I6Stc8P2V%2FATygqsZe2QTrIQYU3SmdI%2Fmeteora-greece-stunning-landscape-photos-monasteries-rocks_7.jpg)`,
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/30 to-[#0a0a0a]" />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="text-[#c9a96e] uppercase tracking-[0.5em] text-sm md:text-base font-body mb-8 animate-fade-in-up">UNESCO World Heritage Site · Thessaly, Greece</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] mb-8 animate-fade-in-up animate-delay-2">
            <span className="text-gradient">METEORA</span>
          </h1>
          <p className="font-body text-xl md:text-2xl text-[#c5c5b5] leading-relaxed max-w-3xl mx-auto mb-12 animate-fade-in-up animate-delay-3">
            Where ancient monasteries float between heaven and earth, perched atop towering stone pillars sculpted by time.
          </p>
          <a href="#must-see" className="inline-block border border-[#c9a96e] text-[#c9a96e] px-10 py-4 font-body text-sm uppercase tracking-[0.3em] hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-500 animate-fade-in-up animate-delay-4">
            Explore the Guide
          </a>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </div>
      </div>

      {/* Must See */}
      <Section id="must-see" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Discover" title="Must See" subtitle="Six active monasteries perched on sandstone pillars rising 400 meters above the plains of Thessaly." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MONASTERIES.map((m, i) => (
              <div key={i} className="group bg-[#141414] border border-white/5 hover:border-[#c9a96e]/30 transition-all duration-500 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden relative">
                    <img src={m.img} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <h3 className="font-display text-2xl font-bold mb-3">{m.name}</h3>
                    <p className="font-body text-sm text-[#8a8a7a] leading-relaxed mb-4">{m.desc}</p>
                    <div className="space-y-2">
                      <span className="font-body text-[#c9a96e] text-xs uppercase tracking-[0.2em]">Why visit</span>
                      <ul className="space-y-1.5">
                        {m.reasons.map((r, j) => (
                          <li key={j} className="flex items-center gap-2 font-body text-sm text-[#c5c5b5]">
                            <span className="w-1 h-1 rounded-full bg-[#c9a96e] shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* Must Do */}
      <Section id="must-do" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Experience" title="Must Do" subtitle="Unforgettable experiences that go beyond the monasteries." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MUST_DO.map((item, i) => (
              <div key={i} className="group p-8 border border-white/5 hover:border-[#c9a96e]/20 bg-[#141414]/50 transition-all duration-500 hover:bg-[#141414]">
                <span className="text-5xl mb-6 block">{item.icon}</span>
                <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
                <p className="font-body text-[#8a8a7a] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* Restaurants */}
      <Section id="restaurants" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Taste" title="Restaurants & Tavernas" subtitle="The finest flavors of Thessaly — from family tavernas to contemporary Greek dining." />
          <div className="space-y-4">
            {RESTAURANTS.map((r, i) => (
              <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 border border-white/5 hover:border-[#c9a96e]/20 bg-[#141414]/30 hover:bg-[#141414] transition-all duration-500">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-bold">{r.name}</h3>
                    <span className="text-[#c9a96e] text-sm font-body">★ {r.rating}</span>
                  </div>
                  <p className="font-body text-[#8a8a7a] text-sm">{r.highlight}</p>
                </div>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                  <span className="font-body text-xs uppercase tracking-wider text-[#8a8a7a]">{r.location}</span>
                  <span className="text-[#c9a96e] text-xs uppercase tracking-wider font-body">{r.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* Viewpoints */}
      <Section id="viewpoints" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Gaze" title="Best Viewpoints" subtitle="Where the earth meets the sky — the most breathtaking vantage points in Meteora." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VIEWPOINTS.map((v, i) => (
              <div key={i} className={`group relative p-8 md:p-10 border border-white/5 hover:border-[#c9a96e]/20 bg-[#141414]/50 transition-all duration-500 ${i === 0 ? "md:col-span-2 md:flex md:items-center md:gap-12" : ""}`}>
                <div className="flex-1">
                  <span className="text-[#c9a96e] text-xs uppercase tracking-[0.3em] font-body">Best at: {v.best}</span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mt-3 mb-4">{v.name}</h3>
                  <p className="font-body text-[#8a8a7a] leading-relaxed">{v.desc}</p>
                </div>
                {i === 0 && (
                  <div className="mt-6 md:mt-0 md:w-1/3 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border border-[#c9a96e]/30 flex items-center justify-center text-5xl">🌅</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* Hiking */}
      <Section id="hiking" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Explore" title="Hiking Trails" subtitle="Walk the ancient paths that monks have traveled for centuries through this sacred landscape." />
          <div className="space-y-6">
            {HIKING_TRAILS.map((t, i) => (
              <div key={i} className="group grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-4 md:gap-8 items-center p-6 md:p-8 border border-white/5 hover:border-[#c9a96e]/20 bg-[#141414]/30 hover:bg-[#141414] transition-all duration-500">
                <div>
                  <h3 className="font-display text-xl font-bold mb-2">{t.name}</h3>
                  <p className="font-body text-[#8a8a7a] text-sm">{t.desc}</p>
                </div>
                <div className="text-center">
                  <span className="block text-[#c9a96e] font-display text-lg font-bold">{t.distance}</span>
                  <span className="font-body text-xs text-[#8a8a7a] uppercase tracking-wider">Distance</span>
                </div>
                <div className="text-center">
                  <span className="block text-[#f5f5f0] font-display text-lg font-bold">{t.time}</span>
                  <span className="font-body text-xs text-[#8a8a7a] uppercase tracking-wider">Duration</span>
                </div>
                <div className="text-center">
                  <span className={`inline-block px-4 py-1 text-xs uppercase tracking-wider font-body border ${t.difficulty === "Easy" ? "border-green-500/30 text-green-400" : t.difficulty === "Moderate" ? "border-yellow-500/30 text-yellow-400" : "border-red-500/30 text-red-400"}`}>
                    {t.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* Activities */}
      <Section id="activities" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle label="Adventure" title="Best Activities" subtitle="From vertical rock faces to river rapids — adventure awaits at every turn." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVITIES.map((a, i) => (
              <div key={i} className="group p-8 border border-white/5 hover:border-[#c9a96e]/20 bg-[#141414]/50 hover:bg-[#141414] transition-all duration-500 flex flex-col">
                <span className="text-5xl mb-6">{a.icon}</span>
                <h3 className="font-display text-xl font-bold mb-2">{a.title}</h3>
                <p className="font-body text-[#8a8a7a] text-sm leading-relaxed flex-1 mb-6">{a.desc}</p>
                <span className="text-[#c9a96e] font-body text-sm font-medium">{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-display text-2xl font-bold text-gradient">METEORA<span className="text-[#f5f5f0]">.</span>GUIDE</div>
          <p className="font-body text-[#8a8a7a] text-sm">Your complete guide to the floating monasteries of Greece</p>
          <p className="font-body text-[#8a8a7a] text-xs">© 2026 Meteora.Guide</p>
        </div>
      </footer>
    </div>
  );
}
