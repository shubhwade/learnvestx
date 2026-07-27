"use client";

import { useState } from "react";
import { Award, ExternalLink, Clock, Star, GraduationCap, Filter } from "lucide-react";

// Verified working links to free finance certificates
const FREE_CERTIFICATES = [
  {
    id: 1,
    title: "Financial Markets",
    provider: "Yale University (Coursera)",
    description: "Overview of financial markets, risk management, and behavioral finance by Professor Robert Shiller.",
    url: "https://www.coursera.org/learn/financial-markets-global",
    duration: "33 hours",
    difficulty: "Beginner",
    rating: 4.8,
    free: true
  },
  {
    id: 2,
    title: "Introduction to Corporate Finance",
    provider: "Corporate Finance Institute",
    description: "Learn fundamentals of corporate finance, financial analysis, and valuation.",
    url: "https://corporatefinanceinstitute.com/course/introduction-to-corporate-finance/",
    duration: "3 hours",
    difficulty: "Beginner",
    rating: 4.7,
    free: true
  },
  {
    id: 3,
    title: "Finance & Capital Markets",
    provider: "Khan Academy",
    description: "Comprehensive free courses on stocks, bonds, interest, inflation and more.",
    url: "https://www.khanacademy.org/economics-finance-domain/core-finance",
    duration: "Self-paced",
    difficulty: "Beginner",
    rating: 4.9,
    free: true
  },
  {
    id: 4,
    title: "Introduction to Finance and Accounting",
    provider: "University of Pennsylvania (Coursera)",
    description: "Introduction to key finance and accounting concepts.",
    url: "https://www.coursera.org/specializations/finance-accounting",
    duration: "4 months",
    difficulty: "Beginner",
    rating: 4.7,
    free: true
  },
  {
    id: 5,
    title: "Financial Accounting Fundamentals",
    provider: "University of Virginia (Coursera)",
    description: "Learn the language of business through financial reports.",
    url: "https://www.coursera.org/learn/uva-darden-financial-accounting",
    duration: "9 hours",
    difficulty: "Beginner",
    rating: 4.6,
    free: true
  },
  {
    id: 6,
    title: "Personal & Family Financial Planning",
    provider: "University of Florida (Coursera)",
    description: "Learn how to make smart financial decisions for saving and investing.",
    url: "https://www.coursera.org/learn/family-planning",
    duration: "13 hours",
    difficulty: "Beginner",
    rating: 4.7,
    free: true
  },
  {
    id: 7,
    title: "Investment Management Specialization",
    provider: "University of Geneva (Coursera)",
    description: "Understand investment theory and develop portfolio management skills.",
    url: "https://www.coursera.org/specializations/investment-management",
    duration: "5 months",
    difficulty: "Intermediate",
    rating: 4.6,
    free: true
  },
  {
    id: 8,
    title: "Stock Market Basics",
    provider: "Zerodha Varsity",
    description: "Comprehensive guide to Indian stock markets, trading and investing.",
    url: "https://zerodha.com/varsity/",
    duration: "Self-paced",
    difficulty: "Beginner",
    rating: 4.8,
    free: true
  },
  {
    id: 9,
    title: "NCFM Modules",
    provider: "NSE India",
    description: "National Stock Exchange certifications for financial markets.",
    url: "https://www.nseindia.com/learn/content/ncfm",
    duration: "Self-paced",
    difficulty: "Intermediate",
    rating: 4.5,
    free: false,
    fee: "₹1,500-2,000"
  },
  {
    id: 10,
    title: "Excel for Finance",
    provider: "Corporate Finance Institute",
    description: "Master Excel skills essential for financial modeling and analysis.",
    url: "https://corporatefinanceinstitute.com/course/excel-fundamentals/",
    duration: "4 hours",
    difficulty: "Beginner",
    rating: 4.8,
    free: true
  },
  {
    id: 11,
    title: "Python for Finance",
    provider: "DataCamp",
    description: "Learn Python programming for financial analysis and algorithmic trading.",
    url: "https://www.datacamp.com/tracks/finance-fundamentals-in-python",
    duration: "20 hours",
    difficulty: "Intermediate",
    rating: 4.5,
    free: false,
    fee: "Free trial"
  },
  {
    id: 12,
    title: "Economics of Money and Banking",
    provider: "Columbia University (Coursera)",
    description: "Deep understanding of money, banking and financial intermediation.",
    url: "https://www.coursera.org/learn/money-banking",
    duration: "28 hours",
    difficulty: "Advanced",
    rating: 4.9,
    free: true
  }
];

export default function CertificatesPage() {
  const [filter, setFilter] = useState<"all" | "free" | "paid">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");

  const filteredCerts = FREE_CERTIFICATES.filter(cert => {
    if (filter === "free" && !cert.free) return false;
    if (filter === "paid" && cert.free) return false;
    if (difficultyFilter !== "all" && cert.difficulty !== difficultyFilter) return false;
    return true;
  });

  const freeCount = FREE_CERTIFICATES.filter(c => c.free).length;

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground font-display tracking-tight">Finance Certificates</h1>
        <p className="text-muted-foreground mt-2">Free and professional certifications • <span className="font-mono">{freeCount}</span> free courses available</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="w-4 h-4 text-muted-foreground" />
        {["all", "free", "paid"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f as typeof filter)}
            className={`px-4 py-2 rounded text-sm font-semibold transition-all active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:outline-none ${filter === f
                ? 'bg-foreground text-background hover:brightness-110'
                : 'bg-card text-muted-foreground border border-border/40 hover:text-foreground hover:bg-accent'
              }`}
          >
            {f === "all" ? "All" : f === "free" ? "Free Only" : "Paid"}
          </button>
        ))}

        <span className="w-px h-8 bg-border/40 mx-2" />

        {["all", "Beginner", "Intermediate", "Advanced"].map(d => (
          <button
            key={d}
            onClick={() => setDifficultyFilter(d)}
            className={`px-3 py-2 rounded text-sm font-semibold transition-all active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:outline-none ${difficultyFilter === d
                ? 'bg-foreground text-background hover:brightness-110'
                : 'bg-card text-muted-foreground border border-border/40 hover:text-foreground hover:bg-accent'
              }`}
          >
            {d === "all" ? "All Levels" : d}
          </button>
        ))}
      </div>

      {/* Certificate List */}
      <div className="space-y-4">
        {filteredCerts.map(cert => (
          <a
            key={cert.id}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group active:scale-[0.99] transition-transform duration-150"
          >
            <div className="p-5 rounded-2xl bg-card border border-border/40 group-hover:border-border group-hover:brightness-110 transition-all duration-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Left: Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground font-display group-hover:text-foreground/90">{cert.title}</h3>
                    {cert.free ? (
                      <span className="text-xs font-semibold font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded">FREE</span>
                    ) : (
                      <span className="text-xs font-semibold font-mono text-muted-foreground bg-background border border-border/40 px-2 py-0.5 rounded">{cert.fee}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{cert.provider}</p>
                  <p className="text-sm text-muted-foreground/80">{cert.description}</p>
                </div>

                {/* Right: Meta */}
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-muted-foreground font-mono">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {cert.duration}
                  </div>
                  <div className="text-muted-foreground font-sans font-semibold">{cert.difficulty}</div>
                  <div className="text-muted-foreground font-mono">
                    <Star className="w-4 h-4 inline mr-1 text-muted-foreground/50" />
                    {cert.rating}
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Empty State */}
      {filteredCerts.length === 0 && (
        <div className="text-center py-16 rounded-2xl bg-card border border-border/40">
          <GraduationCap className="w-12 h-12 mx-auto text-muted-foreground/20 mb-4" />
          <p className="text-muted-foreground">No certificates match your filter</p>
        </div>
      )}

      {/* Tip */}
      <div className="p-5 rounded-2xl bg-card border border-border/40 text-sm text-muted-foreground flex items-start gap-3">
        <Star className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-foreground font-display font-semibold">Learning tip:</strong> Most online platforms allow free course audit access. You can review the complete curriculum for free, opting to pay only if you require a verified completion certificate.
        </p>
      </div>
    </div>
  );
}
