import { LessonData } from "../lessons-data";

export const INTERMEDIATE_LESSONS: LessonData[] = [
    {
        title: "Introduction to Technical Analysis",
        category: "INTERMEDIATE",
        content: `# Introduction to Technical Analysis

Technical Analysis is the study of historical market price action and volume patterns to forecast future price movements. Unlike fundamental analysis, it focuses purely on price charts rather than company financials.

## Three Core Assumptions of Technical Analysis
1. **The Market Discounts Everything:** All public and private information, earnings results, macroeconomic data, and investor emotions are already reflected in the stock's current price.
2. **Prices Move in Trends:** Prices rarely move in random patterns. Instead, they move in established trends (Uptrends, Downtrends, or Sideways ranges) that tend to persist until a reversal occurs.
3. **History Repeats Itself:** Human psychology is consistent. Fear and greed repeat over time, creating recognizable patterns on charts.

## Support and Resistance
- **Support Level (Price Floor):** A price level where buying interest is strong enough to overcome selling pressure. As the price falls toward support, buyers step in, preventing the price from falling further.
- **Resistance Level (Price Ceiling):** A price level where selling interest is strong enough to overcome buying pressure. When the price rises toward resistance, sellers emerge, preventing the price from rising higher.
- **Role Reversal Rule:** When a key support level is broken, it often reverses roles and becomes a resistance level on subsequent upward tests. Conversely, when resistance is broken, it tends to act as support.

## Trends
- **Uptrend:** Characterized by a sequence of **Higher Highs (HH)** and **Higher Lows (HL)**.
- **Downtrend:** Characterized by a sequence of **Lower Highs (LH)** and **Lower Lows (LL)**.

## Volume Analysis
Volume acts as a confirmation indicator for price action:
- **Price Rising + Volume Rising:** Indicates strong buying interest (Strong Uptrend - Buy Signal).
- **Price Rising + Volume Falling:** Indicates weak buying interest (Weak Uptrend - Caution).

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Candlestick Patterns",
        category: "INTERMEDIATE",
        content: `# Candlestick Patterns

Candlestick charts are a visual representation of price action over a specific time interval. Each candle displays the Open, High, Low, and Close (OHLC) prices for that period.

## Anatomy of a Candlestick
- **Body:** The rectangular colored area representing the range between the Open and Close prices.
  - **Green Body (Bullish):** Close Price > Open Price.
  - **Red Body (Bearish):** Close Price < Open Price.
- **Wicks (Shadows):** The thin lines extending above and below the body, indicating the highest and lowest prices reached during the session.

## Key Reversal Patterns
- **Bullish Reversal Patterns:**
  - **Hammer:** A small body at the upper end of the range with a long lower shadow (at least twice the body length). It signals that sellers pushed prices down, but buyers stepped in to close the session near the open.
  - **Bullish Engulfing:** A large green candle that completely engulfs the body of the preceding small red candle, indicating a shift from selling pressure to buying momentum.
- **Bearish Reversal Patterns:**
  - **Shooting Star:** A small body at the lower end of the range with a long upper shadow. It indicates that buyers pushed prices up, but sellers took control to close the session lower.
  - **Bearish Engulfing:** A large red candle that completely engulfs the preceding small green candle.

## Doji (Indecision)
A **Doji** is a candlestick where the Open and Close prices are virtually identical, leaving a tiny body with upper and lower wicks. It represents equilibrium and indecision between buyers and sellers.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Technical Indicators",
        category: "INTERMEDIATE",
        content: `# Technical Indicators

Technical indicators are mathematical calculations based on a stock's historical price and volume data. They help traders identify trends, momentum, and potential reversal points.

## Moving Averages (MA)
Moving averages smooth out short-term price fluctuations to show the underlying trend direction.
- **Simple Moving Average (SMA):** The simple average price of a stock over the last N days.
- **Exponential Moving Average (EMA):** A moving average that applies more weight to recent prices, making it more responsive to new price action.
- **Trend Crossovers:** A bullish crossover (e.g., when the 50-day EMA crosses above the 200-day EMA) signals upward momentum, while a bearish crossover signals a downtrend.

## Relative Strength Index (RSI)
RSI is a momentum oscillator that measures the speed and change of price movements on a scale from 0 to 100.
- **Overbought (RSI > 70):** Indicates the stock may have risen too fast and could be due for a correction or profit booking.
- **Oversold (RSI < 30):** Indicates the stock may have fallen too fast and could be due for a rebound.

## MACD (Moving Average Convergence Divergence)
MACD is a trend-following momentum indicator that shows the relationship between two moving averages (typically the 12-period and 26-period EMAs). Crossovers of the MACD line and the Signal line help identify momentum shifts.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Fundamental Analysis Basics",
        category: "INTERMEDIATE",
        content: `# Fundamental Analysis Basics

Fundamental Analysis is the process of evaluating a company's financial statements, management quality, competitive landscape, and industry conditions to determine its intrinsic value.

## Three Key Financial Statements
1. **Income Statement (Profit & Loss):** Records a company's revenues, expenses, and profits over a specific period (usually a quarter or year). It shows the top-line (revenue) and bottom-line (net profit) performance.
2. **Balance Sheet:** Provides a snapshot of a company's financial position at a single point in time, detailing its Assets (what it owns), Liabilities (what it owes), and Shareholder Equity.
3. **Cash Flow Statement:** Tracks the actual cash entering and leaving the business, split into Operating, Investing, and Financing activities. This is crucial because reported net profit can differ from actual cash reserves.

## Essential Ratios
- **Price-to-Earnings (P/E) Ratio:** Price per share divided by Earnings Per Share (EPS). Shows how much investors pay for every rupee of earnings.
- **Price-to-Book (P/B) Ratio:** Share price divided by Book Value per share. Common for asset-heavy businesses like banks.
- **Return on Equity (ROE):** Net income divided by shareholder equity. Measures how efficiently a company uses equity capital to generate profits.
- **Debt-to-Equity (D/E) Ratio:** Total liabilities divided by shareholder equity. Indicates a company's leverage. A D/E ratio above 1.5 or 2 can indicate high debt risk.

## Qualitative Factors (The Economic Moat)
An **Economic Moat** is a company's sustainable competitive advantage that protects its market share from competitors. Examples include a strong brand (e.g., Titan, Nestlé), cost advantages, or high switching costs for customers.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Valuation Methods",
        category: "INTERMEDIATE",
        content: `# Valuation Methods

Valuation is the process of determining the intrinsic value of an asset or company. Investors use different models to determine if a stock is undervalued or overvalued before investing.

## Relative Valuation (Comps)
Relative valuation compares a company's valuation multiples to those of its industry peers.
- **P/E Comparison:** Comparing a company's P/E ratio with the industry average or its direct competitors.
- **EV/EBITDA:** Enterprise Value divided by Earnings Before Interest, Taxes, Depreciation, and Amortization. It is useful for comparing companies with different capital structures.
- **P/B Comparison:** Comparing the price-to-book ratio, commonly used for financial institutions.

## Absolute Valuation: Discounted Cash Flow (DCF)
DCF models estimate a company's value based on its projected future cash flows, discounted back to their present value.
- **Step 1:** Forecast the company's Free Cash Flows (FCF) for a 5-10 year period.
- **Step 2:** Determine a discount rate, typically the **Weighted Average Cost of Capital (WACC)**, reflecting the risk and cost of capital.
- **Step 3:** Calculate the present value of those future cash flows to determine the intrinsic value.

## Margin of Safety
Coined by Benjamin Graham, the **Margin of Safety** is the practice of purchasing a stock only when its market price is significantly below its calculated intrinsic value (e.g., buying a stock valued at ₹150 for ₹100). This discount provides a buffer against forecasting errors or market downturns.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Portfolio Construction",
        category: "INTERMEDIATE",
        content: `# Portfolio Construction

Portfolio construction is the process of selecting and blending asset classes to optimize returns for a given level of risk.

## Asset Allocation
Asset allocation is the process of dividing your investment capital among different asset classes:
- **Equities:** For high long-term growth (capital appreciation) and inflation protection.
- **Fixed Income (Debt):** For capital preservation, low volatility, and steady interest income.
- **Commodities (Gold):** Acts as a hedge against inflation and currency depreciation.
- **Cash/Cash Equivalents:** For liquidity and emergency reserves.

## Rules of Diversification
- **Sector Diversification:** Do not concentrate your capital in a single sector. Spread investments across distinct industries (e.g., IT, Banking, FMCG, Pharma) to reduce exposure to sector-specific downturns.
- **Market Cap Diversification:** Balance stable Large-Cap stocks with growth-oriented Mid-Cap and Small-Cap stocks.
- **Security Limits:** Avoid over-concentrating in a single stock. A common rule is to limit any individual stock holding to **5% to 8%** of your total portfolio value.

## Rebalancing
Over time, market movements will alter your asset allocation (e.g., a stock market rally might increase your equity allocation from 60% to 75%). Rebalancing is the practice of selling assets that have grown beyond their target allocation and buying assets that are under-allocated, restoring your original risk profile.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Sector Analysis",
        category: "INTERMEDIATE",
        content: `# Sector Analysis

Sector analysis involves studying specific industries to understand their growth drivers, competitive dynamics, and sensitivity to the economic cycle.

## Major Sectors in the Indian Economy
- **Banking, Financial Services & Insurance (BFSI):** The backbone of the economy. Heavily influenced by interest rates and credit growth. (Examples: HDFC Bank, ICICI Bank, SBI).
- **Information Technology (IT):** Export-oriented and dependent on global IT spending. Generates steady cash flows and high dividends. (Examples: TCS, Infosys, Wipro).
- **Fast Moving Consumer Goods (FMCG):** Safe, low-volatility sector. Provides essential consumer products. (Examples: Hindustan Unilever, ITC, Nestlé).
- **Pharmaceuticals:** Highly defensive sector, driven by healthcare demand and R&D. (Examples: Sun Pharma, Dr. Reddy's).
- **Automotive:** Highly cyclical sector, sensitive to interest rates, fuel costs, and consumer discretionary income. (Examples: Maruti Suzuki, Tata Motors).

## Cyclical vs. Defensive Sectors
- **Cyclical Sectors:** Industries that perform well when the economy is growing but experience declines during recessions (e.g., Metals, Auto, Real Estate).
- **Defensive Sectors:** Industries that produce essential goods and services. They maintain stable revenues regardless of the economic climate (e.g., FMCG, Utilities, Healthcare).

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "IPO Investing",
        category: "INTERMEDIATE",
        content: `# IPO Investing

An Initial Public Offering (IPO) is the process by which a private company lists its shares on a public stock exchange, transitioning into a publicly traded corporation.

## Investor Categories in India
SEBI divides IPO applications into distinct quotas:
- **Retail Individual Investors (RIIs):** Retail applications are capped at a maximum of **₹2 Lakhs** per IPO.
- **Non-Institutional Investors (NIIs / HNIs):** Individuals bidding for amounts exceeding ₹2 Lakhs.
- **Qualified Institutional Buyers (QIBs):** Institutional investors, such as mutual funds, banks, and foreign portfolio investors.

## IPO Analysis Checklist
Before applying for an IPO, evaluate:
1. **Red Herring Prospectus (RHP):** Review the company's financial history, growth trajectory, debt levels, and key risks.
2. **Object of the Issue:** Verify how the company plans to use the IPO proceeds. Capital used for debt reduction or capital expenditure is generally positive, while capital used purely to exit early venture capitalists (Offer for Sale - OFS) requires closer scrutiny.
3. **Valuation Multiples:** Compare the IPO pricing with listed peers to ensure it is not overpriced.
4. **Subscription Status & GMP:** Check institutional subscription numbers and the Grey Market Premium (GMP) to gauge demand.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Dividend Investing",
        category: "INTERMEDIATE",
        content: `# Dividend Investing

Dividend investing focuses on building a portfolio of stocks that pay consistent, growing dividends to generate a reliable stream of passive income.

## Key Dividend Terms
- **Dividend Payout:** The actual cash dividend paid per share.
- **Declaration Date:** The date on which the company's board announces the dividend.
- **Ex-Dividend Date:** The cutoff date. You must purchase the stock *before* the ex-dividend date to be eligible for the payout.
- **Record Date:** The date on which the company verifies its shareholder records. Anyone holding shares on this date receives the dividend.
- **Payment Date:** The date on which the dividend is credited to your bank account.

## Dividend Metrics
- **Dividend Yield:** The annual dividend per share divided by the current share price, expressed as a percentage.
  $$\\text{Dividend Yield} = \\left( \\frac{\\text{Annual Dividend Per Share}}{\\text{Current Share Price}} \\right) \\times 100$$
- **Dividend Payout Ratio:** The percentage of net income paid out as dividends. A ratio below 60% is generally sustainable, while a ratio close to 100% may leave too little capital for reinvestment.

**Reading Time: 30 minutes**`,
        infographicURL: null
    },
    {
        title: "Reading Annual Reports",
        category: "INTERMEDIATE",
        content: `# Reading Annual Reports

An Annual Report is a comprehensive corporate publication that details a company's operational performance, strategic vision, and financial results for the fiscal year.

## Key Sections of the Annual Report
1. **Chairman's Statement / Letter to Shareholders:** Provides a high-level overview of the company's achievements, strategic direction, and industry outlook.
2. **Management Discussion and Analysis (MD&A):** A detailed review of operations, revenue drivers, cost factors, and industry challenges.
3. **Auditor's Report:** The auditor's assessment of whether the financial statements are accurate and comply with accounting standards. An unqualified (clean) opinion is expected. Any qualifications or warnings are major red flags.
4. **Financial Statements:** The balance sheet, income statement, and cash flow statement.
5. **Notes to Accounts:** Explanatory notes that detail accounting policies, contingencies, debt structures, and transactions with related parties.

## Key Red Flags
- **Frequent Auditor Resignations:** Can signal accounting disputes or internal control issues.
- **High Related-Party Transactions:** Transactions between the company and its promoters or subsidiaries that may transfer value away from retail shareholders.
- **Unusual Accounting Policy Changes:** Changes in depreciation methods or revenue recognition that artificially inflate reported profits.

**Reading Time: 30 minutes**`,
        infographicURL: null
    }
];
