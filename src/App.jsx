import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PROMPTS = [
  { day: 1, pillar: "T", pillarLabel: "Teaching", open: "Most shops are invisible to the customer who's ready to spend right now — and it's not because they're doing bad work.", insight: "The customers looking for euro specialists, PPF installs, or performance builds are searching with specific language. If a shop's online presence uses only generic terms like 'auto repair near me,' they're invisible to the best buyers in their market.", close: "Visibility to the right customer is more valuable than visibility to everyone.", topic: "Search Visibility & Buyer Intent" },
  { day: 2, pillar: "P", pillarLabel: "Proof", open: "Shop in a mid-size market. Not the cheapest, not the most well-known. Doubled their inbound calls in 90 days.", insight: "They stopped marketing the shop and started marketing the specific problem they solve. Every piece of content, every Google post, every photo was about one customer type and one service category. Specificity created demand that broad messaging never did.", close: "When you're known for something specific, the right customers find you on their own.", topic: "Specific Positioning → Inbound Growth" },
  { day: 3, pillar: "M", pillarLabel: "Mistakes", open: "The most common reason shops plateau on car count has nothing to do with their reputation.", insight: "Their reputation is local and word-of-mouth is working — but it has a ceiling. Everyone who already knows about them has already come in. There's no system pushing them in front of the next customer before that customer even needs them.", close: "Word of mouth fills the present. Marketing builds the future.", topic: "Word of Mouth Ceiling" },
  { day: 4, pillar: "T", pillarLabel: "Teaching", open: "There's a version of your shop that new customers see before they ever call. Most owners haven't looked at it in a year.", insight: "Google Business Profile, first three photos, review recency, response to the last bad review — that's the first impression for a cold customer. That's where trust before the call either gets built or doesn't.", close: "The call is already decided before the phone rings. Build trust before it.", topic: "Trust Before The Call" },
  { day: 5, pillar: "C", pillarLabel: "Convo", open: "Curious — where does most of your new customer traffic actually come from right now?", insight: "Most shops can't answer this precisely, and the ones who can are almost always the ones growing. Knowing the source is the first step to scaling it.", close: "If the answer is 'word of mouth and I'm not sure,' that's the most important thing to figure out.", topic: "Traffic Source Awareness" },
  { day: 6, pillar: "P", pillarLabel: "Proof", open: "Detail shop, one location. They were fully booked two weeks out but losing first-time customers to competitors charging less.", insight: "The problem wasn't price — it was that their online presence looked identical to the cheaper shops. We shifted all their content toward the outcome: the finished car, real customer vehicles, specific results. The price objection nearly disappeared.", close: "When your work is visible, price becomes a smaller part of the conversation.", topic: "Visual Differentiation → Price Resistance" },
  { day: 7, pillar: "M", pillarLabel: "Mistakes", open: "Shops that rely entirely on organic search to generate new customers are one algorithm update away from a quiet month.", insight: "Organic is valuable but it's borrowed land. The shops with predictable car count have at least one owned channel — a customer list they can reach directly, a follow-up system that re-activates past customers, something that doesn't require a search engine to work.", close: "Predictable demand doesn't come from one source. It comes from owning at least one.", topic: "Owned vs Borrowed Channels" },
  { day: 8, pillar: "T", pillarLabel: "Teaching", open: "The gap between a shop that's busy and a shop that's consistently busy is almost always a follow-up system.", insight: "Most shops do good work and then go silent. A simple reactivation sequence — 90 days, 180 days, seasonal — keeps a shop in front of their own customer base without spending a dollar on new traffic.", close: "Your past customers are the least expensive source of new revenue you have.", topic: "Reactivation & Follow-Up" },
  { day: 9, pillar: "P", pillarLabel: "Proof", open: "Euro shop, strong reputation, but the owner felt like he was always chasing car count. Never felt consistent.", insight: "He had no outbound. Every customer came from referral or organic — both completely passive. We built one active channel: a 90-day reactivation campaign to his existing list. Within 60 days his schedule went from reactive to booked out. Nothing about the shop changed.", close: "Passive acquisition gives you cars when people decide. Active acquisition gives you cars when you need them.", topic: "Passive vs Active Acquisition" },
  { day: 10, pillar: "M", pillarLabel: "Mistakes", open: "Running ads without tracking where the booked jobs actually come from is one of the most expensive guesses a shop can make.", insight: "A lot of shops know their ads are running. Very few know which ad produced actual booked work — not clicks, not calls, booked work. Without that, you're spending money and hoping. Attribution isn't complicated but it is the difference between scaling something and just paying for noise.", close: "Track to the booked job. Everything before that is just data.", topic: "Ad Attribution & Tracking" },
  { day: 11, pillar: "T", pillarLabel: "Teaching", open: "Video of real work being done is still one of the least used and highest-converting content types for shop acquisition.", insight: "A 30-second clip of a full PPF install, a time-lapse of a wrap, a before and after of paint correction — that content does three things at once: shows capability, builds trust before the call, and reaches people who didn't know they were looking yet.", close: "Show the work. The right customer is watching.", topic: "Video Content for Acquisition" },
  { day: 12, pillar: "C", pillarLabel: "Convo", open: "What's the single best thing you've done in the last year that actually brought in new customers?", insight: "Most shops struggle to answer this, and the ones who can are almost always doing something intentional, not just reacting to inbound.", close: "Real answers only. I want to know what's actually working out there.", topic: "What's Actually Working" },
  { day: 13, pillar: "P", pillarLabel: "Proof", open: "Wrap shop. Fully booked but every month felt unpredictable. Big months followed by slow ones.", insight: "There was no demand pipeline — just incoming inquiries from Instagram and referrals. We built a simple lead nurture sequence for every inquiry that didn't book immediately. Past inquiries became bookings. Revenue smoothed out without a single new ad.", close: "A lead that doesn't book today isn't a dead lead. It's a future booking without a follow-up system.", topic: "Lead Nurture → Predictable Revenue" },
  { day: 14, pillar: "M", pillarLabel: "Mistakes", open: "Shops with great Google ratings and almost no new customers from Google are making the same mistake.", insight: "Reviews are there but they're old. Google interprets review recency as a signal. Customers interpret it as a signal. A shop with 80 reviews and the last one from six months ago looks stagnant compared to a shop with 40 reviews and three from this week.", close: "Recency matters as much as volume. Make asking for reviews part of the car-out process.", topic: "Review Recency" },
  { day: 15, pillar: "T", pillarLabel: "Teaching", open: "The shops that book the most high-ticket jobs from cold traffic have one thing most shops don't.", insight: "Before someone books a $4,000 PPF job, they're asking: are these people real, are they capable, will my car be safe? The shops that answer all three through content, photos, and reviews before the call get the booking. The shops that answer it during the call lose it to someone who already answered it.", close: "Trust before the call is how high-ticket jobs get closed before they start.", topic: "High-Ticket Acquisition" },
  { day: 16, pillar: "P", pillarLabel: "Proof", open: "Tint shop, heavy walk-in traffic, but struggling to capture the premium customer consistently.", insight: "The premium customer was searching specifically and landing on competitors with stronger before/after content and clearer specialty positioning. We repositioned their entire digital presence around premium installs only. Walk-in traffic dropped slightly. Revenue went up.", close: "Who you attract is determined by what you show. Show what you want more of.", topic: "Premium Positioning → Better Buyers" },
  { day: 17, pillar: "M", pillarLabel: "Mistakes", open: "Most shop marketing is built around being found. Very little of it is built around being chosen.", insight: "SEO and ads get you found. What gets you chosen is what the customer sees in the 90 seconds after they find you — your photos, your reviews, how you respond to them, the clarity of what you do. Shops that win on conversion invest as much in those 90 seconds as they do in being found.", close: "Getting found is half the job. Being chosen is the other half.", topic: "Found vs Chosen" },
  { day: 18, pillar: "T", pillarLabel: "Teaching", open: "Seasonal demand spikes are predictable. The shops that win during them built visibility before the season — not during it.", insight: "Window tint in summer, PPF at new car season, paint correction in spring. The shops that start positioning four to six weeks before the season show up when intent is highest. The shops that start marketing when the season hits are already behind.", close: "Market before demand. Not during it.", topic: "Seasonal Demand Strategy" },
  { day: 19, pillar: "C", pillarLabel: "Convo", open: "Honest question — if you stopped getting referrals tomorrow, how long would your schedule stay full?", insight: "Most shops don't know, and finding out is uncomfortable but important. The answer tells you exactly how much of your acquisition is owned versus borrowed.", close: "Not a criticism. Just the most useful thing to know about your own shop's demand.", topic: "Referral Dependency" },
  { day: 20, pillar: "P", pillarLabel: "Proof", open: "Performance shop. Strong following on Instagram. Low conversion to actual booked jobs.", insight: "The audience was enthusiasts, not buyers. We shifted 30% of content toward buyer-intent topics: specific build questions, pricing transparency, timeline expectations. Booked jobs from social increased within 45 days.", close: "Followers are not customers. Buyer-intent content is what converts.", topic: "Enthusiast Audience vs Buyer Audience" },
  { day: 21, pillar: "M", pillarLabel: "Mistakes", open: "Paid ads don't fail because the targeting is wrong. Most of the time they fail because the landing experience is wrong.", insight: "Ad brings someone to a website that's slow, has no clear call to action, shows stock photos. The acquisition cost is high not because the ad failed but because the destination did. The click happened. The trust didn't survive what came next.", close: "The ad gets the click. What happens after the click is what gets the booking.", topic: "Ad Landing Experience" },
  { day: 22, pillar: "T", pillarLabel: "Teaching", open: "The fastest way to increase car count for a shop that already has a strong reputation is to make that reputation visible outside the neighborhood.", insight: "Geo-targeted content, radius-based ads, and consistent Google activity in adjacent zip codes expand the footprint without a second location. The reputation does the work once the visibility is there.", close: "A strong reputation in a small radius is a starting point. Distribution is what scales it.", topic: "Geographic Expansion of Demand" },
  { day: 23, pillar: "P", pillarLabel: "Proof", open: "Shop owner told me: 'I've tried ads before and they didn't work.' We ran the same platform six months later and it worked.", insight: "The ads hadn't changed — what changed was the shop's review base, their photo quality, and their Google Business profile. The ad was sending people to a better first impression. Same budget. Better destination. Different result.", close: "Sometimes the ad isn't the problem. The place the ad sends people is.", topic: "Destination Quality" },
  { day: 24, pillar: "M", pillarLabel: "Mistakes", open: "Shops that market only when it's slow are in a cycle that gets harder to break every time they enter it.", insight: "Marketing when slow means spending money reactively, with urgency, and usually cutting it the moment things pick up — right when it was about to compound. Consistent low-level visibility maintained during busy periods is what creates the shop that's never really slow.", close: "Market when you're busy. That's how you stay busy.", topic: "Consistent vs Reactive Marketing" },
  { day: 25, pillar: "T", pillarLabel: "Teaching", open: "One of the highest-ROI things a shop can do for customer acquisition costs almost nothing and takes ten minutes a week.", insight: "Responding to every Google review — positive and negative — publicly and specifically. Not templates. Real responses that reference the car or the service. It signals to every cold reader that this shop is present, accountable, and cares. That signal converts readers into callers.", close: "Your review responses are read by people who haven't decided yet. Write them accordingly.", topic: "Review Response as Acquisition" },
  { day: 26, pillar: "C", pillarLabel: "Convo", open: "What does your best customer actually look like — the one you want more of, not just the one who comes in most?", insight: "Most shops conflate frequent customer with best customer. The best customer for acquisition is the one who refers, reviews, and comes back for premium work — not just the one who's loyal to oil changes.", close: "Know that customer exactly. Then build everything to find more of them.", topic: "Defining the Best Buyer" },
  { day: 27, pillar: "P", pillarLabel: "Proof", open: "PPF installer. New market, no existing reputation, needed to build car count from scratch.", insight: "Instead of broad ads, we built a hyper-local content strategy — every post, every photo tagged to the city, every caption referencing local landmarks or dealers. Within four months the shop ranked for specific search terms producing high-intent buyers. No ad spend. Just consistent location-specific content.", close: "Local specificity in content beats generic visibility almost every time.", topic: "Hyper-Local Content Strategy" },
  { day: 28, pillar: "M", pillarLabel: "Mistakes", open: "A lot of shops have a referral program that almost nobody uses because it was never actually communicated.", insight: "The moment a customer is most likely to refer is right after a great experience — in the parking lot, getting their keys back. That's when the ask matters. Not three weeks later on a postcard.", close: "Referral systems work when they're timed to the moment of highest satisfaction.", topic: "Referral Timing" },
  { day: 29, pillar: "T", pillarLabel: "Teaching", open: "There's a difference between a shop that has marketing and a shop that has a customer acquisition system. Most shops have the first one.", insight: "Marketing is the content, the ads, the social posts. An acquisition system is the full sequence — visibility generates interest, interest generates inquiry, inquiry generates follow-up, follow-up generates a booked job. The sequence is what creates predictability.", close: "Pieces of marketing don't compound. A connected system does.", topic: "Marketing vs Acquisition System" },
  { day: 30, pillar: "P", pillarLabel: "Proof", open: "Thirty days of talking about one thing: how automotive shops get customers. Here's the pattern I keep seeing.", insight: "The shops growing consistently aren't doing more marketing — they're doing more intentional marketing. They know where their best customers come from, they've built something to generate more of them, and they're not dependent on any single source.", close: "That's the work. All of it points there.", topic: "The Pattern" },
];

const PILLAR_COLORS = {
  T: { bg: "#0d1f0d", border: "#1e4d1e", text: "#4ade80", label: "Teaching", accent: "#22c55e" },
  P: { bg: "#0d0d24", border: "#1e1e5c", text: "#818cf8", label: "Proof", accent: "#6366f1" },
  M: { bg: "#1f0d0d", border: "#4d1e1e", text: "#f87171", label: "Mistakes", accent: "#ef4444" },
  C: { bg: "#1a1500", border: "#3d3200", text: "#fbbf24", label: "Convo", accent: "#f59e0b" },
};

const CHECKLIST_ITEMS = [
  { id: "select", label: "10:00 — Selected today's prompt" },
  { id: "filter", label: "10:10 — Passed authenticity filter" },
  { id: "wrote",  label: "10:20 — Wrote opener / insight / close" },
  { id: "filmed", label: "10:40 — Filmed. One take. Done." },
  { id: "edited", label: "10:55 — Trimmed silence. Added captions." },
  { id: "posted", label: "11:10 — Posted to all platforms" },
  { id: "engaged",label: "11:30 — Replied to all comments & DMs" },
  { id: "logged", label: "12:00 — KPIs logged" },
];

const SIGNAL_OPTIONS = ["—", "⭐ Shop owner commented", "🔁 Shared by industry", "💬 DM from shop owner", "🔥 2+ signals"];

const STORAGE_KEY = "automotive-ops-v2";

function getTodayKey() { return new Date().toISOString().slice(0, 10); }
function getDayOfCycle() {
  const start = new Date("2025-01-01");
  const diff = Math.floor((new Date() - start) / 86400000);
  return (diff % 30) + 1;
}

// ─── STYLES ──────────────────────────────────────────────────────────────────

const S = {
  page: {
    background: "#080808",
    minHeight: "100vh",
    fontFamily: "'DM Mono', 'Courier New', monospace",
    color: "#d4d4d4",
  },
  inner: {
    maxWidth: 760,
    margin: "0 auto",
    padding: "0 0 100px 0",
  },
  header: {
    borderBottom: "1px solid #1c1c1c",
    padding: "32px 28px 0",
    position: "sticky",
    top: 0,
    background: "#080808",
    zIndex: 100,
  },
  headerTop: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 4,
    color: "#4a4a4a",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    color: "#f5f5f5",
    letterSpacing: -0.5,
    lineHeight: 1.1,
  },
  dateBlock: {
    textAlign: "right",
  },
  dateText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 1.6,
  },
  dayCount: {
    fontSize: 13,
    color: "#3a3a3a",
    letterSpacing: 2,
  },
  tabs: {
    display: "flex",
    gap: 0,
    marginTop: 4,
  },
  tabBtn: (active) => ({
    background: "none",
    border: "none",
    borderBottom: active ? "2px solid #d4d4d4" : "2px solid transparent",
    color: active ? "#f5f5f5" : "#4a4a4a",
    fontSize: 12,
    letterSpacing: 2,
    padding: "10px 20px 12px",
    cursor: "pointer",
    textTransform: "uppercase",
    fontFamily: "inherit",
    transition: "color 0.15s",
  }),
  content: {
    padding: "0 28px",
  },
  label: {
    fontSize: 10,
    letterSpacing: 3,
    color: "#4a4a4a",
    textTransform: "uppercase",
    marginBottom: 10,
  },
  card: (border = "#1c1c1c", bg = "#0e0e0e") => ({
    background: bg,
    border: `1px solid ${border}`,
    borderRadius: 8,
    padding: "20px 22px",
    marginBottom: 20,
  }),
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 3,
    color: "#555",
    textTransform: "uppercase",
    marginBottom: 14,
  },
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function PillarTag({ pillar }) {
  const ps = PILLAR_COLORS[pillar];
  return (
    <span style={{
      fontSize: 10, letterSpacing: 3, color: ps.text,
      background: ps.border, padding: "4px 10px", borderRadius: 3,
      textTransform: "uppercase", display: "inline-block",
    }}>
      {ps.label}
    </span>
  );
}

function PromptBlock({ prompt, pillarStyle }) {
  return (
    <div style={{ borderTop: `1px solid ${pillarStyle.border}`, paddingTop: 18 }}>
      {[
        { key: "Open", val: `"${prompt.open}"`, col: "#e8e8e8" },
        { key: "Insight", val: prompt.insight, col: "#b0b0b0" },
        { key: "Close", val: `"${prompt.close}"`, col: pillarStyle.text },
      ].map(({ key, val, col }) => (
        <div key={key} style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, color: "#555", letterSpacing: 3, marginBottom: 8, textTransform: "uppercase" }}>{key}</div>
          <div style={{ fontSize: 15, color: col, lineHeight: 1.7 }}>{val}</div>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("today");
  const [selectedDay, setSelectedDay] = useState(getDayOfCycle());
  const [allData, setAllData] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [expandedPrompt, setExpandedPrompt] = useState(null);
  const [filterPillar, setFilterPillar] = useState("ALL");
  const todayKey = getTodayKey();

  // ── Persistence ──────────────────────────────────────────────────────────
  useEffect(() => {
    async function load() {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result) setAllData(JSON.parse(result.value));
      } catch {}
      setLoaded(true);
    }
    load();
  }, []);

  async function save(newData) {
    setAllData(newData);
    try { await window.storage.set(STORAGE_KEY, JSON.stringify(newData)); } catch {}
  }

  function getTodayData() {
    return allData[todayKey] || { checks: {}, kpi: {}, day: selectedDay };
  }
  function updateCheck(id, value) {
    const t = getTodayData();
    save({ ...allData, [todayKey]: { ...t, checks: { ...t.checks, [id]: value } } });
  }
  function updateKPI(field, value) {
    const t = getTodayData();
    save({ ...allData, [todayKey]: { ...t, kpi: { ...t.kpi, [field]: value } } });
  }
  function setDayForToday(day) {
    setSelectedDay(day);
    const t = getTodayData();
    save({ ...allData, [todayKey]: { ...t, day } });
  }

  const todayData = getTodayData();
  const activeDayNum = todayData.day || selectedDay;
  const prompt = PROMPTS[activeDayNum - 1];
  const pillarStyle = PILLAR_COLORS[prompt.pillar];
  const checksCount = Object.values(todayData.checks || {}).filter(Boolean).length;
  const allEntries = Object.entries(allData)
    .filter(([, v]) => v.kpi && Object.keys(v.kpi).length > 0)
    .sort((a, b) => b[0].localeCompare(a[0]));
  const filteredPrompts = filterPillar === "ALL" ? PROMPTS : PROMPTS.filter(p => p.pillar === filterPillar);

  if (!loaded) return (
    <div style={{ ...S.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#444", fontSize: 13, letterSpacing: 3 }}>LOADING...</div>
    </div>
  );

  return (
    <div style={S.page}>
      <div style={S.inner}>

        {/* ── HEADER ────────────────────────────────────────────────────── */}
        <div style={S.header}>
          <div style={S.headerTop}>
            <div>
              <div style={S.eyebrow}>Automotive Customer Acquisition</div>
              <div style={S.title}>Daily Ops System</div>
            </div>
            <div style={S.dateBlock}>
              <div style={S.dateText}>
                {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
              </div>
              <div style={S.dayCount}>DAY {activeDayNum} / 30</div>
            </div>
          </div>
          <div style={S.tabs}>
            {[["today", "Today"], ["prompts", "All 30"], ["tracker", "KPI Log"]].map(([id, label]) => (
              <button key={id} onClick={() => setActiveTab(id)} style={S.tabBtn(activeTab === id)}>{label}</button>
            ))}
          </div>
        </div>

        <div style={S.content}>

          {/* ================================================================
              TODAY TAB
          ================================================================ */}
          {activeTab === "today" && (
            <div>
              {/* Day selector */}
              <div style={{ marginTop: 28, marginBottom: 24 }}>
                <div style={S.label}>Select Today's Day</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {PROMPTS.map(p => {
                    const active = activeDayNum === p.day;
                    const ps = PILLAR_COLORS[p.pillar];
                    return (
                      <button key={p.day} onClick={() => setDayForToday(p.day)} style={{
                        width: 36, height: 32,
                        background: active ? "#e8e8e8" : "#111",
                        color: active ? "#000" : "#505050",
                        border: `1px solid ${active ? "#e8e8e8" : "#1e1e1e"}`,
                        borderRadius: 4,
                        fontSize: 12,
                        fontWeight: active ? 700 : 400,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.1s",
                        borderBottom: !active ? `2px solid ${ps.accent}22` : undefined,
                      }}>{p.day}</button>
                    );
                  })}
                </div>
              </div>

              {/* Today's Prompt Card */}
              <div style={{
                background: pillarStyle.bg,
                border: `1px solid ${pillarStyle.border}`,
                borderRadius: 10,
                padding: "24px",
                marginBottom: 24,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
                  <div>
                    <PillarTag pillar={prompt.pillar} />
                    <div style={{ fontSize: 15, color: "#888", marginTop: 10, fontStyle: "italic" }}>
                      Day {prompt.day} · {prompt.topic}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: "#444", letterSpacing: 1 }}>~45 sec</div>
                </div>
                <PromptBlock prompt={prompt} pillarStyle={pillarStyle} />
              </div>

              {/* Checklist */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={S.label}>Daily Checklist</div>
                  <div style={{ fontSize: 13, color: checksCount === 8 ? "#4ade80" : "#505050", letterSpacing: 1 }}>
                    {checksCount}/8 {checksCount === 8 ? "✓ DONE" : ""}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {CHECKLIST_ITEMS.map(item => {
                    const checked = todayData.checks?.[item.id] || false;
                    return (
                      <div key={item.id} onClick={() => updateCheck(item.id, !checked)} style={{
                        display: "flex", alignItems: "center", gap: 14,
                        padding: "13px 16px",
                        background: checked ? "#0a1a0a" : "#0e0e0e",
                        border: `1px solid ${checked ? "#1a3d1a" : "#161616"}`,
                        borderRadius: 6, cursor: "pointer", transition: "all 0.15s",
                      }}>
                        <div style={{
                          width: 18, height: 18, flexShrink: 0,
                          border: `2px solid ${checked ? "#4ade80" : "#333"}`,
                          borderRadius: 3, background: checked ? "#4ade80" : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.15s",
                        }}>
                          {checked && <span style={{ color: "#000", fontSize: 11, fontWeight: 700, lineHeight: 1 }}>✓</span>}
                        </div>
                        <span style={{ fontSize: 14, color: checked ? "#4ade80" : "#666", textDecoration: checked ? "line-through" : "none", transition: "all 0.15s" }}>
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Authenticity Filter */}
              <div style={S.card()}>
                <div style={S.sectionTitle}>Authenticity Filter</div>
                {[
                  "Is this video about getting customers into a shop?",
                  "Does it reference car count, booked jobs, demand, or visibility?",
                  "Does it avoid: hiring, workflow, cost management, internal ops?",
                  "Is there a real result or acquisition mechanic tied to it?",
                  "Would a shop owner think: this person brings in customers?",
                  "Is the language grounded in automotive — not generic marketing-speak?",
                ].map((q, i) => {
                  const key = `auth_${i}`;
                  const checked = todayData.checks?.[key] || false;
                  return (
                    <div key={key} onClick={() => updateCheck(key, !checked)} style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      padding: "11px 0",
                      borderBottom: i < 5 ? "1px solid #181818" : "none",
                      cursor: "pointer",
                    }}>
                      <div style={{
                        width: 16, height: 16, marginTop: 1, flexShrink: 0,
                        border: `2px solid ${checked ? "#fbbf24" : "#303030"}`,
                        borderRadius: 3, background: checked ? "#fbbf24" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {checked && <span style={{ color: "#000", fontSize: 9, fontWeight: 700 }}>✓</span>}
                      </div>
                      <span style={{ fontSize: 14, color: checked ? "#888" : "#5a5a5a", lineHeight: 1.5 }}>{q}</span>
                    </div>
                  );
                })}
              </div>

              {/* KPI Logger */}
              <div style={S.card()}>
                <div style={S.sectionTitle}>Log KPIs — Today's Video</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { key: "views24", label: "Views @ 24hr" },
                    { key: "views48", label: "Views @ 48hr" },
                    { key: "comments", label: "Comments" },
                    { key: "saves", label: "Saves / Shares" },
                    { key: "dms", label: "DMs from shop owners" },
                  ].map(({ key, label }) => (
                    <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <label style={{ fontSize: 14, color: "#666", flex: 1 }}>{label}</label>
                      <input
                        type="number"
                        value={todayData.kpi?.[key] || ""}
                        onChange={e => updateKPI(key, e.target.value)}
                        placeholder="0"
                        style={{
                          width: 88, background: "#141414", border: "1px solid #282828",
                          borderRadius: 5, color: "#e8e8e8", fontSize: 15, fontWeight: 600,
                          padding: "8px 12px", fontFamily: "inherit", textAlign: "right", outline: "none",
                        }}
                      />
                    </div>
                  ))}

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 4 }}>
                    <label style={{ fontSize: 14, color: "#666", flex: 1 }}>Signal</label>
                    <select
                      value={todayData.kpi?.signal || "—"}
                      onChange={e => updateKPI("signal", e.target.value)}
                      style={{
                        background: "#141414", border: "1px solid #282828", borderRadius: 5,
                        color: "#e8e8e8", fontSize: 13, padding: "8px 10px",
                        fontFamily: "inherit", outline: "none", cursor: "pointer",
                      }}
                    >
                      {SIGNAL_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div style={{ paddingTop: 4 }}>
                    <div style={{ fontSize: 13, color: "#555", marginBottom: 8 }}>Notes</div>
                    <textarea
                      value={todayData.kpi?.notes || ""}
                      onChange={e => updateKPI("notes", e.target.value)}
                      placeholder="What moved. What to follow up on."
                      rows={3}
                      style={{
                        width: "100%", background: "#141414", border: "1px solid #282828",
                        borderRadius: 5, color: "#aaa", fontSize: 14, padding: "10px 12px",
                        fontFamily: "inherit", outline: "none", resize: "none",
                        boxSizing: "border-box", lineHeight: 1.6,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Caption Formula */}
              <div style={S.card("#1a1a1a", "#0a0a0a")}>
                <div style={S.sectionTitle}>Caption Formula</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Line 1 — Restate the core insight in one plain sentence.",
                    "Line 2 — One specific detail: shop type, result, or observation.",
                    "Line 3 — A question or open door for shop owners.",
                  ].map((line, i) => (
                    <div key={i} style={{ fontSize: 14, color: "#555", lineHeight: 1.6, paddingLeft: 12, borderLeft: "2px solid #222" }}>
                      {line}
                    </div>
                  ))}
                  <div style={{ fontSize: 12, color: "#333", marginTop: 4, paddingLeft: 12 }}>Tags: 3–5 only. Match to content.</div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PROMPTS TAB
          ================================================================ */}
          {activeTab === "prompts" && (
            <div style={{ marginTop: 28 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
                {["ALL", "T", "P", "M", "C"].map(p => (
                  <button key={p} onClick={() => setFilterPillar(p)} style={{
                    background: filterPillar === p ? "#e8e8e8" : "#111",
                    color: filterPillar === p ? "#000" : "#505050",
                    border: `1px solid ${filterPillar === p ? "#e8e8e8" : "#1e1e1e"}`,
                    borderRadius: 4, padding: "7px 16px",
                    fontSize: 11, letterSpacing: 2, cursor: "pointer",
                    fontFamily: "inherit", textTransform: "uppercase", fontWeight: filterPillar === p ? 700 : 400,
                  }}>
                    {p === "ALL" ? "All" : PILLAR_COLORS[p].label}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {filteredPrompts.map(p => {
                  const ps = PILLAR_COLORS[p.pillar];
                  const isOpen = expandedPrompt === p.day;
                  const hasData = allData && Object.values(allData).some(d => d.day === p.day && d.kpi?.views24);
                  return (
                    <div key={p.day} style={{
                      background: isOpen ? ps.bg : "#0e0e0e",
                      border: `1px solid ${isOpen ? ps.border : "#181818"}`,
                      borderRadius: 8, overflow: "hidden", transition: "all 0.15s",
                    }}>
                      <div onClick={() => setExpandedPrompt(isOpen ? null : p.day)} style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "16px 18px", cursor: "pointer",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <div style={{
                            width: 28, height: 28, background: isOpen ? ps.border : "#161616",
                            borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 12, fontWeight: 600, color: isOpen ? ps.text : "#505050", flexShrink: 0,
                          }}>{p.day}</div>
                          <div>
                            <div style={{ fontSize: 15, color: isOpen ? "#e8e8e8" : "#707070", lineHeight: 1.3 }}>{p.topic}</div>
                            <div style={{ fontSize: 10, color: ps.text, letterSpacing: 2, marginTop: 3 }}>{ps.label.toUpperCase()}</div>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          {hasData && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />}
                          <div style={{ fontSize: 18, color: "#404040", lineHeight: 1 }}>{isOpen ? "−" : "+"}</div>
                        </div>
                      </div>
                      {isOpen && (
                        <div style={{ padding: "0 18px 20px", borderTop: `1px solid ${ps.border}` }}>
                          <div style={{ marginTop: 18 }}>
                            <PromptBlock prompt={p} pillarStyle={ps} />
                          </div>
                          <button onClick={() => { setDayForToday(p.day); setActiveTab("today"); }} style={{
                            background: "#141414", border: `1px solid ${ps.border}`,
                            color: ps.text, fontSize: 11, letterSpacing: 2,
                            padding: "8px 18px", borderRadius: 4, cursor: "pointer",
                            fontFamily: "inherit", textTransform: "uppercase", marginTop: 4,
                          }}>Use Today →</button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TRACKER TAB
          ================================================================ */}
          {activeTab === "tracker" && (
            <div style={{ marginTop: 28 }}>
              <div style={S.label}>KPI Log — All Entries</div>

              {allEntries.length === 0 ? (
                <div style={{
                  background: "#0e0e0e", border: "1px solid #181818", borderRadius: 8,
                  padding: "48px 24px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 16, color: "#303030" }}>No KPIs logged yet.</div>
                  <div style={{ fontSize: 13, color: "#252525", marginTop: 8 }}>Complete a day and log your metrics.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {allEntries.map(([dateKey, data]) => {
                    const dayPrompt = PROMPTS[(data.day || 1) - 1];
                    const ps = dayPrompt ? PILLAR_COLORS[dayPrompt.pillar] : PILLAR_COLORS.T;
                    const signal = data.kpi?.signal || "—";
                    const isHot = signal.includes("🔥") || signal.includes("💬");
                    return (
                      <div key={dateKey} style={{
                        background: isHot ? "#140f00" : "#0e0e0e",
                        border: `1px solid ${isHot ? "#3a2a00" : "#181818"}`,
                        borderRadius: 8, padding: "16px 18px",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                          <div>
                            <div style={{ fontSize: 12, color: "#505050", marginBottom: 4 }}>{dateKey}</div>
                            <div style={{ fontSize: 15, color: "#999" }}>Day {data.day || "?"} — {dayPrompt?.topic || "Unknown"}</div>
                          </div>
                          <span style={{ fontSize: 10, color: ps.text, letterSpacing: 2 }}>{ps.label.toUpperCase()}</span>
                        </div>

                        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 10 }}>
                          {[
                            ["V24", data.kpi?.views24],
                            ["V48", data.kpi?.views48],
                            ["CMT", data.kpi?.comments],
                            ["SAV", data.kpi?.saves],
                            ["DM",  data.kpi?.dms],
                          ].filter(([, val]) => val).map(([label, val]) => (
                            <div key={label} style={{ textAlign: "center" }}>
                              <div style={{ fontSize: 10, color: "#404040", letterSpacing: 2, marginBottom: 3 }}>{label}</div>
                              <div style={{ fontSize: 20, color: "#e0e0e0", fontWeight: 700 }}>{val}</div>
                            </div>
                          ))}
                        </div>

                        {signal !== "—" && (
                          <div style={{ fontSize: 13, color: isHot ? "#fbbf24" : "#555", marginBottom: data.kpi?.notes ? 8 : 0 }}>
                            {signal}
                          </div>
                        )}
                        {data.kpi?.notes && (
                          <div style={{ fontSize: 13, color: "#505050", lineHeight: 1.6 }}>{data.kpi.notes}</div>
                        )}
                        {isHot && (
                          <div style={{
                            marginTop: 12, padding: "8px 12px",
                            background: "#1a1200", border: "1px solid #3a2a00",
                            borderRadius: 4, fontSize: 11, color: "#fbbf24", letterSpacing: 1,
                          }}>→ REPURPOSE: Turn into carousel or case study</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Weekly Rhythm */}
              <div style={{ ...S.card(), marginTop: 32 }}>
                <div style={S.sectionTitle}>Weekly Rhythm</div>
                {[
                  ["Mon", "Teaching",          "Low-stakes, practical acquisition tip"],
                  ["Tue", "Proof",              "Specific shop result or observation"],
                  ["Wed", "Mistakes",           "Direct — what kills demand"],
                  ["Thu", "Teaching",           "Tactical visibility mechanic"],
                  ["Fri", "Convo",              "Open question for shop owners"],
                  ["Sat", "Proof",              "Behind the scenes, real case"],
                  ["Sun", "Off / Repurpose",    "Review signals. Repurpose what moved."],
                ].map(([day, pillar, note], i) => (
                  <div key={day} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "12px 0", borderBottom: i < 6 ? "1px solid #181818" : "none",
                  }}>
                    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                      <div style={{ width: 32, fontSize: 13, color: "#606060", fontWeight: 600 }}>{day}</div>
                      <div style={{ fontSize: 14, color: "#888" }}>{pillar}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "#404040", maxWidth: 240, textAlign: "right" }}>{note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
