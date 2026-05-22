import React from "react";
import { teamMembersData } from "../data";
import { Linkedin, Twitter, Sparkles, Users } from "lucide-react";
import { motion } from "motion/react";

export default function Team() {
  return (
    <section id="team" className="relative py-16 bg-[#050508] overflow-hidden">
      {/* Absolute floating glowing orb behind cards */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[60%] h-[200px] bg-brand-emerald/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-brand-emerald tracking-widest uppercase flex items-center gap-1.5">
            <Users className="w-4 h-4 text-brand-emerald" />
            THE BRAIN TRUST
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Meet the Growth <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-brand-cyan text-glow-emerald">Architects</span>
          </h2>
          <p className="font-sans text-gray-400 text-sm leading-relaxed">
            A collaborative consortium of industry directors obsessed with scaling pipelines, and deploying high-retention marketing frameworks.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="team-cards-grid">
          {teamMembersData.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#0b0c10]/80 rounded-2xl p-6 border border-white/5 hover:border-brand-emerald/30 transition-all duration-300 flex flex-col items-center text-center shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.1)] relative"
            >
              {/* Profile image with custom mask/halo effect */}
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-brand-emerald transition-all duration-500 mb-6 relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />
              </div>

              {/* Specialty flag */}
              <span className="text-[10px] font-mono font-bold tracking-widest text-brand-cyan uppercase bg-brand-cyan/5 border border-brand-cyan/20 rounded-full px-3 py-1 mb-3">
                {member.specialty}
              </span>

              {/* Identity details */}
              <h3 className="font-display font-bold text-lg text-white mb-1">
                {member.name}
              </h3>
              <p className="font-sans text-xs text-brand-emerald mb-4">
                {member.role}
              </p>

              <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6 px-2">
                {member.bio}
              </p>

              {/* Social anchor linkings */}
              <div className="flex items-center gap-3 mt-auto">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition-all text-sm"
                  aria-label={`${member.name} LinkedIn Link`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={member.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition-all text-sm"
                  aria-label={`${member.name} Twitter Link`}
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
