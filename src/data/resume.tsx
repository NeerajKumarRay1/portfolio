import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Neeraj Kumar Ray",
  initials: "NKR",
  url: "https://github.com/NeerajKumarRay1",
  location: "Hyderabad, India",
  locationLink: "https://www.google.com/maps/place/hyderabad",
  description:
    "Research Consultant at WorldQuant | Quantitative Research | AI & ML | Anurag University — 2027",
  summary:
    "Research Consultant and final-year B.Tech student (AI & ML) with hands-on experience in factor modeling, statistical analysis, backtesting frameworks, and market microstructure across equity, FX, and crypto markets. Strong foundation in Python, time-series analysis, and building automated research pipelines for data acquisition, feature engineering, and report generation. Keen interest in macroeconomic analysis, central bank policy, and fixed-income derivatives, with a track record of translating quantitative research into systematic, data-driven market views.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Python", icon: Python },
    { name: "Factor Modeling", icon: Python },
    { name: "Statistical Modeling", icon: Python },
    { name: "Time-Series Analysis", icon: Python },
    { name: "Backtesting", icon: Python },
    { name: "Market Microstructure", icon: Python },
    { name: "Portfolio Construction", icon: Python },
    { name: "Machine Learning", icon: Python },
    { name: "R / MATLAB", icon: Python },
    { name: "Flask / FastAPI", icon: Python },
    { name: "SQL/PostgreSQL", icon: Postgresql },
    { name: "Technical Analysis", icon: Python },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "neerajkumaray2005@gmail.com",
    tel: "+919398266740",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/NeerajKumarRay1",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/neerajkumarray",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://twitter.com/neerajkumarray",
        icon: Icons.x,

        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@TradeWithNeeraj-v5q",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "WorldQuant",
      href: "https://www.worldquant.com",
      badges: [],
      location: "Remote",
      title: "Research Consultant",
      logoUrl: "/worldquant.png",
      start: "Aug 2026",
      end: "Present",
      description:
        "Ranked in the Top 10% in the WorldQuant Challenge. Built market-neutral strategies using time-series analysis, cross-sectional ranking, and factor modeling. Optimized alphas using Sharpe Ratio, Fitness, Turnover, and Sub-universe Sharpe metrics. Researched factor engineering, alpha validation, and portfolio construction using WorldQuant BRAIN platform.",
    },
    {
      company: "Vajra's Wealth",
      href: "https://vajraswealth.com",
      badges: [],
      location: "Remote",
      title: "Quantitative Research Intern",
      logoUrl: "/vajras.jpg",
      start: "April 2026",
      end: "Present",
      description:
        "Indian equity screening (valuation, momentum, quality, technical breakout factors) across NSE equities. Built quant workflows for low P/E + high earnings growth, ROCE/ROE trend analysis, price-volume breakout detection. Automated investment thesis generation (business overview, financials, growth catalysts, risk, valuation). Produced institutional-style research reports combining factor scoring, fundamental analysis, and AI-generated insights.",
    },
  ],
  education: [
    {
      school: "Anurag University",
      href: "https://anurag.edu.in",
      degree: "B.Tech in Artificial Intelligence & Machine Learning",
      logoUrl: "/anurag.webp",
      start: "2023",
      end: "2027",
      cgpa: "7.86",
      coursework: "Data Structures & Algorithms, Machine Learning, Deep Learning, Statistics, Probability",
    },
  ],
  projects: [
    {
      title: "FX Options Market-Making Research Simulator",
      href: "https://github.com/NeerajKumarRay1/FX-Options-Market-Making-Research",
      dates: "Jun 2026 - Present",
      active: true,
      description:
        "Built an FX options market-making simulator using Garman-Kohlhagen pricing, full Greeks, and a limit order book with queue-aware fills. Trained an ML adverse-selection classifier on post-fill markout data, achieving 0.803 ROC-AUC, 76.8% precision, and 76.3% recall. Built inventory-aware and stop-quoting logic that cut mean backtested PnL loss by 88% and reduced tail risk (CVaR20) by 91%. Stress-tested on real USD/MXN and USD/CAD data across 4 macro-driven market regimes. Built a dashboard visualizing the GK pricing surface, volatility smile, classifier internals, and backtest results across 3 strategies.",
      technologies: [
        "Python",
        "Machine Learning",
        "Random Forest",
        "Quantitative Finance",
        "Options Pricing",
        "Market Microstructure",
        "Backtesting",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/NeerajKumarRay1/FX-Options-Market-Making-Research",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Reinforcement Learning FX Trading Agent (PPO) – EUR/USD",
      href: "https://github.com/NeerajKumarRay1/RL-FX-Trading-Agent",
      dates: "May 2026 - Aug 2026",
      active: true,
      description:
        "Built an automated PPO FX trading agent for EUR/USD using Stable Baselines3 and a custom Gymnasium environment. Modeled realistic trading friction (spread, commission, slippage) with intrabar SL/TP checks across a 130-action space. Engineered relative technical indicators (RSI, ATR, MA slopes/spreads) instead of raw prices to reduce overfitting. Used a time-based 80/20 train/test split with automatic out-of-sample checkpoint selection. Built an evaluation pipeline with trade history export, equity-curve plots, and TensorBoard monitoring.",
      technologies: [
        "Python",
        "Stable Baselines3",
        "PPO",
        "Gymnasium",
        "Reinforcement Learning",
        "Pandas",
        "pandas-ta",
        "PyTorch",
        "TensorBoard",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/NeerajKumarRay1/RL-FX-Trading-Agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Trading News Sentiment Analysis System",
      href: "https://github.com/NeerajKumarRay1/News-Sentiment-Analyzer",
      dates: "Dec 2025 - Mar 2026",
      active: true,
      description:
        "Built an AI-powered financial sentiment platform analyzing 500+ real-time news articles related to cryptocurrency using FinBERT and VADER. Developed a hybrid NLP pipeline to generate bullish, bearish, and neutral sentiment scores from macro and market news flow. Built a Flask REST API with concurrent processing for low-latency inference, and a React dashboard with 4+ interactive visualizations for market insights.",
      technologies: [
        "Python",
        "Flask",
        "React",
        "FinBERT",
        "VADER",
        "Hugging Face Transformers",
        "PyTorch",
        "REST APIs",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/NeerajKumarRay1/News-Sentiment-Analyzer",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "AI Voice Assistant for Insurance",
      href: "https://github.com/NeerajKumarRay1/InsureBot-Quest-2025",
      dates: "Aug 2025",
      active: true,
      description:
        "LLM-powered conversational system with Speech-to-Text and Text-to-Speech capabilities. Deployed on AWS EC2 to handle insurance queries with natural voice interactions.",
      technologies: [
        "LLM",
        "Speech-to-Text",
        "TTS",
        "Node.js",
        "AWS EC2",
        "AI APIs",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/NeerajKumarRay1/InsureBot-Quest-2025",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "WorldQuant International Quant Championship (IQC) 2026",
      dates: "2026",
      location: "Global (Remote)",
      description:
        "Advanced to Stage 2 of the WorldQuant International Quant Championship, competing against top quant researchers globally in alpha discovery and factor modeling.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      win: "Stage 2 Qualified",
      links: [],
    },
    {
      title: "QuantStorm 2026",
      dates: "2026",
      location: "India",
      description:
        "National quantitative finance competition organized by QATC, IIT Delhi, and Quant Club IIT Bombay. Competed in algorithmic trading, factor modeling, and quantitative strategy development.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      win: "Rank 154",
      links: [],
    },
    {
      title: "Visionova 2025",
      dates: "2025",
      location: "India",
      description:
        "Hackathon focused on cutting-edge technology solutions and innovation.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      win: "1st Place Winner",
      links: [],
    },
    {
      title: "InsureBot Quest 2025",
      dates: "August 2025",
      location: "India (Remote)",
      description:
        "Rainmatter by Zerodha - Developed AI Voice Assistant for Insurance with LLM-powered conversational capabilities.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      win: "Top 3 Finalist",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/NeerajKumarRay1/InsureBot-Quest-2025",
        },
      ],
    },
    {
      title: "HackAttack 2024",
      dates: "2024",
      location: "India",
      description:
        "National Hackathon - Built innovative solutions combining AI/ML and fintech technologies.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      win: "1st Place Winner",
      links: [],
    },
  ],
  certifications: [
    {
      title: "J.P. Morgan – Quantitative Research Job Simulation",
      issuer: "Forage",
      date: "2026",
      description: "Completed quantitative research simulation covering factor modeling, portfolio optimization, and risk management.",
      credentialUrl: "",
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "2025",
      description: "Certified in AI foundations and cloud infrastructure deployment.",
      credentialUrl: "",
    },
    {
      title: "AI/ML Virtual Internship",
      issuer: "Google for Developers (EduSkills)",
      date: "2024",
      description: "Completed virtual internship focusing on AI/ML development and deployment.",
      credentialUrl: "",
    },
  ],
} as const;
