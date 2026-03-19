import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X } from 'lucide-react';

const certs = [
  {
    id: 1,
    title: 'Build Generative AI Apps and Solutions with No-Code Tools',
    issuer: 'Infosys',
    date: "Aug '25",
    desc: 'Creating GenAI applications without coding.',
    image: '/build.jpeg'
  },
  {
    id: 2,
    title: 'ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM',
    issuer: 'Infosys',
    date: "Aug '25",
    desc: 'Mastering prompt engineering and LLM interactions.',
    image: '/chatgpt-4.jpeg'
  },
  {
    id: 3,
    title: 'Social Networks',
    issuer: 'NPTEL',
    date: "Nov '25",
    desc: 'Certification in Social Networks concepts from NPTEL.',
    image: '/cert-nptel.jpeg'
  },
  {
    id: 4,
    title: 'Hacker Rank Python (Basic) Certified',
    issuer: 'HackerRank',
    date: "Nov '25",
    desc: 'Basic Python proficiency certified by HackerRank.',
    image: '/hackthon.jpeg'
  },
  {
    id: 5,
    title: 'Completed the CODE-A-HAUNT Hackathon',
    issuer: 'Hackathon',
    date: "Apr '24",
    desc: 'Participation in CODE-A-HAUNT programming competition.',
    image: '/code-a-hunt.png'
  },
  {
    id: 6,
    title: 'Responsive Web Design',
    issuer: 'FreeCodeCamp',
    date: "Nov '23",
    desc: 'Certification in HTML, CSS, and creating responsive web designs.',
    image: '/cert-web-design.jpeg'
  }
];

const CertCard = ({ cert, onOpenModal }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-[420px] lg:h-[460px] w-full rounded-[2.5rem] bg-gradient-to-b from-[#ffffff15] to-[#00000040] backdrop-blur-2xl border border-white/20 p-8 flex flex-col items-center justify-between overflow-hidden group cursor-pointer transition-shadow duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.7)] hover:border-brand/50 sticky"
      onClick={() => onOpenModal(cert)}
    >
      {/* Shine Effect Animation */}
      <div className="absolute top-[-100%] left-[-100%] w-[50%] h-[300%] bg-white/20 blur-[100px] rotate-[35deg] pointer-events-none group-hover:left-[150%] transition-all duration-[1500ms] ease-out z-30"></div>

      {/* Immersive Lighting Gradient top middle to replicate the glow from the design */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[70%] bg-blue-500/30 blur-[100px] pointer-events-none group-hover:bg-brand/40 group-hover:h-full transition-all duration-700"></div>

      {/* Header section matches the small upper labels and titles */}
      <div className="text-center w-full z-10 flex flex-col items-center mt-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-3 block opacity-80 group-hover:text-brand transition-colors">
          {cert.issuer}
        </span>
        <h3 className="text-lg lg:text-xl font-bold text-white leading-snug line-clamp-3 transition-colors group-hover:text-white">
          {cert.title}
        </h3>
      </div>

      {/* Center Image / Glass Block Box equivalent to the 3D element rendering area */}
      <div className="relative w-full aspect-square max-h-[160px] my-6 flex items-center justify-center z-10">
        {/* Glass pedestal back box */}
        <div className="absolute inset-0 bg-[#0a0f1d]/60 rounded-[3rem] backdrop-blur-md border border-white/10 shadow-inner transform group-hover:scale-110 group-hover:rotate-1 transition-all duration-500"></div>

        {/* Certificate Image popping out */}
        <img
          src={cert.image}
          alt={cert.title}
          className="w-[85%] h-[85%] object-contain z-10 rounded-xl transform group-hover:-translate-y-6 group-hover:scale-115 group-hover:rotate-3 transition-all duration-500 drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)]"
          onError={(e) => {
            e.target.src = "https://placehold.co/800x600/1a1a2e/d2f15d?text=CERTIFICATE";
          }}
        />
      </div>

      {/* Footer text matches bottom description */}
      <div className="z-10 w-full mb-2">
        <p className="text-xs lg:text-sm text-gray-400 text-center leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors">
          {cert.desc}
        </p>
      </div>

      {/* Subtle hover prompt overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 pointer-events-none z-20">
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#1a1a1a] font-bold bg-brand px-6 py-2 rounded-full shadow-[0_10px_30px_rgba(20,184,166,0.5)]">View Details</span>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="section-padding bg-transparent relative">
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[2px] w-12 bg-brand/50"></div>
            <span className="text-brand font-bold text-sm uppercase tracking-[0.5em]">Credentials</span>
            <div className="h-[2px] w-12 bg-brand/50"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black mb-6 text-white uppercase tracking-tighter">Certificates</h2>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mx-auto">
            A curation of my industry certifications and specialized training, showcasing a commitment to excellence and continuous skill evolution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {certs.map((cert, i) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              key={cert.id}
            >
              <CertCard cert={cert} onOpenModal={setSelectedCert} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex flex-col items-center"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="fixed top-6 right-6 md:top-10 md:right-10 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-brand hover:text-black text-white rounded-full flex items-center justify-center transition-all z-[110] shadow-2xl backdrop-blur-md"
              >
                <X size={28} />
              </button>

              <div className="w-full rounded-[2rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.9)] border border-white/10 bg-[#12141a]/90 backdrop-blur-3xl p-2 md:p-4">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} Certificate`}
                  className="w-full h-auto object-contain max-h-[75vh] rounded-xl"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/1200x800/222/d2f15d?text=CERTIFICATE+PREVIEW%0A(Verify+Public+Folder)";
                  }}
                />
              </div>
              <div className="mt-8 text-center px-4">
                <h3 className="text-white font-bold text-xl md:text-2xl tracking-wide mb-2">{selectedCert.title}</h3>
                <p className="text-brand text-sm font-semibold uppercase tracking-widest">{selectedCert.issuer} • {selectedCert.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
