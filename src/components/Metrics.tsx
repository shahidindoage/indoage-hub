import React from "react";
import { DollarSign, BarChart2, Globe2, Award, ShieldCheck, Cpu } from "lucide-react";
import { motion } from "motion/react";

export default function Metrics() {
  const stats = [
    {
      value: "$140M+",
      label: "Client Media Spend Directed",
      desc: "Optimized dynamically across high-yield ad campaigns and search channels.",
      icon: <DollarSign className="w-6 h-6 text-brand-emerald" />,
      color: "border-brand-emerald/20 hover:border-brand-emerald/50"
    },
    {
      value: "12.4B+",
      label: "Qualified Ad Impressions",
      desc: "Vetted programmatic placements served with zero simulated bot traffic.",
      icon: <BarChart2 className="w-6 h-6 text-brand-cyan" />,
      color: "border-brand-cyan/20 hover:border-brand-cyan/50"
    },
    {
      value: "6.2x",
      label: "Average Account ROAS",
      desc: "Consistently outperforming baseline traditional advertising platforms.",
      icon: <Award className="w-6 h-6 text-brand-emerald" />,
      color: "border-brand-emerald/20 hover:border-brand-emerald/50"
    },
    {
      value: "12,000+",
      label: "Direct Trusted Publishers",
      desc: "Proprietary network of high-volume context-vetted affiliates.",
      icon: <Globe2 className="w-6 h-6 text-brand-cyan" />,
      color: "border-brand-cyan/20 hover:border-brand-cyan/50"
    }
  ];

  return (
    <section id="metrics" className="relative py-8 bg-[#050508] overflow-hidden">
      {/* Decorative backdrop shapes */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[250px] bg-brand-emerald/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-brand-emerald tracking-widest uppercase flex items-center gap-2">
            <Cpu className="w-4 h-4 text-brand-emerald animate-spin" style={{ animationDuration: "12s" }} />
            VERIFIABLE AUDIT HIGHLIGHTS
          </span>
          <h2 className="font-display font-normal text-3xl md:text-4xl text-white tracking-tight leading-tight">
            Our Performance, Vetted by <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-cyan">Vetted Yield Engines</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed">
            Data does not compromise. We build digital channels that satisfy both executive accountants and design creative leads.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="metrics-card-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glow-card bg-[#0b0c10]/70 rounded-xl p-6 border flex flex-col justify-between transition-all duration-300 ${stat.color}`}
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
                  {stat.value}
                </span>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                  {stat.icon}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-white mb-2">
                  {stat.label}
                </h3>
                <p className="font-sans text-xs text-gray-400 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Audit Certification Footer Row */}
        {/* <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 py-4 px-6 rounded-xl bg-white/5 border border-white/5 max-w-4xl mx-auto text-center sm:text-left" id="metrics-vetted-certified">
          <ShieldCheck className="w-6 h-6 text-brand-emerald shrink-0" />
          <p className="font-sans text-xs text-gray-300 leading-relaxed">
            All IndoAge Hub campaign reports conform to <strong className="text-white font-medium">MRC Brand Safety Directives</strong>. Multi-channel advertising spends are fully traced and monitored via real-time dashboard ingress.
          </p>
        </div> */}

      </div>
    </section>
  );
}
