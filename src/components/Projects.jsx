import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Github, CheckCircle2, Code2 } from 'lucide-react';

const projectsList = [
  {
    id: 1,
    title: 'AI Chatbot for Grocery Budget Planner',
    category: 'Web Application',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Gemini API'],
    shortDesc: 'AI-powered grocery budgeting platform for personalized suggestions.',
    fullDesc: [
      'Developed an AI-powered grocery budgeting platform that helps users plan and manage expenses efficiently.',
      'Designed a responsive front-end using HTML, CSS, and JavaScript, and applied backend logic for seamless user interaction and data handling.',
      'Integrated an interactive AI chatbot using the Gemini API to deliver personalized grocery suggestions and budget optimization insights.'
    ],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop',
    link: 'https://github.com/Preethi-madhuri/AI-Chatbot-for-Grocery-Budget-Planner-'
  },
  {
    id: 2,
    title: 'Simple Banking System',
    category: 'Web Page',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    shortDesc: 'Basic banking application with account creation and financial transactions.',
    fullDesc: [
      'Implemented a basic banking application with features for account creation, deposits, withdrawals and balance checks through a user-friendly interface.',
      'Executed robust input validation and error-handling mechanisms to ensure secure, accurate, and reliable financial transactions.',
      'Enhanced overall usability and system stability by designing clean workflows and preventing invalid or unsafe operations.'
    ],
    image: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=1000&auto=format&fit=crop',
    link: 'https://github.com/Preethi-madhuri/Simple-Banking-System-Web-Page-'
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[2px] w-12 bg-brand"></div>
            <span className="text-brand font-black text-xs uppercase tracking-[0.5em]">Work</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black mb-6 text-white uppercase tracking-tighter">Featured Projects</h2>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            A showcase of my software engineering capabilities and web development projects, featuring interactive web applications and AI integrated tools.
          </p>
        </motion.div>

        {/* Updated Grid for TWO ROWs on desktop since we only have 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {projectsList.map((project, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              key={project.id}
              className="group relative cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/5] bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl flex flex-col p-6">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30 group-hover:opacity-50 mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                </div>

                {/* Arrow Button */}
                <div className="absolute top-8 right-8 w-12 h-12 bg-brand rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 shadow-2xl z-20">
                  <ArrowUpRight size={24} className="text-black" />
                </div>

                {/* Content info */}
                <div className="relative z-10 h-full flex flex-col justify-end">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-brand/10 text-brand text-[10px] font-black rounded-full uppercase tracking-widest border border-brand/20">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-heading font-black text-white mb-4 uppercase tracking-tighter leading-none">
                    {project.title}
                  </h3>

                  {/* Tech Stack Previews */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[9px] font-bold text-white/40 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[9px] font-bold text-brand uppercase tracking-widest">+ {project.techStack.length - 4} More</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-2xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[3rem] bg-white/[0.03] backdrop-blur-3xl border border-white/10 shadow-2xl flex flex-col no-scrollbar"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="fixed top-6 right-6 md:top-10 md:right-10 w-12 h-12 md:w-16 md:h-16 bg-brand text-black rounded-full flex items-center justify-center hover:bg-white transition-all z-[120] shadow-2xl border-4 border-black"
              >
                <X size={32} />
              </button>

              <div className="h-48 md:h-80 relative overflow-hidden shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover mix-blend-overlay opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent"></div>
              </div>

              <div className="p-8 md:p-16 -mt-24 relative z-10">
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-6">
                    <Code2 className="text-brand" size={24} />
                    <span className="text-brand font-black text-sm uppercase tracking-[0.4em]">Project Analysis</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-heading font-black text-white leading-[0.9] uppercase tracking-tighter mb-8">
                    {selectedProject.title}
                  </h3>

                  {/* Full Tech Stack Tags */}
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 text-xs font-bold uppercase tracking-widest hover:border-brand/40 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12 pt-12 border-t border-white/10">
                  <div className="lg:col-span-2 space-y-8">
                    <h4 className="text-white font-black text-xl uppercase tracking-widest flex items-center gap-3">
                      <div className="w-8 h-[2px] bg-brand"></div>
                      Core Contributions
                    </h4>
                    <ul className="space-y-6">
                      {selectedProject.fullDesc.map((bullet, idx) => (
                        <motion.li
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + (idx * 0.1) }}
                          key={idx}
                          className="flex items-start gap-4 text-gray-400 text-lg leading-relaxed"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0 shadow-[0_0_10px_#14b8a6]"></div>
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-1 space-y-8">
                    <div className="glass-panel !p-8 bg-white/[0.02] border-brand/20">
                      <h4 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-6">Live Links</h4>
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-3 w-full py-5 bg-brand text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-xl group"
                      >
                        <Github size={20} className="group-hover:scale-110 transition-transform" />
                        Repository
                      </a>
                      <p className="text-[10px] text-white/30 text-center mt-6 uppercase tracking-widest font-bold">Public Source Code</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
