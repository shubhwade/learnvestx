'use client';

import { motion } from 'framer-motion';

const P0 = { x: 100, y: 400 };
const P1 = { x: 355, y: 180 };
const P2 = { x: 640, y: 260 };
const P3 = { x: 900, y: 170 };

const PATH_D = [
  `M ${P0.x} ${P0.y}`,
  `C ${(P0.x + P1.x) / 2 - 20} ${P0.y}, ${(P0.x + P1.x) / 2 + 20} ${P1.y - 10}, ${P1.x} ${P1.y}`,
  `C ${(P1.x + P2.x) / 2 - 30} ${P1.y + 15}, ${(P1.x + P2.x) / 2 + 30} ${P2.y + 15}, ${P2.x} ${P2.y}`,
  `C ${(P2.x + P3.x) / 2 - 30} ${P2.y - 25}, ${(P2.x + P3.x) / 2 + 30} ${P3.y - 15}, ${P3.x} ${P3.y}`,
].join(' ');

export function GlobalReachSection() {
  return (
    <section className="bg-background w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 border-x border-b border-border w-full py-12 lg:py-16 flex flex-col gap-12 relative text-center">
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h2 className="text-foreground text-3xl tracking-tight md:text-5xl font-display font-semibold mb-6 text-center">
            Instant Trade Execution Simulation
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-center">
            Experience exactly how a real trade flows from your device to the stock exchange. Our simulator replicates the entire lifecycle of an NSE/BSE order with millisecond precision, ensuring your portfolio updates instantly just like a real broker.
          </p>
        </div>

        {/* Trade Flow Visualization — Enlarged wave section */}
        <div className="w-full relative h-[500px] flex items-center justify-center overflow-hidden border border-border/50 rounded-lg bg-card/20">
          {/* Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

          <svg className="absolute inset-0 w-full h-full p-6" viewBox="0 100 1000 400" preserveAspectRatio="xMidYMid meet">
            {/* Chained cubic bezier — every segment endpoint equals a node's cx/cy,
                so the wave line passes EXACTLY through every dot. */}
            <motion.path
              d={PATH_D}
              fill="transparent"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeOpacity="0.45"
              strokeDasharray="6 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
            {/* Nodes — every cx/cy matches a bezier endpoint above */}
            <g className="text-foreground font-sans">
              <motion.circle initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} cx={P0.x} cy={P0.y} r="7" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              <motion.text initial={{ opacity: 0 }} whileInView={{ opacity: 0.9 }} viewport={{ once: true }} transition={{ delay: 0.2 }} x={P0.x} y={P0.y + 32} fill="#FFFFFF" fontSize="15" textAnchor="middle" fontWeight="600">Order Placed</motion.text>

              <motion.circle initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }} cx={P1.x} cy={P1.y} r="7" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              <motion.text initial={{ opacity: 0 }} whileInView={{ opacity: 0.9 }} viewport={{ once: true }} transition={{ delay: 0.6 }} x={P1.x} y={P1.y + 30} fill="#FFFFFF" fontSize="15" textAnchor="middle" fontWeight="600">NSE Matching Engine</motion.text>

              <motion.circle initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.0 }} cx={P2.x} cy={P2.y} r="7" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              <motion.text initial={{ opacity: 0 }} whileInView={{ opacity: 0.9 }} viewport={{ once: true }} transition={{ delay: 1.0 }} x={P2.x} y={P2.y + 30} fill="#FFFFFF" fontSize="15" textAnchor="middle" fontWeight="600">Trade Executed</motion.text>

              <motion.circle initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 }} cx={P3.x} cy={P3.y} r="7" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
              <motion.text initial={{ opacity: 0 }} whileInView={{ opacity: 0.9 }} viewport={{ once: true }} transition={{ delay: 1.4 }} x={P3.x} y={P3.y + 30} fill="#FFFFFF" fontSize="15" textAnchor="middle" fontWeight="600">Portfolio Updated</motion.text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
