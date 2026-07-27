import { LessonData } from "../lessons-data";

export const BEGINNER_LESSONS: LessonData[] = [
    {
        title: "What is the Stock Market?",
        category: "BEGINNER",
        content: `# What is the Stock Market?

The stock market is a public marketplace where institutional and retail investors trade shares of publicly listed corporations. It acts as an intermediary connecting capital-seeking businesses with return-seeking investors. When you acquire shares of a company, you are purchasing fractional ownership in that enterprise.

## Key Markets and Exchanges in India
In India, secondary market equity transactions primarily take place on two leading exchanges:
1. **National Stock Exchange (NSE):** Established in 1992, the NSE pioneered electronic screen-based trading in India. It is the largest exchange in terms of transaction volume, and its flagship index is the **NIFTY 50** (representing the top 50 highly capitalized and liquid stocks listed on the exchange).
2. **Bombay Stock Exchange (BSE):** Established in 1875 as 'The Native Share & Stock Brokers' Association', the BSE is Asia's oldest stock exchange. Its marquee benchmark index is the **SENSEX** (comprising 30 prominent, financially sound, and actively traded stocks across key sectors).

## Primary vs. Secondary Markets
- **Primary Market (IPOs):** When a private corporation wants to raise capital for expansion, debt payment, or R&D, it lists its shares on an exchange through an **Initial Public Offering (IPO)**. In the primary market, the transaction occurs directly between the issuing company and the investor. Thus, the capital raised goes directly to the company.
- **Secondary Market:** Once shares are listed, investors trade those existing shares amongst themselves. The transaction takes place between buyers and sellers, and the company does not receive any capital from these secondary trades.

## Regulatory Framework (SEBI)
The entire Indian capital market is regulated by the **Securities and Exchange Board of India (SEBI)**, established under the SEBI Act of 1992. SEBI's primary mandate is to protect the interests of retail investors, regulate the operations of stock exchanges and intermediaries, prevent market manipulation, and foster transparent price discovery.

## Market Timings
The regular equity trading sessions on both the NSE and BSE run from **9:15 AM to 3:30 PM**, Monday through Friday. A pre-open session takes place from 9:00 AM to 9:15 AM to determine opening prices through order matching.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Understanding Stocks & Shares",
        category: "BEGINNER",
        content: `# Understanding Stocks & Shares

A stock or share represents a fractional unit of ownership in a corporation. By purchasing shares, an investor gains a claim on the company's assets and a proportion of its future earnings.

## Types of Shares
1. **Equity Shares:** These represent standard ordinary shares. Equity shareholders are the true owners of the company. They enjoy voting rights (typically 1 share = 1 vote) at annual general meetings, allowing them to elect directors and vote on corporate policies. They also receive variable dividends based on profitability, but bear the highest risk in case of liquidation.
2. **Preference Shares:** As the name implies, preference shareholders have a preferential right to receive dividends at a fixed rate before any dividend is distributed to equity shareholders. In case of insolvency, they have a higher claim on residual assets than equity holders. However, preference shares typically do not carry voting rights.

## Market Capitalization
Market Capitalization (Market Cap) represents the total market value of a company's outstanding shares.
$$\\text{Market Cap} = \\text{Current Share Price} \\times \\text{Total Outstanding Shares}$$

In India, SEBI classifies listed companies into three categories based on market cap:
- **Large-Cap:** Typically the top 100 companies by market cap (exceeding ₹20,000 Crore). Examples include Reliance Industries, TCS, and HDFC Bank. They offer stability and steady, moderate returns.
- **Mid-Cap:** Companies ranked from 101 to 250 by market cap (between ₹5,000 Crore and ₹20,000 Crore). They offer a balance of growth potential and moderate volatility.
- **Small-Cap:** Companies ranked 251st and below (under ₹5,000 Crore). They possess high growth potential but carry significant business and volatility risks.

## Methods of Wealth Creation
Investors generate returns from shares in three ways:
1. **Capital Appreciation:** The increase in the market price of the share over time (e.g., buying a share at ₹100 and selling it later at ₹180).
2. **Dividends:** Direct payouts of corporate profits distributed to shareholders on a per-share basis.
3. **Bonus Shares:** Free additional shares issued by the company to its existing shareholders in proportion to their current holdings.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "How to Buy & Sell Stocks",
        category: "BEGINNER",
        content: `# How to Buy & Sell Stocks

To participate in the secondary stock market, an investor must establish a structured framework consisting of three essential, linked accounts.

## The 3-in-1 Account Framework
1. **Bank Account:** Holds your liquid cash. Funds are transferred from this account to your trading account to buy securities, and proceeds from sales are routed back here.
2. **Trading Account:** Provided by a registered stockbroker (e.g., Zerodha, Groww, ICICI Direct). This interface allows you to execute buy and sell orders on the stock exchange.
3. **Demat (Dematerialized) Account:** Acts as a digital vault for your securities. It holds your shares, mutual funds, and government bonds electronically. Depository participants (DPs) under two main national depositories in India—**NSDL** (National Securities Depository Limited) and **CDSL** (Central Depository Services Limited)—manage these accounts.

## Types of Orders
When executing transactions, you can place several order types:
- **Market Order:** An instruction to buy or sell a stock immediately at the best available current market price. This guarantees execution but not the exact price.
- **Limit Order:** An instruction to buy or sell at a specific target price or better. It guarantees the execution price, but the trade will not execute if the market fails to reach your target.
- **Stop-Loss (SL) Order:** An automated risk mitigation order. If the price moves against your position, the broker automatically triggers a market or limit order at a pre-set price to limit your losses or lock in profits.

## Clearing and Transaction Charges
- **T+1 Settlement Cycle:** India operates on a T+1 (Trade Day + 1 business day) settlement cycle. If you buy shares on Monday, they will be credited to your Demat account on Tuesday. If you sell, the funds become fully withdrawable on Tuesday.
- **Securities Transaction Tax (STT):** A mandatory direct tax levied by the Government of India on all transactions. For delivery equity trades, STT is **0.1% on the buy** transaction value and 0.1% on the sell transaction value.
- **Brokerage and Exchange Fees:** Brokers charge nominal brokerage fees. Many discount brokers charge ₹0 for delivery equity trades and flat rates (e.g., ₹20) for intraday orders. Total transaction friction typically ranges between 0.1% and 0.15% of the turnover.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Reading Stock Quotes",
        category: "BEGINNER",
        content: `# Reading Stock Quotes

A stock quote provides a snapshot of a security's current market activity, key trading statistics, and fundamental valuation metrics.

## Key Price Data Points
- **Last Traded Price (LTP):** The actual price at which the most recent trade was executed.
- **Open Price:** The price at which the stock's first transaction occurred when the market opened at 9:15 AM.
- **Previous Close:** The final closing price of the stock at 3:30 PM on the preceding trading session.
- **Day's High / Low:** The highest and lowest prices recorded during the current trading session, indicating intraday volatility.
- **52-Week High / Low:** The highest and lowest transaction prices recorded over the past year (52 weeks), illustrating long-term price range and historical context.

## Market Depth: Bid and Ask
- **Bid Price:** The highest price that buyers are willing to pay for a stock at any given moment.
- **Ask Price:** The lowest price that sellers are willing to accept for the stock.
- **Bid-Ask Spread:** The difference between the lowest ask price and the highest bid price. A narrow spread indicates high liquidity and efficient trading.
- **Volume:** The total number of shares traded during the session. High volume confirms market interest.

## Valuation Metrics: The P/E Ratio
The **Price-to-Earnings (P/E) Ratio** is a basic valuation multiple measuring how much investors are willing to pay per rupee of a company's earnings.
$$\\text{P/E Ratio} = \\frac{\\text{Current Share Price}}{\\text{Earnings Per Share (EPS)}}$$

As a general guideline:
- **P/E < 15:** The stock is potentially undervalued or cheap relative to its earnings (or the company is facing structural challenges).
- **P/E 15 - 25:** The stock is trading at a fair market valuation.
- **P/E > 25:** The stock is trading at a premium, indicating that investors expect high future earnings growth (or the stock is overvalued).

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Risk & Return Basics",
        category: "BEGINNER",
        content: `# Risk & Return Basics

The primary law of investing is that risk and return are directly correlated. To achieve higher potential returns, an investor must be willing to accept higher risk. Conversely, lower-risk investments offer lower returns.

## Key Types of Investment Risk
1. **Market Risk (Systematic Risk):** The risk of losses due to factors that affect the entire financial market (e.g., geopolitical conflicts, economic recessions, macro policy changes, pandemics). It cannot be eliminated through diversification.
2. **Company Risk (Unsystematic Risk):** The risk associated with a specific firm (e.g., poor management, labor strikes, regulatory violations, product failures). This risk can be mitigated through sector diversification.
3. **Liquidity Risk:** The risk of being unable to sell an asset quickly at a fair price due to a lack of active buyers.
4. **Inflation Risk:** The risk that the purchasing power of your money decreases faster than your investment return rate (e.g., holding money in a savings account yielding 3% when inflation is 6%).

## The Risk-Return Pyramid
- **Low Risk / Low Return (3% - 7% p.a.):** Bank Fixed Deposits (FDs), Public Provident Fund (PPF), and Treasury Bills.
- **Medium Risk / Moderate Return (7% - 12% p.a.):** Corporate Debt, Balanced Mutual Funds, and Large-Cap Stocks.
- **High Risk / High Return (12% - 20%+ p.a.):** Small-Cap Stocks, Sectoral Mutual Funds, and Derivatives (F&O).

## Asset Allocation Checklist
Before deploying capital into high-risk equity markets:
1. **Emergency Fund:** Secure 6 months of living expenses in liquid accounts.
2. **Health Insurance:** Obtain comprehensive health cover for yourself and your family.
3. **Term Life Insurance:** Buy pure term life insurance to protect your dependents.
4. **Equity Deployment:** Only invest surplus capital that you do not need for the next 3 to 5 years.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Mutual Funds 101",
        category: "BEGINNER",
        content: `# Mutual Funds 101

A mutual fund is a financial vehicle that pools money from multiple investors to purchase a diversified portfolio of securities (stocks, bonds, gold) managed by a professional Fund Manager.

## Net Asset Value (NAV)
The **Net Asset Value (NAV)** represents the market value of a single unit of a mutual fund scheme.
$$\\text{NAV} = \\frac{\\text{Total Assets} - \\text{Total Liabilities}}{\\text{Number of Outstanding Units}}$$

*Example:* If you invest ₹10,000 in a fund with an NAV of ₹100, you will receive 100 units. If the value of the underlying assets grows and the NAV rises to ₹110, the value of your 100 units increases to ₹11,000 (reflecting a 10% gain).

## Types of Mutual Funds
1. **By Asset Class:**
   - **Equity Funds:** Invest primarily in stocks (e.g., large-cap, mid-cap, small-cap, sector funds). High risk, high long-term returns.
   - **Debt Funds:** Invest in government securities, corporate bonds, and commercial paper. Focuses on stable income and low-to-moderate risk.
   - **Hybrid Funds:** Invest in a mix of equity and debt to balance risk and return.
2. **By Structure:**
   - **Active Funds:** The fund manager actively selects specific stocks to outperform a benchmark index (e.g., Nifty 50).
   - **Passive/Index Funds:** The fund simply mirrors a benchmark index, matching its holdings and proportions.

## Direct vs. Regular Plans
Every mutual fund scheme is offered in two plans:
- **Direct Plan:** You buy directly from the Asset Management Company (AMC). No distributor commissions are paid. This results in a lower Expense Ratio and translates to 0.5% to 1.5% higher annual compounding returns.
- **Regular Plan:** Bought through an agent or distributor. Commissions are paid from your investment pool, resulting in a higher Expense Ratio.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Index Funds & ETFs",
        category: "BEGINNER",
        content: `# Index Funds & ETFs

Passive investing is an investment strategy that seeks to match, rather than outperform, the performance of a specific market index.

## Index Funds
An **Index Fund** is a mutual fund that replicates a target benchmark index (e.g., Nifty 50 or Sensex). The fund manager purchases the exact same stocks in the exact same proportions as they exist in the index.
- **Benefits:**
  - **Low Expense Ratio:** Since there is no active stock picking, management fees are low (typically 0.1% to 0.5% compared to 1.5% to 2.5% for active funds).
  - **Diversification:** Spreads risk across the index constituents.
  - **Eliminates Fund Manager Bias:** Protects against underperformance caused by poor active management decisions.

## Exchange Traded Funds (ETFs)
An **ETF** is similar to an index fund in that it tracks a benchmark, but it is traded on the stock exchange during market hours, just like an individual stock.
- **Differences from Index Funds:**
  - **Intraday Trading:** Index fund transactions are settled at the closing NAV. ETFs can be bought and sold at any time during market hours at fluctuating market prices.
  - **Requires a Demat and Trading Account:** ETFs must be purchased through a broker, whereas index funds can be bought directly from the AMC.
  - **Pricing Mechanics:** ETFs are subject to brokerages and need sufficient exchange liquidity (trading volume) to avoid bid-ask spreads.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Bonds & Fixed Income",
        category: "BEGINNER",
        content: `# Bonds & Fixed Income

A bond is a debt instrument where an investor loans money to an entity (a government or a corporation) for a defined period at a fixed or variable interest rate.

## Types of Bonds
1. **Government Securities (G-Secs):** Issued by the Central Government or State Governments (State Development Loans - SDLs) to fund public projects. They carry sovereign guarantee, meaning they have near-zero default risk. Returns range from 6% to 7.5% p.a.
2. **Corporate Bonds:** Issued by private or public companies to fund business operations. They carry credit default risk. Rating agencies (CRISIL, ICRA) assign ratings (e.g., AAA is safest, BBB is moderate, D is default). Higher-risk corporate bonds offer higher interest rates (7% to 10%+ p.a.) to compensate for default risk.

## Key Bond Vocabulary
- **Face Value (Par Value):** The nominal value of the bond returned to the investor at maturity.
- **Coupon Rate:** The fixed annual interest rate paid by the bond issuer, expressed as a percentage of the face value.
- **Maturity Date:** The date on which the issuer must repay the principal face value to the bondholder.

## Role of Debt in a Portfolio
Bonds provide fixed periodic income, preserve capital, and lower overall portfolio volatility. When equity markets experience downward cycles, fixed-income holdings act as a stabilizer.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "SIP (Systematic Investment Plan)",
        category: "BEGINNER",
        content: `# SIP (Systematic Investment Plan)

A Systematic Investment Plan (SIP) is an investment methodology that allows you to invest a fixed sum of money at regular intervals (daily, weekly, or monthly) into a mutual fund scheme.

## Core Advantages of SIP
1. **Rupee Cost Averaging:** When market prices fall, your fixed investment amount buys more mutual fund units. When prices rise, it buys fewer units. Over the long term, this averages out your acquisition cost per unit, eliminating the need to time the market.
2. **Disciplined Savings:** Automating your monthly investments through an ECS mandate ensures that you invest consistently before discretionary spending.
3. **Power of Compounding:** Small, regular investments accumulate and grow exponentially over time.

## Compounding Example
*Example:* Investing ₹5,000 monthly in an equity fund yielding an average annual return of 12% p.a.:
- **Over 10 Years:** Total invested is ₹6 Lakhs. Maturity value is ~₹11.6 Lakhs.
- **Over 20 Years:** Total invested is ₹12 Lakhs. Maturity value grows to ~₹49.9 Lakhs.
- **Over 30 Years:** Total invested is ₹18 Lakhs. Maturity value grows to ~₹1.76 Crore.

The longer you stay invested, the more your accumulated returns generate their own returns.

**Reading Time: 15 minutes**`,
        infographicURL: null
    },
    {
        title: "Emergency Fund & Goal Setting",
        category: "BEGINNER",
        content: `# Emergency Fund & Goal Setting

Successful investing begins with structured financial planning and objective goal definition.

## Building an Emergency Fund
An emergency fund is a cash reserve set aside for unexpected life events, such as job loss, medical emergencies, or urgent house repairs.
- **Size:** Typically **6 to 12 months of fixed monthly living expenses** (including rent, groceries, EMIs, and insurance premiums).
- **Placement:** Keep this capital highly liquid. It should be split between a high-yield savings account, sweep-in fixed deposits, or liquid mutual funds (offering instant redemption). Do not lock emergency capital in volatile equities or long-term lock-in schemes.

## SMART Financial Goals
Investments must align with specific, time-bound objectives:
- **S**specific: Clearly define what you are saving for (e.g., "Child's Higher Education" instead of "Buying something").
- **M**easurable: Quantify the capital required (e.g., "₹15 Lakhs in today's cost").
- **A**chievable: Align the target with your monthly savings capacity.
- **R**elevant: Ensure the goal fits your life milestones.
- **T**ime-bound: Establish a clear date for when the capital is needed.

## Sample Financial Goals Map
- **Short-Term (< 2 Years):** Building an emergency fund, planning a vacation. Use highly safe instruments like Liquid Funds or Bank FDs.
- **Medium-Term (2 to 5 Years):** Accumulating a house down payment. Use Conservative Hybrid Funds or Arbitrage Funds.
- **Long-Term (> 5 Years):** Retirement planning, child's education. Use Equity Mutual Funds or Index Funds to beat inflation.

**Reading Time: 15 minutes**`,
        infographicURL: null
    }
];
