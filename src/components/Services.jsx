import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, Clock, Zap, Layout, Code2, Wrench, Globe } from 'lucide-react';

const servicesList = [
  {
    id: 1,
    title: 'LANGUAGES',
    desc: 'Proficient in object-oriented programming and scripting.',
    icon: <Code2 className="text-gray-900 w-8 h-8 lg:w-10 lg:h-10" />,
    skills: [
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
    ]
  },
  {
    id: 2,
    title: 'FRAMEWORKS & WEB',
    desc: 'Experience with creating responsive front-end interfaces.',
    icon: <Layout className="text-gray-900 w-8 h-8 lg:w-10 lg:h-10" />,
    skills: [
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    ]
  },
  {
    id: 3,
    title: 'TOOLS & PLATFORMS',
    desc: 'Hands-on experience with cloud platforms and development tools.',
    icon: <Wrench className="text-gray-900 w-8 h-8 lg:w-10 lg:h-10" />,
    skills: [
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    ]
  },
  {
    id: 4,
    title: 'SOFT SKILLS',
    desc: 'Professional strengths that complement my technical capabilities.',
    icon: <Users className="text-gray-900 w-8 h-8 lg:w-10 lg:h-10" />,
    skills: [
      { name: 'Problem-Solving', icon: <Brain size={16} className="text-brand" /> },
      { name: 'Team Work', icon: <Users size={16} className="text-brand" /> },
      { name: 'Time Management', icon: <Clock size={16} className="text-brand" /> },
      { name: 'Adaptability', icon: <Zap size={16} className="text-brand" /> },
    ]
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 overflow-hidden relative">
      <div className="container-custom relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col xl:flex-row items-center justify-center gap-12 xl:gap-20 relative">
          
          {/* Main Circle - Infographic Hub */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-[320px] h-[320px] lg:w-[450px] lg:h-[450px] rounded-full bg-[#12141a]/90 backdrop-blur-2xl text-white border border-white/10 flex flex-col items-center justify-center p-8 text-center shadow-[0_0_80px_rgba(0,0,0,0.8)] relative z-20 flex-shrink-0"
          >
            <div className="w-16 h-16 rounded-full border border-brand/30 bg-brand/5 flex items-center justify-center mb-6 text-brand">
               <Globe className="w-8 h-8" />
            </div>
            <h2 className="text-2xl lg:text-4xl font-black tracking-widest uppercase mb-4 text-white">MY SKILLS</h2>
            <div className="w-20 lg:w-32 h-1 bg-transparent mb-6 rounded-full border-t-[3px] border-dotted border-white/20"></div>
            <p className="text-sm lg:text-lg text-gray-400 font-medium px-4 max-w-sm leading-relaxed">
              I thrive in building efficient software and web applications. Hover over the tabs to view my core skills.
            </p>

            {/* Subtle semi-circle outer ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[540px] lg:h-[540px] rounded-full border-[1.5px] border-dashed border-white/10 pointer-events-none z-[-1]"></div>
          </motion.div>

          {/* Connectors and Cards */}
          <div className="flex flex-col gap-6 lg:gap-8 relative z-10 w-full max-w-3xl mt-12 lg:mt-0 xl:-ml-10">
             
             {/* Left SVG Connection Curve (Hidden on Mobile) */}
             <div className="hidden xl:block absolute left-[-160px] top-1/2 -translate-y-1/2 w-[220px] h-[700px] pointer-events-none z-0">
               <svg width="100%" height="100%" viewBox="0 0 220 700" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0 350 Q 80 350, 100 200 T 220 80" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                  <path d="M 0 350 Q 120 350, 150 290 T 220 240" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                  <path d="M 0 350 Q 120 350, 150 410 T 220 460" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                  <path d="M 0 350 Q 80 350, 100 500 T 220 620" stroke="white" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                  
                  <circle cx="218" cy="80" r="5" fill="white" />
                  <circle cx="218" cy="240" r="5" fill="white" />
                  <circle cx="218" cy="460" r="5" fill="white" />
                  <circle cx="218" cy="620" r="5" fill="white" />
                  
                  <circle cx="0" cy="350" r="5" fill="white" />
               </svg>
             </div>

             {servicesList.map((service, index) => {
               // Offset items to simulate the curve look
               let layoutClasses = "xl:ml-0";
               if (index === 0) layoutClasses = "xl:ml-0";
               else if (index === 1) layoutClasses = "xl:-ml-8";
               else if (index === 2) layoutClasses = "xl:-ml-8";
               else if (index === 3) layoutClasses = "xl:ml-0";

               return (
                 <motion.div
                   initial={{ opacity: 0, x: 50 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.1 * index }}
                   key={service.id}
                   className={`relative flex items-center w-full group cursor-default -mb-4 pb-4 ${layoutClasses}`}
                 >
                   
                   {/* Horizontal solid line connecting card to the dashed circle */}
                   <div className="hidden xl:block absolute -left-[70px] w-[70px] h-[1.5px] bg-white/40 z-0">
                     <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full"></div>
                   </div>

                   {/* Card Background Shape (Chevron/Pointer) */}
                   <div 
                     className="relative w-full bg-[#1e2029] transition-all duration-500 rounded-l-[50px] shadow-2xl p-6 lg:p-8 pl-[96px] lg:pl-[120px] pr-20 lg:pr-24 flex flex-col justify-center border border-white/5 min-h-[140px] group-hover:bg-[#252833] group-hover:py-10"
                     style={{ clipPath: 'polygon(0% 0%, 93% 0%, 100% 50%, 93% 100%, 0% 100%)' }}
                   >
                     {/* Floating White Icon Circle on Left */}
                     <div className="absolute left-[3px] top-1/2 -translate-y-1/2 w-[72px] h-[72px] lg:w-[90px] lg:h-[90px] bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20 border-[8px] border-[#1e2029] transition-transform duration-500 group-hover:scale-105">
                       {service.icon}
                     </div>
                     
                     {/* Number indicator at top right */}
                     <div className="absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-white/20 sm:flex items-center justify-center text-sm lg:text-base font-bold text-white/50 backdrop-blur-sm shadow-inner transition-opacity duration-500 group-hover:opacity-0 hidden">
                       0{index + 1}
                     </div>

                     <div className="pr-4 md:pr-0">
                       <h3 className="text-lg lg:text-xl font-bold tracking-widest uppercase transition-all duration-500 text-white group-hover:text-brand group-hover:mb-4">
                         {service.title}
                       </h3>
                       
                       {/* Animated Content Expansion using CSS Grid */}
                       <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                         <div className="overflow-hidden">
                           <p className="text-xs lg:text-sm text-gray-400 mb-5 font-medium leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">{service.desc}</p>
                           
                           <div className="flex flex-wrap gap-2 lg:gap-3 pb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                             {service.skills.map((skill) => (
                               <div key={skill.name} className="flex items-center gap-2 px-4 py-2 bg-[#12141a]/50 rounded-full border border-white/5 border-brand/20 hover:border-brand/40 transition-colors">
                                 {typeof skill.icon === 'string' ? (
                                    <img src={skill.icon} alt={skill.name} className="w-4 h-4 lg:w-5 lg:h-5 object-contain" />
                                  ) : (
                                    <div className="transform scale-100">{skill.icon}</div>
                                  )}
                                 <span className="text-xs lg:text-sm uppercase tracking-wider text-gray-200 font-bold">{skill.name}</span>
                               </div>
                             ))}
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                 </motion.div>
               );
             })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
