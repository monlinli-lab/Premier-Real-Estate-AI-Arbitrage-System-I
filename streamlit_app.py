import math
import streamlit as st

st.set_page_config(
    page_title="尊爵房產AI套利系統",
    page_icon="🏙️",
    layout="wide",
)

# 模擬台灣行政區基礎數據
TAIWAN_DISTRICT_DATA = [
    {"id": 1, "name": "新竹市東區", "city": "新竹市", "avgPrice": 650000, "projects": 12, "population": 220000, "industryWorkers": 150000, "growthFactor": 1.15},
    {"id": 2, "name": "竹北市", "city": "新竹縣", "avgPrice": 700000, "projects": 25, "population": 210000, "industryWorkers": 130000, "growthFactor": 1.12},
    {"id": 3, "name": "北屯區", "city": "台中市", "avgPrice": 450000, "projects": 58, "population": 300000, "industryWorkers": 80000, "growthFactor": 1.08},
    {"id": 4, "name": "鼓山區", "city": "高雄市", "avgPrice": 420000, "projects": 18, "population": 140000, "industryWorkers": 60000, "growthFactor": 1.09},
    {"id": 5, "name": "善化區", "city": "台南市", "avgPrice": 380000, "projects": 15, "population": 50000, "industryWorkers": 90000, "growthFactor": 1.18},
    {"id": 6, "name": "林口區", "city": "新北市", "avgPrice": 480000, "projects": 32, "population": 130000, "industryWorkers": 50000, "growthFactor": 1.07},
    {"id": 7, "name": "桃園區", "city": "桃園市", "avgPrice": 400000, "projects": 45, "population": 460000, "industryWorkers": 120000, "growthFactor": 1.06},
    {"id": 8, "name": "中西區", "city": "台南市", "avgPrice": 350000, "projects": 8, "population": 780000, "industryWorkers": 40000, "growthFactor": 1.05},
    {"id": 9, "name": "西屯區", "city": "台中市", "avgPrice": 550000, "projects": 20, "population": 230000, "industryWorkers": 110000, "growthFactor": 1.10},
    {"id": 10, "name": "龜山區", "city": "桃園市", "avgPrice": 420000, "projects": 38, "population": 170000, "industryWorkers": 85000, "growthFactor": 1.09},
]

PROPERTY_TYPES = {
    "residential": {"label": "住宅", "priceMult": 1.0, "growthMult": 1.0, "leverage": 0.8},
    "store": {"label": "店面", "priceMult": 1.8, "growthMult": 0.85, "leverage": 0.6},
    "factory": {"label": "廠房", "priceMult": 1.5, "growthMult": 1.2, "leverage": 0.7},
    "land": {"label": "土地", "priceMult": 0.7, "growthMult": 1.5, "leverage": 0.5},
    "office": {"label": "商辦", "priceMult": 1.3, "growthMult": 1.1, "leverage": 0.75},
    "parking": {"label": "車位", "priceMult": 0.15, "growthMult": 0.9, "leverage": 0.4},
    "reconstruction": {"label": "都更標的", "priceMult": 0.9, "growthMult": 2.1, "leverage": 0.6},
}

MOCK_NEWS = [
    {"id": 1, "tag": "政策", "title": "央行宣布維持利率不變，房貸市場預期平穩發展", "time": "10分鐘前"},
    {"id": 2, "tag": "產業", "title": "科技大廠宣布加碼南科，周邊房市詢問度激增", "time": "2小時前"},
    {"id": 3, "tag": "趨勢", "title": "都更條例修正草案通過，老屋重建誘因大幅提升", "time": "5小時前"},
    {"id": 4, "tag": "數據", "title": "Q3 全台住宅開工數創新高，短期供給壓力現蹤", "time": "今日"},
]


def generate_ai_analysis(item, property_type):
    supply_risk = item["projects"] > 40
    is_industrial_hub = item["industryWorkers"] > 100000
    is_densely_populated = item["population"] > 400000

    advantages = []
    risks = []

    if is_industrial_hub:
        advantages.append("強大產業集群，租客與購買力相對穩定")
    if is_densely_populated:
        advantages.append("人口基數大，剛性需求支撐較強")
    if item["growthFactor"] > 1.1:
        advantages.append("區域增值潛力高於整體平均")
    if property_type == "reconstruction":
        advantages.append("土地價值與改建題材具備長線紅利")

    if supply_risk:
        risks.append("區域供給量偏高，短線轉手壓力較大")
    if item["avgPrice"] > 600000:
        risks.append("單價偏高，需留意追價風險")
    if property_type == "parking" and not is_densely_populated:
        risks.append("人口密度有限，車位回收期可能拉長")

    if not advantages:
        advantages.append("基本面穩健，屬於中性偏多區域")
    if not risks:
        risks.append("目前尚未偵測到明顯區域性風險")

    insight = f"市場情緒偏多，{advantages[0]}，套利與持有邏輯相對清晰。"
    return advantages[:2], risks[:2], insight


def calculate_recommendations(capital, years, property_type):
    config = PROPERTY_TYPES[property_type]
    rows = []

    for district in TAIWAN_DISTRICT_DATA:
        adjusted_price = district["avgPrice"] * config["priceMult"]
        down_payment_ratio = 1 - config["leverage"]
        total_investment = capital / down_payment_ratio if down_payment_ratio else capital
        buyable_ping = total_investment / adjusted_price if adjusted_price else 0

        if property_type in ["factory", "office"]:
            market_demand = (district["industryWorkers"] * 1.5) / max(district["projects"] * 1000, 1)
        elif property_type == "store":
            market_demand = (district["population"] * 1.2) / max(district["projects"] * 500, 1)
        else:
            market_demand = (district["population"] + district["industryWorkers"]) / max(district["projects"] * 1000, 1)

        annual_growth = (district["growthFactor"] - 1) * config["growthMult"] + (market_demand * 0.0005)
        future_price = adjusted_price * math.pow(1 + annual_growth, years)
        gross_profit = (future_price - adjusted_price) * buyable_ping

        tax_rate = 0.45
        if 2 <= years < 5:
            tax_rate = 0.35
        elif 5 <= years < 10:
            tax_rate = 0.20
        elif years >= 10:
            tax_rate = 0.15

        net_profit = gross_profit * (1 - tax_rate)
        annual_roi = (math.pow((net_profit + capital) / capital, 1 / years) - 1) * 100 if capital > 0 else 0
        advantages, risks, insight = generate_ai_analysis(district, property_type)

        rows.append({
            **district,
            "adjustedPrice": adjusted_price,
            "buyablePing": round(buyable_ping, 1),
            "futurePrice": round(future_price),
            "netProfit": round(net_profit),
            "annualROI": round(annual_roi, 2),
            "growthRate": round(annual_growth * 100, 1),
            "advantages": advantages,
            "risks": risks,
            "insight": insight,
        })

    rows.sort(key=lambda x: x["netProfit"], reverse=True)
    return rows[:5]


def money(v):
    return f"NT$ {v:,.0f}"


def wan(v):
    return f"{v / 10000:,.1f} 萬"


st.markdown(
    """
    <style>
    .main {background: linear-gradient(180deg, #0f172a 0%, #020617 100%); color: white;}
    .stApp {background: linear-gradient(180deg, #0f172a 0%, #020617 100%);}
    .card {
        background: rgba(15, 23, 42, 0.75);
        border: 1px solid rgba(245, 158, 11, 0.20);
        border-radius: 20px;
        padding: 20px;
        margin-bottom: 18px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.25);
    }
    .metric {
        background: rgba(2, 6, 23, 0.55);
        border-radius: 16px;
        padding: 14px;
        border: 1px solid rgba(148, 163, 184, 0.15);
        text-align: center;
    }
    .news-item {
        background: rgba(2, 6, 23, 0.45);
        border-left: 3px solid #f59e0b;
        padding: 10px 12px;
        border-radius: 10px;
        margin-bottom: 10px;
    }
    .small {font-size: 0.85rem; color: #cbd5e1;}
    .title {font-size: 2rem; font-weight: 800; color: #f8fafc;}
    .subtitle {color: #f59e0b; font-size: 0.95rem; font-weight: 700; letter-spacing: 0.08em;}
    .section-title {font-size: 1.1rem; font-weight: 800; color: #f59e0b; margin-bottom: 12px;}
    </style>
    """,
    unsafe_allow_html=True,
)

st.markdown('<div class="title">尊爵 房產AI套利 系統</div>', unsafe_allow_html=True)
st.markdown('<div class="subtitle">Powered by Streamlit • 投資模擬展示版</div>', unsafe_allow_html=True)
st.write("")

left, right = st.columns([1, 2], gap="large")

with left:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.markdown('<div class="section-title">投資決策核心</div>', unsafe_allow_html=True)

    property_type = st.selectbox(
        "資產類別鎖定",
        options=list(PROPERTY_TYPES.keys()),
        format_func=lambda k: PROPERTY_TYPES[k]["label"],
    )
    capital = st.number_input("投資本金預算 (TWD)", min_value=100000, value=10000000, step=100000)
    years = st.slider("目標持有年限", min_value=1, max_value=20, value=5)

    st.markdown("---")
    st.markdown('<div class="section-title">即時地產新聞</div>', unsafe_allow_html=True)
    for item in MOCK_NEWS:
        st.markdown(
            f'<div class="news-item"><div><strong>{item["tag"]}</strong> · <span class="small">{item["time"]}</span></div>'
            f'<div>{item["title"]}</div></div>',
            unsafe_allow_html=True,
        )
    st.markdown('</div>', unsafe_allow_html=True)

recommendations = calculate_recommendations(capital, years, property_type)

with right:
    st.markdown('<div class="section-title">AI 智能投資組合推薦</div>', unsafe_allow_html=True)

    for idx, item in enumerate(recommendations, start=1):
        st.markdown('<div class="card">', unsafe_allow_html=True)
        c1, c2, c3 = st.columns([1.25, 1, 1])
        with c1:
            st.markdown(f"### {item['name']}")
            st.caption(f"{item['city']} · Rank {idx:02d} · 優選標的")
        with c2:
            st.markdown('<div class="metric">', unsafe_allow_html=True)
            st.caption("預估淨利額")
            st.markdown(f"### {wan(item['netProfit'])}")
            st.markdown('</div>', unsafe_allow_html=True)
        with c3:
            st.markdown('<div class="metric">', unsafe_allow_html=True)
            st.caption("年化報酬率")
            st.markdown(f"### {item['annualROI']}%")
            st.markdown('</div>', unsafe_allow_html=True)

        m1, m2, m3 = st.columns(3)
        m1.metric("區域單價", f"{item['adjustedPrice'] / 10000:.1f} 萬/坪")
        m2.metric("可配置坪數", f"{item['buyablePing']} 坪")
        m3.metric("預估年成長率", f"{item['growthRate']}%")

        a_col, r_col = st.columns(2)
        with a_col:
            st.markdown("**核心優勢分析**")
            for adv in item["advantages"]:
                st.success(adv, icon="✅")
        with r_col:
            st.markdown("**潛在危機預警**")
            for risk in item["risks"]:
                st.warning(risk, icon="⚠️")

        st.info(f'AI 核心速評：{item["insight"]}')
        st.markdown('</div>', unsafe_allow_html=True)

    top = recommendations[0]
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.markdown("## 大師最終操盤裁決")
    st.write(
        f"根據目前模擬結果，**{top['name']}** 在所選資產類別 **{PROPERTY_TYPES[property_type]['label']}** 下，"
        f"呈現最高的預估淨利與相對穩定的年化報酬率。\n\n"
        f"若以 **{years} 年** 持有規劃來看，該區域同時具備 **{top['advantages'][0]}** 的優勢，"
        f"但仍需留意 **{top['risks'][0]}**。\n\n"
        "此版本為展示型模擬工具，適合上傳到 Streamlit Cloud 作為互動展示頁。"
    )
    st.markdown('</div>', unsafe_allow_html=True)

st.markdown("---")
st.caption("本系統為模擬展示用途，資料與新聞為範例內容，非真實投資建議。")
