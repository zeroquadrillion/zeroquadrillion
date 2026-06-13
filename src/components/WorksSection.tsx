import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Calendar, User, Layers, Hammer, Quote, ArrowUpRight } from "lucide-react";
import { PROJECT_ITEMS } from "../data";
import { Project } from "../types";
import AnimatedHeading from "./AnimatedHeading";

export default function WorksSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  // Prevent background scrolling while the drawer is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const categories = ["All", "Software Systems", "AI Systems", "Media Platforms", "Digital Core"];

  const filteredProjects = activeFilter === "All"
    ? PROJECT_ITEMS
    : PROJECT_ITEMS.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="works" className="relative py-16 md:py-28 bg-[#0A0A0A] text-left">
      


      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[10px] sm:text-xs text-[#555] uppercase tracking-widest mb-3">
              // Selected Case Studies
            </p>
            <AnimatedHeading
              text="WORKS©"
              tag="h2"
              className="font-serif text-4xl sm:text-6xl md:text-[80px] tracking-tight text-white uppercase leading-[0.85]"
            />
          </div>
          
          {/* Subtle Category filters */}
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest transition-all ${
                  activeFilter === cat
                    ? "bg-white text-[#0A0A0A] font-bold"
                    : "border border-white/10 text-[#888] hover:text-[#E5E5E5] hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Mosaic Grid (Replicating Screenshots 6 & 7) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-12">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer flex flex-col space-y-4"
            >
              {/* Image Frame Container */}
              <div className={`relative aspect-[4/3] md:aspect-[16/11] overflow-hidden rounded ${project.imageFit === "contain" ? "bg-black" : "bg-neutral-900"} border border-white/5 shadow-inner`}>
                
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    autoPlay={true}
                    loop={true}
                    muted={true}
                    playsInline={true}
                    preload="auto"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} ${project.imagePosition || "object-center"} filter saturate-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:saturate-100`}
                  />
                ) : (
                  /* Image element with required attributes */
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} ${project.imagePosition || "object-center"} filter saturate-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:saturate-100`}
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Subtle Grid overlay inside frame */}
                <div className="absolute inset-0 bg-transparent pointer-events-none group-hover:bg-black/25 transition-colors duration-400 z-10" />

                {/* Glassmorphic Project Hover Badge centered (Screenshot 6/7 Replicator) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="px-6 py-4 bg-black/60 backdrop-blur-md border border-white/15 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 rounded shadow-2xl z-20">
                    <p className="font-serif text-sm italic tracking-widest text-white">
                      View Project
                    </p>
                  </div>
                </div>

                {/* Year Indicator Box Top Right */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded border border-white/10 z-10">
                  <span className="font-mono text-[10px] text-white tracking-wider font-semibold">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Text Meta Footer - Replicates Screenshot 7 precisely ("Atlas © Art Direction") */}
              <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                <h3 className="font-serif text-xl md:text-2xl font-medium text-white tracking-tight">
                  {project.title}
                </h3>
                
                <div className="flex items-center gap-1 font-mono text-[11px] text-[#888]">
                  <span>© {project.category}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#555] group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Full Screen Sliding Project Detail Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            id="project-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-sm p-0 md:p-4 overflow-hidden"
            onClick={() => setSelectedProject(null)}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#0A0A0A] h-screen md:h-[calc(100vh-2rem)] text-left border-l md:border border-white/10 relative shadow-2xl flex flex-col justify-between md:rounded-xl overflow-hidden self-center"
            >
              
              {/* Close drawer button / Header */}
              <div className="flex-shrink-0 bg-[#0A0A0A] border-b border-white/10 p-6 flex justify-between items-center">
                <span className="font-mono text-xs text-[#888] uppercase tracking-widest">
                  // Portfolio detail / {selectedProject.title}
                </span>
                
                <button
                  id="drawer-close-btn"
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 flex items-center justify-center border border-white/15 hover:border-white rounded bg-white/5 text-neutral-300 hover:text-white transition-all outline-none"
                  aria-label="Close Project Information"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Content scrollable panel */}
              <div className="flex-grow overflow-y-auto p-6 sm:p-12 space-y-12">
                
                {/* Title and details block */}
                <div className="space-y-4">
                  <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white block leading-none">
                    {selectedProject.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#888] max-w-2xl leading-relaxed">
                    "{selectedProject.subtitle}"
                  </p>
                  {selectedProject.id === "teraforma" && (
                    <div className="pt-2">
                      <a
                        href="https://teraforma.ai/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase tracking-widest font-bold rounded shadow-lg shadow-red-900/10 active:scale-[0.98] transition-all group border border-red-500/30"
                      >
                        <span>Go To Site</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Grid of coordinates */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-[#111111] border border-white/10 rounded-lg font-mono text-xs">
                  <div className="space-y-1 text-left">
                    <p className="text-[#555] uppercase tracking-wider">// Date</p>
                    <div className="flex items-center gap-1.5 text-[#E5E5E5] font-semibold pt-1">
                      <Calendar className="w-3.5 h-3.5 text-red-600" />
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-left">
                    <p className="text-[#555] uppercase tracking-wider">// Client</p>
                    <div className="flex items-center gap-1.5 text-[#E5E5E5] font-semibold pt-1">
                      <User className="w-3.5 h-3.5 text-red-600" />
                      <span>{selectedProject.client}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-left">
                    <p className="text-[#555] uppercase tracking-wider">// Discipline</p>
                    <div className="flex items-center gap-1.5 text-[#E5E5E5] font-semibold pt-1">
                      <Layers className="w-3.5 h-3.5 text-red-600" />
                      <span>{selectedProject.category}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-left">
                    <p className="text-[#555] uppercase tracking-wider">// Studio Role</p>
                    <div className="flex items-center gap-1.5 text-[#E5E5E5] font-semibold pt-1">
                      <Hammer className="w-3.5 h-3.5 text-red-600" />
                      <span>{selectedProject.role}</span>
                    </div>
                  </div>
                </div>

                {/* Long description */}
                <div className="space-y-4 text-left">
                  <h4 className="font-mono text-xs text-[#555] uppercase tracking-widest">// Project Narrative</h4>
                  {selectedProject.id === "teraforma" ? (
                    <div className="space-y-8 mt-2 max-w-3xl">
                      {/* Interactive Section 1 */}
                      <div className="p-6 border border-white/5 bg-white/[0.01] rounded-lg space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-red-500 font-bold">01/</span>
                          <h5 className="font-sans font-semibold text-white text-base md:text-lg">
                            The Core Technology: "GPS-Denied" Navigation
                          </h5>
                        </div>
                        <p className="font-sans text-[#999] text-sm md:text-base leading-relaxed pl-7">
                          Most autonomous vehicles or drones heavily rely on GPS to know where they are. If the GPS signal gets blocked, jammed, or cut off (like in heavy forests, deep canyons, underwater, or in military/combat zones), standard autonomous navigation fails.
                        </p>
                        <p className="font-sans text-[#888] text-sm md:text-base leading-relaxed pl-7 italic">
                          Tera AI solves this by building camera-based navigation systems. Their software allows a robot or vehicle to look at its surroundings through regular cameras and figure out exactly where it is and how to get to its destination without needing a single GPS signal.
                        </p>
                      </div>

                      {/* Interactive Section 2 */}
                      <div className="p-6 border border-white/5 bg-white/[0.01] rounded-lg space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-red-500 font-bold">02/</span>
                          <h5 className="font-sans font-semibold text-white text-base md:text-lg">
                            Cross-Domain Autonomy (One Software to Rule Them All)
                          </h5>
                        </div>
                        <p className="font-sans text-[#999] text-sm md:text-base leading-relaxed pl-7 pb-2 border-b border-white/5">
                          Right now, most autonomous systems are built for one specific environment—a self-driving car software won't work on a drone, and drone software won't work on a submarine. Tera AI is building a foundation model designed to work across all spaces:
                        </p>
                        
                        <div className="space-y-4 pl-7 pt-1">
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] text-red-400 uppercase tracking-widest font-semibold">// Air</span>
                            <p className="text-sm text-[#888] leading-relaxed">
                              Autonomous drones flying at ultra-low altitudes, even over sparse terrains like deserts with zero identifiable landmarks.
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] text-red-400 uppercase tracking-widest font-semibold">// Offroad & Onroad</span>
                            <p className="text-sm text-[#888] leading-relaxed">
                              Software for autonomous delivery vehicles, rideshares, or heavy industrial/military vehicles navigating rough terrains.
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] text-red-400 uppercase tracking-widest font-semibold">// Sea</span>
                            <p className="text-sm text-[#888] leading-relaxed">
                              Open-water navigation and estimating distances using only cameras.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Section 3 */}
                      <div className="p-6 border border-white/5 bg-white/[0.01] rounded-lg space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-red-500 font-bold">03/</span>
                          <h5 className="font-sans font-semibold text-white text-base md:text-lg">
                            "The Human Way" to Navigate
                          </h5>
                        </div>
                        <p className="font-sans text-[#999] text-sm md:text-base leading-relaxed pl-7">
                          The company models its AI after how human brains process space:
                        </p>
                        
                        <div className="space-y-4 pl-7">
                          <div className="flex flex-col gap-1">
                            <span className="font-sans font-semibold text-sm text-[#E5E5E5]">Persistent Memory:</span>
                            <span className="text-sm text-[#888] leading-relaxed">Instead of constantly re-scanning an area and throwing the data away, their AI builds an internal 3D map that the robot "carries" with it to remember the environment.</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="font-sans font-semibold text-sm text-[#E5E5E5]">Superhuman Map Reading:</span>
                            <span className="text-sm text-[#888] leading-relaxed">Just like a person matching a paper map to the street layout right in front of them, their system can take almost any 2D map and match it to a live camera feed.</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="font-sans font-semibold text-sm text-[#E5E5E5]">No Fancy Hardware Needed:</span>
                            <span className="text-sm text-[#888] leading-relaxed">It doesn't require expensive LiDAR systems or custom-built hardware sensors. It is designed to deploy on day one using the native cameras and on-device computer processors that a vehicle already has.</span>
                          </div>
                        </div>
                      </div>

                      {/* Who is behind it section */}
                      <div className="p-6 border-l-2 border-red-500 bg-red-500/[0.01] rounded-r-lg space-y-2">
                        <h6 className="font-mono text-[10px] text-red-500 uppercase tracking-widest font-bold">// Who is behind it?</h6>
                        <p className="font-sans text-sm md:text-base text-[#999] leading-relaxed">
                          The engineering team is highly elite, consisting of researchers and engineers who previously worked on major AI landmarks, including Google's geospatial foundation models and early diffusion models (the tech that powers modern AI image and video generation). They were also recently recognized globally as part of the top private AI companies doing breakthrough work in physical AI and robotics!
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="font-sans text-sm sm:text-base text-[#888] leading-relaxed max-w-3xl">
                      {selectedProject.description}
                    </p>
                  )}
                </div>

                {/* Scope points */}
                <div className="space-y-4 text-left">
                  <h4 className="font-mono text-xs text-[#555] uppercase tracking-widest">// Technical Scope Of Delivery</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {selectedProject.scope.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border border-white/10 bg-[#111111]/40 rounded">
                        <span className="font-mono text-xs text-[#555] font-bold">({index + 1})</span>
                        <span className="font-mono text-xs text-[#888]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <h4 className="font-mono text-xs text-[#555] uppercase tracking-widest">// Assets Gallery</h4>
                  <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
                    {selectedProject.video && (
                      <div className="relative w-72 sm:w-80 md:w-96 aspect-[4/3] rounded overflow-hidden shrink-0 border border-white/10 shadow-lg bg-neutral-900">
                        <video
                          src={selectedProject.video}
                          poster={selectedProject.image}
                          autoPlay={true}
                          loop={true}
                          muted={true}
                          playsInline={true}
                          preload="auto"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur border border-white/10 rounded">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-red-500 font-extrabold text-[8px] sm:text-[9px]">
                            // LIVE ORBIT LOOP
                          </span>
                        </div>
                      </div>
                    )}
                    {selectedProject.gallery.map((img, idx) => (
                      <div key={idx} className={`relative w-72 sm:w-80 md:w-96 aspect-[4/3] rounded overflow-hidden shrink-0 border border-white/10 shadow-lg ${selectedProject.imageFit === "contain" ? "bg-black" : "bg-neutral-900"}`}>
                        <img
                          src={img}
                          alt={`Gallery slide ${idx + 1}`}
                          className={`w-full h-full ${selectedProject.imageFit === "contain" ? "object-contain" : "object-cover"}`}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optional project-specific client quote feedback */}
                {selectedProject.testimonial && (
                  <div className="p-8 border border-white/10 bg-[#111] rounded-lg space-y-4 text-left relative overflow-hidden">
                    <Quote className="absolute top-4 right-4 w-12 h-12 text-white/5 opacity-40" />
                    <p className="font-serif text-base sm:text-lg italic text-[#E5E5E5] leading-relaxed font-light">
                      "{selectedProject.testimonial.quote}"
                    </p>
                    <div className="pt-3 border-t border-white/10 flex flex-col text-left">
                      {selectedProject.testimonial.author && (
                        <span className="font-sans font-bold text-sm text-white">{selectedProject.testimonial.author}</span>
                      )}
                      {selectedProject.testimonial.role && (
                        <span className="font-mono text-xs text-[#888] mt-0.5">{selectedProject.testimonial.role}</span>
                      )}
                    </div>
                  </div>
                )}

              </div>

              {/* Drawer footer */}
              <div className="border-t border-white/10 p-6 bg-black/30 flex justify-between items-center text-[10px] font-mono text-[#555] tracking-widest uppercase flex-shrink-0">
                <span>© 2026 ZEROQUADRILLION® SYSTEMS</span>
                <span>FUTURE INTERNET HOLDINGS</span>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
