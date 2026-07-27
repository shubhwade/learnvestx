"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { Bot, Send, Sparkles, Newspaper, TrendingUp, TrendingDown, Activity, ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";

// ===== TYPES =====
type Message = { id: string; role: "user" | "assistant"; content: string };
type Headline = { id: number; text: string; sentiment: 'positive' | 'negative' | 'neutral'; relatedStock: string };
type RiskLevel = 'Low' | 'Moderate' | 'High';

type Holding = {
    symbol: string;
    quantity: number;
    avgPrice: number;
    currentPrice: number;
    value: number;
    pnl: number;
    pnlPercent: number;
};

type DashboardData = {
    portfolio: {
        totalValue: number;
        availableCash: number;
        investedValue: number;
        pnl: number;
        pnlPercent: number;
    };
    holdings: Holding[];
    recentTransactions: { type: string; symbol: string; quantity: number; price: number; createdAt: string }[];
};

// ===== SMART RESPONSES (Uses real data) =====
function generateResponse(input: string, userName: string, data: DashboardData | null): string {
    const lowerInput = input.toLowerCase();

    if (!data) {
        return "I am still loading your live account data. Please resubmit your request in a moment.";
    }

    const { portfolio, holdings, recentTransactions } = data;

    // Portfolio questions
    if (lowerInput.includes("portfolio") || lowerInput.includes("how am i doing")) {
        const status = portfolio.pnl >= 0 ? "in profit" : "at a loss";
        return `Your portfolio is currently valued at **₹${portfolio.totalValue.toLocaleString('en-IN')}** (showing a net status of ${status} by ₹${Math.abs(portfolio.pnl).toLocaleString('en-IN')} / ${portfolio.pnlPercent}%).\n\nYour active positions consist of **${holdings.length} stocks** and an available cash balance of **₹${portfolio.availableCash.toLocaleString('en-IN')}**.`;
    }

    // Holdings analysis
    if (lowerInput.includes("holdings") || lowerInput.includes("stocks") || lowerInput.includes("what do i own")) {
        if (holdings.length === 0) {
            return "There are currently no active stock positions in your portfolio. You can navigate to the Stock Simulator to search for equities and execute your first mock order.";
        }
        const holdingsList = holdings.map(h =>
            `• **${h.symbol}**: ${h.quantity} shares @ ₹${h.currentPrice.toFixed(2)} (${h.pnl >= 0 ? '+' : ''}${h.pnlPercent.toFixed(1)}%)`
        ).join('\n');
        return `Here are your current holdings:\n\n${holdingsList}`;
    }

    // Specific stock check
    const stockMatch = holdings.find(h => lowerInput.includes(h.symbol.toLowerCase()));
    if (stockMatch) {
        const status = stockMatch.pnl >= 0 ? "up" : "down";
        return `You own **${stockMatch.quantity} shares of ${stockMatch.symbol}** bought at an average cost of ₹${stockMatch.avgPrice.toFixed(2)}.\n\nCurrent market price: ₹${stockMatch.currentPrice.toFixed(2)} (${status} ${Math.abs(stockMatch.pnlPercent).toFixed(1)}%)\nTotal asset value: ₹${stockMatch.value.toLocaleString('en-IN')}\nNet P&L: ${stockMatch.pnl >= 0 ? '+' : ''}₹${stockMatch.pnl.toFixed(2)}`;
    }

    // Recent activity
    if (lowerInput.includes("recent") || lowerInput.includes("transaction") || lowerInput.includes("activity")) {
        if (recentTransactions.length === 0) {
            return "No transaction history was found. Once you execute buy or sell orders, your activity logs will appear here.";
        }
        const txList = recentTransactions.slice(0, 3).map(tx =>
            `• ${tx.type} ${tx.quantity} ${tx.symbol} @ ₹${tx.price.toFixed(2)}`
        ).join('\n');
        return `Your recent transactions:\n\n${txList}`;
    }

    // Sell advice
    if (lowerInput.includes("sell")) {
        if (holdings.length === 0) {
            return "Your portfolio has no active stock holdings, so no sell orders can be initiated.";
        }
        const profitableHoldings = holdings.filter(h => h.pnl > 0);
        if (profitableHoldings.length > 0) {
            const bestPerformer = profitableHoldings.reduce((a, b) => a.pnlPercent > b.pnlPercent ? a : b);
            return `Your best performing position is **${bestPerformer.symbol}** (up ${bestPerformer.pnlPercent.toFixed(1)}%). Booking partial profits is one option, though holding high-momentum assets is also a common long-term strategy.`;
        }
        return "Your open positions are currently showing unrealized losses. Liquidating them now would lock in realized losses. Consider reviewing the long-term prospects of these equities before placing sell orders.";
    }

    // Buy advice
    if (lowerInput.includes("buy")) {
        const cashPercent = (portfolio.availableCash / portfolio.totalValue) * 100;
        if (cashPercent < 10) {
            return `Your liquid cash reserve is low at ${cashPercent.toFixed(0)}% of total assets. Keeping some capital liquid provides flexibility for future opportunities.`;
        }
        return `You have an available cash reserve of ₹${portfolio.availableCash.toLocaleString('en-IN')} to deploy. Consider researching stocks with sound fundamentals in the Simulator.`;
    }

    // General concepts
    if (lowerInput.includes("p/e") || lowerInput.includes("pe ratio")) {
        return "**Price-to-Earnings (P/E) Ratio** is a valuation metric measuring a company's current share price relative to its per-share earnings. A lower P/E may indicate undervaluation, while a higher P/E often points to growth expectations.";
    }
    if (lowerInput.includes("sip")) {
        return "**Systematic Investment Plan (SIP)** is an investment methodology where a fixed amount is deployed at regular intervals to benefit from rupee cost averaging.";
    }
    if (lowerInput.includes("diversify") || lowerInput.includes("diversification")) {
        return "**Diversification** is the practice of allocating capital across diverse asset classes or sectors to mitigate risk. Auditing your holdings for excessive concentration is recommended.";
    }

    // Default
    return `Regarding your inquiry on "${input}": you can ask me to analyze your portfolio performance, discuss individual positions (e.g. "${holdings[0]?.symbol || 'TCS'}"), or explain financial concepts like the P/E ratio.`;
}

// ===== NEWS GENERATION (Based on actual holdings) =====
function generateNewsForHoldings(holdings: Holding[]): Headline[] {
    if (holdings.length === 0) {
        return [
            { id: 1, text: "Markets open steady amid mixed global cues", sentiment: "neutral", relatedStock: "NIFTY50" },
            { id: 2, text: "IT sector sees renewed interest from FIIs", sentiment: "positive", relatedStock: "TCS" },
            { id: 3, text: "Banking stocks consolidate after recent rally", sentiment: "neutral", relatedStock: "HDFCBANK" },
        ];
    }

    return holdings.slice(0, 3).map((h, i) => {
        const isPositive = h.pnl >= 0;
        const newsTemplates = isPositive ? [
            `${h.symbol} rallies ${h.pnlPercent.toFixed(1)}% on strong buying interest`,
            `${h.symbol} surges as investors show confidence`,
            `${h.symbol} gains momentum, up ${h.pnlPercent.toFixed(1)}% today`,
        ] : [
            `${h.symbol} falls ${Math.abs(h.pnlPercent).toFixed(1)}% amid profit booking`,
            `${h.symbol} under pressure, down ${Math.abs(h.pnlPercent).toFixed(1)}%`,
            `${h.symbol} sees selling pressure, investors cautious`,
        ];

        return {
            id: i + 1,
            text: newsTemplates[i % newsTemplates.length],
            sentiment: isPositive ? 'positive' : 'negative',
            relatedStock: h.symbol
        } as Headline;
    });
}

// ===== HEALTH CALCULATION (Based on real portfolio) =====
function calculateHealth(data: DashboardData | null): { score: number; riskLevel: RiskLevel; verdict: string } {
    if (!data) {
        return { score: 50, riskLevel: 'Moderate', verdict: "Loading your portfolio..." };
    }

    const { portfolio, holdings } = data;
    const cashPercent = (portfolio.availableCash / portfolio.totalValue) * 100;
    const numStocks = holdings.length;

    let score = 50;
    let verdict = "";

    // Cash allocation scoring
    if (cashPercent > 80) {
        score = 35;
        verdict = "Too much idle cash! Your money isn't working for you.";
    } else if (cashPercent > 60) {
        score = 50;
        verdict = "Very conservative. Consider investing more for growth.";
    } else if (cashPercent >= 15 && cashPercent <= 35) {
        score = 85;
        verdict = "Great balance between investments and liquidity!";
    } else if (cashPercent < 10) {
        score = 55;
        verdict = "Low cash reserves. Keep some for opportunities.";
    } else {
        score = 70;
        verdict = "Decent allocation. Room to optimize.";
    }

    // Diversification bonus/penalty
    if (numStocks === 0) {
        score = Math.min(score, 30);
        verdict = "No investments yet! Start trading to build your portfolio.";
    } else if (numStocks === 1) {
        score = Math.min(score, 45);
        verdict += " Only 1 stock - very risky! Diversify.";
    } else if (numStocks >= 5) {
        score = Math.min(100, score + 10);
        verdict = "Well diversified with " + numStocks + " stocks. " + verdict;
    }

    // Risk level
    let riskLevel: RiskLevel = 'Moderate';
    if (score >= 75) riskLevel = 'Low';
    else if (score < 50) riskLevel = 'High';

    return { score, riskLevel, verdict };
}

// ===== MAIN PAGE =====
export default function AIFeaturesPage() {
    const { user } = useAuth();

    // Real data state
    const [data, setData] = useState<DashboardData | null>(null);
    const [dataLoading, setDataLoading] = useState(true);

    // Chat state
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Fetch real dashboard data
    useEffect(() => {
        if (!user) return;

        const token = localStorage.getItem('accessToken');
        if (!token) return;

        fetch('/api/dashboard', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(setData)
            .catch(console.error)
            .finally(() => setDataLoading(false));
    }, [user]);

    // Initialize welcome message
    useEffect(() => {
        if (user && messages.length === 0) {
            setMessages([{
                id: "welcome",
                role: "assistant",
                content: `Welcome back, ${user.name || "investor"}. I am **Dr. Finance**, your virtual portfolio strategist.\n\nI have analyzed your live account details and holdings to provide personalized support. Ask me to:\n• Analyze current portfolio performance and P&L metrics\n• Review your open positions and sector concentrations\n• Assess your transaction history for trading patterns\n• Explain technical ratios such as P/E or compounding dynamics`
            }]);
        }
    }, [user, messages.length]);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    // Handle chat submit
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !user) return;

        setMessages(prev => [...prev, { id: Date.now().toString(), role: "user", content: input }]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const response = generateResponse(input, user.name || "Trader", data);
            setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: response }]);
            setIsTyping(false);
        }, 800);
    };

    // Generate news based on real holdings
    const headlines = data ? generateNewsForHoldings(data.holdings) : [];

    // Calculate health based on real data
    const healthData = calculateHealth(data);

    const getScoreColor = (s: number) => s >= 75 ? 'text-green-400' : s >= 50 ? 'text-yellow-400' : 'text-red-400';

    if (!user) return null;

    return (
        <div className="space-y-4 md:space-y-6 font-sans">
            {/* Header */}
            <div className="flex items-center gap-3 md:gap-4">
                <Link href="/dashboard" className="p-1.5 md:p-2 rounded border border-border/40 bg-card text-muted-foreground hover:text-foreground hover:bg-accent transition">
                    <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
                </Link>
                <div>
                    <h1 className="text-xl md:text-3xl font-bold flex items-center gap-2 font-display tracking-tight text-foreground">
                        <Sparkles className="w-5 h-5 md:w-7 md:h-7 text-purple-400" /> AI Features
                    </h1>
                    <p className="text-muted-foreground text-xs md:text-sm">Connected to your real portfolio</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {/* Dr. Finance Chatbot */}
                <div className="lg:row-span-2 flex flex-col h-[60vh] md:h-[500px] rounded-2xl border border-border/40 bg-card overflow-hidden">
                    <div className="p-3 md:p-4 border-b border-border/40 bg-background/20 flex items-center gap-2 md:gap-3">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-background border border-border/40 flex items-center justify-center">
                            <Bot className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
                        </div>
                        <div>
                            <h3 className="text-sm md:text-base font-semibold text-foreground font-display">Dr. Finance</h3>
                            <p className="text-[10px] md:text-xs text-green-400 flex items-center gap-1 font-mono">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                {dataLoading ? "Loading data..." : `Connected (${data?.holdings.length || 0} stocks)`}
                            </p>
                        </div>
                    </div>

                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-card">
                        {messages.map((m) => (
                            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[85%] px-3 md:px-4 py-2 md:py-3 rounded-2xl text-xs md:text-sm ${m.role === "user" ? "bg-primary/20 text-foreground border border-primary/30 rounded-tr-none" : "bg-background text-foreground rounded-tl-none border border-border/40"
                                    }`}>
                                    {m.content.split('\n').map((line, i) => (
                                        <p key={i} className="mb-1 last:mb-0">
                                            {line.split('**').map((part, idx) => idx % 2 === 1 ? <strong key={idx} className="font-semibold text-foreground">{part}</strong> : part)}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex gap-2 bg-background border border-border/40 w-fit px-3 md:px-4 py-2 md:py-3 rounded-2xl rounded-tl-none">
                                <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" />
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="p-3 md:p-4 border-t border-border/40 bg-background/20">
                        <div className="relative flex items-center">
                            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your portfolio..."
                                className="w-full bg-background border border-border/40 text-foreground text-xs md:text-sm rounded-xl pl-3 md:pl-4 pr-10 md:pr-12 py-2 md:py-3 focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all placeholder:text-muted-foreground" />
                            <button type="submit" disabled={isTyping || !input.trim()}
                                className="absolute right-1.5 md:right-2 p-1.5 md:p-2 bg-foreground hover:brightness-110 active:scale-95 text-background font-bold rounded-lg disabled:opacity-50 transition-all focus-visible:ring-1 focus-visible:ring-foreground/50">
                                <Send className="w-3 h-3 md:w-4 md:h-4" />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Market News - Based on actual holdings */}
                <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                        <div className="flex items-center gap-2">
                            <Newspaper className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                            <span className="text-xs md:text-sm text-muted-foreground font-semibold">Your Stock News</span>
                        </div>
                        {dataLoading ? (
                            <Loader2 className="w-3 h-3 md:w-4 md:h-4 animate-spin text-muted-foreground/30" />
                        ) : (
                            <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20 font-mono font-semibold">
                                Live
                            </span>
                        )}
                    </div>
                    <div className="space-y-2 md:space-y-3">
                        {headlines.length > 0 ? headlines.map((news) => (
                            <div key={news.id} className="flex items-start gap-2 md:gap-3">
                                <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${news.sentiment === 'positive' ? 'bg-green-400' : news.sentiment === 'negative' ? 'bg-red-400' : 'bg-muted-foreground'}`} />
                                <div>
                                    <p className="text-xs md:text-sm text-foreground">{news.text}</p>
                                    <div className="flex items-center gap-1 mt-0.5 md:mt-1 font-mono">
                                        <span className="text-[10px] md:text-xs text-muted-foreground">{news.relatedStock}</span>
                                        {news.sentiment === 'positive' && <TrendingUp className="w-3 h-3 text-green-400" />}
                                        {news.sentiment === 'negative' && <TrendingDown className="w-3 h-3 text-red-400" />}
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <p className="text-xs md:text-sm text-muted-foreground">Start trading to see personalized news!</p>
                        )}
                    </div>
                </div>

                {/* Portfolio Health - Based on real data */}
                <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                        <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
                            <span className="text-xs md:text-sm text-muted-foreground font-semibold">Portfolio Health</span>
                        </div>
                        {dataLoading ? (
                            <Loader2 className="w-3 h-3 md:w-4 md:h-4 animate-spin text-muted-foreground/30" />
                        ) : (
                            <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20 font-mono font-semibold">
                                Analyzed
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-4 md:gap-6">
                        <div className={`text-3xl md:text-5xl font-bold font-mono ${getScoreColor(healthData.score)}`}>{healthData.score}</div>
                        <div>
                            <span className={`px-2 md:px-3 py-0.5 md:py-1 rounded text-[10px] md:text-xs font-semibold font-mono border ${healthData.riskLevel === 'Low' ? 'border-green-500/30 text-green-400 bg-green-500/10' :
                                healthData.riskLevel === 'Moderate' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' :
                                    'border-red-500/30 text-red-400 bg-red-500/10'
                                }`}>{healthData.riskLevel} Risk</span>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">{healthData.verdict}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
