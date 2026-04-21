import { useState, useEffect } from "react";
 
const phases = [
  {
    key: "peak",
    name: "Peak",
    subtitle: "Late Cycle",
    icon: "▲",
    color: "#D4402A",
    bgCard: "#FDF5F3",
    accentSoft: "rgba(212,64,42,0.06)",
    description: "Inflation elevated, rates tightening, credit widening. Rotate into real assets and defensives.",
  },
  {
    key: "recession",
    name: "Recession",
    subtitle: "Contraction",
    icon: "▼",
    color: "#3B6FD4",
    bgCard: "#F3F6FD",
    accentSoft: "rgba(59,111,212,0.06)",
    description: "GDP falling, rates being cut, bonds rallying. Maximum defence — healthcare, staples, gold.",
  },
  {
    key: "trough",
    name: "Trough",
    subtitle: "Early Recovery",
    icon: "◆",
    color: "#1B8A6B",
    bgCard: "#F1FAF6",
    accentSoft: "rgba(27,138,107,0.06)",
    description: "Sentiment washed out, rates bottoming, credit healing. Deploy capital into beaten-down quality.",
  },
  {
    key: "expansion",
    name: "Expansion",
    subtitle: "Mid Cycle Growth",
    icon: "●",
    color: "#B8860B",
    bgCard: "#FBF8F0",
    accentSoft: "rgba(184,134,11,0.06)",
    description: "GDP accelerating, capex rising, confidence returning. Full risk-on — growth, platforms, industrials.",
  },
];
 
const stocks = [
  { ticker: "BHP", name: "BHP Group", sector: "Materials", desc: "World's largest diversified miner. Core commodities are iron ore, copper, nickel, potash, and metallurgical coal. Global operations spanning Australia, the Americas, and beyond.", core: false, phases: { peak: { strength: 3, note: "Commodity pricing power, iron ore/copper demand holds late cycle" }, recession: { strength: 1, note: "Volume drop, but fortress balance sheet survives — forced selling creates entry" }, trough: { strength: 2, note: "Early stimulus beneficiary, commodity restocking begins" }, expansion: { strength: 3, note: "Full volume recovery, capex cycle drives copper demand" } } },
  { ticker: "CSL", name: "CSL Limited", sector: "Healthcare", desc: "Global biotech leader in plasma-derived therapies, vaccines, and iron deficiency treatments. Operates the world's largest plasma collection network across 300+ centres.", core: true, phases: { peak: { strength: 2, note: "Defensive characteristics emerge as rotation begins" }, recession: { strength: 3, note: "Plasma demand is biological, not economic — classic recession outperformer" }, trough: { strength: 2, note: "Continues to perform, but relative outperformance fades as risk appetite returns" }, expansion: { strength: 1, note: "Underperforms as capital chases higher-beta growth" } } },
  { ticker: "WES", name: "Wesfarmers", sector: "Consumer Staples", desc: "Diversified conglomerate operating Bunnings (hardware), Kmart, Target, Officeworks, Priceline, and WesCEF (chemicals & fertilisers). Australia's most consistent capital allocator.", core: true, phases: { peak: { strength: 2, note: "Kmart gains share as consumers start trading down" }, recession: { strength: 3, note: "Bunnings/Kmart cash machines. Never missed a dividend since 1984" }, trough: { strength: 2, note: "Management uses downturns to acquire — Catch, Priceline all recession buys" }, expansion: { strength: 2, note: "Solid compounder but underperforms high-beta names" } } },
  { ticker: "GMG", name: "Goodman Group", sector: "Real Estate / Infra", desc: "Global industrial property and data centre developer/manager. 5GW of secured power capacity for hyperscaler data centres. $80B+ AUM across logistics and digital infrastructure.", core: true, phases: { peak: { strength: 1, note: "Rate-sensitive, begins to de-rate as yields rise" }, recession: { strength: 1, note: "Data centre demand persists but REIT multiples compressed" }, trough: { strength: 3, note: "Rate cuts re-rate the stock aggressively. Pre-committed pipeline provides earnings floor" }, expansion: { strength: 3, note: "Secular data centre + logistics tailwind meets cyclical recovery" } } },
  { ticker: "HUB24", name: "HUB24", sector: "Financials / Platform", desc: "Specialist investment and superannuation platform. High-growth challenger taking share from legacy platforms. Funds under administration growing rapidly through adviser migration.", core: true, phases: { peak: { strength: 1, note: "Growth multiple compresses as rates peak" }, recession: { strength: 1, note: "FUA may decline with markets, but structural fund flows continue" }, trough: { strength: 3, note: "Steepening yield curve + market recovery = FUA rebound and earnings leverage" }, expansion: { strength: 3, note: "Wealth platform inflows accelerate, operating leverage kicks in" } } },
  { ticker: "NST", name: "Northern Star", sector: "Gold", desc: "Australia's premier gold producer. Operates the KCGM Super Pit in Kalgoorlie, Jundee, Pogo (Alaska), and Thunderbox. ~1.7Moz annual production, long reserve life.", core: false, phases: { peak: { strength: 3, note: "Gold rallies on inflation fears and uncertainty" }, recession: { strength: 3, note: "Classic safe haven — gold spikes during panic, NST is highest-quality ASX producer" }, trough: { strength: 2, note: "Still benefits from elevated gold, but relative appeal fades" }, expansion: { strength: 1, note: "Gold underperforms as risk appetite returns" } } },
  { ticker: "NEM", name: "Newmont Corp", sector: "Gold", desc: "World's largest gold mining company. ASX-listed CDIs. Operations across North America, South America, Australia, Africa, and Papua New Guinea. Massive scale and liquidity.", core: false, phases: { peak: { strength: 3, note: "World's largest gold miner, most liquid institutional gold equity" }, recession: { strength: 3, note: "Institutions buy NEM first for crisis gold exposure. Scale + copper byproduct credits" }, trough: { strength: 2, note: "Still elevated but capital rotates to recovery plays" }, expansion: { strength: 1, note: "Underperforms as gold loses its fear premium" } } },
  { ticker: "WOW", name: "Woolworths", sector: "Consumer Staples", desc: "Australia's largest supermarket chain. Duopoly with Coles across grocery, liquor (Endeavour), and food services. Population-driven defensive demand.", core: false, phases: { peak: { strength: 2, note: "Defensive rotation begins — grocery duopoly gains attention" }, recession: { strength: 3, note: "People don't stop eating. Inflation pass-through, population-driven demand" }, trough: { strength: 1, note: "Defensive premium erodes as risk appetite returns" }, expansion: { strength: 1, note: "Underperforms — low beta, low growth vs. cyclicals" } } },
  { ticker: "COH", name: "Cochlear", sector: "Healthcare", desc: "Global leader in implantable hearing solutions with 60%+ market share. Only ~4% penetration of the addressable hearing loss market. Deep R&D moat and recurring revenue from processor upgrades.", core: false, phases: { peak: { strength: 2, note: "Non-discretionary healthcare, 60%+ global share, but premium multiple at risk" }, recession: { strength: 3, note: "Hearing loss doesn't stop in a recession. Only 4% market penetration = massive runway" }, trough: { strength: 3, note: "Already beaten down — if a crash takes it further, generational entry point" }, expansion: { strength: 2, note: "Steady compounder but won't lead a recovery rally" } } },
  { ticker: "SHL", name: "Sonic Healthcare", sector: "Healthcare", desc: "Global pathology and clinical laboratory services company. Operations across Australia, the US, Germany, UK, Belgium, and Switzerland. Structural healthcare spending growth.", core: false, phases: { peak: { strength: 2, note: "Defensive healthcare exposure, multi-geography diversification" }, recession: { strength: 3, note: "Pathology demand is structurally growing in every developed economy" }, trough: { strength: 2, note: "Continues to perform but rotation to higher-beta begins" }, expansion: { strength: 1, note: "Lower growth profile underperforms in risk-on environment" } } },
  { ticker: "MND", name: "Monadelphous", sector: "Industrials", desc: "Engineering services provider to the resources, energy, defence, and infrastructure sectors. Capital-light model — provides maintenance, construction, and industrial services rather than owning assets.", core: false, phases: { peak: { strength: 2, note: "Resource services demand still strong, but order books start to flatten" }, recession: { strength: 1, note: "Capital-light model helps, but resource capex falls. Govt stimulus is the bridge" }, trough: { strength: 3, note: "Infrastructure stimulus flows directly to MND. Picks-and-shovels recovery play" }, expansion: { strength: 3, note: "Capex cycle across resources, energy, defence, data centres — all MND verticals" } } },
  { ticker: "ASB", name: "Austal", sector: "Defence", desc: "Shipbuilder and defence prime contractor. $17.7B order book with sovereign government contracts including US Navy littoral combat ships, AUKUS support vessels, and Australian Landing Craft.", core: false, phases: { peak: { strength: 2, note: "Defence spending is counter-cyclical. Sovereign order book locked in" }, recession: { strength: 2, note: "AUKUS + Landing Craft = decade of visibility, cycle-independent" }, trough: { strength: 2, note: "Consistent earner, but not a high-beta recovery name" }, expansion: { strength: 3, note: "Defence budget growth + operational leverage on existing contracts" } } },
  { ticker: "TCL", name: "Transurban", sector: "Infrastructure", desc: "Owner and operator of toll roads across Sydney, Melbourne, Brisbane, and North America. CPI-linked toll revenues. Essential transport infrastructure with high barriers to entry.", core: false, phases: { peak: { strength: 2, note: "Toll roads are essential — traffic resilient, inflation-linked revenues" }, recession: { strength: 2, note: "Traffic dips modestly but tolls are CPI-linked. Yield play in a falling rate world" }, trough: { strength: 3, note: "Rate cuts re-rate the stock. Traffic recovery begins" }, expansion: { strength: 2, note: "Steady compounder but won't lead a growth rally" } } },
  { ticker: "BXB", name: "Brambles", sector: "Industrials", desc: "Global supply chain logistics company operating the CHEP pallet pooling network. Blue-chip customer base across FMCG, fresh produce, and retail. Operations in 60+ countries.", core: false, phases: { peak: { strength: 2, note: "Global supply chain backbone — CHEP pallets move regardless of cycle" }, recession: { strength: 2, note: "Volumes dip but pricing power and cost discipline protect margins" }, trough: { strength: 3, note: "Global trade recovery = volume rebound with operating leverage" }, expansion: { strength: 3, note: "Full trade recovery, pricing power intact, global diversification" } } },
  { ticker: "TLC", name: "Lottery Corp", sector: "Consumer Disc.", desc: "Operates Australia's national lottery games including Powerball, Oz Lotto, and Saturday Lotto under long-duration government licences. Monopoly position with minimal capex requirements.", core: false, phases: { peak: { strength: 2, note: "Lottery spend is surprisingly resilient — 'hope trade' in uncertain times" }, recession: { strength: 2, note: "Counter-cyclical consumer behaviour — lottery ticket sales hold up in downturns" }, trough: { strength: 2, note: "Stable earner, modest recovery beta" }, expansion: { strength: 2, note: "Steady but won't outperform in a growth environment" } } },
  { ticker: "APA", name: "APA Group", sector: "Utilities / Energy", desc: "Australia's largest natural gas pipeline network. Regulated and contracted revenue base with CPI-linked escalation. Essential energy infrastructure spanning east and west coast gas grids.", core: false, phases: { peak: { strength: 3, note: "Regulated gas infrastructure, CPI-linked revenues, defensive rotation target" }, recession: { strength: 3, note: "Utility yield play. Gas pipelines are essential infrastructure" }, trough: { strength: 2, note: "Rate cuts help, but capital rotates to higher-growth names" }, expansion: { strength: 1, note: "Low growth, low beta — underperforms in risk-on markets" } } },
];
 
function CycleOverlay({ activePhase, setActivePhase }) {
  const phase = phases[activePhase];
  const sorted = [...stocks].sort((a, b) => b.phases[phase.key].strength - a.phases[phase.key].strength);
  const strong = sorted.filter(s => s.phases[phase.key].strength === 3);
  const moderate = sorted.filter(s => s.phases[phase.key].strength === 2);
  const weak = sorted.filter(s => s.phases[phase.key].strength === 1);
 
  const renderGroup = (label, items, dots) => {
    if (!items.length) return null;
    return (
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: phase.color, fontWeight: 700, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ opacity: 0.5, fontSize: 10 }}>{dots}</span> {label}
          <span style={{ color: "#BBB", fontWeight: 400 }}>({items.length})</span>
        </div>
        {items.map(s => (
          <div key={s.ticker} style={{ padding: "12px 14px", marginBottom: 6, background: phase.accentSoft, borderRadius: 10, borderLeft: `3px solid ${s.core ? phase.color : "transparent"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#111", fontFamily: "'JetBrains Mono', monospace" }}>{s.ticker}</span>
                {s.core && <span style={{ fontSize: 9, padding: "2px 6px", background: `${phase.color}20`, color: phase.color, borderRadius: 4, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Core 4</span>}
              </div>
              <span style={{ fontSize: 10, color: "#AAA", textTransform: "uppercase", letterSpacing: "0.04em" }}>{s.sector}</span>
            </div>
            <p style={{ fontSize: 12.5, color: "#666", margin: 0, lineHeight: 1.45 }}>{s.phases[phase.key].note}</p>
          </div>
        ))}
      </div>
    );
  };
 
  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {phases.map((p, i) => (
          <button key={p.key} onClick={() => setActivePhase(i)} style={{ flex: 1, padding: "12px 6px 10px", background: activePhase === i ? p.accentSoft : "#F9F9F7", border: `1.5px solid ${activePhase === i ? p.color : "#EBEBEB"}`, borderRadius: 10, cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}>
            <div style={{ fontSize: 16, marginBottom: 3, color: activePhase === i ? p.color : "#CCC" }}>{p.icon}</div>
            <div style={{ fontSize: 12, fontWeight: activePhase === i ? 700 : 500, color: activePhase === i ? p.color : "#AAA" }}>{p.name}</div>
          </button>
        ))}
      </div>
      <div style={{ padding: "12px 14px", background: phase.bgCard, border: `1px solid ${phase.color}18`, borderRadius: 10, marginBottom: 20 }}>
        <p style={{ fontSize: 12.5, color: "#666", margin: 0, lineHeight: 1.5 }}>{phase.description}</p>
      </div>
      {renderGroup("Outperformers", strong, "●●●")}
      {renderGroup("Holds Ground", moderate, "●●○")}
      {renderGroup("Underperformers", weak, "●○○")}
      <div style={{ padding: "14px 16px", background: "#F9F9F7", borderRadius: 10, border: "1px solid #EBEBEB", marginTop: 8 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <div><span style={{ fontSize: 22, fontWeight: 700, color: phase.color }}>{strong.length}</span><span style={{ fontSize: 11, color: "#AAA", marginLeft: 6 }}>strong</span></div>
          <div><span style={{ fontSize: 22, fontWeight: 700, color: "#AAA" }}>{moderate.length}</span><span style={{ fontSize: 11, color: "#AAA", marginLeft: 6 }}>moderate</span></div>
          <div><span style={{ fontSize: 22, fontWeight: 700, color: "#DDD" }}>{weak.length}</span><span style={{ fontSize: 11, color: "#AAA", marginLeft: 6 }}>weak</span></div>
        </div>
      </div>
    </div>
  );
}
 
function WatchlistPage() {
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
 
  const fetchPrices = async () => {
    setLoading(true);
    setError(null);
    try {
      const tickers = stocks.map(s => s.ticker).join(", ");
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a data assistant. Return ONLY a valid JSON object mapping ASX stock tickers to their current share price in AUD as numbers. No other text, no markdown fences, no explanation. Example format: {\"BHP\":42.50,\"CSL\":280.10}",
          messages: [{ role: "user", content: `Search for the current ASX share prices in AUD for these tickers and return ONLY JSON: ${tickers}` }],
          tools: [{ type: "web_search_20250305", name: "web_search" }],
        }),
      });
      const data = await resp.json();
      const texts = data.content.filter(b => b.type === "text").map(b => b.text).join("");
      const cleaned = texts.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setPrices(parsed);
      setLastUpdated(new Date());
    } catch (e) {
      console.error(e);
      setError("Could not fetch live prices. Tap refresh to retry.");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => { fetchPrices(); }, []);
 
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          {lastUpdated && <span style={{ fontSize: 11, color: "#AAA" }}>Updated {lastUpdated.toLocaleTimeString()}</span>}
          {loading && <span style={{ fontSize: 11, color: "#3B6FD4", marginLeft: 8 }}>Fetching live prices…</span>}
        </div>
        <button onClick={fetchPrices} disabled={loading} style={{ fontSize: 12, fontWeight: 600, padding: "7px 16px", borderRadius: 8, border: "1.5px solid #E0E0E0", background: loading ? "#F7F7F5" : "#FFF", cursor: loading ? "default" : "pointer", color: "#333", transition: "all 0.15s" }}>
          {loading ? "Loading…" : "↻ Refresh"}
        </button>
      </div>
      {error && <div style={{ padding: "10px 14px", background: "#FFF5F5", border: "1px solid #FFDDDD", borderRadius: 8, fontSize: 12, color: "#C44", marginBottom: 16 }}>{error}</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {stocks.map(s => {
          const price = prices[s.ticker];
          return (
            <div key={s.ticker} style={{ padding: "14px 16px", background: "#FAFAF8", borderRadius: 12, border: s.core ? "1.5px solid #222" : "1px solid #EBEBEB" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#111", fontFamily: "'JetBrains Mono', monospace" }}>{s.ticker}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#555" }}>{s.name}</span>
                  {s.core && <span style={{ fontSize: 9, padding: "2px 6px", background: "#111", color: "#FFF", borderRadius: 4, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Core 4</span>}
                </div>
                <div style={{ textAlign: "right", minWidth: 75, flexShrink: 0 }}>
                  {price != null ? (
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#111", fontFamily: "'JetBrains Mono', monospace" }}>${typeof price === "number" ? price.toFixed(2) : price}</span>
                  ) : loading ? (
                    <div style={{ width: 60, height: 18, background: "#F0F0EE", borderRadius: 4, animation: "pulse 1.5s infinite" }} />
                  ) : (
                    <span style={{ fontSize: 11, color: "#CCC" }}>N/A</span>
                  )}
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
                <p style={{ fontSize: 12, color: "#888", margin: 0, lineHeight: 1.5, flex: 1 }}>{s.desc}</p>
                <span style={{ fontSize: 10, color: "#CCC", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{s.sector}</span>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.4 } }`}</style>
    </div>
  );
}
 
export default function App() {
  const [tab, setTab] = useState("watchlist");
  const [activePhase, setActivePhase] = useState(0);
 
  return (
    <div style={{ fontFamily: "'Libre Franklin', 'Helvetica Neue', sans-serif", background: "#FFFFFF", color: "#111", minHeight: "100vh", padding: "24px 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
 
      <div style={{ maxWidth: 800, margin: "0 auto 20px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", margin: 0, color: "#111" }}>Sierra Bravo Watchlist</h1>
        <p style={{ fontSize: 11, color: "#BBB", margin: "6px 0 0", letterSpacing: "0.06em", textTransform: "uppercase" }}>16 ASX Positions — Cycle Overlay & Live Pricing</p>
      </div>
 
      <div style={{ maxWidth: 800, margin: "0 auto 20px", display: "flex", gap: 0, borderBottom: "2px solid #F0F0EE" }}>
        {[{ key: "watchlist", label: "Watchlist" }, { key: "cycle", label: "Cycle Overlay" }].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{ padding: "10px 20px", fontSize: 13, fontWeight: tab === t.key ? 700 : 500, color: tab === t.key ? "#111" : "#BBB", background: "none", border: "none", borderBottom: tab === t.key ? "2.5px solid #111" : "2.5px solid transparent", marginBottom: -2, cursor: "pointer", transition: "all 0.15s" }}>
            {t.label}
          </button>
        ))}
      </div>
 
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {tab === "watchlist" ? <WatchlistPage /> : <CycleOverlay activePhase={activePhase} setActivePhase={setActivePhase} />}
      </div>
 
      <p style={{ maxWidth: 800, margin: "24px auto 0", fontSize: 10, color: "#CCC", textAlign: "center", lineHeight: 1.5 }}>
        General information only — not personal financial advice. Prices sourced via web search and may be delayed. Core 4 positions highlighted.
      </p>
    </div>
  );
}