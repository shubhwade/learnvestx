import { LessonData } from "../lessons-data";

export const ADVANCED_LESSONS: LessonData[] = [
    {
        title: "Futures Trading",
        category: "ADVANCED",
        content: `# Futures Trading

A futures contract is a standardized legal agreement to buy or sell a specific asset at a predetermined price on a specified future date. Futures are derivative instruments, meaning their value is derived from an underlying asset (e.g., Nifty 50 Index, TCS shares).

## Key Concepts in Futures
- **Lot Size:** Futures are traded in standardized contract sizes, not individual shares. For example, the **Nifty Futures lot size is 50 units**.
- **Margin Requirement:** Traders do not pay the full contract value. Instead, they deposit an initial margin, typically ranging from **15% to 50% of the total contract value**, as collateral.
- **Expiry Day:** All contracts have a fixed life. In India, equity and index derivative contracts expire on the **last Thursday of the contract month**.
- **Mark-to-Market (MTM):** An automated daily settlement process. At the end of each trading day, open positions are valued at the closing price, and profit or loss is settled in cash.

## Leverage Mechanics
Leverage allows you to control large positions with relatively small capital.
*Example:*
- Buy 1 Lot of Nifty Futures at 19,550.
- **Contract Value:** $19,550 \\times 50 = \\text{₹}9,77,500$.
- **Required Margin:** ₹1,50,000 (~15% margin).
- **Leverage:** $\\frac{\\text{₹}9,77,500}{\\text{₹}1,50,000} \\approx 6.67\\text{x}$.
- If Nifty rises by 450 points (from 19,550 to 20,000):
  $$\\text{Profit} = (20,000 - 19,550) \\times 50 = \\text{₹}22,500$$
  This represents a **15% return on your margin capital** from a 2.3% move in the underlying index. However, a 450-point drop would result in a ₹22,500 loss.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Options Fundamentals",
        category: "ADVANCED",
        content: `# Options Fundamentals

An option is a derivative contract that gives the buyer the right (but not the obligation) to buy or sell an underlying asset at a pre-set price on or before a specified date. The seller of the option is obligated to fulfill the contract if the buyer exercises their right.

## Types of Options
- **Call Option (CE):** Gives the buyer the right to **BUY** the underlying asset. You buy calls when you expect the market to rise (bullish outlook).
- **Put Option (PE):** Gives the buyer the right to **SELL** the underlying asset. You buy puts when you expect the market to fall (bearish outlook).

## Key Parameters
- **Strike Price:** The pre-determined price at which the option contract can be executed.
- **Option Premium:** The price the buyer pays to the seller for the option contract. This premium is non-refundable.
- **Expiration Date:** The date on which the option contract becomes invalid.

## Risk and Reward Profiles
- **Option Buyers:** Have limited risk (capped at the premium paid) and unlimited potential profit.
- **Option Sellers (Writers):** Receive the premium upfront. They have limited potential profit (capped at the premium received) and unlimited risk if the market moves against them.

## The Option Greeks
- **Delta:** Measures how much the option premium changes in response to a ₹1 move in the underlying asset's price.
- **Theta:** Measures the rate of time decay, indicating how much the option's value decreases each day as it approaches expiration.
- **Vega:** Measures the option's sensitivity to changes in implied volatility.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Option Strategies",
        category: "ADVANCED",
        content: `# Option Strategies

Advanced traders combine multiple option contracts (buying and selling calls and puts with different strike prices and expirations) to design strategies tailored to specific market conditions.

## Key Strategies
- **Bull Call Spread:** Used when you have a moderately bullish outlook. You buy an In-the-Money (ITM) call and sell an Out-of-the-Money (OTM) call to reduce the net premium cost. It offers limited risk and limited reward.
- **Bear Put Spread:** Used when you have a moderately bearish outlook. You buy an ITM put and sell an OTM put to offset costs.
- **Long Straddle:** Used when you expect a major price move but are unsure of the direction (e.g., ahead of earnings or major policy announcements). You buy a call and a put at the same strike price.
- **Covered Call:** A strategy where you hold a long position in a stock and sell OTM call options on that same stock to generate additional income.
- **Protective Put:** Buying put options for a stock you already own. This acts as insurance, protecting your equity portfolio from downside market risk.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Risk Management in F&O",
        category: "ADVANCED",
        content: `# Risk Management in F&O

Derivative trading carries significant risk due to the leverage involved. Without disciplined risk management, a series of poor trades can deplete your capital.

## Essential Risk Management Rules
1. **Capital Allocation and Position Sizing:** Never risk your entire trading capital on a single position. A common rule is to **risk only 1% to 2% of your total trading capital per trade**.
2. **Stop-Loss Discipline:** Always set a hard stop-loss order at the time of trade entry. This defines your maximum loss for the trade and removes emotion from the decision-making process.
3. **Margin Buffer Management:** Leverage requirements can change quickly during high market volatility, leading to margin calls. A safe practice is to **keep at least 50% of your capital liquid as a margin buffer** rather than over-leveraging.

## Hedging Example
*Scenario:* You hold an equity portfolio worth ₹10 Lakhs. You expect short-term market volatility due to macro events. Instead of liquidating your stocks, you can hedge by **shorting Nifty Futures** or buying put options. If the market drops by 10%, your equity portfolio loses ₹1,00,000, but your short futures position generates a matching profit, offsetting the net portfolio loss.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Intraday Trading",
        category: "ADVANCED",
        content: `# Intraday Trading

Intraday trading is the practice of buying and selling financial instruments within the same trading session. All positions must be closed (squared off) before the market closes at 3:30 PM.

## Core Mechanics
- **Leverage:** Brokers provide intraday traders with 5x to 20x leverage, allowing them to take larger positions with less margin.
- **Square-off Cutoff:** Open intraday positions that are not squared off by the trader are automatically closed by the broker (typically around **3:15 PM - 3:20 PM**), which may incur auto-square-off charges.
- **MIS Order Type:** Intraday trades are placed using **Margin Intraday Square-off (MIS)** orders, indicating that the position is for intraday only.

## Key Strategies
- **Momentum Trading:** Finding stocks that are moving strongly in one direction and riding the trend.
- **Breakout Trading:** Taking positions when a stock's price breaks through a key support or resistance level.
- **Scalping:** Making dozens of trades a day to capture small price movements, often lasting only seconds or minutes.

## The Reality of Day Trading
Intraday trading is highly demanding and competitive. According to SEBI studies, **over 90% of retail intraday traders incur net losses**. Success requires emotional discipline, strict risk management, and a proven trading system.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Algorithmic Trading Basics",
        category: "ADVANCED",
        content: `# Algorithmic Trading Basics

Algorithmic (algo) trading uses computer programs to automate trading decisions based on pre-defined criteria (e.g., timing, price, volume, or mathematical formulas).

## Types of Algorithmic Systems
- **Execution Algorithms:** Break up large institutional orders into smaller pieces to execute them at the best average price, minimizing market impact.
- **Systematic Trading Algorithms:** Automated systems that scan the market, generate buy/sell signals based on technical rules, and route orders to the broker API without human intervention.

## Simple Strategy Logic Example
An algo program might be coded with the following logic:
$$\\text{IF } \\text{RSI } < 30 \\text{ AND } \\text{MACD Line crosses above Signal Line: BUY 100 Shares}$$
$$\\text{IF } \\text{RSI } > 70 \\text{ OR } \\text{Trailing Stop-Loss is hit: SELL position}$$

## Basic Requirements
1. **Programming Knowledge:** Typically Python, C++, or specialized trading languages.
2. **Broker API Access:** Interface credentials to route orders directly from your code to the exchange.
3. **Historical Data:** Quality historical price and volume data to backtest your strategy for profitability.
4. **Cloud Execution:** Running your scripts on a cloud server to ensure stable connectivity and low latency.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Tax on Investments",
        category: "ADVANCED",
        content: `# Tax on Investments

Understanding taxation on investments is crucial for calculating your actual net returns. Capital gains tax rates in India depend on the asset class and holding period.

## Capital Gains Tax on Listed Equities
- **Short-Term Capital Gains (STCG):** Applicable when shares are sold after a holding period of **less than 1 year**. Under the current tax structure, STCG is taxed at a flat rate of **15%** (excluding surcharges).
- **Long-Term Capital Gains (LTCG):** Applicable when shares are held for **longer than 1 year** before sale. LTCG is taxed at **10%** on gains exceeding a threshold of **₹1 Lakh** in a financial year (gains up to ₹1 Lakh are tax-exempt).

## Tax Treatment of Trading Income
- **Intraday Trading:** Classified as **Speculative Business Income**. It cannot be treated as capital gains. Gains are taxed at your applicable individual income tax slab rate. Speculative losses can only be offset against speculative profits and can be carried forward for 4 years.
- **F&O Trading:** Classified as **Non-Speculative Business Income**. Expenses related to trading (e.g., brokerage, internet, computer depreciation) can be claimed as business deductions. Net profits are taxed at your individual slab rate. Net losses can be offset against other business incomes and carried forward for up to 8 years.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Global Markets & FIIs",
        category: "ADVANCED",
        content: `# Global Markets & FIIs

Modern financial markets are interconnected. Events in global markets regularly impact price action on Indian exchanges.

## Foreign Institutional Investors (FIIs)
FIIs (or FPIs - Foreign Portfolio Investors) are institutional investment pools (e.g., pension funds, mutual funds, sovereign wealth funds) based outside of India that invest in Indian assets.
- **Market Impact:** FIIs transact in large volumes. Periods of sustained FII buying typically drive markets up, while periods of sustained FII selling (often due to global risk aversion) can lead to market corrections.
- **Domestic Institutional Investors (DIIs):** Local institutions (e.g., LIC, domestic mutual funds) often purchase equities during FII selling waves, providing stability to the market.

## Global Interconnection Factors
- **US Federal Reserve Policies:** When the US Fed raises interest rates, foreign investors often pull capital out of emerging markets like India to invest in safer US Treasury bonds yielding higher interest.
- **Crude Oil Prices:** India imports over 80% of its crude oil requirements. Rising oil prices increase inflation and trade deficits, which can negatively impact Indian stock prices.
- **Global Index Correlation:** Indian markets often show correlation with international benchmarks, such as the US S&P 500 or NASDAQ, during market opening hours.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Behavioral Finance",
        category: "ADVANCED",
        content: `# Behavioral Finance

Behavioral finance is the study of how psychological biases and emotional factors influence the decision-making of investors and traders, often leading to market inefficiencies.

## Common Psychological Biases
- **Loss Aversion:** A psychological phenomenon where the pain of losing is twice as powerful as the pleasure of gaining. Investors often hold onto losing stocks for too long, hoping to break even, while selling winners too quickly to secure small gains.
- **Herd Mentality:** The tendency of investors to follow the actions of the crowd (e.g., buying into bubble valuations at market peaks out of Fear of Missing Out - FOMO, or panic selling during market corrections).
- **Confirmation Bias:** The habit of searching only for information that confirms your existing beliefs while ignoring contradictory evidence.
- **Anchoring Bias:** Becoming psychologically anchored to a specific reference number—such as the purchase price of a stock—and making subsequent buy/sell decisions based on that anchor rather than changing fundamentals.

## Overcoming Biases
1. **Use Checklists:** Establish a structured, written set of rules for buying and selling to remove emotion from your decisions.
2. **Keep an Investment Journal:** Record the reasons behind every trade to review your decision-making process objectively.
3. **Accept Losses as a Cost of Business:** Implement strict stop-loss rules to automate capital preservation.

**Reading Time: 60 minutes**`,
        infographicURL: null
    },
    {
        title: "Building a Trading System",
        category: "ADVANCED",
        content: `# Building a Trading System

A trading system is a structured, rule-based framework that defines how a trader executes transactions. It removes emotion and discretion, focusing on statistical edge and risk management.

## Core Components
1. **Entry Rules:** Specific indicators or price action setups that trigger a buy or short-sell order.
2. **Exit Rules (Stop-Loss and Target):** Defined exit criteria to preserve capital if the trade fails, and take profit targets to secure gains.
3. **Position Sizing:** A formula determining exactly how many shares or lots to purchase based on your capital and stop-loss distance.
4. **Risk Management:** Rules limiting overall portfolio exposure (e.g., restricting open exposure in highly correlated sectors).

## Strategy Performance Metrics
- **Win Rate:** The percentage of trades that result in a profit.
- **Risk-Reward (R:R) Ratio:** The average profit per winning trade relative to the average loss per losing trade. A system with a 40% win rate can be highly profitable if the R:R ratio is 1:2 or higher.
- **Sharpe Ratio:** Measures the risk-adjusted return of a trading system.
- **Drawdown:** The peak-to-trough decline in trading capital, indicating the risk of capital depletion during a losing streak.

**Reading Time: 60 minutes**`,
        infographicURL: null
    }
];
