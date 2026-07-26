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
    "AI / ML Engineer | Quantitative Research | Fintech | Anurag University — 2027",
  summary:
    "3x Hackathon Winner. AI/ML Engineer. Trader. I build quantitative research pipelines, LLM-powered backend systems, full-stack platforms, and blockchain architectures. Engineering depth meets market intuition — with a sharp focus on fintech and quantitative research.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "Python", icon: Python },
    { name: "NLP/FinBERT", icon: Python },
    { name: "LLMs/RAG", icon: Python },
    { name: "FastAPI/Flask", icon: Python },
    { name: "Node.js", icon: Nodejs },
    { name: "SQL/MongoDB", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Blockchain", icon: Docker },
    { name: "Quant Analysis", icon: Python },
    { name: "Machine Learning", icon: Python },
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
      degree: "B.Tech — Artificial Intelligence & Machine Learning",
      logoUrl: "/anurag.webp",
      start: "2023",
      end: "2027",
    },
  ],
  projects: [
    {
      title: "FX Options Market-Making Research Simulator",
      href: "https://github.com/NeerajKumarRay1/FX-Options-Market-Making-Research",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "Built an FX options market-making simulator using Garman-Kohlhagen pricing, full Greeks, and a limit order book with queue-aware fills. Trained an ML adverse-selection classifier on post-fill markout data, achieving 0.803 ROC-AUC, 76.8% precision, and 76.3% recall. Built inventory-aware and stop-quoting logic that cut mean backtested PnL loss by 88% and reduced tail risk (CVaR20) by 91%. Stress-tested on real USD/MXN and USD/CAD data across 4 market regimes.",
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
      title: "Trading News Sentiment Scanner",
      href: "https://github.com/NeerajKumarRay1/News-Sentiment-Analyzer",
      dates: "Dec 2025",
      active: true,
      description:
        "NLP + Data Pipeline for real-time market sentiment analysis using FinBERT and VADER. Built with Flask REST APIs to deliver actionable sentiment insights for trading decisions.",
      technologies: [
        "Python",
        "FinBERT",
        "VADER",
        "Flask",
        "REST APIs",
        "NLP",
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
    {
      title: "AnonID — Self-Sovereign Digital Identity",
      href: "https://github.com/NeerajKumarRay1/AnonID",
      dates: "2025",
      active: true,
      description:
        "Blockchain-based privacy system using zk-SNARKs for self-sovereign identity. Built on Polygon with smart contracts in Solidity to enable private, verifiable credential management.",
      technologies: [
        "zk-SNARKs",
        "Polygon",
        "Smart Contracts",
        "Solidity",
        "Blockchain",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/NeerajKumarRay1/AnonID",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [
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
      win: "Top 5 Finalist",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/NeerajKumarRay1/InsureBot-Quest-2025",
        },
      ],
    },
  ],
} as const;
