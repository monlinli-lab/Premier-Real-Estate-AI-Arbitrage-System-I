import React, { useState, useMemo, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Building2, 
  Briefcase, 
  MapPin, 
  Calculator, 
  ArrowRight,
  Info,
  ChevronRight,
  BarChart3,
  Home,
  Store,
  Factory,
  Mountain,
  Gem,
  ShieldCheck,
  Sparkles,
  Cpu,
  Car,
  Building,
  History,
  AlertTriangle,
  Newspaper,
  CheckCircle2,
  XCircle
} from 'lucide-react';

// 模擬台灣行政區基礎數據
const TAIWAN_DISTRICT_DATA = [
  { id: 1, name: '新竹市東區', city: '新竹市', avgPrice: 650000, projects: 12, population: 220000, industryWorkers: 150000, growthFactor: 1.15 },
  { id: 2, name: '竹北市', city: '新竹縣', avgPrice: 700000, projects: 25, population: 210000, industryWorkers: 130000, growthFactor: 1.12 },
  { id: 3, name: '北屯區', city: '台中市', avgPrice: 450000, projects: 58, population: 300000, industryWorkers: 80000, growthFactor: 1.08 },
  { id: 4, name: '鼓山區', city: '高雄市', avgPrice: 420000, projects: 18, population: 140000, industryWorkers: 60000, growthFactor: 1.09 },
  { id: 5, name: '善化區', city: '台南市', avgPrice: 380000, projects: 15, population: 50000, industryWorkers: 90000, growthFactor: 1.18 },
  { id: 6, name: '林口區', city: '新北市', avgPrice: 480000, projects: 32, population: 130000, industryWorkers: 50000, growthFactor: 1.07 },
  { id: 7, name: '桃園區', city: '桃園市', avgPrice: 400000, projects: 45, population: 460000, industryWorkers: 120000, growthFactor: 1.06 },
  { id: 8, name: '中西區', city: '台南市', avgPrice: 350000, projects: 8, population: 780000, industryWorkers: 40000, growthFactor: 1.05 },
  { id: 9, name: '西屯區', city: '台中市', avgPrice: 550000, projects: 20, population: 230000, industryWorkers: 110000, growthFactor: 1.10 },
  { id: 10, name: '龜山區', city: '桃園市', avgPrice: 420000, projects: 38, population: 170000, industryWorkers: 85000, growthFactor: 1.09 }
];

// 擴充資產類別
const PROPERTY_TYPES = {
  RESIDENTIAL: { id: 'residential', label: '住宅', icon: <Home size={18} />, priceMult: 1, growthMult: 1, leverage: 0.8 },
  STORE: { id: 'store', label: '店面', icon: <Store size={18} />, priceMult: 1.8, growthMult: 0.85, leverage: 0.6 },
  FACTORY: { id: 'factory', label: '廠房', icon: <Factory size={18} />, priceMult: 1.5, growthMult: 1.2, leverage: 0.7 },
  LAND: { id: 'land', label: '土地', icon: <Mountain size={18} />, priceMult: 0.7, growthMult: 1.5, leverage: 0.5 },
  OFFICE: { id: 'office', label: '商辦', icon: <Building size={18} />, priceMult: 1.3, growthMult: 1.1, leverage: 0.75 },
  PARKING: { id: 'parking', label: '車位', icon: <Car size={18} />, priceMult: 0.15, growthMult: 0.9, leverage: 0.4 },
  RECONSTRUCTION: { id: 'reconstruction', label: '都更標的', icon: <History size={18} />, priceMult: 0.9, growthMult: 2.1, leverage: 0.6 }
};

// 模擬即時地產新聞
const MOCK_NEWS = [
  { id: 1, tag: "政策", title: "央行宣布維持利率不變，房貸市場預期平穩發展", time: "10分鐘前" },
  { id: 2, tag: "產業", title: "科技大廠宣布加碼南科，周邊房市詢問度激增", time: "2小時前" },
  { id: 3, tag: "趨勢", title: "都更條例修正草案通過，老屋重建誘因大幅提升", time: "5小時前" },
  { id: 4, tag: "數據", title: "Q3 全台住宅開工數創新高，短期供給壓力現蹤", time: "今日" }
];

const App = () => {
  const [capital, setCapital] = useState(10000000); 
  const [years, setYears] = useState(5);
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES.RESIDENTIAL.id);

  // AI 分析引擎邏輯：優勢與危機
  const generateAIAnalysis = (item, type) => {
    const supplyRisk = item.projects > 40;
    const isIndustrialHub = item.industryWorkers > 100000;
    const isDenselyPopulated = item.population > 400000;

    let advantages = [];
    let risks = [];
    let insight = "";

    // 優勢邏輯
    if (isIndustrialHub) advantages.push("強大產業集群，租客購買力極強");
    if (isDenselyPopulated) advantages.push("人口基數龐大，剛性需求支撐穩固");
    if (item.growthFactor > 1.1) advantages.push("區域增值潛力優於全台平均水平");
    if (type === 'reconstruction') advantages.push("土地價值極高，具備長線改建紅利");

    // 危機邏輯
    if (supplyRisk) risks.push("區域賣壓沉重，短期轉手流動性受限");
    if (item.avgPrice > 600000) risks.push("單價處於高點，追高需注意修正風險");
    if (type === 'parking' && !isDenselyPopulated) risks.push("區域人口密度不足，車位投報回收緩慢");
    
    // 基本 insight
    insight = `市場情緒看多。${advantages[0] || "基本面穩定"}，套利路徑相對清晰。`;

    return { advantages: advantages.slice(0, 2), risks: risks.length > 0 ? risks.slice(0, 2) : ["目前尚未偵測到顯著區域性風險"], insight };
  };

  const recommendations = useMemo(() => {
    const config = Object.values(PROPERTY_TYPES).find(t => t.id === propertyType);
    
    return TAIWAN_DISTRICT_DATA.map(district => {
      const adjustedPrice = district.avgPrice * config.priceMult;
      const downPaymentRatio = 1 - config.leverage;
      const totalInvestment = capital / downPaymentRatio;
      const buyablePing = totalInvestment / adjustedPrice;
      
      let marketDemand = 0;
      if (propertyType === 'factory' || propertyType === 'office') {
        marketDemand = (district.industryWorkers * 1.5) / (district.projects * 1000 || 1);
      } else if (propertyType === 'store') {
        marketDemand = (district.population * 1.2) / (district.projects * 500 || 1);
      } else {
        marketDemand = (district.population + district.industryWorkers) / (district.projects * 1000 || 1);
      }

      const annualGrowth = (district.growthFactor - 1) * config.growthMult + (marketDemand * 0.0005);
      const futurePrice = adjustedPrice * Math.pow(1 + annualGrowth, years);
      const grossProfit = (futurePrice - adjustedPrice) * buyablePing;
      
      let taxRate = 0.45;
      if (years >= 2 && years < 5) taxRate = 0.35;
      if (years >= 5 && years < 10) taxRate = 0.20;
      if (years >= 10) taxRate = 0.15;
      
      const netProfit = grossProfit * (1 - taxRate);
      const analysis = generateAIAnalysis(district, propertyType);

      return {
        ...district,
        adjustedPrice,
        buyablePing: buyablePing.toFixed(1),
        futurePrice: Math.round(futurePrice),
        netProfit: Math.round(netProfit),
        annualROI: ((Math.pow((netProfit + capital) / capital, 1/years) - 1) * 100).toFixed(2),
        growthRate: (annualGrowth * 100).toFixed(1),
        ...analysis
      };
    })
    .sort((a, b) => b.netProfit - a.netProfit)
    .slice(0, 5);
  }, [capital, years, propertyType]);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-500/30">
      {/* Top Banner */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>

      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-md border-b border-amber-500/20 p-6 shadow-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500 blur-md opacity-20 animate-pulse"></div>
              <div className="bg-gradient-to-br from-amber-300 to-amber-600 p-2.5 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.5)] relative">
                <Cpu className="text-slate-950" size={32} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white italic">
                尊爵 <span className="text-amber-500">房產AI套利</span> 系統
              </h1>
              <p className="text-amber-500/60 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                <Sparkles size={10} /> Powered by Advanced Investment Neural Network
              </p>
            </div>
          </div>
          <div className="flex gap-4">
             <div className="bg-indigo-500/10 px-4 py-2 rounded-lg border border-indigo-500/30 text-xs text-indigo-400 flex items-center gap-2 uppercase tracking-tighter">
               <ShieldCheck size={14} /> 即時行情分析已連接
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-amber-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-amber-500/40 rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-amber-500/40 rounded-bl-3xl"></div>
            
            <h2 className="text-xl font-bold mb-8 flex items-center gap-3 border-b border-slate-800 pb-4 text-amber-500 uppercase tracking-tighter">
              <Calculator size={24} />
              投資決策核心
            </h2>
            
            <div className="space-y-6 relative z-10">
              {/* Category Selection */}
              <div>
                <label className="block text-xs font-black text-amber-500/70 mb-4 uppercase tracking-widest">
                  資產類別鎖定
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.values(PROPERTY_TYPES).map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setPropertyType(type.id)}
                      className={`flex items-center justify-start gap-2 p-3 rounded-xl border transition-all duration-300 ${
                        propertyType === type.id 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]' 
                        : 'border-slate-800 bg-slate-950/50 text-slate-500 hover:border-slate-700'
                      }`}
                    >
                      {type.icon}
                      <span className="font-bold text-xs">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Capital Input */}
              <div>
                <label className="block text-xs font-black text-amber-500/70 mb-2 uppercase tracking-widest">
                  投資本金預算 (TWD)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 font-black">$</span>
                  <input 
                    type="number" 
                    value={capital}
                    onChange={(e) => setCapital(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:ring-0 focus:border-amber-500/60 outline-none transition-all font-mono text-lg text-amber-100"
                  />
                </div>
              </div>

              {/* Years Slider */}
              <div>
                <label className="block text-xs font-black text-amber-500/70 mb-2 uppercase tracking-widest flex justify-between">
                  目標持有年限
                  <span className="text-amber-500 font-black">{years} 年</span>
                </label>
                <input 
                  type="range" min="1" max="20" value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Real-time News Panel */}
              <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-5 mt-4">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                  <Newspaper className="text-amber-500" size={16} />
                  <span className="text-xs font-black text-white uppercase tracking-widest">即時地產新聞</span>
                </div>
                <div className="space-y-4">
                  {MOCK_NEWS.map(news => (
                    <div key={news.id} className="group cursor-pointer">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-amber-500/20 text-amber-500 text-[8px] px-1 rounded font-bold">{news.tag}</span>
                        <span className="text-[8px] text-slate-500">{news.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 font-medium group-hover:text-amber-400 transition-colors line-clamp-1 italic">
                        {news.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Results Panel */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-black flex items-center gap-3 text-white">
            <BarChart3 className="text-amber-500" size={28} />
            AI 智能投資組合推薦 <span className="text-amber-500/30 font-light text-sm italic tracking-widest">PORTFOLIO</span>
          </h2>

          <div className="space-y-6">
            {recommendations.map((item, index) => (
              <div key={item.id} className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden hover:border-amber-500/50 transition-all duration-500 relative group">
                <div className="flex flex-col relative z-10">
                  {/* Item Header */}
                  <div className="flex flex-col md:flex-row border-b border-slate-800">
                    <div className="p-6 md:w-56 bg-black/40 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-amber-500 font-bold text-[10px] mb-1 tracking-widest uppercase">
                        <MapPin size={12} /> {item.city}
                      </div>
                      <div className="text-2xl font-black text-white tracking-tighter mb-2">{item.name}</div>
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-500 text-black px-2 py-0.5 rounded-sm text-[9px] font-black uppercase">Rank 0{index + 1}</span>
                        <span className="text-slate-500 text-[10px] font-bold">優選標的</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 p-6 grid grid-cols-2 md:grid-cols-3 gap-6 items-center">
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">預估淨利額</p>
                        <p className="text-2xl font-black text-amber-500 tracking-tighter">
                          ${(item.netProfit / 10000).toLocaleString()}萬
                        </p>
                      </div>
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase font-black mb-1">年化報酬率</p>
                        <div className="flex items-center gap-2 text-white text-lg font-black">
                          {item.annualROI}% <TrendingUp size={16} className="text-green-500" />
                        </div>
                      </div>
                      <div className="hidden md:block">
                        <p className="text-[9px] text-slate-500 uppercase font-black mb-1">區域單價</p>
                        <p className="text-sm font-bold text-slate-300 tracking-tight">${(item.adjustedPrice / 10000).toFixed(1)}萬/坪</p>
                        <p className="text-[10px] text-slate-500 italic">規模: {item.buyablePing} 坪</p>
                      </div>
                    </div>
                  </div>

                  {/* Deep Analysis: Advantages & Risks */}
                  <div className="grid grid-cols-1 md:grid-cols-2 bg-slate-950/30">
                    {/* Advantages */}
                    <div className="p-5 border-b md:border-b-0 md:border-r border-slate-800">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="text-green-500" size={16} />
                        <span className="text-[10px] font-black text-green-500 uppercase tracking-widest italic">核心優勢分析</span>
                      </div>
                      <ul className="space-y-2">
                        {item.advantages.map((adv, i) => (
                          <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-amber-500 mt-1">▹</span> {adv}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Risks */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <XCircle className="text-red-500" size={16} />
                        <span className="text-[10px] font-black text-red-500 uppercase tracking-widest italic">潛在危機預警</span>
                      </div>
                      <ul className="space-y-2">
                        {item.risks.map((risk, i) => (
                          <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-amber-500 mt-1">▹</span> {risk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* AI Conclusion Ticker */}
                  <div className="p-4 bg-amber-500/5 flex items-center gap-4">
                    <div className="bg-amber-500/20 p-2 rounded-lg">
                      <Sparkles size={16} className="text-amber-500" />
                    </div>
                    <p className="text-xs text-amber-200/80 font-medium leading-relaxed italic">
                      AI 核心速評："{item.insight}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Master AI Summary */}
          <div className="relative p-1 rounded-3xl bg-gradient-to-br from-amber-200 via-amber-500 to-amber-700 shadow-2xl mt-8">
            <div className="bg-slate-900 p-8 rounded-[1.4rem] text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] -mr-32 -mt-32"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-500/20 blur-xl animate-pulse"></div>
                  <div className="bg-slate-800 p-6 rounded-3xl border border-amber-500/30">
                    <Gem size={48} className="text-amber-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black mb-3 flex items-center gap-3 text-amber-500 italic uppercase">
                    大師最終操盤裁決 <span className="text-[10px] border border-amber-500/40 px-2 py-0.5 rounded font-normal not-italic tracking-widest">MASTER DECISION</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm font-medium">
                    「根據數據聯動分析，**{recommendations[0]?.name}** 在優勢項上的評分遠超同級區域。
                    雖然 AI 提出的危機警示需要納入風險管理，但從 **{PROPERTY_TYPES[propertyType.toUpperCase()].label}** 的現金流模型來看，該處的獲利穩定性最高。
                    配合今日新聞提到的政策動向，現在正是鎖定進場點的黃金時機。」
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto p-12 text-center border-t border-slate-900 mt-8">
        <div className="flex justify-center gap-6 mb-4">
           <AlertTriangle size={16} className="text-amber-500/40" />
           <p className="text-slate-600 text-[9px] font-black tracking-[0.3em] uppercase italic">
             AI Financial Projection Model v3.2.0 • Neural Arbitrage Analysis
           </p>
        </div>
        <p className="text-slate-700 text-[8px] uppercase tracking-widest italic">
          本系統整合即時地產資訊與大數據預測。房市有風險，投資需審慎評估。
        </p>
      </footer>
    </div>
  );
};

export default App;