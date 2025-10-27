import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useMotionTemplate,
  useScroll,
  useSpring,
} from "framer-motion";
import { testimonials } from "../data/testimonials"; a

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15, bounce: 0.4 },
  },
};

const TestimonialCard = ({ testimonial }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-1, 1], [20, -20]);
  const rotateY = useTransform(mouseX, [-1, 1], [-20, 20]);
  const scale = useTransform([mouseX, mouseY], [-1, 1], [1, 1.08]);

  const backgroundX = useTransform(mouseX, [-1, 1], ["0%", "100%"]);
  const backgroundY = useTransform(mouseY, [-1, 1], ["0%", "100%"]);
  const glow = useMotionTemplate`
    radial-gradient(500px at ${backgroundX} ${backgroundY},
    rgba(192,132,252,0.4) 0%, rgba(255,122,162,0.2) 50%, transparent 90%)`;

  const shadowX = useTransform(mouseX, [-1, 1], [-10, 10]);
  const shadowY = useTransform(mouseY, [-1, 1], [-10, 10]);
  const boxShadow = useMotionTemplate`0 ${shadowY}px ${shadowX}px rgba(0,0,0,0.3)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformPerspective: 1200,
        boxShadow,
      }}
      variants={cardVariants}
      className="relative group p-8 rounded-3xl bg-[#1f2937]
        shadow-2xl border border-[#374151] cursor-pointer overflow-hidden 
        hover:-translate-y-4 transition-all duration-500"
    >

      <motion.div
        style={{ background: glow }}
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 
          transition-opacity duration-500 pointer-events-none"
      />


      <motion.div
        className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#c084fc]/50 transition-colors duration-300"
      />


      <div className="relative z-10 text-center">
        <motion.img
          whileHover={{ scale: 1.15, rotate: 5 }}
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-20 h-20 rounded-full mx-auto mb-4 object-cover shadow-lg border-2 border-[#374151]"
        />
        <h3 className="text-xl font-bold text-[#f3f4f6] mb-1">
          {testimonial.name}
        </h3>
        <p className="text-sm text-[#9ca3af] mb-3">
          {testimonial.role} @ {testimonial.company}
        </p>
        <p className="text-[#d1d5db] italic mb-4 leading-relaxed">
          “{testimonial.quote}”
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {testimonial.tags.map((tag, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1, backgroundColor: "#c084fc", color: "#1f2937" }}
              className="px-3 py-1 text-xs font-semibold bg-[#2a3341] text-[#c084fc] rounded-full transition-all duration-200"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <div className="min-h-screen bg-[#111827] text-[#f3f4f6] pt-32 pb-20 px-6 sm:px-12 lg:px-20 overflow-y-auto font-inter relative">

      <motion.div
        style={{ y: smoothY }}
        className="absolute inset-0 opacity-10"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#c084fc]/20 via-transparent to-[#ff7aa2]/20"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#c084fc]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#ff7aa2]/10 rounded-full blur-3xl"></div>
      </motion.div>


      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center mb-16 relative z-10"
      >
        <motion.span
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="inline-block px-4 py-1 rounded-full bg-[#1f2937] text-[#c084fc] text-sm font-semibold tracking-wide border border-[#374151] shadow-lg"
        >
          💬 Trusted by Innovators
        </motion.span>
        <h1 className="text-5xl font-extrabold mt-6 mb-4 bg-gradient-to-r from-[#f3f4f6] to-[#9ca3af] bg-clip-text text-transparent">
          What Our Clients Say
        </h1>
        <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
          Feedback from the creators, founders, and dreamers who shaped their
          success with Fluxxion Studio.
        </p>
      </motion.div>


      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center"
      >
        {[
          { number: "500+", label: "Projects Completed" },
          { number: "98%", label: "Client Satisfaction" },
          { number: "50+", label: "Awards Won" },
          { number: "24/7", label: "Support Available" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-[#1f2937] rounded-2xl border border-[#374151] shadow-lg"
          >
            <h3 className="text-3xl font-bold text-[#c084fc] mb-2">{stat.number}</h3>
            <p className="text-[#9ca3af] text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>


      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10"
      >
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} />
        ))}
      </motion.div>


      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="mt-32 text-center bg-[#1f2937] border border-[#374151] rounded-3xl shadow-2xl py-16 px-6 sm:px-16 relative overflow-hidden"
      >

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#c084fc]/10 to-[#ff7aa2]/10 rounded-3xl"
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold text-[#f3f4f6] mb-4">
            Ready to Create Something Beautiful?
          </h2>
          <p className="text-lg text-[#9ca3af] mb-8 max-w-2xl mx-auto">
            Join dozens of teams who trusted Fluxxion Studio for design,
            creativity, and innovation.
          </p>
          <motion.a
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(255,122,162,0.8)",
            }}
            whileTap={{ scale: 0.95 }}
            href="/contact"
            className="inline-block px-10 py-4 bg-gradient-to-r from-[#ff7aa2] to-[#ff4d8b] text-white font-bold text-lg rounded-full shadow-lg transition-all duration-300 hover:from-[#ff8fb1] hover:to-[#ff5d96] relative"
          >
            Book a Consultation →
            <motion.div
              className="absolute inset-0 rounded-full bg-white/20 opacity-0 hover:opacity-100 transition-opacity"
            />
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
};

export default Testimonials;
