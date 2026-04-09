import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Cpu, Building2, Monitor, ChevronRight, Landmark, ShieldCheck, Wallet, Network, LineChart, Briefcase } from "lucide-react";

const tracks = [
  {
    icon: Building2,
    title: "Digital Economy Strategy, Platforms & Innovation Policy",
    desc: "Platform ecosystems, digital trade, market redesign, and policy for inclusive growth.",
    color: "#1A56DB",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: Network,
    title: "Blockchain Infrastructure, Consensus & Interoperability",
    desc: "Core protocol design, scalability, cross-chain communication, and trusted architecture.",
    color: "#7C3AED",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Wallet,
    title: "Fintech, Digital Payments & Cashless Ecosystems",
    desc: "Payment rails, wallets, CBDCs, remittances, and digital financial inclusion.",
    color: "#DC2626",
    gradient: "from-red-500 to-rose-500",
  },
  {
    icon: Landmark,
    title: "Decentralized Finance, Tokenization & Digital Assets",
    desc: "Stablecoins, on-chain markets, tokenized finance, and new models of digital value exchange.",
    color: "#0891B2",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    icon: Monitor,
    title: "Smart Contracts, DApps & Web3 Product Design",
    desc: "Application-layer innovation for decentralized services, user flows, and Web3 adoption.",
    color: "#D97706",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "Digital Identity, Privacy, Trust & Cybersecurity",
    desc: "Identity systems, compliance layers, fraud prevention, privacy, and trust-by-design.",
    color: "#2563EB",
    gradient: "from-blue-500 to-sky-500",
  },
  {
    icon: Cpu,
    title: "AI, Data Analytics & Automation for Digital Markets",
    desc: "Data intelligence, predictive systems, and AI-driven decision making across digital ecosystems.",
    color: "#DB2777",
    gradient: "from-pink-500 to-fuchsia-500",
  },
  {
    icon: LineChart,
    title: "Blockchain for Trade, Supply Chains & Public Services",
    desc: "Applied blockchain in logistics, governance, certification, and transparent operations.",
    color: "#059669",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: Briefcase,
    title: "Regulation, Governance, Compliance & Risk in Web3",
    desc: "Legal frameworks, governance design, reporting, and risk management for responsible adoption.",
    color: "#D97706",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Building2,
    title: "Entrepreneurship, Business Models & Inclusion",
    desc: "Startups, platform innovation, economic participation, and emerging digital economy opportunities.",
    color: "#DC2626",
    gradient: "from-red-500 to-rose-500",
  },
];

const ThemesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-padding gradient-section relative" ref={ref}>
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-3 text-gray-900">
            Key Themes & <span className="text-gradient-blue">Research Tracks</span>
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            Explore the ideas shaping digital finance, trusted platforms, tokenized markets, and blockchain-enabled transformation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3">
          {tracks.map((track, index) => {
            const isHovered = hoveredIdx === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 cursor-default group hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${track.gradient} flex items-center justify-center shadow-md transition-transform duration-300 ${isHovered ? "scale-110" : ""}`}
                >
                  <track.icon className="w-6 h-6 text-white" strokeWidth={1.8} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold text-gray-300">0{index + 1}</span>
                    <h3 className="font-bold text-sm text-gray-900 truncate">{track.title}</h3>
                  </div>
                  <p
                    className={`text-xs text-gray-500 leading-relaxed transition-all duration-300 ${isHovered ? "max-h-20 opacity-100" : "max-h-0 opacity-0 md:max-h-20 md:opacity-100"}`}
                  >
                    {track.desc}
                  </p>
                </div>

                <ChevronRight
                  className={`w-4 h-4 text-gray-300 flex-shrink-0 mt-1 transition-all duration-300 ${isHovered ? "translate-x-0.5" : ""}`}
                  style={isHovered ? { color: track.color } : {}}
                />

                <div
                  className="absolute left-0 top-0 w-[3px] h-0 group-hover:h-full rounded-l-xl transition-all duration-500"
                  style={{ background: track.color }}
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-400">
            Interdisciplinary work across the digital economy, fintech, governance, Web3, and blockchain innovation is welcome.{" "}
            <a href="#registration" className="text-[#1A56DB] font-medium hover:underline">
              Submit your abstract
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ThemesSection;
